// The Signs page: menus, shop signs and place names to read, and how letters change shape.
import { SCENES, LOOKS, FACES } from './lessons.en.js';
import { RECORDINGS, play } from './audio.js';
import { faceStyle } from './faces.js';
import { h, ko, shuffle, show } from './ui.js';

const inFace = (text, face) => h('span', { lang: 'ko', style: faceStyle(face) }, text);

function board(scene) {
  let queue = [], found = 0, studying = !!scene.study;
  const ask = h('p', { className: 'ask', 'aria-live': 'polite' });
  const said = h('p', { className: 'said', role: 'status' });
  const actions = h('div', { className: 'row' });
  const again = (label) => h('button', { className: 'primary', onclick: start }, label);

  const items = scene.items.map(([word, en, side]) => {
    const meaning = h('span', { className: 'side-note' }, side ?? '');
    const button = h('button', { onclick: () => {
      if (studying || !queue.length) {
        if (RECORDINGS[word]) play(word);
        return;
      }
      const ok = word === queue[0][0];
      said.replaceChildren(ok ? 'Yes, ' : 'No, ', ko(word), ` says “${en}”.`);
      if (RECORDINGS[word]) play(word);
      if (!ok) return;
      button.classList.add('found');
      queue.shift();
      found++;
      next();
    } }, inFace(word, scene.face), meaning);
    return { word, en, side, button, meaning };
  });

  function next() {
    if (queue.length) ask.textContent = `Where does it say “${queue[0][1]}”?`;
    else {
      ask.textContent = `That’s all ${found}. You can read ${scene.thing}.`;
      actions.replaceChildren(again('Once more'));
    }
  }
  function start() {
    studying = false;
    found = 0;
    queue = shuffle(scene.items);
    said.replaceChildren();
    actions.replaceChildren();
    for (const i of items) {
      i.button.classList.remove('found');
      i.meaning.textContent = i.side ?? '';
    }
    next();
  }
  if (studying) {
    for (const i of items) i.meaning.textContent = i.en;
    ask.textContent = 'These are Korean words, so you can’t guess them. Read them aloud, then hide the meanings.';
    actions.replaceChildren(again('Hide the meanings'));
  } else start();
  return h('div', {}, h('p', {}, scene.intro), ask, h('div', { className: `board ${scene.face}` }, items.map((i) => i.button)), said, actions);
}

export function signsPage() {
  document.title = 'Signs – Hangul';
  const place = h('div');
  const tabs = SCENES.map((s) => h('button', { 'aria-pressed': 'false', onclick: () => open(s) }, s.name));
  const open = (s) => {
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(SCENES[i] === s)));
    place.replaceChildren(board(s));
  };
  open(SCENES[0]);
  show(
    h('h1', {}, 'Read real signs'),
    h('p', {}, 'Many Korean signs are English words in Hangul, or names you have heard before. These use letters from all the lessons, so come back whenever a sign beats you.'),
    h('div', { className: 'row tabs' }, tabs),
    place,
    h('section', { className: 'rule' },
      h('h2', {}, 'The same letter in different lettering'),
      h('p', {}, 'Signs, books and handwriting don’t draw letters the way a textbook does. Five letters cause most of the trouble.'),
      h('ul', { className: 'groups' }, LOOKS.map((l) => h('li', {},
        h('p', {}, h('b', {}, ko(l.letter)), ' ', l.note),
        h('div', { className: 'looks' }, Object.entries(FACES).map(([name, f]) =>
          h('figure', {}, h('div', { className: 'look' }, inFace(l.sample, name)), h('figcaption', {}, f.label)))))))),
    h('div', { className: 'row' }, h('a', { className: 'button primary', href: '#practice-faces' }, 'Practise reading them')));
}
