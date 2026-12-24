// "Your name in Hangul" (#name): the visitor's own name, block by block. Nothing typed here is stored or sent.
import { LANG, LESSONS, T } from './course.js';
import { split } from './hangul.js';
import { chinese, english, japanese, listFrom, readingsFrom, spanish } from './names.js';
import { finished } from './store.js';
import { h, ko, show } from './ui.js';

/** Turns what was typed into { hangul: [[spelling, another], …], missing: [part, …], reading }. Lists are fetched when needed. */
const byWord = (one) => (text) => {
  const parts = text.trim().split(/[\s　]+/).filter(Boolean).map((part) => [part, one(part)]);
  return { hangul: parts.map(([, r]) => r).filter(Boolean).map((r) => [r].flat()), missing: parts.filter(([, r]) => !r).map(([part]) => part) };
};
const ready = {
  en: async () => {
    const list = listFrom((await import('./names.en.js')).NAMES);
    return byWord((w) => {
      const parts = w.split(/[-‐–]/).filter(Boolean).map((p) => english(p, list)); // Mary-Jane
      return parts.length && parts.every(Boolean) ? (parts.length > 1 ? parts.map((p) => p[0]).join('') : parts[0]) : null;
    });
  },
  es: async () => byWord((w) => {
    const parts = w.split(/[-‐–]/).filter(Boolean).map(spanish);
    return parts.length && parts.every(Boolean) ? parts.join('') : null;
  }),
  ja: async () => byWord(japanese),
  zh: async () => {
    const readings = readingsFrom((await import('./pinyin.js')).READINGS);
    return (text) => {
      const r = chinese(text, readings);
      return r ? { hangul: [[r.text]], missing: [], reading: r.reading } : { hangul: [], missing: [text.trim()] };
    };
  },
}[LANG];

/** The lesson after which every letter in this has been taught. ㅒ has no lesson of its own and is shown next to ㅖ. */
export const lessonFor = (hangul, lessons = LESSONS) => Math.max(...[...hangul].flatMap((block) => {
  const [onset, vowel, bottom] = split(block);
  return [...[onset, vowel === 'ㅒ' ? 'ㅖ' : vowel].map((j) => lessons.find((l) => l.fresh.includes(j)).id), bottom ? lessons.find((l) => l.bottom.includes(bottom)).id : 1];
}));

const card = (block) => h('li', {}, ko(block, 'big'), ko(split(block).filter(Boolean).join('\u2009+\u2009'), 'parts'));

export async function namePage() {
  document.title = T.title.name;
  const input = h('input', { id: 'name', type: 'text', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', maxlength: '40', placeholder: T.name.example });
  const result = h('div', { className: 'my-name', 'aria-live': 'polite' });
  show(
    h('h1', {}, T.name.title), h('p', {}, T.name.intro),
    h('div', { className: 'link-row' }, h('label', { for: 'name' }, T.name.label), input, h('p', { className: 'muted' }, T.name.how)),
    result,
    h('p', { className: 'muted' }, T.name.rules), h('p', { className: 'muted' }, T.name.private));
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
        !known && h('a', { className: 'button', href: `#lesson-${next.id}` }, next.id > 1 ? T.lesson.nextUp(next.title) : T.name.go)),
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
