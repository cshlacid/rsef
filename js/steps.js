// The exercises. Each one is a function of its content that returns a step: step(ctx) -> { el, start }.
import { LETTERS, BOTTOM, WORDS, LOAN_HINTS, CUES, UNCLEAR_START, FACES, knownAt, bottomsAt } from './lessons.en.js';
import { split, letters, compose, soundKey, nearMisses, firstDifference, samePlace, confusableWith, slides, distance, CLUSTERS } from './hangul.js';
import { h, ko, shuffle, listenButtons, mark } from './ui.js';
import { play, preload, sharedVoices } from './audio.js';
import { faceStyle } from './faces.js';
import { strokeOrder } from './strokes.js';

const nextButton = (ctx, label = 'Continue') => h('button', { className: 'primary', onclick: () => ctx.next() }, label);

// ---------- step: the idea of the lesson ----------
export const tip = (l) => (ctx) =>
  h('section', {},
    h('p', { className: 'muted' }, `Lesson ${l.id}`),
    h('h2', {}, l.title),
    h('p', {}, l.tip),
    h('div', { className: 'row' }, nextButton(ctx, 'Start')));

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
  } }, 'Take it apart');
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, 'Listen and look at the whole shape'),
      h('div', { className: 'stage' },
        h('div', { className: 'block' + (word.length > 1 ? ' long' : ''), lang: 'ko' }, word),
        h('p', { className: 'muted meaning' }, WORDS[word].en),
        audio.el, more),
      h('div', { className: 'row' }, open)),
  };
};

function feedback(box, message, ctx, extra) {
  const go = nextButton(ctx);
  box.replaceChildren(...[h('p', {}, message), extra, h('div', { className: 'row' }, go)].filter(Boolean));
  go.focus();
}

/** Would telling these two apart rest on a first consonant that isn't clear in the recording? */
const unfair = (word, other) => {
  if (![word, other].some((w) => UNCLEAR_START.has(w))) return false;
  const [a, b] = [split(word[0])[0], split(other[0])[0]];
  return a !== b && samePlace({ want: a, got: b });
};

const feedbackBox = () => h('div', { className: 'feedback', 'aria-live': 'polite' });

// ---------- step: hear it, pick the spelling ----------
export const pick = (word, lessonId) => (ctx) => {
  const audio = listenButtons(word);
  const misses = shuffle(nearMisses(word, knownAt(lessonId), bottomsAt(lessonId)).filter((w) => !unfair(word, w)));
  // Always offer a plain/puffed/tight rival (고 for 코) when there is one: it's the hardest contrast.
  const rival = misses.find((w) => samePlace(firstDifference(word, w)));
  const wrong = [...new Set([rival, ...misses])].filter(Boolean).slice(0, 3);
  const fb = feedbackBox();
  const buttons = shuffle([word, ...wrong]).map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok);
    feedback(fb, ok ? ['Yes. ', ko(word), ` means “${WORDS[word].en}”.`] : explain(word, w), ctx);
    if (!ok) audio.start();
  } }, w));
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, 'Which one do you hear?'),
      h('div', { className: 'stage' }, audio.el),
      h('div', { className: 'choices' }, buttons), fb),
  };
};

function explain(word, got) {
  const { want, got: heard } = firstDifference(word, got);
  if (!heard) return ['It is ', ko(word), ', with ', ko(want), ' at the bottom. Listen again.'];
  if (!want) return ['It is ', ko(word), ', with no ', ko(heard), ' at the bottom. Listen again.'];
  return ['It is ', ko(word), ', with ', ko(want), ', not ', ko(heard), '. Listen again.'];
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
        r.choose.replaceChildren(ko(r.w), h('span', { className: 'muted' }, ` ${WORDS[r.w].en}`));
        if (r.w === word) r.choose.className = 'right';
        else if (r.w === w) r.choose.className = 'wrong';
      });
      ctx.answer(word, ok);
      feedback(fb, [ok ? 'Yes. ' : 'Not that one. ', ko(word), ` means “${WORDS[word].en}”.`,
        ok && isNew && ' You read a word nobody taught you.', !ok && ' Play them again and compare.'], ctx);
    } }, `It’s ${name}`);
    const hear = h('button', { onclick: async () => {
      note.textContent = (await play(w)) === 'failed' ? 'The recording didn’t load. Check your connection and try again.' : '';
    } }, `Play ${name}`);
    return { w, choose, el: h('div', { className: 'take' }, hear, choose) };
  });
  return h('section', {},
    h('h2', {}, 'Read it yourself'),
    h('p', {}, isNew ? 'This word is new, but you know all its letters. Say it aloud, then find the recording that matches.' : 'Say it aloud. Then find the recording that matches.'),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word)),
    h('div', { className: 'takes' }, rows.map((r) => r.el)), note, fb);
};

