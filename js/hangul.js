// Hangul syllable arithmetic, plus "do these two spellings sound the same?".
import { shuffle } from './shuffle.js';

export const ONSETS = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
export const VOWELS = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
export const CODAS = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];

export const isVowel = (j) => VOWELS.includes(j);

export function split(syllable) {
  const n = syllable.charCodeAt(0) - 0xac00;
  if (n < 0 || n > 11171) return null;
  return [ONSETS[Math.floor(n / 588)], VOWELS[Math.floor((n % 588) / 28)], CODAS[n % 28]];
}

export function join(onset, vowel, coda = '') {
  return String.fromCharCode(
    0xac00 + ONSETS.indexOf(onset) * 588 + VOWELS.indexOf(vowel) * 28 + CODAS.indexOf(coda)
  );
}

/** Every letter of a word in writing order: 산 -> ㅅㅏㄴ */
export const letters = (word) => [...word].flatMap((s) => split(s).filter(Boolean));

/** Letters typed one by one become blocks; leftovers stay as loose letters. */
export function compose(jamo) {
  let out = '';
  for (let i = 0; i < jamo.length; ) {
    if (isVowel(jamo[i]) || !isVowel(jamo[i + 1] ?? '')) {
      out += jamo[i++];
      continue;
    }
    const [onset, vowel] = [jamo[i], jamo[i + 1]];
    i += 2;
    let coda = '';
    const next = jamo[i];
    if (next && CODAS.includes(next) && !isVowel(jamo[i + 1] ?? '')) {
      coda = next;
      i++;
    }
    out += join(onset, vowel, coda);
  }
  return out;
}

const CODA_SOUND = {
  ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ', ㅍ: 'ㅂ',
};
const VOWEL_SOUND = { ㅐ: 'ㅔ', ㅒ: 'ㅖ', ㅙ: 'ㅞ', ㅚ: 'ㅞ' };

/** Spellings with equal keys can't be told apart by ear, so never quiz them against each other. */
export function soundKey(word) {
  return [...word]
    .map((s) => {
      const [on, v, co] = split(s);
      let vowel = VOWEL_SOUND[v] ?? v;
      if (vowel === 'ㅖ' && on !== 'ㅇ' && on !== 'ㄹ') vowel = 'ㅔ';
      if (vowel === 'ㅢ' && on !== 'ㅇ') vowel = 'ㅣ';
      if ('ㅈㅉㅊ'.includes(on)) vowel = { ㅑ: 'ㅏ', ㅕ: 'ㅓ', ㅛ: 'ㅗ', ㅠ: 'ㅜ' }[vowel] ?? vowel;
      return on + vowel + (CODA_SOUND[co] ?? co);
    })
    .join('.');
}

// Letters English speakers mix up, by shape or by ear. Used to make useful wrong answers.
const CONFUSABLE = [
  'ㅏㅓ', 'ㅗㅜ', 'ㅓㅗ', 'ㅜㅡ', 'ㅣㅡ', 'ㅏㅑ', 'ㅓㅕ', 'ㅗㅛ', 'ㅜㅠ', 'ㅏㅗ', 'ㅏㅣ', 'ㅗㅣ', 'ㅐㅏ', 'ㅔㅓ',
  'ㅘㅝ', 'ㅟㅢ', 'ㅚㅟ', 'ㅞㅝ', 'ㅙㅘ', 'ㅖㅕ',
  'ㄱㅋ', 'ㄱㄲ', 'ㅋㄲ', 'ㄷㅌ', 'ㄷㄸ', 'ㅌㄸ', 'ㅂㅍ', 'ㅂㅃ', 'ㅍㅃ', 'ㅈㅊ', 'ㅈㅉ', 'ㅊㅉ', 'ㅅㅆ',
  'ㄴㄷ', 'ㅁㅂ', 'ㅅㅈ', 'ㄴㄱ', 'ㅇㅎ', 'ㄹㄷ', 'ㄴㅁ', 'ㄴㅇ', 'ㅁㅇ', 'ㄴㅅ', 'ㅇㅁ', 'ㄱㄷ', 'ㄱㅂ', 'ㄹㄴ',
];
export const confusableWith = (j) =>
  CONFUSABLE.filter((p) => p.includes(j)).map((p) => p.replace(j, ''));

/**
 * One-letter variations of `word` that sound different from it, using only `known` letters
 * and only `bottoms` underneath. Caught stops (ㄱㅂㅅㅊ) are only tried in the last block,
 * because before another block they change sound and could end up matching the answer.
 */
