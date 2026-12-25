// The exercises. Each one is a function of its content that returns a step: step(ctx) -> { el, start }.
import { LESSONS, LETTERS, BOTTOM, WORDS, LOAN_HINTS, CUES, knownAt, bottomsAt, T } from './course.js';
import { split, letters, compose, soundKey, choicesFor, firstDifference, cueFor, samePlace, confusableWith, slides, changes, distance, CLUSTERS } from './hangul.js';
import { h, ko, shuffle, listenButtons, mark } from './ui.js';
import { play, preload, sharedVoices, UNCLEAR_START } from './audio.js';
import { PITCH } from './pitch.js';
import { FACES, faceStyle } from './faces.js';
import { strokeOrder } from './strokes.js';
import { wordButtons } from './letters.js';

const nextButton = (ctx, label = T.continue) => h('button', { className: 'primary', onclick: () => ctx.next() }, label);

// ---------- step: the idea of the lesson ----------
export const tip = (l) => (ctx) =>
  h('section', {},
    h('h2', {}, l.title),
    h('p', {}, l.tip),
    h('div', { className: 'row' }, nextButton(ctx, T.lesson.start)),
    h('details', { className: 'inside' },
      h('summary', {}, T.lesson.inside),
      h('ul', { className: 'hints' },
        [...l.fresh].map((j) => h('li', {}, ko(j), h('span', {}, LETTERS[j]))),
        [...(l.bottom ?? '')].map((j) => h('li', {}, ko(j, 'c'), h('span', {}, BOTTOM[j])))),
      wordButtons(l.words.map((w) => w.ko), Infinity)));

// ---------- step: meet a block, whole first, then its letters ----------
export const meet = (word, fresh, bottoms) => (ctx) => {
  const audio = listenButtons(word);
  const more = h('div');
  const open = h('button', { className: 'primary', onclick: () => {
    const parts = [...word].map((s) => {
      const [o, v, c] = split(s);
      return h('span', {}, ko(o, 'o'), ' + ', ko(v, 'v'), c && [' + ', ko(c, 'c')]);
    });
    const tops = new Set([...word].flatMap((s) => split(s).slice(0, 2)).filter((j) => fresh.has(j)));
    const codas = new Set([...word].map((s) => split(s)[2]).filter((c) => bottoms.has(c)));
    more.replaceChildren(
      h('div', { className: 'parts' }, parts),
      h('ul', { className: 'hints' },
        [...tops].map((j) => h('li', {}, ko(j), h('span', {}, LETTERS[j]))),
        [...codas].map((j) => h('li', {}, ko(j, 'c'), h('span', {}, BOTTOM[j])))));
    const go = nextButton(ctx);
    open.replaceWith(go);
    go.focus();
  } }, T.step.apart);
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, T.step.meet),
      h('div', { className: 'stage' },
        h('div', { className: 'block' + (word.length > 1 ? ' long' : ''), lang: 'ko' }, word),
        h('p', { className: 'muted meaning' }, WORDS[word].means),
        audio.el, more),
      h('div', { className: 'row' }, open)),
  };
};

function feedback(box, message, ctx, extra) {
  const go = nextButton(ctx);
  box.replaceChildren(...[h('p', {}, message), extra, h('div', { className: 'row' }, go)].flat().filter(Boolean));
  go.focus();
}

/** Do two words start with a plain/puffed/tight pair, like 고 and 코? */
const rivalStart = (word, other) => {
  const [a, b] = [split(word[0])[0], split(other[0])[0]];
  return a !== b && samePlace({ want: a, got: b });
};
/** Would telling these two apart rest on a first consonant that isn't clear in the recording? */
const unfair = (word, other) => [word, other].some((w) => UNCLEAR_START.has(w)) && rivalStart(word, other);

const feedbackBox = () => h('div', { className: 'feedback', 'aria-live': 'polite' });

