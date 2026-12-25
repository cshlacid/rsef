// The Signs page: menus, shop signs and place names to read, and how letters change shape.
import { to } from './address.js';
import { SCENES, LOOKS, T } from './course.js';
import { RECORDINGS, play } from './audio.js';
import { FACES, faceStyle } from './faces.js';
import { spoken } from './hangul.js';
import { h, ko, shuffle, show } from './ui.js';

const inFace = (text, face) => h('span', { lang: 'ko', style: faceStyle(face) }, text);

/** [입꾸] for 입구, nothing where the spelling tells it all. */
const sound = (word) => spoken(word) && [' ', ko(`[${spoken(word)}]`)];

function board(scene) {
  let queue = [], found = 0, studying = !!scene.study;
  const ask = h('p', { className: 'ask', 'aria-live': 'polite' });
  const said = h('p', { className: 'said', role: 'status' });
  const actions = h('div', { className: 'row' });
  const again = (label) => h('button', { className: 'primary', onclick: start }, label);

  const items = scene.items.map(([word, means, side]) => {
    const meaning = h('span', { className: 'side-note' }, side ?? '');
    const button = h('button', { onclick: () => {
      if (studying || !queue.length) {
        if (RECORDINGS[word]) play(word);
        return;
      }
      const ok = word === queue[0][0];
      said.replaceChildren(...[T.signs.says(ok, ko(word), means), ok && sound(word)].flat().filter(Boolean));
      if (RECORDINGS[word]) play(word);
      if (!ok) return;
      button.classList.add('found');
      queue.shift();
      found++;
      next();
    } }, inFace(word, scene.face), meaning);
    return { word, means, side, button, meaning };
  });

  function next() {
    if (queue.length) ask.textContent = T.signs.where(queue[0][1]);
    else {
      ask.textContent = T.signs.done(found, scene.thing);
      actions.replaceChildren(again(T.signs.again));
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
    for (const i of items) i.meaning.replaceChildren(...[i.means, sound(i.word)].flat().filter(Boolean));
    ask.textContent = T.signs.study;
    actions.replaceChildren(again(T.signs.hide));
  } else start();
  return h('div', {}, h('p', {}, scene.intro), ask, h('div', { className: `board ${scene.face}` }, items.map((i) => i.button)), said, actions);
}

export function signsPage() {
  document.title = T.title.signs;
  const place = h('div');
  const tabs = SCENES.map((s) => h('button', { 'aria-pressed': 'false', onclick: () => open(s) }, s.name));
  const open = (s) => {
    tabs.forEach((t, i) => t.setAttribute('aria-pressed', String(SCENES[i] === s)));
    place.replaceChildren(board(s));
  };
  open(SCENES[0]);
  show(
    h('h1', {}, T.signs.title),
    h('p', {}, T.signs.intro),
    h('div', { className: 'row tabs' }, tabs),
    place,
    h('section', { className: 'rule' },
      h('h2', {}, T.signs.looks),
      h('p', {}, T.signs.looksText),
      h('ul', { className: 'groups' }, LOOKS.map((l) => h('li', {},
        h('p', {}, h('b', {}, ko(l.letter)), ' ', l.note),
        h('div', { className: 'looks' }, Object.keys(FACES).map((name) =>
          h('figure', {}, h('div', { className: 'look' }, inFace(l.sample, name)), h('figcaption', {}, T.signs.faces[name])))))))),
    h('div', { className: 'row' }, h('a', { className: 'button primary', href: to('practice-faces') }, T.signs.practise), h('a', { className: 'button', href: to('lines') }, T.lines.link)));
}
