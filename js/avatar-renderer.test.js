const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const avatarRenderer = require('./avatar-renderer');

test('hair options provide a broad set of valid illustrated styles', () => {
  const styles = Object.keys(avatarRenderer.hairStyles);
  assert.ok(styles.length >= 16);
  assert.ok(['braid', 'buns', 'fluffy', 'flatTop', 'longStraight', 'longWaves', 'softFringe'].every((style) => styles.includes(style)));
  for (const style of styles) {
    const svg = decodeURIComponent(avatarRenderer.renderSvg({ hair: style }).split(',')[1]);
    assert.match(svg, /<svg/);
    assert.ok(svg.includes(avatarRenderer.hairStyles[style].back));
  }
});

test('female and male starting appearances use generated portrait assets', () => {
  assert.equal(avatarRenderer.appearanceOptions.female.length, 6);
  assert.equal(avatarRenderer.appearanceOptions.male.length, 6);
  for (const appearance of [...avatarRenderer.appearanceOptions.female, ...avatarRenderer.appearanceOptions.male]) {
    const config = appearance.config;
    assert.ok(Object.hasOwn(avatarRenderer.hairStyles, config.hair));
    assert.ok(Object.hasOwn(avatarRenderer.faceShapes, config.faceShape));
    assert.ok(['happy', 'superHappy'].includes(config.mood));
    const portrait = avatarRenderer.getGeneratedPortraitSrc(config);
    assert.ok(fs.existsSync(path.resolve(__dirname, '..', portrait)));
  }
});

test('every generated feature selection maps to a complete portrait image', () => {
  const expectedCounts = { hair: 16, face: 12, mood: 8, extras: 12 };
  for (const [feature, options] of Object.entries(avatarRenderer.generatedFeatureOptions)) {
    assert.equal(options.length, expectedCounts[feature]);
    for (const option of options) {
      const portrait = avatarRenderer.getGeneratedPortraitSrc(option.config);
      assert.ok(fs.existsSync(path.resolve(__dirname, '..', portrait)));
      assert.equal(avatarRenderer.generatedPortraits[option.config.seed], portrait);
    }
  }
  assert.equal(avatarRenderer.getGeneratedPortraitSrc({ seed: 'legacy-seed', hair: 'braid' }),
    avatarRenderer.generatedPortraits[avatarRenderer.generatedFeatureOptions.hair.find((option) => option.value === 'braid').config.seed]);
});

test('legacy custom-avatar settings resolve to generated portraits', () => {
  for (const style of ['crop', 'bob', 'curls', 'waves', 'long']) {
    const portrait = avatarRenderer.getGeneratedCustomPortraitSrc({ style, expression: 'smile', glasses: 'none' });
    assert.ok(fs.existsSync(path.resolve(__dirname, '..', portrait)));
  }
  assert.equal(avatarRenderer.getGeneratedCustomPortraitSrc({ glasses: 'round' }), avatarRenderer.generatedPortraits['generated-extras-02']);
  assert.equal(avatarRenderer.getGeneratedCustomPortraitSrc({ expression: 'neutral' }), avatarRenderer.generatedPortraits['generated-mood-04']);
});

test('face details and moods are independently composable', () => {
  const base = { hair: 'plain', faceShape: 'soft', mood: 'happy' };
  assert.deepEqual(avatarRenderer.moods, ['happy', 'superHappy', 'neutral', 'wink']);
  assert.ok(avatarRenderer.eyeStyles.length >= 3);
  assert.ok(avatarRenderer.noseStyles.length >= 3);
  assert.notEqual(avatarRenderer.renderSvg(base), avatarRenderer.renderSvg({ ...base, eyeStyle: 'wide' }));
  assert.notEqual(avatarRenderer.renderSvg(base), avatarRenderer.renderSvg({ ...base, noseStyle: 'none' }));
  for (const mood of avatarRenderer.moods) {
    const svg = decodeURIComponent(avatarRenderer.renderSvg({ ...base, mood }).split(',')[1]);
    assert.doesNotMatch(svg, /\bundefined\b/);
  }
  assert.notEqual(avatarRenderer.renderSvg({ ...base, mood: 'happy' }), avatarRenderer.renderSvg({ ...base, mood: 'wink' }));
});

