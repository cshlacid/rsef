// Progress as a short piece of text that fits in a link, and back.
// Only a-z, 0-9, '.' and '-', so that it survives messengers and letters turned into small ones.
const HOUR = 3600000, DAY = 24 * HOUR;
const LONGEST = 35; // days, the longest gap in store.js

const num = (n, width) => Math.round(n).toString(36).padStart(width, '0');
const val = (text) => parseInt(text, 36);
const cut = (text, size) => text.match(new RegExp(`.{${size}}`, 'g')) ?? [];

/**
 * Characters that stand for a text: four for a word (a test makes sure that no two words share them), five to tell
 * whether a link is whole.
 */
export function mark(text, width = 4) {
  let n = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return num(((n ^ (n >>> 15)) >>> 0) % 36 ** width, width);
}

/** `lang`, version, finished lessons, words to review, mix-ups, reading speeds, check. */
export function pack(state, lang) {
  const done = Array.from({ length: Math.max(0, ...Object.keys(state.done).map(Number)) }, (_, i) =>
    (state.done[i + 1] == null ? '--' : num(state.done[i + 1], 2))).join('');
  const groups = {}; // the words of one lesson usually come back together
  for (const [word, { box, due }] of Object.entries(state.cards)) (groups[box + num(due / HOUR, 4)] ??= []).push(mark(word));
  const cards = Object.entries(groups).map(([when, words]) => when + words.join('')).join('-');
  const mixed = Object.entries(state.mixed ?? {}).map(([pair, n]) => n + [...pair].map((c) => num(c.charCodeAt(0), 4)).join('')).join('-');
  const speeds = (state.speeds ?? []).map((v) => num(Math.min(v, 1295), 2)).join('');
  const text = [`${lang}1`, done, cards, mixed, speeds].join('.');
  return `${text}.${mark(text, 5)}`;
}

/** The packed text inside a link or message, or nothing. */
export const findPacked = (text) => text.toLowerCase().match(/(?:en|es|ja|zh|tw)1(?:\.[a-z0-9-]*){4}\.[a-z0-9]{5}(?![a-z0-9])/)?.[0] ?? null;
export const langOf = (packed) => packed.slice(0, 2);

/** The progress in a packed text, or null when it is damaged. Words and lessons this course doesn't have are left out. */
export function unpack(packed, { words, lessons, now = Date.now() }) {
  const at = packed.lastIndexOf('.');
  if (mark(packed.slice(0, at), 5) !== packed.slice(at + 1)) return null;
  const [, done, cards, mixed, speeds] = packed.split('.');
  const known = new Map(words.map((w) => [mark(w), w]));
  const out = { done: {}, cards: {}, mixed: {}, speeds: cut(speeds, 2).map(val).filter((v) => v > 0).slice(-10) };
  cut(done, 2).slice(0, lessons).forEach((v, i) => { if (v !== '--') out.done[i + 1] = Math.min(100, val(v)); });
  for (const group of cards.split('-').filter(Boolean)) {
    const box = Math.min(5, Math.max(1, val(group[0]))), due = Math.min(val(group.slice(1, 5)) * HOUR, now + LONGEST * DAY);
    for (const m of cut(group.slice(5), 4)) if (known.has(m)) out.cards[known.get(m)] = { box, due };
  }
  for (const one of mixed.split('-').filter(Boolean)) {
    const pair = cut(one.slice(1), 4).map((c) => String.fromCharCode(val(c))).join('');
    if (/^(_?)[ㄱ-ㅣ]\/\1[ㄱ-ㅣ]$/.test(pair)) out.mixed[pair] = Math.min(8, val(one[0]));
  }
  return out;
}
