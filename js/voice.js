// Measuring a recorded voice: where the word is, and how high it starts. The same method as tools/pitch.py,
// which measures the Korean recordings. Everything runs in the visitor's browser.
import { sharedVoices } from './audio.js';
import { split } from './hangul.js';
import { PITCH } from './pitch.js';

const RATE = 16000, STEP = 160, WINDOW = 640; // 10 ms steps, 40 ms windows

/** To 16 kHz, averaging over neighbours so that high frequencies don't fold back into the voice range. */
function resample(samples, rate) {
  const ratio = rate / RATE, out = new Float32Array(Math.floor(samples.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const from = Math.max(0, Math.round((i - 0.5) * ratio)), to = Math.min(samples.length, Math.max(from + 1, Math.round((i + 1) * ratio)));
    let sum = 0;
    for (let k = from; k < to; k++) sum += samples[k];
    out[i] = sum / (to - from);
  }
  return out;
}

/** Take out rumble below the voice (two passes of a simple 60 Hz high-pass). */
function clean(x) {
  const keep = 1 / (1 + (2 * Math.PI * 60) / RATE);
  let y = x;
  for (let pass = 0; pass < 2; pass++) {
    const out = new Float32Array(y.length);
    for (let i = 1; i < y.length; i++) out[i] = keep * (out[i - 1] + y[i] - y[i - 1]);
    y = out;
  }
  const peak = y.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1;
  return y.map((v) => v / peak);
}

const hann = Float64Array.from({ length: WINDOW }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (WINDOW - 1)));
const LOW = Math.floor(RATE / 400), HIGH = Math.floor(RATE / 70);
const correlate = (f, lag) => {
  let sum = 0;
  for (let i = lag; i < f.length; i++) sum += f[i] * f[i - lag];
  return sum;
};
const base = Float64Array.from({ length: HIGH + 4 }, (_, lag) => Math.max(correlate(hann, lag) / correlate(hann, 0), 1e-3));

/** [Hz, how periodic from 0 to 1] by normalised autocorrelation. */
function pitch(frame) {
  const mean = frame.reduce((a, b) => a + b, 0) / WINDOW;
  const f = Float64Array.from(frame, (v, i) => (v - mean) * hann[i]);
  const all = correlate(f, 0);
  if (all <= 0) return [0, 0];
  const corr = new Float64Array(HIGH + 4);
  for (let lag = LOW - 4; lag < corr.length; lag++) corr[lag] = correlate(f, lag) / all / base[lag];
  const top = (from, to) => {
    let best = from;
    for (let i = from; i < to; i++) if (corr[i] > corr[best]) best = i;
    return best;
  };
  let k = top(LOW, HIGH);
  for (const part of [2, 3]) { // avoid falling an octave too low
    const j = Math.floor(k / part);
    if (j > LOW + 3 && corr[top(j - 3, j + 4)] > 0.9 * corr[k]) {
      k = top(j - 3, j + 4);
      break;
    }
  }
  return [RATE / k, corr[k]];
}

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

/** Voiced stretches of a word, [[ms from the first voiced moment, Hz], …] each. Empty if its start can't be measured. */
export function contour(samples, rate) {
  const x = clean(resample(samples, rate)), loud = [], hz = [], clear = [];
  for (let t = 0; t + WINDOW < x.length; t += STEP) {
    const frame = x.subarray(t, t + WINDOW), [h, c] = pitch(frame);
    loud.push(Math.sqrt(frame.reduce((a, v) => a + v * v, 0) / WINDOW));
    hz.push(h);
    clear.push(c);
  }
  const most = Math.max(...loud, 0);
  const stretches = (limit, shortest) => {
    const found = [];
    let start = -1;
    for (let i = 0; i <= loud.length; i++) {
      const voiced = i < loud.length && clear[i] > limit && loud[i] > 0.08 * most;
      if (voiced && start < 0) start = i;
      if (!voiced && start >= 0) {
        if (i - start >= shortest) found.push([start, i]);
        start = -1;
      }
    }
    return found;
  };
  // Very short vowels have few clear frames, so for those alone take in their less clear edges.
  const sure = stretches(0.75, 6);
  const runs = [...sure, ...stretches(0.65, 5).filter(([a, b]) => sure.every(([c, d]) => b <= c || a >= d))].sort((a, b) => a[0] - b[0]);
  // If the first stretch comes long after the word got loud, it is the second syllable: say nothing rather than something wrong.
  if (!runs.length || runs[0][0] - loud.findIndex((v) => v > 0.3 * most) > 10) return [];
  const first = runs[0][0];
  return runs.map(([a, b]) => {
    const smooth = hz.slice(a, b).map((_, i) => median(hz.slice(Math.max(a, a + i - 2), Math.min(b, a + i + 3))));
    return smooth.map((h, i) => [(a + i - first) * 10, h]).slice(1, -1);
  });
}

export const semitones = (hz, from) => 12 * Math.log2(hz / from);

/** How high a word starts, in Hz: the middle of its first 50 ms of voice. Null if it couldn't be measured. */
export const startOf = (runs) => (runs.length ? median(runs[0].slice(0, 5).map(([, h]) => h)) : null);

/** The stretch of a recording that holds the word, with a little room around it: [from, to] in samples. Null if it is silent. */
export function wordIn(samples, rate) {
  const step = Math.round(rate / 100), loud = [];
  for (let t = 0; t < samples.length; t += step) loud.push(Math.sqrt(samples.subarray(t, t + step).reduce((a, v) => a + v * v, 0) / step));
  const most = Math.max(...loud, 0);
  if (most < 0.01) return null;
  // Sudden clicks (a tap on the screen) are over within 30 ms; a word isn't.
  const on = loud.map((v) => v > Math.max(0.1 * most, 0.004)), solid = on.map((_, i) => on.slice(Math.max(0, i - 2), i + 3).filter(Boolean).length > 3);
  const from = solid.indexOf(true), to = solid.lastIndexOf(true);
  if (from < 0) return null;
  return [Math.max(0, (from - 12) * step), Math.min(samples.length, (to + 15) * step)];
}

/** Two or more words by the same voice, drawn around its middle pitch: [[ms, semitones], …] every 20 ms. */
export function linesOf(all) {
  const hz = all.flat(2).map(([, h]) => h);
  const middle = hz.length ? median(hz) : 1;
  return all.map((runs) => runs.map((r) => r.filter((_, i) => i % 2 === 0).map(([ms, h]) => [ms, semitones(h, middle)])));
}

/** Does the second word start higher than the first? In the Korean recordings the difference is 1.7 semitones or more. */
export function compareStarts(low, high) {
  const up = semitones(startOf(high), startOf(low));
  return up >= 1.5 ? 'higher' : up > -1 ? 'same' : 'lower';
}

/** [plain word, puffed or tight word] by one speaker, both measured; the clearest difference first. */
export function pitchPairs(CONTRASTS) {
  const pairs = CONTRASTS.strength.flatMap((set) => {
    const plain = set.find((w) => 'ㄱㄷㅂㅈ'.includes(split(w[0])[0]));
    const rival = set.find((w) => 'ㅋㅌㅍㅊㄲㄸㅃㅉ'.includes(split(w[0])[0]));
    const by = plain && rival && sharedVoices([plain, rival]).find((v) => PITCH[plain]?.[v] && PITCH[rival]?.[v]);
    return by ? [{ words: [plain, rival], by }] : [];
  });
  const gap = ({ words: [a, b], by }) => PITCH[b][by][0][0][1] - PITCH[a][by][0][0][1];
  return pairs.sort((a, b) => gap(b) - gap(a));
}
