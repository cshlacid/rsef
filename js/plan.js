// What a lesson asks, and in which order. A step is plain data, [kind, ...arguments], so that a lesson
// can be saved half-way and picked up again. app.js turns each step into an exercise.
import { changes, CLUSTERS, mixUps, nearMisses, slides, split } from './hangul.js';
import { shuffle } from './shuffle.js';

/** The letters of a word by place: 산 -> ㅅ ㅏ _ㄴ. The same letter at the bottom is a separate thing to learn. */
const places = (word) => [...word].flatMap((s) => {
  const [o, v, c] = split(s);
  return c ? [o, v, '_' + c] : [o, v];
});
const taughtIn = (l) => [...l.fresh, ...[...l.bottom].map((c) => '_' + c)];

/** The shortest words that between them introduce everything new in the lesson. */
export function firstMeetings(l) {
  const left = new Set(taughtIn(l));
  const chosen = [];
  for (const { ko: w } of [...l.words].sort((a, b) => a.ko.length - b.ko.length)) {
    const news = places(w).filter((x) => left.has(x));
    if (news.length) chosen.push(w);
    news.forEach((x) => left.delete(x));
  }
  return chosen;
}

/** Letters whose turn it is to come back: what a lesson teaches is spread over the three lessons after it. */
export const comingBack = (l, LESSONS) =>
  LESSONS.filter((x) => x.id < l.id && x.id >= l.id - 3).flatMap((x) =>
    taughtIn(x).filter((_, i) => x.id + 1 + (i % Math.min(3, LESSONS.length - x.id)) === l.id));

const SELDOM = 12; // a letter in fewer words than this hardly comes up by chance
const extra = (l) => (l.fresh || l.bottom || l.sets ? 1 : 2); // the last lessons teach no letters and have more room
/** Such letters from longer ago take turns, one or two a lesson: whichever has had the fewest turns so far. */
export function seldomTurn(l, { LESSONS, WORDS }) {
  const count = {}, turns = {};
  for (const w of Object.values(WORDS)) if (w.lesson !== Infinity && !w.said) for (const x of new Set(places(w.ko))) count[x] = (count[x] ?? 0) + 1;
  for (const at of LESSONS) {
    const now = LESSONS.filter((x) => x.id < at.id - 3).flatMap(taughtIn).filter((x) => count[x] < SELDOM)
      .sort((a, b) => (turns[a] ?? 0) - (turns[b] ?? 0) || count[a] - count[b]).slice(0, extra(at));
    if (at.id === l.id) return now;
    for (const x of now) turns[x] = (turns[x] ?? 0) + 1;
  }
}

/**
 * Three to six words from earlier lessons that between them bring those letters back, the recent ones first of all,
 * and one or two more for the seldom ones.
 */
export function oldWords(l, course) {
  const { LESSONS, WORDS } = course;
  const left = new Set(comingBack(l, LESSONS)), seldom = new Set(seldomTurn(l, course));
  const own = new Set(l.words.map((w) => w.ko));
  const pool = shuffle(Object.values(WORDS).filter((w) => w.lesson < l.id && !w.said && !own.has(w.ko)).map((w) => w.ko));
  const chosen = [];
  const gain = (w) => [...new Set(places(w))].reduce((sum, x) => sum + (left.has(x) ? 10 : seldom.has(x) ? 1 : 0), 0);
  const take = () => {
    const best = pool.reduce((a, b) => (gain(b) > gain(a) ? b : a));
    chosen.push(best);
    pool.splice(pool.indexOf(best), 1);
    places(best).forEach((x) => { left.delete(x); seldom.delete(x); });
  };
  while (pool.length && (chosen.length < 3 || (left.size && chosen.length < 6))) take();
  const most = chosen.length + extra(l);
  while (pool.length && seldom.size && chosen.length < most) take();
  return chosen;
}

/** Show the words one by one, and ask for each only after something else has come in between. */
function spaced(words, showIt, askIt, filler) {
  const steps = words.flatMap((w, i) => (i ? [showIt(w), askIt(words[i - 1])] : [showIt(w)]));
  if (words.length === 1 && filler) steps.push(filler);
  if (words.length) steps.push(askIt(words.at(-1)));
  return steps;
}

/** Two passes over the sets, so most contrasts come up with either word as the answer. */
export const twoPasses = (sets) => [...shuffle(sets), ...shuffle(sets)];

