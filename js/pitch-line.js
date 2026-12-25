// The small drawing of how a voice moves in a recording. As text, because tools/pages.mjs writes it into files too.
import { split } from './hangul.js';
import { PITCH } from './pitch.js';

/** Runs are [[ms, semitones], …] stretches; what doesn't fit the box is held at its edge. */
export function drawing(runs) {
  const at = ([ms, semitones]) => [Math.min(156, 8 + ms * 0.36), Math.min(64, Math.max(4, 8 + (7 - semitones) * 4.6))].map((v) => v.toFixed(1));
  const [x, y] = at(runs[0][0]);
  return `<svg viewBox="0 0 160 68" aria-hidden="true"><path class="middle" d="M4 40.2h152"/>${
    runs.map((run, i) => `<polyline class="${i ? '' : 'first'}" points="${run.map(at).join(' ')}"/>`).join('')}<circle cx="${x}" cy="${y}" r="4"/></svg>`;
}

/**
 * How the voice moved in this recording, on one scale for every word. Drawn only where pitch is what
 * tells the words apart: a plain consonant at the start (it begins low) against a puffed or tight one.
 */
export function pitchLines(set, by) {
  const starts = set.map((w) => split(w[0])[0]);
  if (new Set(starts).size < set.length || !starts.some((j) => 'ㄱㄷㅂㅈ'.includes(j)) || !set.every((w) => PITCH[w]?.[by])) return null;
  return (word) => drawing(PITCH[word][by]);
}
