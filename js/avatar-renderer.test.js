const assert = require('node:assert/strict');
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

test('female and male starting appearances are front-facing and composable', () => {
  assert.equal(avatarRenderer.appearanceOptions.female.length, 6);
  assert.equal(avatarRenderer.appearanceOptions.male.length, 6);
  for (const appearance of [...avatarRenderer.appearanceOptions.female, ...avatarRenderer.appearanceOptions.male]) {
    const config = appearance.config;
    const svg = decodeURIComponent(avatarRenderer.renderSvg(config).split(',')[1]);
    assert.ok(Object.hasOwn(avatarRenderer.hairStyles, config.hair));
    assert.ok(Object.hasOwn(avatarRenderer.faceShapes, config.faceShape));
    assert.ok(['happy', 'superHappy'].includes(config.mood));
    assert.match(svg, /viewBox="0 0 100 100"/);
    assert.match(svg, /<ellipse cx="41" cy="50"/);
    assert.match(svg, /<ellipse cx="59" cy="50"/);
    assert.doesNotMatch(svg, /transform="rotate\(/);
  }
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

test('portraits use a flat, front-facing circular bust style', () => {
  const svg = decodeURIComponent(avatarRenderer.renderSvg({
    hair: 'braid',
    earrings: 'hoops',
    shirtColor: 'f1543f',
  }).split(',')[1]);
  assert.match(svg, /clipPath id="avatar"><circle cx="50" cy="50" r="50"/);
  assert.match(svg, /<path fill="#f1543f"/);
  assert.doesNotMatch(svg, /linearGradient|radialGradient|soft-shadow|transform="rotate\(/);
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