// ---------- step: hear it, pick the spelling ----------
export const pick = (word, lessonId, rival) => (ctx) => {
  const audio = listenButtons(word);
  const middle = LESSONS[lessonId - 1].middle;
  const fair = (w) => !unfair(word, w) && !(middle && rivalStart(word, w));
  const fb = feedbackBox();
  const buttons = choicesFor(word, knownAt(lessonId), bottomsAt(lessonId), fair, rival).map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok, w, buttons.map((b) => b.textContent));
    feedback(fb, ok ? T.step.yesMeans(ko(word), WORDS[word].means) : [...explain(word, w), T.step.listenAgain], ctx);
    if (!ok) audio.start();
  } }, w));
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, T.step.which),
      h('div', { className: 'stage' }, audio.el),
      h('div', { className: 'choices' }, buttons), fb),
  };
};

function explain(word, got) {
  const { want, got: heard } = firstDifference(word, got) ?? {};
  const is = T.step.itIs(ko(word));
  if (want && !heard) return [...is, ...T.step.withBottom(ko(want))];
  if (heard && !want) return [...is, ...T.step.noBottom(ko(heard))];
  return want ? [...is, ...T.step.with(ko(want)), ...T.step.not(ko(heard))] : is;
}

// ---------- step: read it, then find the matching sound ----------
const soundOf = (w) => soundKey(WORDS[w].said ?? w);

export const read = (word, isNew = false) => (ctx) => {
  const rivals = Object.values(WORDS)
    .filter((w) => w.lesson !== Infinity && soundOf(w.ko) !== soundOf(word) && !unfair(word, w.ko))
    .map((w) => ({ w: w.ko, far: distance(w.ko, word) + 2 * Math.abs(w.ko.length - word.length) + Math.random() }))
    .sort((a, b) => a.far - b.far).slice(0, 6);
  const wrong = [];
  for (const { w } of rivals) if (wrong.length < 2 && !wrong.some((x) => soundOf(x) === soundOf(w))) wrong.push(w);
  const options = shuffle([word, ...wrong]);
  preload(options);
  const fb = feedbackBox();
  const note = h('p', { className: 'muted note', role: 'status' });
  const rows = options.map((w, i) => {
    const name = 'ABC'[i];
    const choose = h('button', { onclick: () => {
      const ok = w === word;
      rows.forEach((r) => {
        r.choose.disabled = true;
        r.choose.replaceChildren(ko(r.w), h('span', { className: 'muted' }, ` ${WORDS[r.w].means}`));
        if (r.w === word) r.choose.className = 'right';
        else if (r.w === w) r.choose.className = 'wrong';
      });
      ctx.answer(word, ok);
      feedback(fb, (ok ? T.step.readRight(ko(word), WORDS[word].means, isNew) : T.step.readWrong(ko(word), WORDS[word].means)), ctx);
    } }, T.step.itsTake(name));
    const hear = h('button', { onclick: async () => {
      note.textContent = (await play(w)) === 'failed' ? T.audio.failedTap : '';
    } }, T.step.playTake(name));
    return { w, choose, el: h('div', { className: 'take' }, hear, choose) };
  });
  return h('section', {},
    h('h2', {}, T.step.read),
    h('p', {}, isNew ? T.step.readNew : T.step.readKnown),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word)),
    h('div', { className: 'takes' }, rows.map((r) => r.el)), note, fb);
};

// ---------- step: a word in other lettering ----------
export const typeface = (word, lessonId) => (ctx) => {
  const face = shuffle(Object.keys(FACES))[0];
  const audio = listenButtons(word);
  const fb = feedbackBox();
  const buttons = choicesFor(word, knownAt(lessonId), bottomsAt(lessonId)).map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok);
    feedback(fb, ok ? T.step.yesMeans(ko(word), WORDS[word].means) : [...explain(word, w), T.step.lookAgain], ctx, audio.el);
    audio.start();
  } }, w));
  return h('section', {},
    h('h2', {}, T.step.whichWord),
    h('p', { className: 'muted' }, T.step.style(T.signs.faces[face])),
    h('div', { className: 'stage' }, h('div', { className: 'block long' }, h('span', { lang: 'ko', style: faceStyle(face) }, word))),
    h('div', { className: 'choices' }, buttons), fb);
};

