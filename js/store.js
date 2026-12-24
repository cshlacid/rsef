// Progress lives in this browser only.
import { LANG } from './course.js';

const KEY = `hangul-first.${LANG}.v1`; // each language edition has its own lessons
const DAY = 86400000;
const GAPS = [0, 1, 3, 7, 16, 35]; // days until a word returns, by box

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s?.done && s?.cards) return s;
  } catch {}
  return { done: {}, cards: {} };
}
const state = load();
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {} // private mode: the lesson still works, it just isn't remembered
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

/** Right moves a due word one box up (longer gap); wrong sends it back to tomorrow. */
export function grade(word, right, now = Date.now()) {
  const card = state.cards[word];
  if (right && card && card.due > now) return; // practising early doesn't earn a longer gap
  const box = right ? Math.min((card?.box ?? 0) + 1, GAPS.length - 1) : 1;
  state.cards[word] = { box, due: now + GAPS[box] * DAY };
  save();
}

export const dueWords = (now = Date.now()) =>
  Object.entries(state.cards)
    .filter(([, c]) => c.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([w]) => w);
