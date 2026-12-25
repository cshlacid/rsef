// Turns the lesson and word lists of one language into the lookups the site uses.
import { changed, letters, linked, split } from './hangul.js';

/** Words are written as [Korean, meaning, can be recognised when read aloud, how it is said, wrong answers]. */
export function makeCourse(lessons, extraWords, listenWords) {
  const LESSONS = lessons.map((l, i) => ({
    bottom: '', ...l, id: i + 1,
    // `said` is set where the spelling and the sound part ways. Those words never go into hear-and-spell
    // quizzes, where someone who hears correctly would be marked wrong.
    words: l.words.map(([ko, means, loan = false, said, wrongs]) => ({
      ko, means, loan,
      ...(l.linking && { said: linked(ko), wrongs: [linked(ko, { drop: true }), linked(ko, { keep: true })] }),
      ...(l.changes && changed(ko)),
      ...(said && { said, wrongs }),
    })),
  }));

  function readableFrom(word) {
    const top = new Set([...word].flatMap((s) => split(s).slice(0, 2)));
    const bottom = [...word].map((s) => split(s)[2]).filter(Boolean);
    return Math.max(
      ...[...top].map((j) => LESSONS.find((l) => l.fresh.includes(j)).id),
      ...bottom.map((j) => LESSONS.find((l) => l.bottom.includes(j)).id));
  }

  /** Every word the site can use. Extra words count as belonging to the first lesson where they can be read. */
  const WORDS = Object.fromEntries(LESSONS.flatMap((l) => l.words.map((w) => [w.ko, { ...w, lesson: l.id }])));
  for (const [ko, means, loan = false] of extraWords)
    WORDS[ko] ??= { ko, means, loan, extra: true, lesson: readableFrom(ko) };
  // Listening-only words belong to no lesson, which keeps them out of every quiz.
  for (const [ko, means] of listenWords) WORDS[ko] ??= { ko, means, loan: false, lesson: Infinity };

  return {
    LESSONS, WORDS,
    /** Words that use a letter, clearest first: letter at the start, then shorter words. */
    wordsWith: (j) =>
      Object.values(WORDS)
        .filter((w) => letters(w.ko).includes(j))
        .sort((a, b) => !split(a.ko[0]).slice(0, 2).includes(j) - !split(b.ko[0]).slice(0, 2).includes(j) || a.ko.length - b.ko.length),
    /** Letters taught up to and including a lesson. */
    knownAt: (id) => new Set(LESSONS.filter((l) => l.id <= id).flatMap((l) => [...l.fresh])),
    /** Consonants taught at the bottom of a block, up to and including a lesson. */
    bottomsAt: (id) => new Set(LESSONS.filter((l) => l.id <= id).flatMap((l) => [...l.bottom])),
  };
}
