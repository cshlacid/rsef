// Picks the course and the interface text for the language of the page (<html lang="…">).
// Each edition has its own lessons.xx.js, words.xx.js and text.xx.js. The lessons are composed
// separately for each language, not translated.
if (globalThis.leaving) await new Promise(() => {}); // index.html is opening another language: start nothing here

const tag = globalThis.document?.documentElement.lang || 'en';
export const LANG = tag === 'zh-Hant' ? 'tw' : tag.split('-')[0]; // zh-Hans → zh

export const {
  LESSONS, WORDS, wordsWith, knownAt, bottomsAt, RANGES,
  LETTERS, BOTTOM, CHART, LAB, MOUTH, FAMILIES, VOWEL_ROWS, GUESSES,
  SAME_SOUND, STILL_DIFFERENT, SHARED_LETTER, DOUBLE_BOTTOMS, LOAN_HINTS,
  CONTRASTS, CUES, SCENES, LINES, LOOKS,
} = await import(`./lessons.${LANG}.js`);

export const { T } = await import(`./text.${LANG}.js`);