// ---------- step: a word in other lettering ----------
export const typeface = (word, lessonId) => (ctx) => {
  const face = shuffle(Object.keys(FACES))[0];
  const audio = listenButtons(word);
  const fb = feedbackBox();
  const wrong = shuffle(nearMisses(word, knownAt(lessonId), bottomsAt(lessonId))).slice(0, 3);
  const buttons = shuffle([word, ...wrong]).map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok);
    const { want, got } = firstDifference(word, w) ?? {};
    feedback(fb, ok ? ['Yes. ', ko(word), ` means “${WORDS[word].en}”.`]
      : ['It is ', ko(word), want ? [', with ', ko(want)] : '', got ? [', not ', ko(got)] : '', '. Look at the top one again.'], ctx, audio.el);
    audio.start();
  } }, w));
  return h('section', {},
    h('h2', {}, 'Which word is this?'),
    h('p', { className: 'muted' }, `Style: ${FACES[face].label.toLowerCase()}`),
    h('div', { className: 'stage' }, h('div', { className: 'block long' }, h('span', { lang: 'ko', style: faceStyle(face) }, word))),
    h('div', { className: 'choices' }, buttons), fb);
};

// ---------- step: similar sounds side by side, always in one voice ----------
export const compare = (set, word) => (ctx) => {
  const by = shuffle(sharedVoices(set))[0];
  const audio = listenButtons(word, by);
  const fb = feedbackBox();
  const buttons = set.map((w) => h('button', { lang: 'ko', onclick: () => {
    const ok = w === word;
    mark(buttons, word, w);
    ctx.answer(word, ok);
    const letterOf = (x) => firstDifference(x, set.find((y) => y !== x)).want;
    feedback(fb, [ok ? 'Yes, ' : 'It is ', ko(word), '. Hear them side by side:'], ctx,
      h('div', { className: 'side' }, set.map((x) => h('div', {},
        h('button', { onclick: () => play(x, 1, by), 'aria-label': `Hear ${x}` }, ko(x), h('span', { className: 'muted' }, ` ${WORDS[x].en}`)),
        h('p', { className: 'muted' }, ko(letterOf(x)), `: ${CUES[letterOf(x)]}`)))));
  } }, w));
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, 'Which one do you hear?'),
      h('div', { className: 'stage' }, audio.el),
      h('div', { className: 'choices' }, buttons), fb),
  };
};

// ---------- steps: words said differently from their spelling ----------
/** Why the word is said that way. */
function reason(word) {
  const at = [...word].findIndex((s) => CLUSTERS[split(s)[2]]);
  if (at < 0) return slides(word).map(({ at: i, letter }) => [ko(letter, 'c'), ' slides over to ', ko(word[i + 1]), '. ']);
  const { first, second, said, silent } = CLUSTERS[split(word[at])[2]];
  const vowelNext = word[at + 1] && split(word[at + 1])[0] === 'ㅇ';
  if (vowelNext && second === 'ㅎ') return [ko('ㅎ', 'c'), ' goes silent and ', ko(first, 'c'), ' slides over. '];
  if (vowelNext) return [ko(first, 'c'), ' stays and ', ko(second, 'c'), ' slides over. '];
  if (second === 'ㅎ') return [ko(first, 'c'), ' is said, and ', ko('ㅎ', 'c'), ' adds a puff to the next letter. '];
  const tight = WORDS[word].said[at + 1] && split(WORDS[word].said[at + 1])[0] === 'ㄸ';
  return [ko(said, 'c'), ' is said and ', ko(silent, 'c'), ' is not. ', tight && ['It leaves the next ', ko('ㄷ'), ' tight. ']];
}

