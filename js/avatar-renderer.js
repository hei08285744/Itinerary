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
    longWaves: {
      back: 'M18 47Q11 35 20 25Q16 12 34 15Q44 5 54 16Q69 8 77 24Q89 31 81 49L78 95Q70 89 68 80L72 97H28L32 80L22 95Z',
      front: 'M19 43Q16 18 42 15Q68 11 80 35Q72 38 65 29Q53 40 40 32Q32 40 22 45Z',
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
      accents: '<ellipse cx="76" cy="49" rx="8" ry="7"/><ellipse cx="72" cy="58" rx="8" ry="7"/><ellipse cx="76" cy="67" rx="8" ry="7"/><ellipse cx="71" cy="76" rx="8" ry="7"/><ellipse cx="75" cy="84" rx="7" ry="7"/>',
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
      accents: '<circle cx="24" cy="21" r="11"/><circle cx="76" cy="21" r="11"/>',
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
    softFringe: {
      back: 'M20 48Q14 19 42 14Q69 10 80 33Q86 46 77 55L74 72H26Z',
      front: 'M19 43Q16 18 43 15Q67 12 80 34Q70 39 63 31Q53 39 42 32Q32 41 22 45Z',
    },
  };
  const faceShapes = {
    soft: 'M27 39Q28 21 50 21Q72 21 73 39L70 64Q66 81 50 84Q34 81 30 64Z',
    round: 'M25 42Q25 21 50 21Q75 21 75 42L72 61Q68 81 50 83Q32 81 28 61Z',
    angular: 'M27 37Q30 20 50 21Q70 20 73 37L69 63Q63 80 50 84Q37 80 31 63Z',
    oval: 'M29 38Q30 20 50 20Q70 20 71 38L68 66Q64 82 50 84Q36 82 32 66Z',
  };
  const moods = ['happy', 'superHappy', 'neutral', 'wink'];
  const eyeStyles = ['dot', 'soft', 'wide'];
  const noseStyles = ['tiny', 'dot', 'none'];
  const colors = {
    background: ['f9bd00', 'f1543f', '10a58b', '2875d7', '973bc8', 'e6426c'],
    skin: ['f8d9bd', 'eebd98', 'd89a73', 'a96f54'],
    hair: ['171717', '694433', 'c17d43', 'd6b85c', '77849b', 'a35454'],
    shirt: ['f1543f', '2875d7', '10a58b', 'f9bd00', '973bc8', 'e6426c'],
  };
  const appearanceOptions = {
    female: [
      { name: 'Long waves', config: { seed: 'female-coral-waves', hair: 'longWaves', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f1543f', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Curly glasses', config: { seed: 'female-afro-glasses', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Golden buns', config: { seed: 'female-golden-buns', hair: 'buns', hairColor: 'd6b85c', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: 'f9bd00', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Auburn braid', config: { seed: 'female-auburn-braid', hair: 'braid', hairColor: 'a35438', skinColor: 'eebd98', backgroundColor: '10aeb2', shirtColor: 'f8d9bd', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Long dark hair', config: { seed: 'female-long-dark', hair: 'longStraight', hairColor: '3b241d', skinColor: 'd89a73', backgroundColor: '7c9e78', shirtColor: 'f8d9bd', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Copper bob', config: { seed: 'female-copper-bob', hair: 'roundBob', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f9bd00', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'studs' } },
    ],
    male: [
      { name: 'Dark crop', config: { seed: 'male-dark-crop', hair: 'plain', hairColor: '171717', skinColor: 'eebd98', backgroundColor: 'f9bd00', shirtColor: '2875d7', faceShape: 'angular', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Sandy side part', config: { seed: 'male-sandy-part', hair: 'parting', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: '973bc8', shirtColor: 'f1543f', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Copper curls', config: { seed: 'male-copper-curls', hair: 'shortCurls', hairColor: 'a35438', skinColor: 'd89a73', backgroundColor: '2875d7', shirtColor: '7c9e78', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Natural curls', config: { seed: 'male-natural-curls', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Soft fringe', config: { seed: 'male-soft-fringe', hair: 'softFringe', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Silver waves', config: { seed: 'male-silver-waves', hair: 'wavy', hairColor: '77849b', skinColor: 'eebd98', backgroundColor: '10aeb2', shirtColor: '171717', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
    ],
  };
  const generatedPortraits = {};
  const appearanceAssetIndexes = {
    female: [1, 2, 3, 4, 5, 6],
    male: [1, 2, 3, 4, 5, 6],
  };
  Object.entries(appearanceOptions).forEach(([presentation, appearances]) => {
    appearances.forEach((appearance, index) => {
      generatedPortraits[appearance.config.seed] = `assets/avatar-presets/appearance-${presentation}-${appearanceAssetIndexes[presentation][index]}.png`;
    });
  });
  [
    ['hair', 16],
    ['face', 12],
    ['mood', 8],
    ['extras', 12],
  ].forEach(([category, count]) => {
    for (let index = 1; index <= count; index += 1) {
      const key = `generated-${category}-${String(index).padStart(2, '0')}`;
      generatedPortraits[key] = `assets/avatar-presets/${category}-${String(index).padStart(2, '0')}.png`;
    }
  });
  const makeGeneratedOption = (name, seed, config) => ({
    name,
    config: { ...config, seed },
  });
  const layerOptions = {
    face: Array.from({ length: 16 }, (_, index) => ({ index, name: `Skin tone ${index + 1}` })),
    hair: [
      'Long waves', 'Side-part crop', 'Golden bob', 'Center part', 'Copper waves', 'Rounded afro',
      'Top bun', 'Twin buns', 'Shoulder waves', 'Braided pigtails', 'Curly waves', 'Spiky crop',
      'Curly bob', 'Headband bob', 'Golden waves', 'Top-knot bun',
    ].map((name, index) => ({ index, name })),
    expression: [
      'Soft smile', 'Open smile', 'Closed-eye smile', 'Laughing',
      'Surprised', 'Worried', 'Sad', 'Relaxed smile',
      'Joyful', 'Gentle smile', 'Playful', 'Wink',
      'Kiss', 'Pucker', 'Calm smile', 'Eyes-closed laugh',
    ].map((name, index) => ({ index, name })),
    nose: [
      { index: 0, name: 'Natural' },
      { index: 1, name: 'Button' },
      { index: 2, name: 'No nose' },
    ],
    extras: [
      { index: 0, name: 'None' },
      { index: 1, name: 'Black frames' },
      { index: 2, name: 'Heart frames' },
      { index: 3, name: 'Round frames' },
      { index: 4, name: 'Oversized frames' },
      { index: 5, name: 'Freckles' },
      { index: 6, name: 'Soft freckles' },
      { index: 7, name: 'Cheek dots' },
      { index: 8, name: 'Freckles' },
      { index: 9, name: 'Gold studs' },
      { index: 10, name: 'Pearl studs' },
      { index: 11, name: 'Gold hoops' },
      { index: 12, name: 'Flower earrings' },
      { index: 13, name: 'Hair clips' },
      { index: 14, name: 'Dotted headband' },
      { index: 15, name: 'Gold headband' },
      { index: 16, name: 'Facial hair' },
    ],
  };
  const layerCounts = {
    face: layerOptions.face.length,
    hair: layerOptions.hair.length,
    expression: layerOptions.expression.length,
    nose: layerOptions.nose.length,
    extras: layerOptions.extras.length,
  };
  const legacyLayerIndexes = {
    hair: {
      plain: 1, wavy: 10, longWaves: 0, shortCurls: 4, parting: 1, braid: 9,
      spiky: 11, roundBob: 2, longCurls: 4, longStraight: 3, buns: 7,
      bangs: 13, fluffy: 5, flatTop: 11, shaggy: 12, softFringe: 13,
    },
    face: { f8d9bd: 0, eebd98: 1, d89a73: 6, a96f54: 4 },
    expression: { happy: 0, superHappy: 1, neutral: 4, wink: 15, angry: 2, sad: 3, hopeful: 0, confused: 9 },
  };
  const imageCache = new Map();
  const faceToneCache = new Map();
  const hairVariantCache = new Map();
  const avatarSize = 256;
  const layerAssetVersion = '20261207-2';
  const portraitScale = 1.15;
  const portraitOffsetX = avatarSize * (1 - portraitScale) / 2;
  const portraitOffsetY = -12;
  // Each sprite sheet has its own drift correction; keep these offsets independent.
  const faceXOffsets = [-11, -2, 4, 7];
  const faceYOffsets = [-6, -2, 0, 6];
  const hairXOffsets = [-9, -2, 4, 8, -9, -4, 5, 8, 4, 0, 6, 7, -11, -1, 4, 4];
  const expressionLayerOffsets = [
    [-17, -23], [-7, -25], [3, -24], [15, -23],
    [-17, -4], [-5, 0], [4, -1], [14, 0],
    [-18, 8], [-7, 10], [3, 7], [14, 12],
    [-18, 22], [-8, 24], [2, 22], [13, 22],
  ];

  function getLayerSelections(config = {}) {
    const indexOrFallback = (key, fallback) => (
      Number.isInteger(config[`${key}Layer`])
        && config[`${key}Layer`] >= 0
        && config[`${key}Layer`] < layerCounts[key]
        ? config[`${key}Layer`]
        : fallback
    );
    const faceFallback = legacyLayerIndexes.face[String(config.skinColor || '').toLowerCase()] ?? 0;
    const hairFallback = legacyLayerIndexes.hair[config.hair] ?? 0;
    const expressionFallback = legacyLayerIndexes.expression[config.mood] ?? 0;
    let extrasFallback = 0;
    if (['stubble', 'mustache', 'beard'].includes(config.facialHairStyle)) extrasFallback = 16;
    else if (config.earrings === 'hoops') extrasFallback = 11;
    else if (config.earrings === 'studs') extrasFallback = 9;
    else if (config.glasses === 'round') extrasFallback = 3;
    else if (config.glasses === 'square') extrasFallback = 1;
    const noseFallback = config.noseStyle === 'none' ? 2 : config.noseStyle === 'dot' ? 1 : 0;
    return {
      faceLayer: indexOrFallback('face', faceFallback),
      hairLayer: indexOrFallback('hair', hairFallback),
      expressionLayer: indexOrFallback('expression', expressionFallback),
      noseLayer: indexOrFallback('nose', noseFallback),
      extrasLayer: indexOrFallback('extras', extrasFallback),
    };
  }

  function getLayerAssetPaths(config = {}) {
    const layers = getLayerSelections(config);
    return [
      `assets/avatar-layers/face-${String(layers.faceLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers/hair-${String(layers.hairLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers/expression-${String(layers.expressionLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers/extras-${String(layers.extrasLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
    ];
  }

  function loadLayerImage(src) {
    if (!imageCache.has(src)) {
      const request = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`Unable to load avatar layer: ${src}`));
        image.src = src;
      }).catch((error) => {
        imageCache.delete(src);
        throw error;
      });
      imageCache.set(src, request);
    }
    return imageCache.get(src);
  }

  function drawNose(context, index) {
    if (index === 2) return;
    context.strokeStyle = '#8e5e4d';
    context.fillStyle = '#8e5e4d';
    if (index === 1) {
      context.beginPath();
      context.arc(128, 145, 2.2, 0, Math.PI * 2);
      context.fill();
      return;
    }
    context.beginPath();
    context.moveTo(128, 138);
    context.quadraticCurveTo(124, 146, 129, 150);
    context.lineWidth = 1.8;
    context.lineCap = 'round';
    context.stroke();
  }

  function drawExtraLayer(context, image, index) {
    if (index >= 1 && index <= 4) {
      context.drawImage(image, 36, 20, 184, 184);
      return;
    }
    if (index >= 5 && index <= 8) {
      context.drawImage(image, 0, -8, avatarSize, avatarSize);
      return;
    }
    if (index >= 9 && index <= 12) {
      context.drawImage(image, 28, 18, 200, 200);
      return;
    }
    context.drawImage(image, 0, 0, avatarSize, avatarSize);
  }

  function getFaceTone(faceImage, faceLayer) {
    if (!faceToneCache.has(faceLayer)) {
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = avatarSize;
      sampleCanvas.height = avatarSize;
      const sampleContext = sampleCanvas.getContext('2d');
      if (!sampleContext) throw new Error('Canvas 2D context is unavailable for avatar skin sampling.');
      sampleContext.drawImage(faceImage, 0, 0, avatarSize, avatarSize);
      const pixels = sampleContext.getImageData(118, 72, 20, 46).data;
      const total = [0, 0, 0];
      let count = 0;
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index + 3] < 128) continue;
        total[0] += pixels[index];
        total[1] += pixels[index + 1];
        total[2] += pixels[index + 2];
        count += 1;
      }
      if (!count) throw new Error(`Unable to sample skin tone for face layer ${faceLayer}.`);
      faceToneCache.set(faceLayer, total.map((channel) => Math.round(channel / count)));
    }
    return faceToneCache.get(faceLayer);
  }

  function getHairLayerForFace(hairImage, faceImage, faceLayer, hairLayer) {
    const cacheKey = `${faceLayer}:${hairLayer}`;
    if (hairVariantCache.has(cacheKey)) return hairVariantCache.get(cacheKey);

    const canvas = document.createElement('canvas');
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable for avatar hair rendering.');
    context.drawImage(hairImage, 0, 0, avatarSize, avatarSize);
    const imageData = context.getImageData(0, 0, avatarSize, avatarSize);
    const tone = getFaceTone(faceImage, faceLayer);
    const earRegions = [
      { centerX: 80, centerY: 145, radiusX: 20, radiusY: 22 },
      { centerX: 192, centerY: 142, radiusX: 20, radiusY: 22 },
    ];

    // Generated hair sprites include skin-colored ears that need to match the selected face.
    earRegions.forEach(({ centerX, centerY, radiusX, radiusY }) => {
      const startX = Math.max(0, centerX - radiusX);
      const endX = Math.min(avatarSize - 1, centerX + radiusX);
      const startY = Math.max(0, centerY - radiusY);
      const endY = Math.min(avatarSize - 1, centerY + radiusY);
      for (let y = startY; y <= endY; y += 1) {
        for (let x = startX; x <= endX; x += 1) {
          const dx = (x - centerX) / radiusX;
          const dy = (y - centerY) / radiusY;
          if (dx * dx + dy * dy > 1) continue;
          const pixelIndex = (y * avatarSize + x) * 4;
          const [red, green, blue, alpha] = imageData.data.slice(pixelIndex, pixelIndex + 4);
          if (alpha < 128 || red < 165 || green < 85 || blue < 35
            || red - green < 15 || green - blue < 18 || red - blue > 165) continue;
          imageData.data[pixelIndex] = tone[0];
          imageData.data[pixelIndex + 1] = tone[1];
          imageData.data[pixelIndex + 2] = tone[2];
        }
      }
    });
    context.putImageData(imageData, 0, 0);
    if (hairVariantCache.size >= 32) hairVariantCache.delete(hairVariantCache.keys().next().value);
    hairVariantCache.set(cacheKey, canvas);
    return canvas;
  }

  async function renderRaster(config = {}) {
    const layers = getLayerSelections(config);
    const images = await Promise.all(getLayerAssetPaths(layers).map(loadLayerImage));
    const canvas = document.createElement('canvas');
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable for avatar rendering.');
    const backgroundColor = /^[a-f\d]{6}$/i.test(config.backgroundColor)
      ? `#${config.backgroundColor}`
      : '#f9bd00';
    context.save();
    context.beginPath();
    context.arc(avatarSize / 2, avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, avatarSize, avatarSize);
    context.translate(portraitOffsetX, portraitOffsetY);
    context.scale(portraitScale, portraitScale);
    const faceX = faceXOffsets[layers.faceLayer % 4];
    const faceY = faceYOffsets[Math.floor(layers.faceLayer / 4)];
    context.drawImage(images[0], faceX, faceY, avatarSize, avatarSize);
    context.drawImage(
      getHairLayerForFace(images[1], images[0], layers.faceLayer, layers.hairLayer),
      hairXOffsets[layers.hairLayer], 0, avatarSize, avatarSize,
    );
    const hasFacialHair = layers.extrasLayer === 16;
    if (hasFacialHair) {
      // The generated beard extends onto the shirt, so compress it around the lower face.
      context.save();
      context.translate(0, avatarSize * 0.1);
      context.scale(1, 0.75);
      context.drawImage(images[3], 0, 0, avatarSize, avatarSize);
      context.restore();
    }
    const [expressionX, expressionY] = expressionLayerOffsets[layers.expressionLayer];
    context.drawImage(images[2], expressionX, expressionY, avatarSize, avatarSize);
    drawNose(context, layers.noseLayer);
    if (!hasFacialHair) drawExtraLayer(context, images[3], layers.extrasLayer);
    context.restore();
    return canvas.toDataURL('image/png');
  }

  const generatedFeatureOptions = {
    hair: [
      ['Short crop', 'plain', appearanceOptions.male[0].config],
      ['Wavy bob', 'roundBob', appearanceOptions.female[5].config],
      ['Rounded bob', 'roundBob', appearanceOptions.female[5].config],
      ['Spiky', 'spiky', appearanceOptions.male[0].config],
      ['Short curls', 'shortCurls', appearanceOptions.male[2].config],
      ['Defined curls', 'longCurls', appearanceOptions.male[2].config],
      ['Natural curls', 'fluffy', appearanceOptions.male[3].config],
      ['Loose curls', 'longCurls', appearanceOptions.female[0].config],
      ['Fringe bob', 'bangs', appearanceOptions.female[5].config],
      ['Long straight', 'longStraight', appearanceOptions.female[4].config],
      ['Long waves', 'longWaves', appearanceOptions.female[0].config],
      ['Long curls', 'longCurls', appearanceOptions.female[1].config],
      ['Double buns', 'buns', appearanceOptions.female[2].config],
      ['Side braid', 'braid', appearanceOptions.female[3].config],
      ['Shaggy', 'shaggy', appearanceOptions.male[4].config],
      ['Silver waves', 'wavy', appearanceOptions.male[5].config],
    ].map(([name, value, base], index) => ({
      ...makeGeneratedOption(
        name,
        `generated-hair-${String(index + 1).padStart(2, '0')}`,
        { ...base, hair: value },
      ),
      value,
    })),
    face: [
      'Fair skin', 'Warm skin', 'Light skin', 'Golden skin',
      'Deep skin', 'Soft features', 'Neutral skin', 'Rich skin',
      'Olive skin', 'Warm tone', 'Medium tone', 'Light tone',
    ].map((name, index) => makeGeneratedOption(name, `generated-face-${String(index + 1).padStart(2, '0')}`, {
      ...appearanceOptions.male[0].config,
      faceShape: Object.keys(faceShapes)[index % Object.keys(faceShapes).length],
      skinColor: colors.skin[index % colors.skin.length],
    })),
    mood: [
      ['Smile', 'happy'],
      ['Open smile', 'superHappy'],
      ['Big grin', 'superHappy'],
      ['Calm', 'neutral'],
      ['Soft smile', 'happy'],
      ['Bright smile', 'happy'],
      ['Surprised', 'superHappy'],
      ['Wink', 'wink'],
    ].map(([name, value], index) => ({
      ...makeGeneratedOption(
        name,
        `generated-mood-${String(index + 1).padStart(2, '0')}`,
        { ...appearanceOptions.female[0].config, mood: value },
      ),
      value,
    })),
    extras: [
      ['No glasses', 'none', 'none', 'none'],
      ['Round glasses', 'round', 'none', 'none'],
      ['Square glasses', 'square', 'none', 'none'],
      ['Slim frames', 'round', 'none', 'none'],
      ['Stud earrings', 'none', 'none', 'studs'],
      ['Gold hoops', 'none', 'none', 'hoops'],
      ['Minimal studs', 'none', 'none', 'studs'],
      ['Freckles', 'none', 'none', 'none'],
      ['Hair clip', 'none', 'none', 'none'],
      ['Headband', 'none', 'none', 'none'],
      ['Mustache', 'none', 'mustache', 'none'],
      ['Full beard', 'none', 'beard', 'none'],
    ].map(([name, glasses, facialHairStyle, earrings], index) => makeGeneratedOption(
      name,
      `generated-extras-${String(index + 1).padStart(2, '0')}`,
      { ...appearanceOptions.male[0].config, glasses, facialHairStyle, earrings },
    )),
  };
  function getGeneratedPortraitSrc(config = {}) {
    const direct = generatedPortraits[config.seed];
    if (direct) return direct;
    const matchingHair = generatedFeatureOptions.hair.find((option) => option.value === config.hair);
    return generatedPortraits[matchingHair?.config.seed] || generatedPortraits[appearanceOptions.male[0].config.seed];
  }
  function getGeneratedCustomPortraitSrc(config = {}) {
    if (config.glasses === 'round') return generatedPortraits['generated-extras-02'];
    if (config.glasses === 'square') return generatedPortraits['generated-extras-03'];
    if (config.expression === 'neutral') return generatedPortraits['generated-mood-04'];
    if (config.expression === 'grin') return generatedPortraits['generated-mood-03'];
    const hairSeeds = {
      crop: 'generated-hair-01',
      bob: 'generated-hair-02',
      curls: 'generated-hair-07',
      waves: 'generated-hair-11',
      long: 'generated-hair-10',
    };
    return generatedPortraits[hairSeeds[config.style]] || generatedPortraits['generated-hair-01'];
  }
  const adjustHex = (value, amount) => {
    const channel = (offset) => {
      const current = Number.parseInt(value.slice(offset, offset + 2), 16);
      const target = amount > 0 ? 255 : 0;
      return Math.round(current + (target - current) * Math.abs(amount)).toString(16).padStart(2, '0');
    };
    return `${channel(0)}${channel(2)}${channel(4)}`;
  };

  function renderSvg(config = {}) {
    const hair = hairStyles[config.hair] ? config.hair : 'plain';
    const faceShape = faceShapes[config.faceShape] ? config.faceShape : 'soft';
    const hairColor = /^[a-f\d]{6}$/i.test(config.hairColor) ? config.hairColor.toLowerCase() : colors.hair[0];
    const skinColor = /^[a-f\d]{6}$/i.test(config.skinColor) ? config.skinColor.toLowerCase() : colors.skin[0];
    const backgroundColor = /^[a-f\d]{6}$/i.test(config.backgroundColor) ? config.backgroundColor.toLowerCase() : colors.background[0];
    const shirtColor = /^[a-f\d]{6}$/i.test(config.shirtColor) ? config.shirtColor.toLowerCase() : colors.shirt[0];
    const mood = ['neutral', 'superHappy', 'happy', 'wink', 'angry', 'sad', 'hopeful', 'confused'].includes(config.mood)
      ? config.mood
      : 'happy';
    const eyeStyle = eyeStyles.includes(config.eyeStyle) ? config.eyeStyle : 'dot';
    const noseStyle = noseStyles.includes(config.noseStyle) ? config.noseStyle : 'tiny';
    const glasses = ['none', 'round', 'square'].includes(config.glasses) ? config.glasses : 'none';
    const earrings = ['none', 'studs', 'hoops'].includes(config.earrings) ? config.earrings : 'none';
    const facialHairStyle = ['none', 'stubble', 'mustache', 'beard'].includes(config.facialHairStyle)
      ? config.facialHairStyle
      : Number(config.facialHairProbability) > 0 ? 'beard' : 'none';
    const face = faceShapes[faceShape];
    const hairStyle = hairStyles[hair];
    const hairHighlight = adjustHex(hairColor, 0.3);
    const skinHighlight = adjustHex(skinColor, 0.16);
    const skinShade = adjustHex(skinColor, -0.1);
    const shirtHighlight = adjustHex(shirtColor, 0.14);
    const shirtShade = adjustHex(shirtColor, -0.1);
    const backgroundHighlight = adjustHex(backgroundColor, 0.08);
    const mouth = {
      neutral: '<path d="M44 67H56" fill="none" stroke="#241c1a" stroke-width="2.8" stroke-linecap="round"/>',
      superHappy: '<path d="M41 62Q50 76 59 62L57 69Q50 74 43 69Z" fill="#783a39"/>',
      happy: '<path d="M43 64Q50 71 57 64" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
      wink: '<path d="M43 64Q50 71 57 64" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
      hopeful: '<path d="M43 64Q50 71 57 64" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
      sad: '<path d="M43 70Q50 63 57 70" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
      angry: '<path d="M43 67Q50 63 57 67" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
      confused: '<path d="M44 67Q50 63 56 67" fill="none" stroke="#783a39" stroke-width="2.8" stroke-linecap="round"/>',
    }[mood];
    const eyes = mood === 'wink'
      ? '<path d="M37 51Q41 55 45 51" fill="none" stroke="#241c1a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="59" cy="50" rx="2.3" ry="3.1" fill="#241c1a"/>'
      : mood === 'angry'
      ? '<path d="m36 46 7 2m14 0 7-2" stroke="#241c1a" stroke-width="2" stroke-linecap="round"/><ellipse cx="41" cy="51" rx="2.1" ry="2.8" fill="#241c1a"/><ellipse cx="59" cy="51" rx="2.1" ry="2.8" fill="#241c1a"/>'
      : mood === 'sad'
        ? '<path d="M37 47q3-3 6 0m14 0q3-3 6 0" fill="none" stroke="#241c1a" stroke-width="1.7"/><ellipse cx="41" cy="51" rx="2.1" ry="2.8" fill="#241c1a"/><ellipse cx="59" cy="51" rx="2.1" ry="2.8" fill="#241c1a"/>'
        : `<ellipse cx="41" cy="50" rx="${eyeStyle === 'wide' ? '2.7' : '2.3'}" ry="${eyeStyle === 'soft' ? '2.6' : '3.1'}" fill="#241c1a"/><ellipse cx="59" cy="50" rx="${eyeStyle === 'wide' ? '2.7' : '2.3'}" ry="${eyeStyle === 'soft' ? '2.6' : '3.1'}" fill="#241c1a"/>`;
    const facialHair = {
      none: '',
      stubble: '<path d="M34 68Q39 78 50 79Q61 78 66 68L63 76Q50 84 37 76Z" fill="#241c1a" opacity=".34"/>',
      mustache: '<path d="M39 62Q44 59 49 64Q51 64 53 64Q58 59 63 62Q61 70 53 69L50 67L47 69Q40 70 39 62Z" fill="#241c1a"/>',
      beard: '<path d="M33 62Q38 70 43 70Q50 75 57 70Q63 69 67 62L64 76Q58 84 50 84Q41 83 36 76Z" fill="#241c1a"/>',
    }[facialHairStyle];
    const glassesMarkup = glasses === 'round'
      ? '<g fill="none" stroke="#241c1a" stroke-width="2.5"><circle cx="41" cy="50" r="8"/><circle cx="59" cy="50" r="8"/><path d="M49 50H51"/></g>'
      : glasses === 'square'
        ? '<g fill="none" stroke="#241c1a" stroke-width="2.5"><rect x="32" y="43" width="17" height="14" rx="3"/><rect x="51" y="43" width="17" height="14" rx="3"/><path d="M49 49H51"/></g>'
        : '';
    const earringsMarkup = earrings === 'hoops'
      ? '<g fill="none" stroke="#f4c84a" stroke-width="2"><circle cx="27" cy="64" r="4.3"/><circle cx="73" cy="64" r="4.3"/></g>'
      : earrings === 'studs'
        ? '<g fill="#f4c84a"><circle cx="27" cy="63" r="2.4"/><circle cx="73" cy="63" r="2.4"/></g>'
        : '';
    const nose = noseStyle === 'none'
      ? ''
      : noseStyle === 'dot'
        ? '<circle cx="50" cy="58" r="1.4" fill="#9d6652"/>'
        : '<path d="M49 53Q47 57 50 59" fill="none" stroke="#9d6652" stroke-width="1.4" stroke-linecap="round"/>';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><clipPath id="avatar"><circle cx="50" cy="50" r="50"/></clipPath><linearGradient id="background" x1="20%" y1="0%" x2="78%" y2="100%"><stop stop-color="#${backgroundHighlight}"/><stop offset="1" stop-color="#${backgroundColor}"/></linearGradient><linearGradient id="skin" x1="24%" y1="0%" x2="74%" y2="100%"><stop stop-color="#${skinHighlight}"/><stop offset=".62" stop-color="#${skinColor}"/><stop offset="1" stop-color="#${skinShade}"/></linearGradient><linearGradient id="hair" x1="18%" y1="0%" x2="84%" y2="100%"><stop stop-color="#${hairHighlight}"/><stop offset=".48" stop-color="#${hairColor}"/><stop offset="1" stop-color="#${adjustHex(hairColor, -0.13)}"/></linearGradient><linearGradient id="shirt" x1="18%" y1="0%" x2="82%" y2="100%"><stop stop-color="#${shirtHighlight}"/><stop offset="1" stop-color="#${shirtShade}"/></linearGradient></defs><g clip-path="url(#avatar)"><path fill="url(#background)" d="M0 0h100v100H0z"/><path fill="url(#shirt)" d="M5 104Q8 82 27 77L40 74Q50 84 60 74L73 77Q92 82 95 104Z"/><path fill="url(#skin)" d="M40 63H60V83Q50 89 40 83Z"/><path d="${hairStyle.back}" fill="url(#hair)"/><ellipse cx="27" cy="54" rx="5" ry="8" fill="#${skinColor}"/><ellipse cx="73" cy="54" rx="5" ry="8" fill="#${skinShade}"/><path d="${face}" fill="url(#skin)"/>${earringsMarkup}${facialHair}<ellipse cx="38" cy="60" rx="4" ry="2.3" fill="#e9877d" opacity=".2"/><ellipse cx="62" cy="60" rx="4" ry="2.3" fill="#e9877d" opacity=".2"/>${eyes}${nose}${mouth}${glassesMarkup}<path d="${hairStyle.front}" fill="url(#hair)"/>${hairStyle.accents ? `<g fill="url(#hair)">${hairStyle.accents}</g>` : ''}<path d="M30 29Q39 19 51 20" fill="none" stroke="#${hairHighlight}" stroke-width="1.6" stroke-linecap="round" opacity=".24"/></g></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  return {
    appearanceOptions,
    colors,
    eyeStyles,
    faceShapes,
    generatedFeatureOptions,
    generatedPortraits,
    getGeneratedCustomPortraitSrc,
    getGeneratedPortraitSrc,
    getLayerAssetPaths,
    getLayerSelections,
    hairStyles,
    layerOptions,
    moods,
    noseStyles,
    renderRaster,
    renderSvg,
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = avatarRenderer;
if (typeof window !== 'undefined') window.avatarRenderer = avatarRenderer;
