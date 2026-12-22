// "How it works": the principles behind Hangul, each with something to try.
import { LESSONS, WORDS, MOUTH, FAMILIES, VOWEL_ROWS, GUESSES, LAB } from './lessons.en.js';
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
      ko(now.vowel, 'v'), TALL.includes(now.vowel) ? ' is tall, so it stands to the right of ' : ' is flat, so it lies under ',
      ko(now.onset, 'o'), '. ', ...(now.coda ? [ko(now.coda, 'c'), ' goes at the very bottom.'] : []));
    if (real.has(s)) {
      found.add(s);
      word.replaceChildren(h('p', {}, 'That’s a real word: ', ko(s), `, “${WORDS[s].en}”.`), listenButtons(s).el);
    } else word.replaceChildren(h('p', { className: 'muted' }, 'You can read this block, but it isn’t one of the hidden words.'));
    count.textContent = `Hidden words found: ${found.size} of ${real.size}`;
  }
  const keyRow = (label, slot, values) => h('div', { className: 'lab-row', role: 'group', 'aria-label': label },
    h('span', { className: 'muted' }, label),
    h('div', { className: 'keys' }, values.map((value) => {
      const el = h('button', { lang: value ? 'ko' : 'en', className: value ? '' : 'none', onclick: () => {
        now[slot] = value;
        draw();
      } }, value || 'None');
      keys.push({ el, slot, value });
      return el;
    })));
  const el = h('div', { className: 'stage' }, block, why,
    keyRow('Consonant', 'onset', [...LAB.onsets]),
    keyRow('Vowel', 'vowel', [...LAB.vowels]),
    keyRow('Bottom', 'coda', ['', ...LAB.codas]),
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
  box.innerHTML = `<svg viewBox="0 0 210 170" role="img" aria-label="Side view of the mouth for ${j}">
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
      reply.replaceChildren(h('p', { className: 'reply' }, (t === answer ? 'Yes. ' : 'Not quite. ') + why), ...(audio ? [audio.el] : []));
    } }, t));
    return h('div', { className: 'guess' }, h('p', {}, h('b', {}, ask)), h('div', { className: 'choices text' }, buttons), reply);
  });
}

export function howPage(letterRows) {
  document.title = 'How Hangul works';
  show(
    h('h1', {}, 'How Hangul works'),
    h('p', {}, 'Hangul was designed on purpose, in the 1440s, to be easy to learn. A few rules explain most of it. You don’t need to memorise any letters on this page.'),
    h('section', { className: 'rule' },
      h('h2', {}, 'Letters stack into blocks'),
      h('p', {}, 'One block is one syllable. It starts with a consonant, then a vowel, and sometimes ends with a consonant at the bottom. Try some combinations.'),
      blockLab()),
    h('section', { className: 'rule' },
      h('h2', {}, 'Consonants are drawings of the mouth'),
      h('p', {}, 'Five basic shapes show what your mouth does. The head below is facing left.'),
      h('div', { className: 'mouths' }, MOUTH.map(({ letter, text }) => h('figure', {}, mouth(letter), h('figcaption', {}, ko(letter), h('span', {}, text)))))),
    h('section', { className: 'rule' },
      h('h2', {}, 'Extra strokes make a stronger sound'),
      h('p', {}, 'The other consonants grow out of those five. Added strokes bring a stronger sound, often with a puff of air. A doubled letter is tight, with no puff. Tap any letter to hear it.'),
      letterRows(FAMILIES)),
    h('section', { className: 'rule' },
      h('h2', {}, 'Vowels are a line and a short stroke'),
      h('p', {}, 'Start with a tall line or a flat line. A short stroke on one side changes the vowel, and a second short stroke adds a “y” sound.'),
      letterRows(VOWEL_ROWS)),
    h('section', { className: 'rule' },
      h('h2', {}, 'Bottom letters slide into an empty seat'),
      h('p', {}, 'ㅇ at the start of a block is silent: an empty seat. When the block before it ends in a consonant, that consonant slides over. 음악 (music) is said 으막. You write it one way and say it another.'),
      h('p', {}, h('a', { href: `#lesson-${LESSONS.find((l) => l.linking).id}` }, 'Hear it and try it'))),
    h('section', { className: 'rule' },
      h('h2', {}, 'Now guess, using only the rules'),
      guesses()),
    h('div', { className: 'row' },
      h('a', { className: 'button primary', href: '#lesson-1' }, 'Start lesson 1'),
      h('a', { className: 'button', href: '#practice' }, 'Go to practice')));
}
