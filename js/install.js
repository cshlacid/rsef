// Putting the site on the home screen. It then opens like an app, and Safari no longer deletes the progress after
// seven days without a visit (https://webkit.org/tracking-prevention/). Offered once a lesson is finished.
import { to } from './address.js';
import { T } from './course.js';
import { count } from './analytics.js';
import { started } from './store.js';
import { h } from './ui.js';

let offer = null; // the browser's own question, kept until the visitor asks for it
let redraw = () => {};
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  offer = e;
  redraw();
});

const installed = () => navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
/** iPhones and iPads have no such question, only the Share menu. An iPad says it is a Mac, but Macs have no touch screen. */
const apple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** The part of the start page about it. Empty where the browser can't do it. */
export function installBox() {
  if (!started() || installed()) return null;
  const box = h('section', { className: 'rule' });
  const draw = () => {
    box.hidden = !offer && !apple();
    if (box.hidden) return;
    box.replaceChildren(h('h2', {}, T.install.title), h('p', {}, offer ? T.install.text : T.install.textApple), ...(offer
      ? [h('button', { onclick: async () => {
        const asked = offer;
        offer = null; // it can be shown a single time
        asked.prompt();
        const { outcome } = await asked.userChoice;
        if (outcome === 'accepted') count('install');
        draw();
      } }, T.install.add)]
      : [h('ol', {}, T.install.steps.map((s) => h('li', {}, s))),
        h('p', {}, T.install.moves, h('a', { href: to('progress') }, T.carry.link), T.stop)]));
  };
  redraw = draw;
  draw();
  return box;
}