test('hair, face shape, and accessories change the composed avatar', () => {
  const base = { hair: 'plain', faceShape: 'soft', glasses: 'none', facialHairStyle: 'none' };
  assert.notEqual(
    avatarRenderer.renderSvg(base),
    avatarRenderer.renderSvg({ ...base, hair: 'longCurls' }),
  );
  assert.notEqual(
    avatarRenderer.renderSvg(base),
    avatarRenderer.renderSvg({ ...base, faceShape: 'angular' }),
  );
  assert.notEqual(
    avatarRenderer.renderSvg(base),
    avatarRenderer.renderSvg({ ...base, facialHairStyle: 'beard', glasses: 'round' }),
  );
  assert.notEqual(
    avatarRenderer.renderSvg(base),
    avatarRenderer.renderSvg({ ...base, earrings: 'hoops', shirtColor: '2875d7' }),
  );
});

test('portraits use a softly shaded, front-facing circular bust style', () => {
  const svg = decodeURIComponent(avatarRenderer.renderSvg({
    hair: 'braid',
    earrings: 'hoops',
    shirtColor: 'f1543f',
  }).split(',')[1]);
  assert.match(svg, /clipPath id="avatar"><circle cx="50" cy="50" r="50"/);
  assert.match(svg, /linearGradient id="skin"/);
  assert.match(svg, /linearGradient id="hair"/);
  assert.match(svg, /linearGradient id="shirt"/);
  assert.doesNotMatch(svg, /transform="rotate\(/);
  assert.match(svg, /<ellipse cx="76" cy="49"/);
});

test('invalid feature values and colors fall back to safe defaults', () => {
  const svg = decodeURIComponent(avatarRenderer.renderSvg({
    hair: '<script>',
    faceShape: 'invalid',
    hairColor: '";alert(1)//',
  }).split(',')[1]);
  assert.doesNotMatch(svg, /<script>|alert\(1\)/);
  assert.match(svg, /#171717/);
});

test('layer options map to normalized raster assets and validate saved indices', () => {
  const assetIndex = { face: 0, hair: 1, expression: 2, extras: 3 };
  for (const [layer, options] of Object.entries(avatarRenderer.layerOptions)) {
    if (layer === 'nose') continue;
    for (const option of options) {
      const config = { [`${layer}Layer`]: option.index };
      const asset = avatarRenderer.getLayerAssetPaths(config)[assetIndex[layer]];
      assert.ok(fs.existsSync(path.resolve(__dirname, '..', asset.split('?')[0])), asset);
    }
  }
  assert.deepEqual(avatarRenderer.getLayerSelections({
    hair: 'longStraight',
    mood: 'wink',
    skinColor: 'a96f54',
    glasses: 'round',
    noseStyle: 'none',
  }), {
    faceLayer: 4,
    hairLayer: 3,
    expressionLayer: 15,
    noseLayer: 2,
    extrasLayer: 3,
  });
  assert.deepEqual(avatarRenderer.getLayerSelections({
    faceLayer: 15,
    hairLayer: -1,
    expressionLayer: 3,
    noseLayer: 9,
    extrasLayer: 16,
    hair: 'braid',
  }), {
    faceLayer: 15,
    hairLayer: 9,
    expressionLayer: 3,
    noseLayer: 0,
    extrasLayer: 16,
  });
});

test('raster renderer draws a circular composite and returns a PNG data URI', async () => {
  const previousImage = global.Image;
  const previousDocument = global.document;
  const drawCalls = [];
  const drawDetails = [];
  const calls = [];
  let recoloredEarPixel;
  let unchangedHairPixel;
  class FakeImage {
    set src(value) {
      this.path = value;
      queueMicrotask(() => this.onload());
    }
  }
  class FakeContext {
    save() { calls.push('save'); }
    beginPath() { calls.push('beginPath'); }
    arc(...args) { calls.push(['arc', ...args]); }
    rect(...args) { calls.push(['rect', ...args]); }
    ellipse(...args) { calls.push(['ellipse', ...args]); }
    clip() { calls.push('clip'); }
    fillRect() { calls.push('fillRect'); }
    drawImage(image, ...args) {
      const source = image.path || 'canvas';
      drawCalls.push(source);
      drawDetails.push([source, ...args]);
    }
    translate(...args) { calls.push(['translate', ...args]); }
    scale(...args) { calls.push(['scale', ...args]); }
    getImageData(x, y, width, height) {
      const data = new Uint8ClampedArray(width * height * 4);
      if (width === 20 && height === 46) {
        for (let index = 0; index < data.length; index += 4) {
          data.set([220, 150, 110, 255], index);
        }
      } else if (width === 256 && height === 256) {
        const earIndex = (145 * width + 80) * 4;
        const hairIndex = (145 * width + 81) * 4;
        data.set([230, 150, 100, 255], earIndex);
        data.set([60, 30, 10, 255], hairIndex);
      }
      return { data };
    }
    putImageData(imageData) {
      recoloredEarPixel = Array.from(imageData.data.slice((145 * 256 + 80) * 4, (145 * 256 + 80) * 4 + 4));
      unchangedHairPixel = Array.from(imageData.data.slice((145 * 256 + 81) * 4, (145 * 256 + 81) * 4 + 4));
    }
    moveTo() {}
    quadraticCurveTo() {}
    stroke() {}
    fill() {}
    restore() { calls.push('restore'); }
  }
  global.Image = FakeImage;
  global.document = {
    createElement: (tag) => {
      assert.equal(tag, 'canvas');
      return {
        width: 0,
        height: 0,
        getContext: () => new FakeContext(),
        toDataURL: (type) => `data:${type};base64,avatar`,
      };
    },
  };
  try {
    const result = await avatarRenderer.renderRaster({
      backgroundColor: '2875d7',
      faceLayer: 2,
      hairLayer: 5,
      expressionLayer: 7,
      noseLayer: 1,
      extrasLayer: 11,
    });
    assert.equal(result, 'data:image/png;base64,avatar');
    const layerPaths = avatarRenderer.getLayerAssetPaths({
      faceLayer: 2,
      hairLayer: 5,
      expressionLayer: 7,
      extrasLayer: 11,
    });
    assert.deepEqual(drawCalls.slice(-4), [layerPaths[0], 'canvas', layerPaths[2], layerPaths[3]]);
    assert.ok(drawCalls.includes(layerPaths[1]));
    assert.ok(drawDetails.some(([source, x, y]) => source === layerPaths[0] && x === 4 && y === -6));
    assert.ok(drawDetails.some(([source, x, y]) => source === 'canvas' && x === -4 && y === 0));
    assert.ok(drawDetails.some(([source, x, y]) => source === layerPaths[2] && x === 14 && y === 0));
    assert.ok(drawDetails.some(([source, x, y, width, height]) => (
      source === layerPaths[3] && x === 28 && y === 18 && width === 200 && height === 200
    )));
    assert.ok(calls.some((call) => call[0] === 'arc'
      && call[1] === 128 && call[2] === 145 && call[3] === 2.2));
    assert.ok(calls.some((call) => call[0] === 'translate'
      && Math.abs(call[1] + 19.2) < 0.001 && call[2] === -12));
    assert.ok(calls.some((call) => call[0] === 'scale' && call[1] === 1.15 && call[2] === 1.15));
    assert.deepEqual(recoloredEarPixel, [220, 150, 110, 255]);
    assert.deepEqual(unchangedHairPixel, [60, 30, 10, 255]);
    assert.ok(calls.includes('clip'));
    assert.ok(calls.includes('restore'));

    const beardPaths = avatarRenderer.getLayerAssetPaths({
      faceLayer: 2,
      hairLayer: 5,
      expressionLayer: 7,
      extrasLayer: 16,
    });
    const beardDrawStart = drawCalls.length;
    await avatarRenderer.renderRaster({
      backgroundColor: '2875d7',
      faceLayer: 2,
      hairLayer: 5,
      expressionLayer: 7,
      noseLayer: 1,
      extrasLayer: 16,
    });
    assert.deepEqual(drawCalls.slice(beardDrawStart), [beardPaths[0], 'canvas', beardPaths[3], beardPaths[2]]);
    assert.ok(drawDetails.some(([source, x, y]) => source === beardPaths[0] && x === 4 && y === -6));
    assert.ok(drawDetails.some(([source, x, y]) => source === 'canvas' && x === -4 && y === 0));
    assert.ok(drawDetails.some(([source, x, y]) => source === beardPaths[2] && x === 14 && y === 0));
    assert.ok(calls.some((call) => call[0] === 'translate' && call[1] === 0 && call[2] === 25.6));
    assert.ok(calls.some((call) => call[0] === 'scale' && call[1] === 1 && call[2] === 0.75));
  } finally {
    global.Image = previousImage;
    global.document = previousDocument;
  }
});
