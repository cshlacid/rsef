// "How it works": the principles behind Hangul, each with something to try.
import { to } from './address.js';
import { LESSONS, WORDS, MOUTH, FAMILIES, VOWEL_ROWS, GUESSES, LAB, T } from './course.js';
import { join } from './hangul.js';
import { h, ko, show, listenButtons, mark } from './ui.js';

// ---------- block lab: put letters together and see where they land ----------
const TALL = 'ㅏㅓㅣ';
const real = new Set();
for (const o of LAB.onsets) for (const v of LAB.vowels) for (const c of ['', ...LAB.codas]) {
  const s = join(o, v, c);
  if (WORDS[s]) real.add(s);
}
const found = new Set();

export function blockLab() {
  const now = { onset: 'ㄴ', vowel: 'ㅏ', coda: '' };
  const block = h('div', { className: 'block', lang: 'ko', 'aria-live': 'polite' });
  const why = h('p', { className: 'lab-why' });
  const word = h('div', { className: 'lab-word' });
  const count = h('p', { className: 'muted' });
  const keys = [];

  function draw() {
    const s = join(now.onset, now.vowel, now.coda);
    block.textContent = s;
    for (const k of keys) k.el.setAttribute('aria-pressed', String(now[k.slot] === k.value));
    why.replaceChildren(
      ...T.lab[TALL.includes(now.vowel) ? 'tall' : 'flat'](ko(now.vowel, 'v'), ko(now.onset, 'o')),
      ...(now.coda ? T.lab.coda(ko(now.coda, 'c')) : []));
    if (real.has(s)) {
      found.add(s);
      word.replaceChildren(h('p', {}, T.lab.realWord(ko(s), WORDS[s].means)), listenButtons(s).el);
    } else word.replaceChildren(h('p', { className: 'muted' }, T.lab.notWord));
    count.textContent = T.lab.found(found.size, real.size);
  }
  const keyRow = (label, slot, values) => h('div', { className: 'lab-row', role: 'group', 'aria-label': label },
    h('span', { className: 'muted' }, label),
    h('div', { className: 'keys' }, values.map((value) => {
      const el = h('button', { lang: value ? 'ko' : document.documentElement.lang, className: value ? '' : 'none', onclick: () => {
        now[slot] = value;
        draw();
      } }, value || T.lab.none);
      keys.push({ el, slot, value });
      return el;
    })));
  const el = h('div', { className: 'stage' }, block, why,
    keyRow(T.lab.consonant, 'onset', [...LAB.onsets]),
    keyRow(T.lab.vowel, 'vowel', [...LAB.vowels]),
    keyRow(T.lab.bottom, 'coda', ['', ...LAB.codas]),
    word, count);
  draw();
  return el;
}

// ---------- mouth diagrams: a head facing left, with the letter drawn over it ----------
const REST = 'M56 122 C84 104 126 100 152 112 L160 152 L64 152 Z';
const DRAWING = {
  ㄱ: { tongue: 'M56 128 C86 122 104 106 114 78 C122 54 148 48 154 66 L162 152 L64 152 Z', line: 'M92 56 H152 V128' },
  ㄴ: { tongue: 'M56 70 C64 58 76 72 82 98 C104 110 134 106 154 116 L162 152 L64 152 Z', line: 'M66 66 V120 H142' },
  ㅁ: { tongue: REST, line: 'M22 78 H56 V112 H22 Z', closed: true },
  ㅅ: { tongue: REST, line: 'M56 58 L36 98 M50 72 L72 98' },
  ㅇ: { tongue: REST, line: 'M152 132 a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0' },
};
function mouth(j) {
  const d = DRAWING[j];
  const box = h('div');
  box.innerHTML = `<svg viewBox="0 0 210 170" role="img" aria-label="${T.how.mouthLabel(j)}">
    <path class="skin" d="M44 14 C36 34 20 44 18 56 L30 66 C22 72 20 ${d.closed ? 94 : 84} 34 ${d.closed ? 94 : 84} L50 82 C70 40 128 26 160 56 C168 78 166 120 168 162 H190 C194 100 200 50 186 14 Z"/>
    <path class="skin" d="M34 ${d.closed ? 95 : 106} C20 ${d.closed ? 96 : 108} 22 ${d.closed ? 112 : 124} 32 126 L30 140 C36 158 52 162 70 162 H160 L160 152 H66 C54 140 52 124 50 ${d.closed ? 96 : 112} Z"/>
    <path class="tooth" d="M44 80 H58 L55 100 Q51 104 48 100 Z"/>
    <path class="tongue" d="${d.tongue}"/>
    <path class="letter" d="${d.line}"/></svg>`;
  return box.firstChild;
}

// ---------- guess from the rules ----------
function guesses() {
  return GUESSES.map(({ ask, options, answer, why, hear }) => {
    const reply = h('div', { 'aria-live': 'polite' });
    const order = [...options];
    const buttons = order.map((t) => h('button', { onclick: () => {
      mark(buttons, answer, t);
      const audio = hear && listenButtons(hear);
      reply.replaceChildren(h('p', { className: 'reply' }, (t === answer ? T.how.yes : T.how.no) + why), ...(audio ? [audio.el] : []));
    } }, t));
    return h('div', { className: 'guess' }, h('p', {}, h('b', {}, ask)), h('div', { className: 'choices text' }, buttons), reply);
  });
}

export function howPage(letterRows) {
  document.title = T.title.how;
  show(
    h('h1', {}, T.how.title),
    h('p', {}, T.how.intro),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.blocks),
      h('p', {}, T.how.blocksText),
      blockLab()),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.mouth),
      h('p', {}, T.how.mouthText),
      h('div', { className: 'mouths' }, MOUTH.map(({ letter, text }) => h('figure', {}, mouth(letter), h('figcaption', {}, ko(letter), h('span', {}, text)))))),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.strokes),
      h('p', {}, T.how.strokesText),
      letterRows(FAMILIES)),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.vowels),
      h('p', {}, T.how.vowelsText),
      letterRows(VOWEL_ROWS)),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.linking),
      h('p', {}, T.how.linkingText),
      h('p', {}, h('a', { href: to(`lesson-${LESSONS.find((l) => l.linking).id}`) }, T.how.linkingTry))),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.changes),
      h('p', {}, T.how.changesText),
      h('p', {}, h('a', { href: to(`lesson-${LESSONS.find((l) => l.changes).id}`) }, T.how.linkingTry))),
    h('section', { className: 'rule' },
      h('h2', {}, T.how.guess),
      guesses()),
    h('div', { className: 'row' },
      h('a', { className: 'button primary', href: to('lesson-1') }, T.how.start),
      h('a', { className: 'button', href: to('practice') }, T.how.practice)));
}