export const meetLink = (word) => (ctx) => {
  const audio = listenButtons(word);
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, 'Spelled one way, said another'),
      h('div', { className: 'stage' },
        h('div', { className: 'block long', lang: 'ko' }, word),
        h('p', { className: 'muted meaning' }, WORDS[word].en),
        audio.el,
        h('p', {}, reason(word), 'It is said ', h('b', {}, ko(WORDS[word].said)), '.')),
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
    feedback(fb, [ok ? 'Yes. ' : 'Not quite. ', reason(word), 'Listen:'], ctx, audio.el);
    audio.start();
  } }, t));
  return h('section', {},
    h('h2', {}, 'How is it said?'),
    h('p', {}, 'Read it aloud. Which spelling shows what you said?'),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word), h('p', { className: 'muted meaning' }, WORDS[word].en)),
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
  } }, 'Undo');

  function finish() {
    const got = text();
    const whole = [...got].every(split);
    const ok = got === word || (whole && soundKey(got) === soundKey(word));
    [...tiles, undo].forEach((b) => (b.disabled = true));
    slot.classList.add(ok ? 'yes' : 'no');
    ctx.answer(word, ok);
    feedback(fb,
      got === word ? `Yes. It means “${WORDS[word].en}”.`
      : ok ? ['Right by ear: they sound the same. This word is spelled ', ko(word), '.']
      : ['You built ', ko(got), '. The word is ', ko(word), ': ', ko(need.join(' ')), '.'], ctx);
    if (!ok) audio.start();
  }
  draw();
  return {
    start: audio.start,
    el: h('section', {},
      h('h2', {}, 'Build what you hear'),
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
  const canvas = h('canvas', { width: SIZE, height: SIZE, 'aria-label': `Writing area for ${syllable}` });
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
  const clearButton = () => h('button', { onclick: clear }, 'Clear');
  const stage = (heading, body, showGuide, ...buttons) => {
    title.textContent = heading;
    text.textContent = body;
    guide.style.visibility = showGuide ? 'visible' : 'hidden';
    order.hidden = !showGuide;
    actions.replaceChildren(...buttons);
  };
  const trace = () => {
    clear();
    stage('Trace it', 'Follow the numbers. Tap a small letter to see its strokes drawn. Say the sound as you write.', true,
      clearButton(), h('button', { className: 'primary', onclick: recall }, 'Hide the guide'));
  };
  const recall = () => {
    clear();
    stage('Now from memory', 'Write the same block without the guide.', false,
      clearButton(), h('button', { className: 'primary', onclick: compare }, 'Compare'));
    audio.start();
  };
  const compare = () =>
    stage('Compare', 'Is every stroke there, on the correct side?', true,
      h('button', { onclick: trace }, 'Try again'), nextButton(ctx, 'Looks right'));
  trace();
  return {
    start: audio.start,
    el: h('section', {}, title, text,
      word !== syllable && h('p', { className: 'muted' }, 'This block is part of ', ko(word), '.'),
      audio.el, order, h('div', { className: 'pad' }, guide, canvas), actions),
  };
};

// ---------- step: read a word English speakers already know ----------
const LOANS = Object.values(WORDS).filter((w) => w.loan);

export const decode = (word) => (ctx) => {
  const answer = WORDS[word].en;
  const audio = listenButtons(word);
  const fb = feedbackBox();
  const options = shuffle(LOANS.filter((w) => w.ko !== word)).slice(0, 3).map((w) => w.en);
  const hints = Object.entries(LOAN_HINTS).filter(([j]) => letters(word).includes(j));
  const buttons = shuffle([answer, ...options]).map((t) => h('button', { onclick: () => {
    const ok = t === answer;
    mark(buttons, answer, t);
    ctx.answer(word, ok);
    feedback(fb, ok ? 'You read that yourself. Here is how Koreans say it:' : `It says “${answer}”. Here is how Koreans say it:`, ctx, audio.el);
    audio.start();
  } }, t));
  return h('section', {},
    h('h2', {}, 'You already know this word'),
    h('p', {}, 'Read it aloud, block by block. What is it?'),
    h('div', { className: 'stage' }, h('div', { className: 'block long', lang: 'ko' }, word)),
    hints.length > 0 && h('details', { className: 'hint' }, h('summary', {}, 'Need a hint?'),
      hints.map(([j, text]) => h('p', {}, ko(j), ` ${text}.`))),
    h('div', { className: 'choices text' }, buttons), fb);
};

// ---------- putting a lesson together ----------
/** The shortest words that between them introduce everything new in the lesson. */
export function firstMeetings(l) {
  const left = new Set([...l.fresh, ...[...l.bottom].map((c) => '_' + c)]);
  const chosen = [];
  for (const { ko: w } of [...l.words].sort((a, b) => a.ko.length - b.ko.length)) {
    const news = [...w].flatMap((s) => {
      const [o, v, c] = split(s);
      return [o, v, '_' + c];
    }).filter((x) => left.has(x));
    if (news.length) chosen.push(w);
    news.forEach((x) => left.delete(x));
  }
  return chosen;
}
