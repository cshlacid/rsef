// The standard Korean keyboard (두벌식): which key types which letter, and how typed letters become blocks.
import { compose, isVowel, join, letters } from './hangul.js';

/** The rows of the keyboard: [Latin letter on the key, Korean letter]. */
export const ROWS = [['qwertyuiop', 'ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ'], ['asdfghjkl', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ'], ['zxcvbnm', 'ㅋㅌㅊㅍㅠㅜㅡ']]
  .map(([latin, korean]) => [...latin].map((key, i) => [key, korean[i]]));
/** With Shift held. The other keys stay the same. */
export const SHIFTED = { ㅂ: 'ㅃ', ㅈ: 'ㅉ', ㄷ: 'ㄸ', ㄱ: 'ㄲ', ㅅ: 'ㅆ', ㅐ: 'ㅒ', ㅔ: 'ㅖ' };

/** Letters without a key of their own are typed as two. */
const PAIRS = {
  ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
  ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ',
};
const MERGED = Object.fromEntries(Object.entries(PAIRS).map(([one, two]) => [two, one]));

/** The letters to type for a word, in order: 과일 -> ㄱㅗㅏㅇㅣㄹ */
export const keysFor = (word) => letters(word).flatMap((j) => [...(PAIRS[j] ?? j)]);

/** What stands on the screen after typing these letters, as a Korean keyboard shows it: ㄴㅏㅂ -> 납, ㄴㅏㅂㅣ -> 나비 */
export function typed(keys) {
  const out = [];
  for (let i = 0; i < keys.length; i++) {
    const both = MERGED[keys[i] + (keys[i + 1] ?? '')];
    // Two vowels always join. Two consonants join under a vowel, unless the second one starts the next block.
    const joins = both && (isVowel(keys[i]) || (isVowel(keys[i - 1] ?? '') && !isVowel(keys[i + 2] ?? '')));
    out.push(joins ? both : keys[i]);
    if (joins) i++;
  }
  return compose(out);
}

/** Practice steps: each adds a row. The home row comes first because the fingers rest there. */
const HOME = ROWS[1], TOP = ROWS[0], LOW = ROWS[2];
const korean = (row) => row.map(([, j]) => j);
export const LEVELS = [korean(HOME), korean(TOP), korean(LOW), Object.values(SHIFTED)]
  .map((added, i, all) => ({ added: new Set(added), keys: new Set(all.slice(0, i + 1).flat()) }));

/** Words that can be typed at a level and use something new in it. */
export const wordsAt = (level, WORDS) => Object.values(WORDS).filter(({ ko }) => {
  const keys = keysFor(ko);
  return keys.every((k) => LEVELS[level].keys.has(k)) && keys.some((k) => LEVELS[level].added.has(k));
});

// ---------- letter names ----------
const CONSONANTS = {
  ㄱ: '기역', ㄴ: '니은', ㄷ: '디귿', ㄹ: '리을', ㅁ: '미음', ㅂ: '비읍', ㅅ: '시옷', ㅇ: '이응', ㅈ: '지읒', ㅊ: '치읓', ㅋ: '키읔', ㅌ: '티읕', ㅍ: '피읖', ㅎ: '히읗',
  ㄲ: '쌍기역', ㄸ: '쌍디귿', ㅃ: '쌍비읍', ㅆ: '쌍시옷', ㅉ: '쌍지읒',
};
export const nameOf = (j) => CONSONANTS[j] ?? join('ㅇ', j);
export const NAMED = Object.keys(CONSONANTS);