// ---------- step: similar sounds side by side, always in one voice ----------
/** One word's pitch as a drawn line. Runs are [[ms, semitones], …] stretches; what doesn't fit the box is held at its edge. */
export function pitchLine(runs) {
  const at = ([ms, semitones]) => [Math.min(156, 8 + ms * 0.36), Math.min(64, Math.max(4, 8 + (7 - semitones) * 4.6))].map((v) => v.toFixed(1));
  const box = h('div', { className: 'pitch' }), [x, y] = at(runs[0][0]);
  box.innerHTML = `<svg viewBox="0 0 160 68" aria-hidden="true"><path class="middle" d="M4 40.2h152"/>${
    runs.map((run, i) => `<polyline class="${i ? '' : 'first'}" points="${run.map(at).join(' ')}"/>`).join('')}<circle cx="${x}" cy="${y}" r="4"/></svg>`;
  return box;
}

/**
 * How the voice moved in this recording, on one scale for every word. Drawn only where pitch is what
 * tells the words apart: a plain consonant at the start (it begins low) against a puffed or tight one.
 */
export function pitchLines(set, by) {
  const starts = set.map((w) => split(w[0])[0]);
  if (new Set(starts).size < set.length || !starts.some((j) => 'ㄱㄷㅂㅈ'.includes(j)) || !set.every((w) => PITCH[w]?.[by])) return null;
  return (word) => pitchLine(PITCH[word][by]);
}

export const compare = (set, word) => (ctx) => {
  const by = shuffle(sharedVoices(set))[0];
  const audio = listenButtons(word, by), lines = pitchLines(set, by);
  const fb = feedbackBox();
  const buttons = set.map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok, w, set);
    const letterOf = (x) => firstDifference(x, set.find((y) => y !== x)).want;
    const cue = (x) => cueFor(firstDifference(x, set.find((y) => y !== x)), CUES);
    feedback(fb, T.step.sideBySide(ok, ko(word)), ctx, [
      h('div', { className: 'side' }, set.map((x) => h('div', {},
        h('button', { onclick: () => play(x, 1, by), 'aria-label': T.step.hear(x) }, ko(x), h('span', { className: 'muted' }, ` ${WORDS[x].means}`)),
        lines?.(x),
        h('p', { className: 'muted' }, ko(letterOf(x)), `: ${cue(x)}`)))),
      lines && h('p', { className: 'muted note' }, T.step.pitch),
    ]);
  } }, w));
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, T.step.which),
      h('div', { className: 'stage' }, audio.el),
      h('div', { className: 'choices' }, buttons), fb),
  };
};

// ---------- steps: words said differently from their spelling ----------
/** Why the word is said that way. */
function reason(word) {
  const turns = changes(word);
  if (turns.length) return turns.map(({ rule, bottom, next, to }) => {
    const [here, there, both] = [ko(bottom, 'c'), ko(next, 'c'), ko(to, 'c')];
    return rule === 'puff' ? T.step.melts(here, there, both) : rule === 'after' || next === 'ㄴ' && rule === 'flow' ? T.step.turnsAfter(there, here, both) : T.step.turnsBefore(here, there, both);
  });
  const at = [...word].findIndex((s) => CLUSTERS[split(s)[2]]);
  if (at < 0) return slides(word).map(({ at: i, letter }) => T.step.slides(ko(letter, 'c'), ko(word[i + 1])));
  const { first, second, said, silent } = CLUSTERS[split(word[at])[2]];
  const vowelNext = word[at + 1] && split(word[at + 1])[0] === 'ㅇ';
  if (vowelNext && second === 'ㅎ') return T.step.hSilent(ko('ㅎ', 'c'), ko(first, 'c'));
  if (vowelNext) return T.step.secondSlides(ko(first, 'c'), ko(second, 'c'));
  if (second === 'ㅎ') return T.step.hPuffs(ko(first, 'c'), ko('ㅎ', 'c'));
  const tight = WORDS[word].said[at + 1] && split(WORDS[word].said[at + 1])[0] === 'ㄸ';
  return [T.step.oneSaid(ko(said, 'c'), ko(silent, 'c')), tight && T.step.tightens(ko('ㄷ'))];
}

