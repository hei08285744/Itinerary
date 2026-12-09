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
    background: ['f1543f', '10a58b', '2875d7', '973bc8', 'e6426c', 'ad82fa', '52c4f1', '15c4ce'],
    skin: ['f8d9bd', 'eebd98', 'd89a73', 'a96f54'],
    hair: ['171717', '3b241d', '694433', 'c17d43', 'd6b85c', '77849b', 'a35438', 'a35454'],
    shirt: ['f1543f', '2875d7', '10a58b', 'f9bd00', '973bc8', 'e6426c'],
  };
  const appearanceOptions = {
    female: [
      { name: 'Long waves', config: { seed: 'female-coral-waves', hair: 'longWaves', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f1543f', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 32 } },
      { name: 'Curly glasses', config: { seed: 'female-afro-glasses', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none', hairLayer: 33 } },
      { name: 'Golden buns', config: { seed: 'female-golden-buns', hair: 'buns', hairColor: 'd6b85c', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: 'f9bd00', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 36 } },
      { name: 'Auburn braid', config: { seed: 'female-auburn-braid', hair: 'braid', hairColor: 'a35438', skinColor: 'eebd98', backgroundColor: '15c4ce', shirtColor: 'f8d9bd', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 37 } },
      { name: 'Long dark hair', config: { seed: 'female-long-dark', hair: 'longStraight', hairColor: '3b241d', skinColor: 'd89a73', backgroundColor: '7c9e78', shirtColor: 'f8d9bd', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 34 } },
      { name: 'Copper bob', config: { seed: 'female-copper-bob', hair: 'roundBob', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f9bd00', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'studs', hairLayer: 35 } },
    ],
    male: [
      { name: 'Dark crop', config: { seed: 'male-dark-crop', hair: 'plain', hairColor: '171717', skinColor: 'eebd98', backgroundColor: '2875d7', shirtColor: '2875d7', faceShape: 'angular', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 0 } },
      { name: 'Sandy side part', config: { seed: 'male-sandy-part', hair: 'parting', hairColor: '694433', skinColor: 'f8d9bd', backgroundColor: 'f1543f', shirtColor: 'f8ead2', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none', hairLayer: 21, eyeLayer: 1, mouthLayer: 1, extrasLayer: 3 } },
      { name: 'Copper curls', config: { seed: 'male-copper-curls', hair: 'shortCurls', hairColor: 'a35438', skinColor: 'd89a73', backgroundColor: '2875d7', shirtColor: '7c9e78', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Natural curls', config: { seed: 'male-natural-curls', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Soft fringe', config: { seed: 'male-soft-fringe', hair: 'softFringe', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 38 } },
      { name: 'Silver waves', config: { seed: 'male-silver-waves', hair: 'wavy', hairColor: '77849b', skinColor: 'eebd98', backgroundColor: '10aeb2', shirtColor: '171717', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none', hairLayer: 39 } },
      { name: 'Modern side part', config: { seed: 'male-modern-side-part', hair: 'parting', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Rounded afro', config: { seed: 'male-rounded-afro', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: 'f1543f', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'studs' } },
      { name: 'Textured fringe', config: { seed: 'male-textured-fringe', hair: 'softFringe', hairColor: '3b241d', skinColor: 'eebd98', backgroundColor: '7c9e78', shirtColor: 'f9bd00', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Copper curls and glasses', config: { seed: 'male-copper-glasses', hair: 'shortCurls', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '10aeb2', shirtColor: 'f8d9bd', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Soft mustache', config: { seed: 'male-soft-mustache', hair: 'shaggy', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: 'f9bd00', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'mustache', glasses: 'none', earrings: 'none' } },
      { name: 'Curly hoops', config: { seed: 'male-curly-hoops', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: '973bc8', shirtColor: 'f1543f', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'hoops' } },
      { name: 'Auburn curls and glasses', config: { seed: 'male-auburn-glasses', hair: 'longCurls', hairColor: 'a35438', skinColor: 'eebd98', backgroundColor: '2875d7', shirtColor: '7c9e78', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Full beard', config: { seed: 'male-full-beard', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'beard', glasses: 'none', earrings: 'studs' } },
      { name: 'Tousled crop', config: { seed: 'male-tousled-crop', hair: 'shaggy', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '7c9e78', shirtColor: 'f8d9bd', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Auburn quiff', config: { seed: 'male-auburn-quiff', hair: 'spiky', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: 'f9bd00', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Curly mustache', config: { seed: 'male-curly-mustache', hair: 'shortCurls', hairColor: '3b241d', skinColor: 'd89a73', backgroundColor: '973bc8', shirtColor: 'f1543f', faceShape: 'round', mood: 'happy', facialHairStyle: 'mustache', glasses: 'none', earrings: 'none' } },
      { name: 'Silver waves and hoops', config: { seed: 'male-silver-hoops', hair: 'wavy', hairColor: '77849b', skinColor: 'f8d9bd', backgroundColor: '10aeb2', shirtColor: '171717', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'studs' } },
      { name: 'Short beard', config: { seed: 'male-short-beard', hair: 'spiky', hairColor: '3b241d', skinColor: 'eebd98', backgroundColor: '2875d7', shirtColor: 'f1543f', faceShape: 'soft', mood: 'happy', facialHairStyle: 'stubble', glasses: 'none', earrings: 'none' } },
      { name: 'Bookish frames', config: { seed: 'male-bookish-frames', hair: 'plain', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: 'f9bd00', shirtColor: '973bc8', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'square', earrings: 'none' } },
      { name: 'Rich curls', config: { seed: 'male-rich-curls', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f1543f', shirtColor: '10a58b', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Soft waves and stud', config: { seed: 'male-soft-waves-stud', hair: 'softFringe', hairColor: '694433', skinColor: 'eebd98', backgroundColor: '973bc8', shirtColor: 'f9bd00', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'studs' } },
      { name: 'Blue frames', config: { seed: 'male-blue-frames', hair: 'parting', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: 'f1543f', shirtColor: 'f8d9bd', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Curly beard', config: { seed: 'male-curly-beard', hair: 'fluffy', hairColor: '171717', skinColor: 'a96f54', backgroundColor: 'f9bd00', shirtColor: '10a58b', faceShape: 'round', mood: 'happy', facialHairStyle: 'beard', glasses: 'none', earrings: 'none' } },
      { name: 'Chestnut side sweep', config: { seed: 'male-chestnut-side-sweep', hair: 'parting', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: '10a58b', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Curly round frames', config: { seed: 'male-curly-round-frames', hair: 'fluffy', hairColor: '171717', skinColor: 'eebd98', backgroundColor: '973bc8', shirtColor: '973bc8', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Copper beard', config: { seed: 'male-copper-beard', hair: 'shaggy', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '10a58b', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'beard', glasses: 'none', earrings: 'none' } },
      { name: 'Neat dark crop', config: { seed: 'male-neat-dark-crop', hair: 'plain', hairColor: '171717', skinColor: 'eebd98', backgroundColor: '2875d7', shirtColor: '77849b', faceShape: 'angular', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Long locs', config: { seed: 'male-long-locs', hair: 'longCurls', hairColor: '171717', skinColor: 'a96f54', backgroundColor: '973bc8', shirtColor: 'f9bd00', faceShape: 'round', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Silver scholar', config: { seed: 'male-silver-scholar', hair: 'wavy', hairColor: '77849b', skinColor: 'f8d9bd', backgroundColor: 'f1543f', shirtColor: '10a58b', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Clean-shaven crop', config: { seed: 'male-clean-shaven-crop', hair: 'plain', hairColor: '3b241d', skinColor: 'd89a73', backgroundColor: '973bc8', shirtColor: 'f1543f', faceShape: 'angular', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Chestnut mustache', config: { seed: 'male-chestnut-mustache', hair: 'shaggy', hairColor: 'a35438', skinColor: 'f8d9bd', backgroundColor: '2875d7', shirtColor: '10a58b', faceShape: 'soft', mood: 'happy', facialHairStyle: 'mustache', glasses: 'none', earrings: 'none' } },
      { name: 'Curly frames and stubble', config: { seed: 'male-curly-frames-stubble', hair: 'fluffy', hairColor: '3b241d', skinColor: 'eebd98', backgroundColor: 'e6426c', shirtColor: '2875d7', faceShape: 'round', mood: 'happy', facialHairStyle: 'stubble', glasses: 'round', earrings: 'none' } },
      { name: 'Shaved beard', config: { seed: 'male-shaved-beard', hair: 'plain', hairColor: '171717', skinColor: 'a96f54', backgroundColor: '10a58b', shirtColor: 'f8d9bd', faceShape: 'angular', mood: 'happy', facialHairStyle: 'beard', glasses: 'none', earrings: 'none' } },
      { name: 'Wavy blue frames', config: { seed: 'male-wavy-blue-frames', hair: 'wavy', hairColor: '3b241d', skinColor: 'f8d9bd', backgroundColor: '973bc8', shirtColor: '2875d7', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'round', earrings: 'none' } },
      { name: 'Short goatee', config: { seed: 'male-short-goatee', hair: 'shortCurls', hairColor: '171717', skinColor: 'a96f54', backgroundColor: '10a58b', shirtColor: 'f1543f', faceShape: 'round', mood: 'happy', facialHairStyle: 'stubble', glasses: 'none', earrings: 'none' } },
      { name: 'Silver quiff', config: { seed: 'male-silver-quiff', hair: 'spiky', hairColor: '77849b', skinColor: 'f8d9bd', backgroundColor: 'f9bd00', shirtColor: '973bc8', faceShape: 'oval', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
      { name: 'Auburn crop', config: { seed: 'male-auburn-crop', hair: 'shortCurls', hairColor: 'a35438', skinColor: 'eebd98', backgroundColor: 'f1543f', shirtColor: '973bc8', faceShape: 'soft', mood: 'happy', facialHairStyle: 'none', glasses: 'none', earrings: 'none' } },
    ],
  };
  const generatedPortraits = {};
  const appearanceAssetIndexes = {
    female: [1, 2, 3, 4, 5, 6],
    male: Array.from({ length: 38 }, (_, index) => index + 1),
  };
  Object.entries(appearanceOptions).forEach(([presentation, appearances]) => {
    appearances.forEach((appearance, index) => {
      const asset = `assets/avatar-presets/appearance-${presentation}-${appearanceAssetIndexes[presentation][index]}.png`;
      generatedPortraits[appearance.config.seed] = appearance.config.seed === 'female-auburn-braid'
        ? `${asset}?v=20261208-1`
        : asset;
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
  const hairAssetBaseColors = {
    0: '171717',
    21: '694433',
    32: '694433',
    33: '171717',
    34: '3b241d',
    35: 'a35438',
    36: 'd6b85c',
    37: 'a35438',
    38: '3b241d',
    39: '77849b',
  };
  const hairAssetPreviewConfigs = {
    0: appearanceOptions.male[0].config,
    21: appearanceOptions.male[1].config,
    32: appearanceOptions.female[0].config,
    33: appearanceOptions.female[1].config,
    34: appearanceOptions.female[4].config,
    35: appearanceOptions.female[5].config,
    36: appearanceOptions.female[2].config,
    37: appearanceOptions.female[3].config,
    38: appearanceOptions.male[4].config,
    39: appearanceOptions.male[5].config,
  };
  const faceLayerRepresentatives = [0, 1, 2, 3, 4, 5, 0, 7, 8, 9, 1, 2, 9, 0, 7, 2];
  const visibleFaceLayerIndexes = new Set([0, 1, 2, 3, 4, 5, 7, 9]);
  const layerOptions = {
    face: Array.from({ length: 16 }, (_, index) => ({
      index,
      name: `Skin tone ${index + 1}`,
      visible: visibleFaceLayerIndexes.has(index),
    })),
    hair: [
      'Dark crop', 'Soft bob', 'Long straight', 'Auburn waves',
      'Short curls', 'Rounded afro', 'Curly crop', 'Twin buns',
      'Top bun', 'Side braid', 'Wavy bob', 'Long curls',
      'Textured crop', 'Curly crop', 'Silver waves', 'Auburn curls',
      'Textured side crop', 'Curly high fade', 'Rounded curl crop', 'Tapered rounded curls',
      'Brushed-back crop', 'Sandy side part', 'Flat top', 'Locs',
      'Braided rows', 'Textured quiff', 'Spiky crop', 'Wavy side part',
      'Silver waves', 'Auburn curls', 'Short rounded crop', 'Loose waves',
      'Long waves', 'Curly glasses', 'Long dark hair', 'Copper bob',
      'Golden buns', 'Auburn braid', 'Soft fringe', 'Silver waves',
    ].map((name, index) => ({
      index,
      name,
      visible: [0, 21, 32, 33, 34, 35, 36, 37, 38, 39].includes(index),
      baseColor: hairAssetBaseColors[index],
      previewConfig: hairAssetPreviewConfigs[index],
    })),
    eye: [
      'Open eyes', 'Bright eyes', 'Relaxed eyes', 'Sleepy eyes',
      'Round eyes', 'Soft eyes', 'Closed eyes', 'Side glance',
      'Happy eyes', 'Wide eyes', 'Gentle eyes', 'Curious eyes',
      'Calm eyes', 'Winking eyes', 'Smiling eyes', 'Playful eyes',
    ].map((name, index) => ({ index, name })),
    mouth: [
      'Soft smile', 'Open smile', 'Big laugh', 'Wide smile',
      'Small smile', 'Neutral', 'Surprised', 'Playful',
      'Joyful', 'Gentle smile', 'Laughing', 'Kiss',
      'Relaxed smile', 'Open laugh', 'Calm smile', 'Pucker',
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
      { index: 0, name: 'None', visible: true },
      { index: 1, name: 'Legacy gold round glasses' },
      { index: 2, name: 'Legacy square glasses' },
      { index: 3, name: 'Legacy blue round glasses' },
      { index: 4, name: 'Legacy gold studs' },
      { index: 5, name: 'Legacy gold hoops' },
      { index: 6, name: 'Legacy pearl studs' },
      { index: 7, name: 'Legacy flower earrings' },
      { index: 8, name: 'Legacy freckles' },
      { index: 9, name: 'Legacy hair clips' },
      { index: 10, name: 'Legacy pink headband' },
      { index: 11, name: 'Legacy gold headband' },
      { index: 12, name: 'Legacy heart glasses' },
      { index: 13, name: 'Legacy soft freckles' },
      { index: 14, name: 'Legacy cheek dots' },
      { index: 15, name: 'Legacy silver glasses' },
      { index: 16, name: 'Legacy facial hair' },
      { index: 33, name: 'Gold round glasses', visible: true },
      { index: 34, name: 'Blue round glasses', visible: true },
      { index: 35, name: 'Dark square glasses', visible: false },
      { index: 36, name: 'Pearl studs', visible: true },
      { index: 37, name: 'Gold hoops', visible: true },
      { index: 38, name: 'Gold studs', visible: true },
      { index: 39, name: 'Soft mustache', visible: true },
      { index: 40, name: 'Curly beard', visible: true },
    ],
  };
  const layerCounts = {
    face: layerOptions.face.length,
    hair: layerOptions.hair.length,
    eye: layerOptions.eye.length,
    mouth: layerOptions.mouth.length,
    expression: layerOptions.expression.length,
    nose: layerOptions.nose.length,
    extras: Math.max(...layerOptions.extras.map((option) => option.index)) + 1,
  };
  const legacyLayerIndexes = {
    hair: {
      plain: 0, wavy: 28, longWaves: 3, shortCurls: 6, parting: 21, braid: 9,
      spiky: 26, roundBob: 1, longCurls: 11, longStraight: 2, buns: 7,
      bangs: 1, fluffy: 5, flatTop: 22, shaggy: 25, softFringe: 16,
    },
    expression: { happy: 0, superHappy: 1, neutral: 4, wink: 15, angry: 2, sad: 3, hopeful: 0, confused: 9 },
  };
  const faceLayerPalette = [
    ['f9b78a', 'fb6661'], ['ac673d', 'b088f8'], ['fbc098', 'fabc2f'], ['d79061', 'f5ebdb'],
    ['eebd98', '2875d7'], ['8e5233', 'fb6965'], ['f9ba8f', '73a170'], ['bf7648', 'b38bf7'],
    ['f8d9bd', 'f8ead2'], ['ca8354', 'f9bc2f'], ['aa6740', 'fa6862'], ['fac299', '234b91'],
    ['ca875d', '2f6ef8'], ['f8b98e', 'a77ff8'], ['bc764e', '1ab9c0'], ['fac199', '3acbdd'],
  ];
  const imageCache = new Map();
  const tintedHairCache = new Map();
  const alignedFaceCache = new Map();
  const avatarSize = 256;
  const layerAssetVersion = '20261209-2';
  const faceScaleX = 1;
  const faceScaleY = 1;
  const faceOffsetX = avatarSize * (1 - faceScaleX) / 2;
  const faceOffsetY = 0;
  const hairScaleX = 1;
  const hairScaleY = 1;
  const hairOffsetX = avatarSize * (1 - hairScaleX) / 2;
  const hairOffsetY = 0;
  const eyeScaleX = 1;
  const eyeScaleY = 1;
  const eyeOffsetY = 0;
  const eyeAnchorX = avatarSize / 2;
  const eyeAnchorY = 97;
  const mouthScale = 0.55;
  const mouthCenterX = avatarSize / 2;
  const mouthCenterY = 159;
  const portraitScale = 1;
  const portraitOffsetX = avatarSize * (1 - portraitScale) / 2;
  const portraitOffsetY = 0;

  function getLayerSelections(config = {}) {
    const colorDistance = (first, second) => {
      const red = Number.parseInt(first.slice(0, 2), 16) - Number.parseInt(second.slice(0, 2), 16);
      const green = Number.parseInt(first.slice(2, 4), 16) - Number.parseInt(second.slice(2, 4), 16);
      const blue = Number.parseInt(first.slice(4, 6), 16) - Number.parseInt(second.slice(4, 6), 16);
      return red * red + green * green + blue * blue;
    };
    const indexOrFallback = (key, fallback) => {
      const requested = config[`${key}Layer`];
      const valid = Number.isInteger(requested) && (key === 'extras'
        ? layerOptions.extras.some((option) => option.index === requested)
        : requested >= 0 && requested < layerCounts[key]);
      return valid ? requested : fallback;
    };
    const requestedSkin = /^[a-f\d]{6}$/i.test(config.skinColor) ? config.skinColor.toLowerCase() : colors.skin[0];
    const requestedShirt = /^[a-f\d]{6}$/i.test(config.shirtColor) ? config.shirtColor.toLowerCase() : colors.shirt[0];
    const faceFallback = faceLayerPalette.reduce((bestIndex, palette, index) => {
      const distance = colorDistance(requestedSkin, palette[0]) + colorDistance(requestedShirt, palette[1]);
      return distance < bestIndex.distance ? { index, distance } : bestIndex;
    }, { index: 0, distance: Number.POSITIVE_INFINITY }).index;
    const hairFallback = legacyLayerIndexes.hair[config.hair] ?? 0;
    const expressionFallback = legacyLayerIndexes.expression[config.mood] ?? 0;
    const expressionLayer = indexOrFallback('expression', expressionFallback);
    let extrasFallback = 0;
    if (config.facialHairStyle === 'mustache') extrasFallback = 39;
    else if (config.facialHairStyle === 'beard') extrasFallback = 40;
    else if (config.facialHairStyle === 'stubble') extrasFallback = 16;
    else if (config.earrings === 'hoops') extrasFallback = 5;
    else if (config.earrings === 'studs') extrasFallback = 4;
    else if (config.glasses === 'round') extrasFallback = 1;
    else if (config.glasses === 'square') extrasFallback = 2;
    const noseFallback = config.noseStyle === 'none' ? 2 : config.noseStyle === 'dot' ? 1 : 0;
    return {
      faceLayer: faceLayerRepresentatives[indexOrFallback('face', faceFallback)],
      hairLayer: indexOrFallback('hair', hairFallback),
      eyeLayer: indexOrFallback('eye', expressionLayer),
      mouthLayer: indexOrFallback('mouth', expressionLayer),
      expressionLayer,
      noseLayer: indexOrFallback('nose', noseFallback),
      extrasLayer: indexOrFallback('extras', extrasFallback),
    };
  }

  function getLayerAssetPaths(config = {}) {
    const layers = getLayerSelections(config);
    return [
      `assets/avatar-layers-generated/face-${String(layers.faceLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers-generated/hair-${String(layers.hairLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers-generated/eyes-${String(layers.eyeLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers-generated/mouth-${String(layers.mouthLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
      `assets/avatar-layers-generated/extras-${String(layers.extrasLayer).padStart(2, '0')}.png?v=${layerAssetVersion}`,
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

  function rgbToHsl(red, green, blue) {
    const r = red / 255;
    const g = green / 255;
    const b = blue / 255;
    const maximum = Math.max(r, g, b);
    const minimum = Math.min(r, g, b);
    const delta = maximum - minimum;
    const lightness = (maximum + minimum) / 2;
    if (delta === 0) return { hue: 0, saturation: 0, lightness };
    const saturation = delta / (1 - Math.abs(2 * lightness - 1));
    let hue;
    if (maximum === r) hue = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
    else if (maximum === g) hue = ((b - r) / delta + 2) / 6;
    else hue = ((r - g) / delta + 4) / 6;
    return { hue, saturation, lightness };
  }

  function hslToRgb(hue, saturation, lightness) {
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
    const section = hue * 6;
    const secondary = chroma * (1 - Math.abs(section % 2 - 1));
    const offset = lightness - chroma / 2;
    let red = 0;
    let green = 0;
    let blue = 0;
    if (section < 1) [red, green, blue] = [chroma, secondary, 0];
    else if (section < 2) [red, green, blue] = [secondary, chroma, 0];
    else if (section < 3) [red, green, blue] = [0, chroma, secondary];
    else if (section < 4) [red, green, blue] = [0, secondary, chroma];
    else if (section < 5) [red, green, blue] = [secondary, 0, chroma];
    else [red, green, blue] = [chroma, 0, secondary];
    return [
      Math.round((red + offset) * 255),
      Math.round((green + offset) * 255),
      Math.round((blue + offset) * 255),
    ];
  }

  function getColorizedHairLayer(image, layerIndex, hairColor) {
    const baseColor = hairAssetBaseColors[layerIndex];
    if (!baseColor || !/^[a-f\d]{6}$/i.test(hairColor || '')) return image;
    const targetColor = hairColor.toLowerCase();
    if (targetColor === baseColor) return image;
    const cacheKey = `${image.src}|${targetColor}`;
    if (tintedHairCache.has(cacheKey)) return tintedHairCache.get(cacheKey);

    const canvas = document.createElement('canvas');
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D context is unavailable for hair recoloring.');
    context.drawImage(image, 0, 0, avatarSize, avatarSize);
    const imageData = context.getImageData(0, 0, avatarSize, avatarSize);
    const pixels = imageData.data;
    const lightnesses = [];
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] > 0) {
        lightnesses.push(rgbToHsl(pixels[offset], pixels[offset + 1], pixels[offset + 2]).lightness);
      }
    }
    if (lightnesses.length === 0) throw new Error(`Hair layer ${layerIndex} has no visible pixels to recolor.`);
    lightnesses.sort((first, second) => first - second);
    const medianLightness = lightnesses[Math.floor(lightnesses.length / 2)];
    const targetRed = Number.parseInt(targetColor.slice(0, 2), 16);
    const targetGreen = Number.parseInt(targetColor.slice(2, 4), 16);
    const targetBlue = Number.parseInt(targetColor.slice(4, 6), 16);
    const target = rgbToHsl(targetRed, targetGreen, targetBlue);
    const maxLightness = Math.min(0.9, target.lightness + 0.18);
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (pixels[offset + 3] === 0) continue;
      const source = rgbToHsl(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      const lightness = Math.max(0, Math.min(
        maxLightness,
        target.lightness + (source.lightness - medianLightness) * 1.25,
      ));
      const [red, green, blue] = hslToRgb(target.hue, target.saturation, lightness);
      pixels[offset] = red;
      pixels[offset + 1] = green;
      pixels[offset + 2] = blue;
    }
    context.putImageData(imageData, 0, 0);
    tintedHairCache.set(cacheKey, canvas);
    return canvas;
  }

  function getFaceImageAlignedToHairline(faceImage, hairImage, hairLayer) {
    if (hairLayer !== 36) return faceImage;
    const cacheKey = `${faceImage.src}|${hairImage.src}`;
    if (alignedFaceCache.has(cacheKey)) return alignedFaceCache.get(cacheKey);

    const canvas = document.createElement('canvas');
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D context is unavailable for face alignment.');
    context.drawImage(hairImage, 0, 0, avatarSize, avatarSize);
    const hairPixels = context.getImageData(0, 0, avatarSize, avatarSize).data;
    context.clearRect(0, 0, avatarSize, avatarSize);
    context.drawImage(faceImage, 0, 0, avatarSize, avatarSize);
    const facePixels = context.getImageData(0, 0, avatarSize, avatarSize);
    for (let x = 72; x < 185; x += 1) {
      let hairlineTop = -1;
      for (let y = 0; y < 80; y += 1) {
        if (hairPixels[(y * avatarSize + x) * 4 + 3] > 0) {
          hairlineTop = y;
          break;
        }
      }
      if (hairlineTop < 0) continue;
      for (let y = 0; y < hairlineTop; y += 1) {
        facePixels.data[(y * avatarSize + x) * 4 + 3] = 0;
      }
    }
    context.putImageData(facePixels, 0, 0);
    alignedFaceCache.set(cacheKey, canvas);
    return canvas;
  }

  async function renderRaster(config = {}) {
    const layers = getLayerSelections(config);
    const images = await Promise.all(getLayerAssetPaths(layers).map(loadLayerImage));
    const hairImage = getColorizedHairLayer(images[1], layers.hairLayer, config.hairColor);
    const faceImage = getFaceImageAlignedToHairline(images[0], images[1], layers.hairLayer);
    const canvas = document.createElement('canvas');
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is unavailable for avatar rendering.');
    const backgroundColor = /^[a-f\d]{6}$/i.test(config.backgroundColor)
      ? `#${config.backgroundColor}`
      : '#f9bd00';
    const hairFrontHeight = layers.hairLayer >= 32 ? avatarSize : 112;
    context.save();
    context.beginPath();
    context.arc(avatarSize / 2, avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, avatarSize, avatarSize);
    const hasAuburnBraidPortraitOffset = layers.hairLayer === 37;
    if (hasAuburnBraidPortraitOffset) {
      context.save();
      context.translate(2, 0);
    }
    context.save();
    context.translate(hairOffsetX, hairOffsetY);
    context.scale(hairScaleX, hairScaleY);
    context.drawImage(hairImage, 0, 0, avatarSize, avatarSize);
    context.restore();
    context.save();
    context.translate(faceOffsetX, faceOffsetY);
    context.scale(faceScaleX, faceScaleY);
    context.drawImage(faceImage, 0, 0, avatarSize, avatarSize);
    context.restore();
    context.save();
    context.beginPath();
    context.rect(0, 0, avatarSize, hairFrontHeight);
    context.clip();
    context.translate(hairOffsetX, hairOffsetY);
    context.scale(hairScaleX, hairScaleY);
    context.drawImage(hairImage, 0, 0, avatarSize, avatarSize);
    context.restore();
    context.translate(portraitOffsetX, portraitOffsetY);
    context.scale(portraitScale, portraitScale);
    const hasLegacyFacialHair = layers.extrasLayer === 16;
    const hasGeneratedFacialHair = layers.extrasLayer === 39 || layers.extrasLayer === 40;
    if (hasLegacyFacialHair) {
      // The generated beard extends onto the shirt, so compress it around the lower face.
      context.save();
      context.translate(
        (faceOffsetX - portraitOffsetX) / portraitScale,
        (faceOffsetY - portraitOffsetY) / portraitScale,
      );
      context.scale(faceScaleX / portraitScale, faceScaleY / portraitScale);
      context.translate(0, avatarSize * 0.1);
      context.scale(1, 0.75);
      context.drawImage(images[4], 0, 0, avatarSize, avatarSize);
      context.restore();
    }
    context.save();
    context.translate(eyeAnchorX, eyeAnchorY + eyeOffsetY);
    context.scale(eyeScaleX, eyeScaleY);
    context.translate(-eyeAnchorX, -eyeAnchorY);
    context.drawImage(images[2], 0, 0, avatarSize, avatarSize);
    context.restore();
    context.save();
    context.translate(mouthCenterX, mouthCenterY);
    context.scale(mouthScale, mouthScale);
    context.translate(-mouthCenterX, -mouthCenterY);
    context.drawImage(images[3], 0, 0, avatarSize, avatarSize);
    context.restore();
    if (hasGeneratedFacialHair) {
      context.drawImage(images[4], 0, 0, avatarSize, avatarSize);
    } else if (!hasLegacyFacialHair) {
      context.save();
      context.translate(avatarSize / 2, avatarSize / 2);
      context.scale(1, 1);
      context.translate(-avatarSize / 2, -avatarSize / 2);
      context.drawImage(images[4], 0, 0, avatarSize, avatarSize);
      context.restore();
    }
    if (hasAuburnBraidPortraitOffset) context.restore();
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
  function getAppearancePortraitSrc(config = {}) {
    const appearance = Object.values(appearanceOptions).flat()
      .find((option) => option.config.seed === config.seed);
    if (!appearance) return null;
    const fields = [
      'backgroundColor', 'hair', 'hairColor', 'skinColor', 'shirtColor',
      'mood', 'faceShape', 'glasses', 'facialHairStyle', 'earrings',
    ];
    if (fields.some((field) => config[field] !== appearance.config[field])
      || (config.eyeStyle || eyeStyles[0]) !== (appearance.config.eyeStyle || eyeStyles[0])) return null;
    const appearanceLayers = getLayerSelections(appearance.config);
    const configLayers = getLayerSelections(config);
    if (['faceLayer', 'hairLayer', 'eyeLayer', 'mouthLayer', 'extrasLayer']
      .some((layer) => configLayers[layer] !== appearanceLayers[layer])) return null;
    return generatedPortraits[appearance.config.seed];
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
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><clipPath id="avatar"><circle cx="50" cy="50" r="50"/></clipPath><linearGradient id="background" x1="20%" y1="0%" x2="78%" y2="100%"><stop stop-color="#${backgroundHighlight}"/><stop offset="1" stop-color="#${backgroundColor}"/></linearGradient><linearGradient id="skin" x1="24%" y1="0%" x2="74%" y2="100%"><stop stop-color="#${skinHighlight}"/><stop offset=".62" stop-color="#${skinColor}"/><stop offset="1" stop-color="#${skinShade}"/></linearGradient><linearGradient id="hair" x1="18%" y1="0%" x2="84%" y2="100%"><stop stop-color="#${hairHighlight}"/><stop offset=".48" stop-color="#${hairColor}"/><stop offset="1" stop-color="#${adjustHex(hairColor, -0.13)}"/></linearGradient><linearGradient id="shirt" x1="18%" y1="0%" x2="82%" y2="100%"><stop stop-color="#${shirtHighlight}"/><stop offset="1" stop-color="#${shirtShade}"/></linearGradient></defs><g clip-path="url(#avatar)"><path fill="url(#background)" d="M0 0h100v100H0z"/><path fill="url(#shirt)" d="M5 104Q8 82 27 77L40 74Q50 84 60 74L73 77Q92 82 95 104Z"/><path fill="url(#skin)" d="M40 63H60V83Q50 89 40 83Z"/><path d="${hairStyle.back}" fill="url(#hair)"/><ellipse cx="27" cy="54" rx="5" ry="8" fill="#${skinColor}"/><ellipse cx="73" cy="54" rx="5" ry="8" fill="#${skinShade}"/><path d="${face}" fill="url(#skin)"/>${earringsMarkup}${facialHair}<ellipse cx="38" cy="60" rx="4" ry="2.3" fill="#e9877d" opacity=".2"/><ellipse cx="62" cy="60" rx="4" ry="2.3" fill="#e9877d" opacity=".2"/>${eyes}${mouth}${glassesMarkup}<path d="${hairStyle.front}" fill="url(#hair)"/>${hairStyle.accents ? `<g fill="url(#hair)">${hairStyle.accents}</g>` : ''}<path d="M30 29Q39 19 51 20" fill="none" stroke="#${hairHighlight}" stroke-width="1.6" stroke-linecap="round" opacity=".24"/></g></svg>`;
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
    getAppearancePortraitSrc,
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
