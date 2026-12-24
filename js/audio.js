import { RECORDINGS as COURSE } from './recordings.js';
import { RECORDINGS as EXTRA } from './recordings.extra.js';
import { RECORDINGS as SPANISH } from './recordings.es.js';
import { RECORDINGS as JAPANESE } from './recordings.ja.js';
import { RECORDINGS as CHINESE } from './recordings.zh.js';

export const RECORDINGS = { ...CHINESE, ...JAPANESE, ...SPANISH, ...EXTRA, ...COURSE };

/**
 * Recordings whose first consonant is hard to place even for a Korean ear, or whose starting pitch
 * is unusual for the speaker. No quiz offers their plain/puffed/tight rival (비 for 피).
 */
export const UNCLEAR_START = new Set(['비', '피', '도시', '차']);

const site = new URL('../', import.meta.url); // pages in other languages live one folder down

let current;
const cache = new Map();

/** Get recordings ready so the first tap plays at once. */
export function preload(words) {
  for (const w of words)
    for (const { url } of RECORDINGS[w] ?? [])
      if (!cache.has(url)) {
        const a = new Audio();
        a.preload = 'auto';
        a.src = new URL(url, site);
        cache.set(url, a);
      }
}

/** The address of a recording: by a given speaker, or the first one. */
export const urlOf = (word, by) => new URL(RECORDINGS[word].find((t) => !by || t.by === by).url, site).href;

/** Speakers who recorded every one of these words. */
export const sharedVoices = (words) =>
  [...new Set(RECORDINGS[words[0]].map((t) => t.by))].filter((by) => words.every((w) => RECORDINGS[w].some((t) => t.by === by)));

/** Plays a real recording, picking among speakers unless `by` names one. Resolves to 'ok', 'blocked' or 'failed'. */
export async function play(word, rate = 1, by) {
  const takes = RECORDINGS[word]?.filter((t) => !by || t.by === by);
  if (!takes?.length) return 'failed';
  preload([word]);
  current?.pause();
  const { url } = takes[Math.floor(Math.random() * takes.length)];
  const a = (current = cache.get(url));
  a.currentTime = 0;
  a.playbackRate = rate;
  try {
    await a.play();
    return 'ok';
  } catch (e) {
    if (e.name === 'AbortError') return 'ok'; // another sound was started
    if (e.name === 'NotAllowedError') return 'blocked';
    cache.delete(url); // let the next tap try again
    return 'failed';
  }
}
