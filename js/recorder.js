// Recording the visitor and playing recordings back to back. Nothing leaves the browser, and nothing is kept:
// a recording lives in memory until the page changes. The microphone is only on while recording.
import { urlOf } from './audio.js';
import { wordIn } from './voice.js';

const LONGEST = 4000; // ms
let context, playing = [];
const audio = () => (context ??= new AudioContext());

export const canRecord = () => Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && window.AudioContext);

/** Decoded sound, cut down to the word itself: { samples, rate }, or null when nothing can be heard. */
async function toClip(bytes) {
  const buffer = await audio().decodeAudioData(bytes);
  const all = buffer.getChannelData(0), span = wordIn(all, buffer.sampleRate);
  return span && { samples: all.slice(...span), rate: buffer.sampleRate };
}

const known = new Map();
/** The Korean recording of a word. */
export function koreanClip(word, by) {
  const url = urlOf(word, by);
  if (!known.has(url)) {
    const clip = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status)))).then(toClip);
    clip.catch(() => known.delete(url)); // let the next tap try again
    known.set(url, clip);
  }
  return known.get(url);
}

export function hush() {
  for (const p of playing) p.stop();
  playing = [];
}

/** Play clips one after the other, equally loud. */
export async function playClips(...clips) {
  hush();
  const ctx = audio();
  await ctx.resume();
  let at = ctx.currentTime + 0.05;
  for (const { samples, rate } of clips) {
    const buffer = ctx.createBuffer(1, samples.length, rate), source = ctx.createBufferSource(), gain = ctx.createGain();
    buffer.copyToChannel(samples, 0);
    source.buffer = buffer;
    gain.gain.value = 0.8 / (samples.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1);
    source.connect(gain).connect(ctx.destination);
    source.start(at);
    at += buffer.duration + 0.35;
    playing.push(source);
  }
}

/**
 * Record one word. Stops by itself after the word, or when `stop` is called. `wanted` is asked now and then
 * whether the recording is still needed. `clip` fails with a reason: 'denied', 'none' (no microphone) or 'failed'.
 */
export async function record(wanted) {
  hush();
  const ctx = audio();
  ctx.resume(); // asked for during the tap, as phones require
  let stream;
  try {
    // Phone calls clean up the voice in ways that would hide the puff of air.
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  } catch (e) {
    throw new Error({ NotAllowedError: 'denied', NotFoundError: 'none' }[e.name] ?? 'failed');
  }
  const off = () => stream.getTracks().forEach((t) => t.stop());
  if (!wanted()) {
    off();
    throw new Error('left');
  }
  let recorder, source, timer;
  try {
    recorder = new MediaRecorder(stream);
    const meter = ctx.createAnalyser(), wave = new Float32Array(meter.fftSize), chunks = [], began = performance.now();
    try {
      source = ctx.createMediaStreamSource(stream);
      source.connect(meter);
    } catch { /* some headsets: without the meter, the visitor ends the recording with the button */ }
    let most = 0, quietSince = began;
    const stop = () => recorder.state !== 'inactive' && recorder.stop();
    timer = setInterval(() => {
      const t = performance.now();
      meter.getFloatTimeDomainData(wave);
      const now = Math.sqrt(wave.reduce((a, v) => a + v * v, 0) / wave.length);
      most = Math.max(most, now);
      if (now > most * 0.15) quietSince = t;
      if (!wanted() || t - began > LONGEST || (most > 0.03 && t - began > 600 && t - quietSince > 700)) stop();
    }, 50);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    const ended = new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = () => reject(new Error('failed'));
    });
    recorder.start();
    const clip = ended.finally(() => {
      clearInterval(timer);
      source?.disconnect();
      off();
    }).then(async () => {
      const blob = new Blob(chunks, { type: recorder.mimeType });
      return blob.size ? toClip(await blob.arrayBuffer()) : null;
    })
      .catch(() => { throw new Error('failed'); });
    return { stop, clip };
  } catch {
    clearInterval(timer);
    source?.disconnect();
    off();
    throw new Error('failed');
  }
}
