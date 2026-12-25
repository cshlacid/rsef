// Reading whole lines: a text message, an announcement, a menu board. The question can be answered by reading alone,
// because each line has names, loanwords or (in Japanese and Chinese) shared words that the visitor recognises.
import { to } from './address.js';
import { count } from './analytics.js';
import { RECORDINGS, play } from './audio.js';
import { LANG, LINES, T } from './course.js';
import { h, ko, mark, show, shuffle } from './ui.js';

const ENDINGS = /^(은|는|을|를|의|에|에서|까지|로|으로|하고|이에요|입니다)?$/;
/** The recorded word in a part, such as 서울 in 서울에서. But 아이스 (ice) isn't 아이 (child) with an ending. */
export function recordedIn(part, recordings) {
  for (let n = part.length; n > 1; n--) if (ENDINGS.test(part.slice(n)) && recordings[part.slice(0, n)]) return part.slice(0, n);
  return '';
}

function part([text, means]) {
  const word = recordedIn(text, RECORDINGS);
  return h('li', {}, h('b', {}, ko(text)), ' ', h('span', { className: 'muted' }, means), ' ',
    word && h('button', { 'aria-label': T.step.hear(word), onclick: () => play(word) }, ko(word)));
}

export function linesPage() {
  document.title = T.title.lines;
  const place = h('div', { className: 'lines' }), queue = shuffle(LINES), missed = [];
  let at = 0;

  function ask() {
    const [where, line, question, [right, ...others], means, parts, note] = queue[at];
    const after = h('div', { className: 'feedback', role: 'status' });
    const buttons = shuffle([right, ...others]).map((text) => h('button', { onclick: () => {
      mark(buttons, right, text);
      if (text !== right) missed.push(line);
      const last = at + 1 === queue.length;
      after.append(
        h('p', {}, h('b', {}, text === right ? T.lines.right : T.lines.wrong), ' ', means),
        h('ul', { className: 'line-parts' }, parts.map(part)),
        note ? h('p', {}, note) : '',
        h('button', { className: 'primary', onclick: () => {
          at++;
          (last ? result : ask)();
        } }, last ? T.lines.end : T.lines.next));
      after.querySelector('.primary').focus({ preventScroll: true });
    } }, text));
    place.replaceChildren(
      h('p', { className: 'muted' }, T.lines.at(at + 1, queue.length)),
      h('div', { className: 'stage' }, h('p', { className: 'muted' }, where), h('p', { className: 'line', lang: 'ko', tabindex: '-1' }, line)),
      h('p', {}, h('b', {}, question)),
      h('div', { className: 'choices text' }, buttons), after);
    if (at) {
      place.scrollIntoView({ block: 'start' });
      place.querySelector('.line').focus({ preventScroll: true });
    }
  }

  function result() {
    const right = queue.length - missed.length;
    count('lines_complete', 'lines', LANG, { percent: Math.round((100 * right) / queue.length) });
    show(
      h('h1', {}, T.lines.score(right, queue.length)),
      h('p', {}, missed.length > queue.length / 2 ? T.lines.more : T.lines.good),
      missed.length > 0 && h('div', {}, h('p', {}, T.lines.missed), h('ul', {}, missed.map((line) => h('li', {}, ko(line))))),
      h('div', { className: 'row' },
        h('button', { className: 'primary', onclick: linesPage }, T.lines.again),
        h('a', { className: 'button', href: to('signs') }, T.signs.title),
        h('a', { className: 'button', href: to('lessons') }, T.lesson.all)));
  }

  show(h('h1', {}, T.lines.title), h('p', {}, T.lines.intro), place, h('p', { className: 'muted' }, T.lines.voices));
  ask();
}