export function nearMisses(word, known, bottoms) {
  const seen = new Set([soundKey(word)]);
  const out = [];
  [...word].forEach((s, i) => {
    const parts = split(s);
    parts.forEach((p, slot) => {
      if (!p) return;
      for (const alt of confusableWith(p)) {
        if (!known.has(alt)) continue;
        if (slot === 2 && (!bottoms.has(alt) || ('ㄱㅂㅅㅊ'.includes(alt) && i < word.length - 1))) continue;
        const next = [...parts];
        next[slot] = alt;
        const w = [...word];
        w[i] = join(...next);
        const candidate = w.join('');
        const key = soundKey(candidate);
        if (!seen.has(key)) {
          seen.add(key);
          out.push(candidate);
        }
      }
    });
  });
  return out;
}

/** First letter where two same-length spellings differ: { want, got } */
export function firstDifference(want, got) {
  const a = [...want].map(split);
  const b = [...got].map((s) => split(s) ?? []);
  for (let i = 0; i < a.length; i++)
    for (let k = 0; k < 3; k++) if (a[i][k] !== b[i]?.[k]) return { want: a[i][k], got: b[i]?.[k], ...(k === 2 && { bottom: true }) };
  return null;
}

/** What to listen for in the letter that differs. At the bottom of a block the same letter sounds different. */
export const cueFor = ({ want, bottom }, cues) => (bottom && cues['_' + want]) || cues[want];

const FAMILIES = ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅈㅊㅉ', 'ㅅㅆ'];
/** True for differences like ㄱ/ㅋ/ㄲ: same mouth position, different breath and pitch. */
export const samePlace = ({ want, got }) => FAMILIES.some((f) => want && got && f.includes(want) && f.includes(got));

/** Where a bottom letter slides into the empty ㅇ of the next block: [{ at, letter }] */
export const slides = (word) =>
  [...word].map(split).flatMap(([, , coda], i, all) =>
    'ㄱㄴㄷㄹㅁㅂㅅㅈㅊㅋㅌㅍㄲㅆ'.includes(coda || '-') && all[i + 1]?.[0] === 'ㅇ' ? [{ at: i, letter: coda }] : []);

/** The word written the way it is said once those letters have moved: 음악 -> 으막 */
export function linked(word, { keep = false, drop = false } = {}) {
  const parts = [...word].map(split);
  for (const { at, letter } of slides(word)) {
    if (!keep) parts[at][2] = '';
    if (!drop) parts[at + 1][0] = letter;
  }
  return parts.map((p) => join(...p)).join('');
}

/** Which sounds an answer took for each other: 고 heard as 거 gives ['ㅓ/ㅗ']; letters at the bottom get a _. */
export function mixUps(word, got) {
  const a = [...word], b = [...got];
  if (a.length !== b.length || !b.every(split)) return [];
  return a.flatMap((block, i) => split(block).flatMap((letter, k, parts) => {
    const other = split(b[i])[k];
    const swapped = parts.map((p, n) => (n === k ? other : p));
    if (letter === other || soundKey(join(...swapped)) === soundKey(block)) return [];
    return [[letter, other].map((j) => (k === 2 ? '_' : '') + j).sort().join('/')];
  }));
}

/** Both changes at once: 고 with 코 and 거 gives 커. Null if they change the same letter. */
function bothChanges(word, x, y) {
  const [w, a, b] = [word, x, y].map((t) => [...t].map(split));
  let clash = false;
  const out = w.map((block, i) => join(...block.map((letter, k) => {
    const inX = a[i][k] !== letter, inY = b[i][k] !== letter;
    if (inX && inY) clash = true;
    return inX ? a[i][k] : b[i][k];
  })));
  return clash ? null : out.join('');
}

/**
 * The word and three wrong answers. They form a square, 고 코 거 커: every answer is as close to the others
 * as the right one, so it can't be found by looking for what the answers have in common.
 * A plain/puffed/tight rival (고 for 코) comes first when there is one: it's the hardest contrast.
 * `rival` ('ㅓ/ㅗ') asks for one particular contrast instead.
 */
export function choicesFor(word, known, bottoms, fair = () => true, rival) {
  const near = shuffle(nearMisses(word, known, bottoms).filter(fair));
  near.sort((a, b) => samePlace(firstDifference(word, b)) - samePlace(firstDifference(word, a)));
  const wanted = near.filter((w) => mixUps(word, w).includes(rival));
  if (wanted.length) near.sort((a, b) => wanted.includes(b) - wanted.includes(a));
  for (const x of wanted.length ? wanted : near)
    for (const y of near) {
      const both = x !== y && bothChanges(word, x, y);
      const all = [word, x, y, both];
      if (both && fair(both) && new Set(all.map(soundKey)).size === 4) return shuffle(all);
    }
  return shuffle([word, ...near.slice(0, 3)]);
}

