// Saying words aloud: record yourself, then hear a Korean speaker and yourself back to back.
import { CONTRASTS, CUES, LESSONS, WORDS, T } from './course.js';
import { split } from './hangul.js';
import { PITCH } from './pitch.js';
import { canRecord, hush, koreanClip, playClips, record } from './recorder.js';
import { finished } from './store.js';
import { pitchLine } from './steps.js';
import { compareStarts, contour, linesOf, pitchPairs } from './voice.js';
import { h, ko, show, shuffle } from './ui.js';

/** Buttons for one word: the Korean voice, recording, and playing your own. `changed` hears of every new recording. */
function voiceButtons(word, by, note, changed) {
  let mine = null, running = null, busy = false;
  const say = (text) => { note.textContent = text; };
  const korean = async () => {
    try { return await koreanClip(word, by); } catch { say(T.audio.failed); }
  };
  const guard = (f) => async () => {
    try { await f(); } catch { say(T.audio.failed); }
  };
  const listen = h('button', { onclick: guard(async () => { const k = await korean(); if (k) await playClips(k); }) }, T.audio.listen);
  const own = h('button', { onclick: guard(() => playClips(mine)) }, T.speak.mine);
  const both = h('button', { onclick: guard(async () => { const k = await korean(); if (k) await playClips(k, mine); }) }, T.speak.both);
  const mic = h('button', { className: 'primary mic', onclick: async () => {
    if (running) return running.stop();
    if (busy || document.querySelector('.mic.on')) return;
    busy = true;
    say('');
    try {
      running = await record(() => mic.isConnected);
      mic.classList.add('on');
      mic.textContent = T.speak.stop;
      say(T.speak.now);
      const clip = await running.clip;
      if (clip) mine = clip;
      say(clip ? '' : T.speak.silent);
      if (clip) {
        draw();
        changed(mine);
        if (mic.isConnected) await playClips(...[await korean(), mine].filter(Boolean));
      }
    } catch (e) {
      say(T.speak.problems[e.message] ?? T.speak.problems.failed);
    }
    running = null;
    busy = false;
    mic.classList.remove('on');
    draw();
  } });
  const draw = () => {
    if (!running || !mic.classList.contains('on')) mic.textContent = mine ? T.speak.again : T.speak.record;
    own.hidden = both.hidden = !mine;
  };
  draw();
  return { listen, mic, own, both };
}

// ---------- words ----------
/** Words of the last lesson first, then those of earlier ones. Beginners get lesson 1. */
function wordsToSay() {
  const done = finished().filter((id) => LESSONS[id - 1]), last = done.at(-1) ?? 1;
  const of = (ids) => shuffle(Object.values(WORDS).filter((w) => ids.includes(w.lesson) && !w.extra)).map((w) => w.ko);
  return [...of([last]), ...of(done.filter((id) => id !== last))];
}

/** What to mind in a word: its first consonant, and the vowels that are easily confused. */
function tips(word) {
  const [first] = split(word[0]), vowels = [...word].map((s) => split(s)[1]);
  return [...new Set([first, ...vowels.filter((v) => 'ㅓㅗㅡㅜ'.includes(v))])].filter((j) => CUES[j] && !'ㅇㄴㅁㄹ'.includes(j)).slice(0, 3);
}

function wordRound() {
  const words = wordsToSay(), box = h('div');
  let at = 0;
  function draw() {
    const word = words[at % words.length], note = h('p', { className: 'type-note', role: 'status' });
    const { listen, mic, own, both } = voiceButtons(word, undefined, note, () => {});
    hush();
    box.replaceChildren(
      h('div', { className: 'stage type' },
        h('div', { className: 'target', lang: 'ko' }, word),
        h('p', { className: 'muted' }, WORDS[word].said && [ko(`[${WORDS[word].said}]`), ' '], WORDS[word].means),
        h('div', { className: 'row center' }, listen, mic),
        note,
        h('div', { className: 'row center' }, both, own)),
      tips(word).length > 0 && h('ul', { className: 'cues' }, tips(word).map((j) => h('li', {}, ko(j), `: ${CUES[j]}`))) || '',
      h('div', { className: 'row' }, h('button', { onclick: () => { at++; draw(); } }, T.speak.next)));
  }
  draw();
  return box;
}

// ---------- pairs that differ in how high they start ----------
function pairRound() {
  const pairs = pitchPairs(CONTRASTS), box = h('div');
  let at = 0;
  function draw() {
    const { words, by } = pairs[at % pairs.length], clips = {};
    const verdict = h('p', { className: 'verdict', role: 'status' });
    const mineBoxes = words.map(() => h('div'));
    hush();
    const changed = (word) => (clip) => {
      clips[word] = contour(clip.samples, clip.rate);
      const lines = linesOf(words.map((w) => clips[w] ?? []));
      lines.forEach((runs, i) => mineBoxes[i].replaceChildren(...(runs.length ? [h('p', { className: 'muted' }, T.speak.you), pitchLine(runs)] : [])));
      const lost = words.find((w) => clips[w]?.length === 0);
      const text = (lost ? T.speak.unmeasured(ko(lost))
        : words.some((w) => !clips[w]) ? []
        : T.speak[compareStarts(...words.map((w) => clips[w]))](...words.map((w) => ko(w))));
      verdict.replaceChildren(...text.map((t) => t.cloneNode?.(true) ?? t)); // a word can come up twice in one message
      if (text.length) verdict.scrollIntoView({ block: 'nearest' });
    };
    box.replaceChildren(
      h('div', { className: 'stage' },
        h('div', { className: 'say-pair' }, words.map((word, i) => {
          const note = h('p', { className: 'type-note', role: 'status' });
          const { listen, mic, own } = voiceButtons(word, by, note, changed(word));
          return h('div', {},
            h('div', { className: 'target', lang: 'ko' }, word),
            h('p', { className: 'muted' }, WORDS[word].means),
            h('p', { className: 'muted' }, T.speak.korean), pitchLine(PITCH[word][by]),
            listen, mic, note, mineBoxes[i], own);
        })),
        verdict),
      h('p', { className: 'muted' }, T.speak.onlyStart),
      h('div', { className: 'row' }, h('button', { onclick: () => { at++; draw(); } }, T.speak.nextPair)));
  }
  draw();
  return box;
}

const ROUNDS = [wordRound, pairRound];
export function speakPage() {
  document.title = T.title.speak;
  const place = h('div'), text = h('p');
  const start = (i) => {
    tabs.forEach((t, k) => t.setAttribute('aria-pressed', String(k === i)));
    text.textContent = T.speak.intros[i];
    place.replaceChildren(ROUNDS[i]());
  };
  const tabs = T.speak.tabs.map((name, i) => h('button', { onclick: () => start(i) }, name));
  show(
    h('h1', {}, T.speak.title),
    canRecord()
      ? [h('div', { className: 'row tabs levels', role: 'group', 'aria-label': T.speak.title }, tabs), text, place]
      : h('p', { role: 'alert' }, T.speak.problems.old),
    h('p', { className: 'muted privacy' }, T.speak.privacy));
  if (canRecord()) start(0);
}
