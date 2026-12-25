// The box on the name/ pages (tools/pages.mjs) that shows the visitor's own name, block by block.
// Nothing typed here is stored, or sent by the site.
import { LANG, LESSONS, T } from './course.js';
import { count } from './analytics.js';
import { letters, split } from './hangul.js';
import { strokeOrder } from './strokes.js';
import { chinese, english, japanese, readingsFrom, spanish } from './names.js';
import { finished } from './store.js';
import { h, ko } from './ui.js';

/** Turns what was typed into { hangul: [[spelling, another], …], missing: [part, …], reading }. Lists are fetched when needed. */
const byWord = (one) => (text) => {
  const parts = text.trim().split(/[\s　]+/).filter(Boolean).map((part) => [part, one(part)]);
  return { hangul: parts.map(([, r]) => r).filter(Boolean).map((r) => [r].flat()), missing: parts.filter(([, r]) => !r).map(([part]) => part) };
};
/** Chinese names. Characters are looked up in a list of their own for each edition. */
const fromCharacters = async (list) => {
  const readings = readingsFrom((await list).READINGS);
  return (text) => {
    const r = chinese(text, readings);
    return r ? { hangul: [[r.text]], missing: [], reading: r.reading } : { hangul: [], missing: [text.trim()] };
  };
};
const ready = {
  en: async () => {
    const lists = await import('./names.en.js');
    return byWord((w) => {
      const parts = w.split(/[-‐–]/).filter(Boolean).map((p) => english(p, lists)); // Mary-Jane
      return parts.length && parts.every(Boolean) ? (parts.length > 1 ? parts.map((p) => p[0]).join('') : parts[0]) : null;
    });
  },
  es: async () => byWord((w) => {
    const parts = w.split(/[-‐–]/).filter(Boolean).map(spanish);
    return parts.length && parts.every(Boolean) ? parts.join('') : null;
  }),
  ja: async () => byWord(japanese),
  zh: () => fromCharacters(import('./pinyin.js')),
  tw: () => fromCharacters(import('./pinyin.tw.js')),
}[LANG];

/** The lesson after which every letter in this has been taught. ㅒ has no lesson of its own and is shown next to ㅖ. */
export const lessonFor = (hangul, lessons = LESSONS) => Math.max(...[...hangul].flatMap((block) => {
  const [onset, vowel, bottom] = split(block);
  return [...[onset, vowel === 'ㅒ' ? 'ㅖ' : vowel].map((j) => lessons.find((l) => l.fresh.includes(j)).id), bottom ? lessons.find((l) => l.bottom.includes(bottom)).id : 1];
}));

/** Phones and tablets have a menu for sending pictures. On a computer it is easier to save them. */
const canSend = () => {
  try { return matchMedia('(pointer: coarse)').matches && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] }); } catch { return false; }
};

/** Things to do with the name: copy it, keep it as a picture, write it by hand. */
function uses(name, words) {
  const note = h('p', { className: 'muted note', role: 'status' }), send = canSend();
  const drawing = import('./name-picture.js'); // fetched now: Safari shares only right after the tap
  const copy = async () => {
    try { // some browsers inside other apps have no clipboard at all
      await navigator.clipboard.writeText(words.join(' '));
      note.textContent = T.name.copied;
    } catch { note.textContent = T.name.copyFailed; }
  };
  const picture = async () => {
    const { pictureOf } = await drawing, file = await pictureOf(name, words, T.name.caption);
    count('name_picture');
    if (send) return navigator.share({ files: [file] }).catch(() => {}); // closed without choosing
    const url = URL.createObjectURL(file);
    h('a', { href: url, download: file.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const strokes = h('div', { className: 'by-hand' });
  return [
    h('div', { className: 'row center' }, h('button', { onclick: copy }, T.name.copy), h('button', { onclick: picture }, send ? T.name.share : T.name.picture)),
    note,
    h('details', { className: 'inside', ontoggle: () => {
      if (!strokes.childElementCount) strokes.append(...[...new Set(letters(words.join('')))].map((j) => strokeOrder(j)));
    } }, h('summary', {}, T.name.hand), h('p', {}, T.name.handText), strokes),
  ];
}

const card = (block) => h('li', {}, ko(block, 'big'), ko(split(block).filter(Boolean).join('\u2009+\u2009'), 'parts'));

export async function startNames() {
  const input = document.getElementById('name'), result = document.getElementById('my-name');
  const convert = await ready();
  const draw = () => {
    if (!input.value.trim()) return result.replaceChildren();
    const { hangul, missing, reading } = convert(input.value), all = hangul.map(([best]) => best).join('');
    const others = hangul.filter((x) => x[1]).map((x) => x[1]);
    const lesson = all && lessonFor(all), next = LESSONS.find((l) => !finished().includes(l.id)), known = lesson && LESSONS.slice(0, lesson).every((l) => finished().includes(l.id));
    result.replaceChildren(...[
      all && h('div', { className: 'stage' },
        reading && h('p', { className: 'muted' }, reading),
        hangul.map(([best]) => h('ul', { className: 'blocks-of' }, [...best].map(card))),
        others.length > 0 && h('p', {}, T.name.also, ko(others.join(', '))),
        h('p', {}, known ? T.name.known : T.name.after(lesson)),
        !known && h('a', { className: 'button primary', href: `../lesson-${next.id}/` }, next.id > 1 ? T.lesson.nextUp(next.title) : T.name.go),
        uses(input.value.trim(), hangul.map(([best]) => best))),
      missing.length > 0 && h('p', {}, T.name.missing(missing.join(', '))),
    ].filter(Boolean));
  };
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(draw, 250); // so that a screen reader hears the finished name, not every step
  });
  draw(); // something may have been typed while the list was on its way
}