/** How many letters must change to turn one word into another. */
export function distance(a, b) {
  const [x, y] = [letters(a), letters(b)];
  let row = y.map((_, i) => i + 1);
  row.unshift(0);
  x.forEach((p, i) => {
    const next = [i + 1];
    y.forEach((q, k) => next.push(Math.min(row[k + 1] + 1, next[k] + 1, row[k] + (p !== q))));
    row = next;
  });
  return row.at(-1);
}

/** Two letters at the bottom of a block: which one is said when no vowel follows. */
export const CLUSTERS = Object.fromEntries(
  ['ㄳㄱㅅㄱ', 'ㄵㄴㅈㄴ', 'ㄶㄴㅎㄴ', 'ㄺㄹㄱㄱ', 'ㄻㄹㅁㅁ', 'ㄼㄹㅂㄹ', 'ㄽㄹㅅㄹ', 'ㄾㄹㅌㄹ', 'ㄿㄹㅍㅍ', 'ㅀㄹㅎㄹ', 'ㅄㅂㅅㅂ']
    .map(([cluster, first, second, said]) => [cluster, { first, second, said, silent: said === first ? second : first }]));

/** How a consonant sounds at the bottom of a block: ㅅ is a caught t. */
const caught = (j) => ['ㄱㄲㅋ', 'ㄷㅌㅅㅆㅈㅊ', 'ㅂㅍ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅇ'].find((same) => same.includes(j || '-'))?.[0];

/**
 * Where two neighbouring consonants change each other: [{ at, rule, bottom, next, to }]
 *  - nose: 국민 -> 궁민, the bottom letter becomes `to`      - flow: 핀란드 -> 필란드, 칼날 -> 칼랄, both become ㄹ
 *  - after: 대통령 -> 대통녕, the next letter becomes ㄴ     - puff: 북한 -> 부칸, both melt into `to`
 *  - tight: 학교 -> 학꾜, the next letter becomes its tight twin
 */
export const changes = (word) =>
  [...word].map(split).flatMap(([, , bottom], at, all) => {
    const said = caught(bottom), next = all[at + 1]?.[0], found = (rule, to) => [{ at, rule, bottom, next, to }];
    if (!said || !next) return [];
    if ('ㄱㄷㅂ'.includes(said) && 'ㄴㅁ'.includes(next)) return found('nose', { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' }[said]);
    if (['ㄴㄹ', 'ㄹㄴ'].includes(said + next)) return found('flow', 'ㄹ');
    if ('ㅁㅇ'.includes(said) && next === 'ㄹ') return found('after', 'ㄴ');
    if ('ㄱㄷㅂ'.includes(said) && next === 'ㅎ') return found('puff', { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ' }[said]);
    const tight = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' }[next];
    if ('ㄱㄷㅂ'.includes(said) && tight) return found('tight', tight);
    return [];
  });

/** The word written the way it is said after those changes, and two wrong answers: letter by letter, and half changed. */
export function changed(word) {
  const write = (how) => {
    const parts = [...word].map(split);
    for (const { at, rule, to } of changes(word)) how(rule, parts[at], parts[at + 1], to);
    return parts.map((p) => join(...p)).join('');
  };
  return {
    said: write((rule, here, next, to) => {
      if (rule === 'puff') here[2] = '';
      else if (rule === 'nose' || rule === 'flow') here[2] = to;
      if (rule !== 'nose') next[0] = to;
    }),
    wrongs: [word, write((rule, here, next) => {
      if ('nose puff tight'.includes(rule)) here[2] = '';
      else if (rule === 'flow') here[2] = next[0] = 'ㄴ';
      else here[2] = 'ㄹ';
    })],
  };
}

/** How a word or a line is said, in Hangul, when that differs from its spelling: 입구 -> 입꾸. Null when it doesn't, or when only a rule missing here could tell. */
export function spoken(text) {
  const words = text.split(' ');
  if (words.some((w) => ![...w].every((s) => split(s)) || [...w].some((s) => CLUSTERS[split(s)[2]] || split(s)[2] === 'ㅎ'))) return null;
  const said = words.map((w) => linked(changed(w).said)).join(' ');
  return said === text ? null : said;
}
