const tripProgressIcons = (() => {
  const icons = [
    'apple', 'cheese', 'berry', 'toast', 'shrimp', 'orange', 'lemon', 'cherries',
    'bread', 'fish', 'carrot', 'egg', 'prawn', 'broccoli', 'croissant', 'rice-ball',
  ];

  function getTripProgressDayIcons(tripId) {
    const shuffled = [...icons];
    let seed = 2166136261;
    for (const character of String(tripId || '')) {
      seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
    }
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swapIndex = seed % (index + 1);
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  return { getTripProgressDayIcons };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = tripProgressIcons;
if (typeof window !== 'undefined') window.tripProgressIcons = tripProgressIcons;
