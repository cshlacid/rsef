// Progress lives in this browser only.
import { LANG, LESSONS } from './course.js';

const KEY = `hangul-first.${LANG}.v1`; // each language edition has its own lessons
const DAY = 86400000;
const GAPS = [0, 1, 3, 7, 16, 35]; // days until a word returns, by box

/** Until 2026-12-24 the combined vowels were one lesson, with this number. Now they are two. */
const SPLIT = { en: 12, es: 14, ja: 10, zh: 10, tw: 10 };

/** Progress saved before then: later lessons move up by one, and whoever did the old lesson has done both halves. */
export function renumber(s, at) {
  const now = (id) => (typeof id === 'number' && id >= at ? id + 1 : id);
  const done = Object.fromEntries(Object.entries(s.done).map(([id, score]) => [now(+id), score]));
  if (s.done[at] != null) done[at] = s.done[at];
  const { open } = s;
  return {
    ...s, done, split: true,
    ...(open && { open: {
      ...open, ...(open.id && { id: now(open.id) }),
      ...(open.choice && { choice: { ...open.choice, upTo: now(open.choice.upTo) } }),
      steps: open.steps.map((x) => ({ ...x, show: x.show.map(now) })),
      wrong: open.wrong.map((x) => x.map(now)),
    } }),
  };
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    // A browser may still hold the old lessons for some minutes after an update: then leave everything as it is.
    if (s?.done && s?.cards) return s.split || !LESSONS[SPLIT[LANG]].fresh.includes('ㅖ') ? s : renumber(s, SPLIT[LANG]);
  } catch {}
  return { done: {}, cards: {}, split: true };
}
const state = load();
// The site may be open in a second tab. What was learned there must not be overwritten from here.
const readAgain = () => {
  for (const part of Object.keys(state)) delete state[part];
  Object.assign(state, load());
};
globalThis.window?.addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) readAgain(); });
globalThis.window?.addEventListener('pageshow', (e) => { if (e.persisted) readAgain(); }); // the Back button woke up an old page
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch { return false; } // private mode: the lesson still works, it just isn't remembered
};

export const scoreOf = (id) => state.done[id];
export const finished = () => Object.keys(state.done).map(Number).sort((a, b) => a - b);
export const started = () => Object.keys(state.done).length > 0;

/** The lesson, review or practice round that is still open, or nothing. */
export const openSession = () => state.open ?? null;
export function keepSession(session) {
  if (session) state.open = session;
  else delete state.open;
  save();
}

export function finishLesson(id, percent) {
  state.done[id] = Math.max(percent, state.done[id] ?? 0);
  save();
}

/**
 * Sounds the learner takes for each other, 'ㅓ/ㅗ' -> 0 to 8. A mix-up counts 2 and a right answer takes 1 off,
 * so one slip is soon forgotten.
 */
export function noteMixUp(pair, change) {
  const mixed = (state.mixed ??= {});
  mixed[pair] = Math.min(8, Math.max(0, (mixed[pair] ?? 0) + change));
  if (!mixed[pair]) delete mixed[pair];
  save();
}
/** The worst three, once they have happened more than once. */
export const mixedUp = () =>
  Object.entries(state.mixed ?? {}).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([pair]) => pair);

/** Reading speed, in syllables a minute, for the last ten lists of new words. */
export const speeds = () => state.speeds ?? [];
export function noteSpeed(value) {
  state.speeds = [...speeds(), value].slice(-10);
  save();
}

/** Everything a link to another device carries (js/pack.js). */
export const progress = () => state;

/** Two devices' progress as one: the better score, and for each word what was learned last. */
export function combine(mine, theirs) {
  const asked = ({ box, due }) => due - GAPS[box] * DAY; // when the word last came up
  const done = { ...mine.done }, cards = { ...mine.cards }, mixed = { ...mine.mixed };
  for (const [id, score] of Object.entries(theirs.done)) done[id] = Math.max(score, done[id] ?? 0);
  for (const [word, card] of Object.entries(theirs.cards)) if (!cards[word] || asked(card) > asked(cards[word])) cards[word] = card;
  for (const [pair, n] of Object.entries(theirs.mixed)) mixed[pair] = Math.max(n, mixed[pair] ?? 0);
  const speeds = theirs.speeds.length > (mine.speeds ?? []).length ? theirs.speeds : mine.speeds ?? [];
  return { ...mine, done, cards, mixed, speeds };
}
/** False when this browser can't store anything. */
export function addProgress(theirs) {
  Object.assign(state, combine(state, theirs));
  return save();
}

/**
 * When the learner's day ends: at four in the morning. A word learned on one evening is ready from the next morning on,
 * not only at the same hour, so whoever comes back earlier in the day finds it too.
 */
export function endOfDay(now) {
  const end = new Date(now);
  if (end.getHours() >= 4) end.setDate(end.getDate() + 1);
  return end.setHours(4, 0, 0, 0);
}

/** Right moves a due word one box up (longer gap); wrong sends it back to tomorrow. */
export function grade(word, right, now = Date.now()) {
  const card = state.cards[word];
  if (right && card && card.due >= endOfDay(now)) return; // practising early doesn't earn a longer gap
  const box = right ? Math.min((card?.box ?? 0) + 1, GAPS.length - 1) : 1;
  state.cards[word] = { box, due: now + GAPS[box] * DAY };
  save();
}

/** One round of review a day is enough; more is offered, not asked for. */
export const reviewedToday = (now = Date.now()) => (state.reviewed ?? 0) >= endOfDay(now);
export function noteReview(now = Date.now()) {
  state.reviewed = endOfDay(now);
  save();
}

/** How far a word has come: 1 after the first time or a mistake, up to 5. */
export const boxOf = (word) => state.cards[word]?.box ?? 0;

export const dueWords = (now = Date.now()) =>
  Object.entries(state.cards)
    .filter(([, c]) => c.due < endOfDay(now))
    .sort((a, b) => a[1].due - b[1].due)
    .map(([w]) => w);
