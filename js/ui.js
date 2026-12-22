// Small building blocks shared by every page.
import { play } from './audio.js';

/** Make an element: h('p', { className: 'muted' }, 'text', child, [more]) */
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'className' || k === 'width' || k === 'height') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat(Infinity).filter((x) => x != null && x !== false && x !== ''));
  return el;
}

export const ko = (text, cls = '') => h('span', { lang: 'ko', className: cls }, text);

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Replace the page content and move focus to it. */
export function show(...nodes) {
  const app = document.getElementById('app');
  app.replaceChildren(...nodes.filter(Boolean));
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

/** Listen / Slower buttons, with a message when the sound can't play. */
export function listenButtons(word, by) {
  const note = h('p', { className: 'muted note', role: 'status' });
  const hit = async (rate) => {
    const r = await play(word, rate, by);
    note.textContent =
      r === 'failed' ? 'The recording didn’t load. Check your connection and tap Listen again.'
      : r === 'blocked' ? 'Tap Listen to hear it.' : '';
  };
  return {
    start: () => hit(1),
    el: h('div', {},
      h('div', { className: 'row center' },
        h('button', { onclick: () => hit(1) }, 'Listen'),
        h('button', { onclick: () => hit(0.7) }, 'Slower')),
      note),
  };
}

/** Lock multiple-choice buttons and colour the right and the chosen one. */
export function mark(buttons, answer, chosen) {
  for (const b of buttons) {
    b.disabled = true;
    if (b.textContent === answer) b.className = 'right';
    else if (b.textContent === chosen) b.className = 'wrong';
  }
}