export const meetLink = (word) => (ctx) => {
  const audio = listenButtons(word);
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, T.step.twoWays),
      h('div', { className: 'stage' },
        h('div', { className: 'block long', lang: 'ko' }, word),
        h('p', { className: 'muted meaning' }, WORDS[word].means),
        audio.el,
        h('p', { className: 'reason' }, reason(word), T.step.itIsSaid(h('b', {}, ko(WORDS[word].said))))),
      h('div', { className: 'row center' }, nextButton(ctx))),
  };
};

export const link = (word) => (ctx) => {
  const { said: answer, wrongs } = WORDS[word];
  const audio = listenButtons(word);
  const fb = feedbackBox();
  const buttons = shuffle([answer, ...wrongs]).map((t) => h('button', { lang: 'ko', onclick: () => {
    const ok = t === answer;
    mark(buttons, answer, t);
    ctx.answer(word, ok);
    feedback(fb, T.step.linkReply(ok, reason(word)), ctx, audio.el);
    audio.start();
  } }, t));
  return h('section', {},
    h('h2', {}, T.step.howSaid),
    h('p', {}, T.step.howSaidText),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word), h('p', { className: 'muted meaning' }, WORDS[word].means)),
    h('div', { className: 'choices' }, buttons), fb);
};

// ---------- step: hear it, build it ----------
const VOWEL_TWINS = { ㅐ: 'ㅔ', ㅙ: 'ㅞ', ㅚ: 'ㅞ' };
const twin = (j) => VOWEL_TWINS[j] ?? j;

export const build = (word, lessonId) => (ctx) => {
  const audio = listenButtons(word);
  const need = letters(word);
  const known = knownAt(lessonId);
  const used = new Set(need.map(twin));
  const decoys = shuffle([...new Set(need.flatMap(confusableWith))].filter((j) => known.has(j) && !used.has(twin(j)) && !(UNCLEAR_START.has(word) && samePlace({ want: need[0], got: j })))).slice(0, 3);
  const typed = [];
  const slot = h('div', { className: 'slot', lang: 'ko', 'aria-live': 'polite' });
  const fb = feedbackBox();
  const text = () => compose(typed.map((t) => t.letter));
  const draw = () => {
    slot.textContent = text();
    undo.disabled = !typed.length;
  };
  const tiles = shuffle([...need, ...decoys]).map((letter) => {
    const button = h('button', { lang: 'ko', onclick: () => {
      typed.push({ letter, button });
      button.disabled = true;
      draw();
      if (typed.length === need.length) finish();
    } }, letter);
    return button;
  });
  const undo = h('button', { onclick: () => {
    typed.pop().button.disabled = false;
    draw();
  } }, T.step.undo);

  function finish() {
    const got = text();
    const whole = [...got].every(split);
    const ok = got === word || (whole && soundKey(got) === soundKey(word));
    [...tiles, undo].forEach((b) => (b.disabled = true));
    slot.classList.add(ok ? 'yes' : 'no');
    ctx.answer(word, ok, got);
    feedback(fb,
      got === word ? T.step.built(WORDS[word].means)
      : ok ? T.step.sameSound(ko(word))
      : T.step.youBuilt(ko(got), ko(word), ko(need.join(' '))), ctx);
    if (!ok) audio.start();
  }
  draw();
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, T.step.build),
      h('div', { className: 'stage' }, audio.el, slot),
      h('div', { className: 'tiles' }, tiles),
      h('div', { className: 'row center' }, undo), fb),
  };
};