const ASK = ['build', 'pick', 'read'];
const ask = (w, i, id) => (ASK[i % 3] === 'read' ? ['read', w] : [ASK[i % 3], w, id]);

export function lessonPlan(l, course) {
  const { WORDS } = course;
  const meets = firstMeetings(l), heavy = meets.length >= 6;
  const plain = l.words.filter((w) => !w.loan).map((w) => w.ko);
  const loans = l.words.filter((w) => w.loan).map((w) => w.ko);
  const old = oldWords(l, course);
  const steps = [['tip', l.id]];

  if (l.linking || l.clusters || l.changes) {
    let some = shuffle(plain);
    if (l.changes) { // one word for each rule, or for each letter if there is one rule, is shown before the questions
      const kinds = new Set(l.words.map((w) => changes(w.ko)[0].rule)), kind = (w) => changes(w)[0][kinds.size > 1 ? 'rule' : 'to'];
      const first = some.filter((w, i) => some.findIndex((x) => kind(x) === kind(w)) === i);
      some = [...first, ...some.filter((w) => !first.includes(w))];
    }
    steps.push(...spaced(some.slice(0, 3), (w) => ['meetLink', w], (w) => ['link', w]));
    steps.push(...shuffle([
      ...some.slice(3, 8).map((w) => ['link', w]),
      ...some.slice(8, 11).map((w) => ['read', w]),
      ...old.map((w, i) => ask(w, i, l.id)),
    ]));
    return steps;
  }

  const filler = meets.length === 1 && old.length ? ['pick', old.shift(), l.id] : null;
  steps.push(...spaced(meets, (w) => ['meet', w, l.id], (w) => ['pick', w, l.id], filler));
  if (l.sets) steps.push(...twoPasses(l.sets).slice(0, heavy ? 4 : 6).map((set) => ['compare', set, shuffle(set)[0]]));
  // Words not met yet come first, so the lesson isn't the same few words again and again.
  const own = [...shuffle(plain.filter((w) => !meets.includes(w))), ...shuffle(plain.filter((w) => meets.includes(w)))].slice(0, heavy ? 3 : 5);
  const mixed = shuffle([...own, ...old]);
  if (mixed[0] === meets.at(-1)) mixed.push(mixed.shift());
  steps.push(...mixed.map((w, i) => ask(w, i, l.id)));
  // Words from outside the course show whether the letters were learned, not just the words.
  steps.push(...shuffle(Object.values(WORDS).filter((w) => w.extra && !w.loan && w.lesson === l.id)).slice(0, 2).map((w) => ['read', w.ko, true]));

  const news = new Set(taughtIn(l)), blocks = new Map();
  for (const w of meets) for (const s of w) if (places(s).some((x) => news.has(x))) blocks.set(s, w);
  steps.push(...shuffle([...blocks]).slice(0, 2).map(([s, w]) => ['write', s, w]));
  steps.push(...shuffle(loans).slice(0, 3).map((w) => ['decode', w]));
  return steps;
}

/** A check of everything the course teaches: few words that between them hold every letter, at the bottom too. */
export function checkPlan({ LESSONS, WORDS }) {
  const pool = shuffle(Object.values(WORDS).filter((w) => w.lesson !== Infinity && !w.said).map((w) => w.ko));
  const left = new Set(LESSONS.flatMap(taughtIn).filter((x) => pool.some((w) => places(w).includes(x)))), chosen = [];
  while (left.size) {
    const gain = (w) => new Set(places(w).filter((x) => left.has(x))).size / (w.length + 1); // short words first
    const best = pool.reduce((a, b) => (gain(b) > gain(a) ? b : a));
    chosen.push(best);
    places(best).forEach((x) => left.delete(x));
  }
  return shuffle(chosen).map((w, i) => ask(w, i, LESSONS.length));
}

/** What a word gives practice in: its letters and, where the sound differs from the spelling, the reason why. */
const practisesOf = (w) => [...new Set([...places(w), ...changes(w).map((c) => c.rule), ...(slides(w).length ? ['slide'] : []), ...([...w].some((s) => CLUSTERS[split(s)[2]]) ? ['two'] : [])])];
const known = new Map(); // choosing a round asks this thousands of times
const practises = (w) => known.get(w) ?? known.set(w, practisesOf(w)).get(w);

/** How many of the words give practice in each thing. */
const tally = (words) => {
  const count = new Map();
  for (const x of words.flatMap(practises)) count.set(x, (count.get(x) ?? 0) + 1);
  return count;
};

