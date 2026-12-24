// The name: on a Korean keyboard the keys r s e f type ㄱㄴㄷㄹ.
import { to } from './address.js';
import { T } from './course.js';
import { h } from './ui.js';

const NAME = [['r', 'ㄱ'], ['s', 'ㄴ'], ['e', 'ㄷ'], ['f', 'ㄹ']];

/** Small name at the top of every page. It turns over whenever the page changes. */
export function brandLink() {
  return h('a', { id: 'brand', href: to('lessons'), 'aria-label': T.home },
    NAME.map(([latin, letter], i) => h('span', { className: 'flip', 'aria-hidden': 'true', style: `--i: ${i}` },
      h('span', { className: 'front' }, latin), h('span', { className: 'back', lang: 'ko' }, letter))));
}
