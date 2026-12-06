const assert = require('node:assert/strict');
const test = require('node:test');
const avatarRenderer = require('./avatar-renderer');

function renderWithCanvas(config, render = avatarRenderer.renderPng) {
  const calls = [];
  const context = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    globalAlpha: 1,
    scale(...args) { calls.push(['scale', ...args]); },
    save() { calls.push(['save']); },
    restore() { calls.push(['restore']); },
    beginPath() { calls.push(['beginPath']); },
    arc(...args) { calls.push(['arc', ...args]); },
    ellipse(...args) { calls.push(['ellipse', ...args]); },
    clip() { calls.push(['clip']); },
    fillRect(...args) { calls.push(['fillRect', this.fillStyle, ...args]); },
    fill(path) { calls.push(['fill', this.fillStyle, path?.value || '']); },
    stroke() { calls.push(['stroke', this.strokeStyle, this.lineWidth]); },
    translate(...args) { calls.push(['translate', ...args]); },
    rotate(...args) { calls.push(['rotate', ...args]); },
    moveTo(...args) { calls.push(['moveTo', ...args]); },
    lineTo(...args) { calls.push(['lineTo', ...args]); },
    quadraticCurveTo(...args) { calls.push(['quadraticCurveTo', ...args]); },
    rect(...args) { calls.push(['rect', ...args]); },
  };
  const previousDocument = global.document;
  const previousPath2D = global.Path2D;
  global.document = {
    createElement(tagName) {
      assert.equal(tagName, 'canvas');
      return {
        getContext: () => context,
        toDataURL(type) {
          assert.equal(type, 'image/png');
          return `data:image/png;base64,${Buffer.from(JSON.stringify(calls)).toString('base64')}`;
        },
      };
    },
  };
  global.Path2D = class {
    constructor(value) {
      this.value = value;
    }
  };
  try {
    return { dataUri: render(config), calls };
  } finally {
    global.document = previousDocument;
    global.Path2D = previousPath2D;
  }
}

function decodeDrawCalls(dataUri) {
  return JSON.parse(Buffer.from(dataUri.split(',')[1], 'base64').toString());
}

test('hair options provide a broad set of valid illustrated styles', () => {
  const styles = Object.keys(avatarRenderer.hairStyles);
  assert.ok(styles.length >= 14);
  assert.ok(['braid', 'buns', 'fluffy', 'flatTop', 'longStraight'].every((style) => styles.includes(style)));
  for (const style of styles) {
    const { dataUri } = renderWithCanvas({ hair: style });
    assert.match(dataUri, /^data:image\/png;base64,/);
    assert.ok(decodeDrawCalls(dataUri).some((call) => call[2] === avatarRenderer.hairStyles[style].back));
  }
});

test('female and male starting appearances have editable features and subtle tilt', () => {
  assert.equal(avatarRenderer.appearanceOptions.female.length, 6);
  assert.equal(avatarRenderer.appearanceOptions.male.length, 6);
  const allOptions = [...avatarRenderer.appearanceOptions.female, ...avatarRenderer.appearanceOptions.male];
  assert.equal(new Set(allOptions.map(({ config }) => config.seed)).size, allOptions.length);
  for (const { config } of allOptions) {
    assert.ok(Object.hasOwn(avatarRenderer.hairStyles, config.hair));
    assert.ok(Object.hasOwn(avatarRenderer.faceShapes, config.faceShape));
    assert.ok(['happy', 'superHappy'].includes(config.mood));
    assert.ok(Math.abs(config.headTilt) > 0 && Math.abs(config.headTilt) <= 5);
    const { dataUri, calls } = renderWithCanvas(config);
    assert.match(dataUri, /^data:image\/png;base64,/);
    assert.ok(calls.some(([name, radians]) => name === 'rotate' && Math.abs(radians) > 0));
  }
});

test('hair, face shape, and accessories change the raster composition', () => {
  const base = { hair: 'plain', faceShape: 'soft', glasses: 'none', facialHairStyle: 'none' };
  const baseline = renderWithCanvas(base).dataUri;
  assert.notEqual(baseline, renderWithCanvas({ ...base, hair: 'longCurls' }).dataUri);
  assert.notEqual(baseline, renderWithCanvas({ ...base, faceShape: 'angular' }).dataUri);
  assert.notEqual(baseline, renderWithCanvas({ ...base, headTilt: 3 }).dataUri);
  assert.notEqual(
    baseline,
    renderWithCanvas({ ...base, facialHairStyle: 'beard', glasses: 'round' }).dataUri,
  );
  assert.notEqual(
    baseline,
    renderWithCanvas({ ...base, earrings: 'hoops', shirtColor: '2875d7' }).dataUri,
  );
});

test('custom avatar choices also render to PNG', () => {
  const { dataUri } = renderWithCanvas({
    background: '#f3c64f',
    skin: '#f8d9bd',
    hair: '#171717',
    style: 'curls',
    expression: 'smile',
  }, avatarRenderer.renderCustomPng);
  assert.match(dataUri, /^data:image\/png;base64,/);
});

test('invalid feature values and colors fall back to safe defaults', () => {
  const { dataUri } = renderWithCanvas({
    hair: '<script>',
    faceShape: 'invalid',
    hairColor: '";alert(1)//',
  });
  const calls = decodeDrawCalls(dataUri);
  assert.ok(calls.every((call) => !JSON.stringify(call).includes('<script>')));
  assert.ok(calls.some((call) => call[2] === avatarRenderer.hairStyles.plain.back));
});