/**
 * The words of one review. A lesson a day brings back 30 to 50 words a day, far more than anyone will do. But the aim is
 * the letters: so out of the words that are due come the few that hold as many different letters as possible. Letters in
 * few of them go first, and so do words learned or missed last. `box` tells how far a word has come (js/store.js).
 */
export function reviewRound(due, box, count) {
  const left = [...due], out = [], all = tally(due), used = new Map();
  const worth = (w) => practises(w).reduce((sum, x) => sum + 1 / Math.sqrt(all.get(x)) / (1 + 3 * (used.get(x) ?? 0)), 0) * (box(w) === 1 ? 1.5 : 1);
  while (left.length && out.length < count) {
    const best = left.reduce((a, b) => (worth(b) > worth(a) ? b : a));
    left.splice(left.indexOf(best), 1);
    out.push(best);
    for (const x of practises(best)) used.set(x, (used.get(x) ?? 0) + 1);
  }
  return out;
}
/** Words that were due too, but whose every letter was just read in other words, more often right than wrong. */
export function doneWith(due, seen, missed) {
  const right = tally(seen.filter((w) => !missed.includes(w))), wrong = tally(missed);
  return due.filter((w) => !seen.includes(w) && practises(w).every((x) => (right.get(x) ?? 0) > (wrong.get(x) ?? 0)));
}

/** The questions that went wrong, asked in another way where there is one. */
export const againPlan = (wrong, id) =>
  shuffle(wrong).map((step) => {
    const [kind, w] = step;
    return kind === 'pick' ? ['build', w, id] : kind === 'build' ? ['read', w] : kind === 'read' ? ['pick', w, id] : step;
  });

/**
 * A round about the sounds someone mixes up (['ㅓ/ㅗ', '_ㄱ/_ㅂ']): recorded pairs side by side, and words
 * offered next to the very word they'd be taken for. `reached` is the last lesson the learner has done.
 */
export function mixUpPlan(pairs, { LESSONS, WORDS, CONTRASTS, knownAt, bottomsAt }, reached, count) {
  const sets = [...new Map([...Object.values(CONTRASTS).flat(), ...LESSONS.flatMap((l) => l.sets ?? [])].map((s) => [s.join(), s])).values()];
  const queues = pairs.map((pair) => {
    const compares = twoPasses(sets).flatMap((set) => {
      const words = set.filter((a) => set.some((b) => mixUps(a, b).join() === pair));
      return words.length ? [['compare', set, shuffle(words)[0]]] : [];
    });
    const picks = shuffle(Object.values(WORDS).filter((w) => w.lesson !== Infinity && !w.said)).flatMap(({ ko, lesson }) => {
      const id = LESSONS.find((l) => l.id >= Math.max(lesson, reached) && pair.split('/').every((j) =>
        (j[0] === '_' ? !j[1] || bottomsAt(l.id).has(j[1]) : knownAt(l.id).has(j))))?.id;
      const early = lesson <= Math.max(reached, id === undefined ? 0 : id);
      return id && early && nearMisses(ko, knownAt(id), bottomsAt(id)).some((x) => mixUps(ko, x).join() === pair) ? [['pick', ko, id, pair]] : [];
    });
    return Array.from({ length: Math.max(compares.length, picks.length) }, (_, i) => [compares[i], picks[i]]).flat().filter(Boolean);
  });
  const steps = [];
  for (let i = 0; steps.length < count && queues.some((q) => i < q.length); i++)
    for (const q of queues) if (q[i] && steps.length < count) steps.push(q[i]);
  // Some pairs have few words of their own: fill up by building words with either sound in them.
  const sounds = pairs.flatMap((p) => p.split('/')).filter((j) => j !== '_');
  const more = shuffle(Object.values(WORDS).filter((w) => w.lesson <= reached && !w.said && places(w.ko).some((j) => sounds.includes(j))));
  return [...steps, ...more.slice(0, count - steps.length).map((w) => ['build', w.ko, w.lesson])];
}

/** Can this step still be shown? A lesson saved before an update may name words that are gone. */
export const stillValid = ([kind, ...args], WORDS) =>
  (kind === 'write' ? args.slice(1) : kind === 'pick' ? args.slice(0, 1) : args).flat().filter((x) => typeof x === 'string').every((w) => WORDS[w]);