// ---------- step: trace a block, then write it from memory ----------
export const write = (syllable, word) => (ctx) => {
  const SIZE = 640;
  const audio = listenButtons(word);
  const guide = h('span', { lang: 'ko', 'aria-hidden': 'true' }, syllable);
  const canvas = h('canvas', { width: SIZE, height: SIZE, 'aria-label': T.step.writingArea(syllable) });
  const pen = canvas.getContext('2d');
  let drawing = false;
  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * SIZE, ((e.clientY - r.top) / r.height) * SIZE];
  };
  const lineTo = (e) => {
    pen.lineTo(...point(e));
    pen.stroke();
  };
  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    Object.assign(pen, { lineWidth: 26, lineCap: 'round', lineJoin: 'round', strokeStyle: getComputedStyle(canvas).color });
    pen.beginPath();
    pen.moveTo(...point(e));
    lineTo(e);
  });
  canvas.addEventListener('pointermove', (e) => drawing && lineTo(e));
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => (drawing = false));

  const order = h('div', { className: 'order' }, split(syllable).filter(Boolean).map((j) => strokeOrder(j)));
  const title = h('h2');
  const text = h('p');
  const actions = h('div', { className: 'row center' });
  const clear = () => pen.clearRect(0, 0, SIZE, SIZE);
  const clearButton = () => h('button', { onclick: clear }, T.step.clear);
  const stage = (heading, body, showGuide, ...buttons) => {
    title.textContent = heading;
    text.textContent = body;
    guide.style.visibility = showGuide ? 'visible' : 'hidden';
    order.hidden = !showGuide;
    actions.replaceChildren(...buttons);
  };
  const trace = () => {
    clear();
    stage(T.step.trace, T.step.traceText, true,
      clearButton(), h('button', { className: 'primary', onclick: recall }, T.step.hideGuide));
  };
  const recall = () => {
    clear();
    stage(T.step.recall, T.step.recallText, false,
      clearButton(), h('button', { className: 'primary', onclick: compare }, T.step.compare));
    audio.start();
  };
  const compare = () =>
    stage(T.step.compare, T.step.compareText, true,
      h('button', { onclick: trace }, T.step.tryAgain), nextButton(ctx, T.step.looksRight));
  trace();
  return {
    start: audio.start,
    el: h('section', {}, title, text,
      word !== syllable && h('p', { className: 'muted' }, T.step.partOf(ko(word))),
      audio.el, order, h('div', { className: 'pad' }, guide, canvas), actions),
  };
};

// ---------- step: read a word learners already know ----------
const LOANS = Object.values(WORDS).filter((w) => w.loan);

export const decode = (word) => (ctx) => {
  const answer = WORDS[word].means;
  const audio = listenButtons(word);
  const fb = feedbackBox();
  const options = shuffle(LOANS.filter((w) => w.ko !== word)).slice(0, 3).map((w) => w.means);
  const hints = Object.entries(LOAN_HINTS).filter(([j]) => letters(word).includes(j));
  const buttons = shuffle([answer, ...options]).map((t) => h('button', { onclick: () => {
    const ok = t === answer;
    mark(buttons, answer, t);
    ctx.answer(word, ok);
    feedback(fb, ok ? T.step.decoded : T.step.decodeWrong(answer), ctx, audio.el);
    audio.start();
  } }, t));
  return h('section', {},
    h('h2', {}, T.step.decode),
    h('p', {}, T.step.decodeText),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word)),
    hints.length > 0 && h('details', { className: 'hint' }, h('summary', {}, T.step.hint),
      hints.map(([j, text]) => h('p', {}, ko(j), ` ${text}.`))),
    h('div', { className: 'choices text' }, buttons), fb);
};
