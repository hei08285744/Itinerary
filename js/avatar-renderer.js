const avatarRenderer = (() => {
  const hairStyles = {
    plain: {
      back: 'M20 50Q17 15 50 13Q83 15 80 50L76 82H24Z',
      front: 'M20 43Q22 13 50 16Q78 13 79 43Q68 39 61 27Q47 39 24 34Z',
    },
    wavy: {
      back: 'M19 48Q10 35 23 25Q20 11 38 16Q47 7 55 17Q71 9 75 24Q89 29 80 47L76 84H24Z',
      front: 'M19 42Q17 20 34 19Q43 10 52 18Q68 12 78 30L76 44Q67 38 62 29Q49 39 26 34Z',
    },
    shortCurls: {
      back: 'M22 44Q13 35 22 28Q19 17 31 16Q37 8 46 15Q55 7 62 16Q76 12 78 27Q88 34 78 46L75 70H25Z',
      front: 'M20 40Q16 22 29 20Q36 11 45 18Q55 10 63 19Q75 16 79 31L74 43Q66 37 61 28Q49 36 27 33Z',
    },
    parting: {
      back: 'M21 48Q15 16 49 14Q83 16 79 49L74 78H26Z',
      front: 'M20 42Q17 17 46 16Q54 16 58 20L54 25Q43 33 25 36L24 45Z M58 20Q76 22 79 42L75 46Q68 36 58 32Z',
    },
    braid: {
      back: 'M18 48Q11 20 38 14Q67 7 80 29Q88 41 80 51L78 89H22Z',
      front: 'M20 43Q16 18 43 15Q69 12 80 36L75 44Q67 35 60 27Q48 37 25 35Z',
      accents: [
        { x: 76, y: 49, rx: 8, ry: 7 },
        { x: 72, y: 58, rx: 8, ry: 7 },
        { x: 76, y: 67, rx: 8, ry: 7 },
        { x: 71, y: 76, rx: 8, ry: 7 },
        { x: 75, y: 84, rx: 7, ry: 7 },
      ],
    },
    spiky: {
      back: 'M23 45Q18 19 50 18Q82 19 77 48L73 68H27Z',
      front: 'M20 39L25 25L35 30L39 16L49 27L58 14L64 28L77 22L80 43Q66 35 57 33Q39 38 20 39Z',
    },
    roundBob: {
      back: 'M18 49Q13 15 50 14Q87 15 82 49L76 73Q50 86 24 73Z',
      front: 'M19 43Q17 17 48 16Q77 15 81 41Q68 39 61 28Q49 37 24 34Z',
    },
    longCurls: {
      back: 'M18 48Q9 35 22 26Q19 12 35 16Q44 7 51 17Q66 8 74 22Q88 26 80 44L78 91H22Z',
      front: 'M19 43Q16 20 32 19Q42 10 51 18Q66 10 79 28L77 44Q66 39 61 28Q47 39 25 35Z',
    },
    longStraight: {
      back: 'M18 48Q15 16 50 14Q85 16 82 48L78 97H22Z',
      front: 'M19 43Q17 17 48 15Q78 14 81 42Q68 39 61 26Q48 37 25 34Z',
    },
    buns: {
      back: 'M20 48Q14 20 50 18Q86 20 80 48L75 77H25Z',
      front: 'M21 41Q18 19 45 18Q73 17 79 39Q68 36 60 25Q47 35 25 33Z',
      accents: [
        { x: 24, y: 21, rx: 11, ry: 11 },
        { x: 76, y: 21, rx: 11, ry: 11 },
      ],
    },
    bangs: {
      back: 'M19 48Q14 15 50 14Q86 15 81 48L77 90H23Z',
      front: 'M20 42Q17 17 49 16Q80 17 79 42L75 47L70 36L65 47L60 36L55 47L50 36L45 47L40 36L35 46L30 35L24 45Z',
    },
    fluffy: {
      back: 'M22 48Q10 42 17 31Q10 20 25 17Q29 5 41 13Q50 3 58 13Q73 7 77 20Q91 26 81 38Q87 50 76 54L73 78H27Z',
      front: 'M20 42Q12 25 25 19Q31 8 41 16Q50 6 59 16Q73 10 79 27L76 43Q67 36 61 27Q47 36 25 34Z',
    },
    flatTop: {
      back: 'M22 43Q20 18 50 17Q80 18 78 45L74 68H26Z',
      front: 'M21 39L24 17Q50 12 76 18L79 40Q65 34 57 32Q39 36 21 39Z',
    },
    shaggy: {
      back: 'M20 48Q11 19 40 15Q65 7 78 28Q88 42 78 51L74 84H26Z',
      front: 'M19 43Q17 17 43 16Q68 12 80 36L74 44L66 33L60 43L53 31L45 40L38 30L29 43Z',
    },
  };
  const faceShapes = {
    soft: 'M27 39Q28 21 50 21Q72 21 73 39L70 64Q66 81 50 84Q34 81 30 64Z',
    round: 'M25 42Q25 21 50 21Q75 21 75 42L72 61Q68 81 50 83Q32 81 28 61Z',
    angular: 'M27 37Q30 20 50 21Q70 20 73 37L69 63Q63 80 50 84Q37 80 31 63Z',
    oval: 'M29 38Q30 20 50 20Q70 20 71 38L68 66Q64 82 50 84Q36 82 32 66Z',
  };
  const colors = {
    background: ['f9bd00', 'f1543f', '10a58b', '2875d7', '973bc8', 'e6426c'],
    skin: ['f8d9bd', 'eebd98', 'd89a73', 'a96f54'],
    hair: ['171717', '694433', 'c17d43', 'd6b85c', '77849b', 'a35454'],
    shirt: ['f1543f', '2875d7', '10a58b', 'f9bd00', '973bc8', 'e6426c'],
  };
  const appearanceOptions = {
    female: [
      { name: 'Long waves', config: { seed: 'female-coral-waves', hair: 'wavy', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f1543f', faceShape: 'soft', mood: 'happy', headTilt: -3, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Curly glasses', config: { seed: 'female-afro-glasses', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', headTilt: 4, facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Golden buns', config: { seed: 'female-golden-buns', hair: 'buns', hairColor: 'd6b85c', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: 'f9bd00', faceShape: 'soft', mood: 'happy', headTilt: -4, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Auburn braid', config: { seed: 'female-auburn-braid', hair: 'braid', hairColor: 'a35438', skinColor: 'eebd98', backgroundColor: '10aeb2', shirtColor: 'f8d9bd', faceShape: 'oval', mood: 'happy', headTilt: 3, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Long dark hair', config: { seed: 'female-long-dark', hair: 'longStraight', hairColor: '3b241d', skinColor: 'd89a73', backgroundColor: '7c9e78', shirtColor: 'f8d9bd', faceShape: 'soft', mood: 'happy', headTilt: -2, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Copper bob', config: { seed: 'female-copper-bob', hair: 'roundBob', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f9bd00', faceShape: 'round', mood: 'happy', headTilt: 5, facialHairStyle: 'none', glasses: 'none', earrings: 'studs' } },
    ],
    male: [
      { name: 'Dark crop', config: { seed: 'male-dark-crop', hair: 'plain', hairColor: '171717', skinColor: 'eebd98', backgroundColor: 'f9bd00', shirtColor: '2875d7', faceShape: 'angular', mood: 'happy', headTilt: 3, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Sandy side part', config: { seed: 'male-sandy-part', hair: 'parting', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: '973bc8', shirtColor: 'f1543f', faceShape: 'oval', mood: 'happy', headTilt: -4, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Copper curls', config: { seed: 'male-copper-curls', hair: 'shortCurls', hairColor: 'a35438', skinColor: 'd89a73', backgroundColor: '2875d7', shirtColor: '7c9e78', faceShape: 'soft', mood: 'happy', headTilt: 2, facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Natural curls', config: { seed: 'male-natural-curls', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', headTilt: -3, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Soft fringe', config: { seed: 'male-soft-fringe', hair: 'shaggy', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', headTilt: 4, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Silver waves', config: { seed: 'male-silver-waves', hair: 'wavy', hairColor: '77849b', skinColor: 'eebd98', backgroundColor: '10aeb2', shirtColor: '171717', faceShape: 'round', mood: 'happy', headTilt: -2, facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
    ],
  };

  const pathCache = new Map();
  const getPath = (path) => {
    if (!pathCache.has(path)) pathCache.set(path, new Path2D(path));
    return pathCache.get(path);
  };
  const normalizedColor = (value, fallback) => {
    const color = typeof value === 'string' ? value.replace(/^#/, '') : '';
    return /^[a-f\d]{6}$/i.test(color) ? `#${color.toLowerCase()}` : `#${fallback}`;
  };

  function renderPng(config = {}) {
    const hair = hairStyles[config.hair] ? config.hair : 'plain';
    const faceShape = faceShapes[config.faceShape] ? config.faceShape : 'soft';
    const hairColor = normalizedColor(config.hairColor, colors.hair[0]);
    const skinColor = normalizedColor(config.skinColor, colors.skin[0]);
    const backgroundColor = normalizedColor(config.backgroundColor, colors.background[0]);
    const shirtColor = normalizedColor(config.shirtColor, colors.shirt[0]);
    const mood = ['neutral', 'superHappy', 'happy', 'angry', 'sad', 'hopeful', 'confused'].includes(config.mood)
      ? config.mood
      : 'happy';
    const glasses = ['none', 'round', 'square'].includes(config.glasses) ? config.glasses : 'none';
    const earrings = ['none', 'studs', 'hoops'].includes(config.earrings) ? config.earrings : 'none';
    const facialHairStyle = ['none', 'stubble', 'mustache', 'beard'].includes(config.facialHairStyle)
      ? config.facialHairStyle
      : Number(config.facialHairProbability) > 0 ? 'beard' : 'none';
    const face = faceShapes[faceShape];
    const hairStyle = hairStyles[hair];
    const headTilt = Number.isFinite(Number(config.headTilt)) && Math.abs(Number(config.headTilt)) <= 6
      ? Number(config.headTilt)
      : 0;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable');
    context.scale(2.56, 2.56);
    context.save();
    context.beginPath();
    context.arc(50, 50, 50, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, 100, 100);
    context.fillStyle = shirtColor;
    context.fill(getPath('M5 104Q8 82 27 77L40 74Q50 84 60 74L73 77Q92 82 95 104Z'));

    context.save();
    context.translate(50, 54);
    context.rotate((headTilt * Math.PI) / 180);
    context.translate(-50, -54);
    context.fillStyle = skinColor;
    context.fill(getPath('M40 63H60V83Q50 89 40 83Z'));
    context.fillStyle = hairColor;
    context.fill(getPath(hairStyle.back));
    context.fillStyle = skinColor;
    context.beginPath();
    context.ellipse(27, 54, 5, 8, 0, 0, Math.PI * 2);
    context.ellipse(73, 54, 5, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = skinColor;
    context.fill(getPath(face));

    if (earrings === 'hoops' || earrings === 'studs') {
      context.strokeStyle = '#f4c84a';
      context.fillStyle = '#f4c84a';
      context.lineWidth = earrings === 'hoops' ? 2 : 0;
      context.beginPath();
      context.arc(27, 63, earrings === 'hoops' ? 4.3 : 2.4, 0, Math.PI * 2);
      context.arc(73, 63, earrings === 'hoops' ? 4.3 : 2.4, 0, Math.PI * 2);
      if (earrings === 'hoops') context.stroke();
      else context.fill();
    }

    if (facialHairStyle !== 'none') {
      const facialHairPaths = {
        stubble: 'M34 68Q39 78 50 79Q61 78 66 68L63 76Q50 84 37 76Z',
        mustache: 'M39 62Q44 59 49 64Q51 64 53 64Q58 59 63 62Q61 70 53 69L50 67L47 69Q40 70 39 62Z',
        beard: 'M33 62Q38 70 43 70Q50 75 57 70Q63 69 67 62L64 76Q58 84 50 84Q41 83 36 76Z',
      };
      context.fillStyle = '#39231f';
      context.globalAlpha = facialHairStyle === 'stubble' ? 0.34 : 1;
      context.fill(getPath(facialHairPaths[facialHairStyle]));
      context.globalAlpha = 1;
    }

    context.fillStyle = '#e9877d';
    context.globalAlpha = 0.18;
    context.beginPath();
    context.ellipse(38, 60, 4, 2.3, 0, 0, Math.PI * 2);
    context.ellipse(62, 60, 4, 2.3, 0, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;

    context.fillStyle = '#241c1a';
    context.beginPath();
    context.ellipse(41, 50, 2.3, 3.1, 0, 0, Math.PI * 2);
    context.ellipse(59, 50, 2.3, 3.1, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#241c1a';
    context.lineWidth = mood === 'angry' ? 2 : 1.7;
    context.lineCap = 'round';
    context.beginPath();
    if (mood === 'angry') {
      context.moveTo(36, 46);
      context.lineTo(43, 48);
      context.moveTo(57, 48);
      context.lineTo(64, 46);
    } else if (mood === 'sad') {
      context.moveTo(37, 47);
      context.quadraticCurveTo(40, 44, 43, 47);
      context.moveTo(57, 47);
      context.quadraticCurveTo(60, 44, 63, 47);
    }
    context.stroke();

    context.strokeStyle = '#9d6652';
    context.lineWidth = 1.4;
    context.beginPath();
    context.moveTo(49, 53);
    context.quadraticCurveTo(47, 57, 50, 59);
    context.stroke();

    if (mood === 'superHappy') {
      context.fillStyle = '#783a39';
      context.fill(getPath('M41 62Q50 76 59 62L57 69Q50 74 43 69Z'));
    } else {
      context.strokeStyle = '#783a39';
      context.lineWidth = 2.8;
      context.beginPath();
      if (mood === 'neutral') {
        context.moveTo(44, 67);
        context.lineTo(56, 67);
      } else if (mood === 'sad') {
        context.moveTo(43, 70);
        context.quadraticCurveTo(50, 63, 57, 70);
      } else if (mood === 'angry') {
        context.moveTo(43, 67);
        context.quadraticCurveTo(50, 63, 57, 67);
      } else if (mood === 'confused') {
        context.moveTo(44, 67);
        context.quadraticCurveTo(50, 63, 56, 67);
      } else {
        context.moveTo(43, 64);
        context.quadraticCurveTo(50, 71, 57, 64);
      }
      context.stroke();
    }

    if (glasses !== 'none') {
      context.strokeStyle = '#241c1a';
      context.lineWidth = 2.5;
      context.beginPath();
      if (glasses === 'round') {
        context.ellipse(41, 50, 8, 8, 0, 0, Math.PI * 2);
        context.ellipse(59, 50, 8, 8, 0, 0, Math.PI * 2);
      } else {
        context.rect(33, 43, 16, 14);
        context.rect(51, 43, 16, 14);
      }
      context.moveTo(49, 50);
      context.lineTo(51, 50);
      context.stroke();
    }

    context.fillStyle = hairColor;
    context.fill(getPath(hairStyle.front));
    if (hairStyle.accents) {
      context.beginPath();
      hairStyle.accents.forEach(({ x, y, rx, ry }) => {
        context.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      });
      context.fill();
    }
    context.restore();
    context.restore();
    return canvas.toDataURL('image/png');
  }

  function renderCustomPng(config = {}) {
    const customHairStyles = { curls: 'fluffy', bob: 'roundBob', waves: 'wavy', crop: 'plain', long: 'longCurls' };
    const customMoods = { smile: 'happy', neutral: 'neutral', grin: 'superHappy' };
    const toHex = (value, fallback) => (
      typeof value === 'string' && /^#[a-f\d]{6}$/i.test(value) ? value.slice(1) : fallback
    );
    return renderPng({
      seed: 'custom-avatar',
      backgroundColor: toHex(config.background, colors.background[0]),
      hair: customHairStyles[config.style] || 'fluffy',
      hairColor: toHex(config.hair, colors.hair[0]),
      skinColor: toHex(config.skin, colors.skin[0]),
      shirtColor: colors.shirt[0],
      mood: customMoods[config.expression] || 'happy',
      faceShape: 'soft',
      glasses: ['none', 'round', 'square'].includes(config.glasses) ? config.glasses : 'none',
      facialHairStyle: 'none',
    });
  }

  return { appearanceOptions, colors, faceShapes, hairStyles, renderCustomPng, renderPng };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = avatarRenderer;
if (typeof window !== 'undefined') window.avatarRenderer = avatarRenderer;
