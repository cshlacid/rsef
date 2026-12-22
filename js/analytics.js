// Visit counts with Google Analytics 4. Nothing is loaded or sent while ID is empty,
// on any address other than the real site, or when the visitor said no.
import { h } from './ui.js';

const ID = 'G-P3LTZ48T4M'; // measurement ID
const SITE = 'rsef.net';
const KEY = 'rsef.analytics'; // 'yes' or 'no', once the visitor has chosen

let id = '';
let running = false; // the visitor may be counted
let ready = false; // Google's script has started
let redraw = () => {}; // brings the footer line up to date
let page = null; // the page on screen, sent as soon as counting starts

const choice = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
const remember = (value) => {
  try { localStorage.setItem(KEY, value); } catch { /* private window: ask again next time */ }
};

/** Places where cookies for statistics need a yes first (EEA, UK, Switzerland), judged by the clock setting. */
export const asksFirst = (zone) =>
  /^(Europe|Arctic)\//.test(zone) ||
  ['Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Faroe', 'Atlantic/Madeira', 'Atlantic/Reykjavik', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta'].includes(zone);

/** The site's pages live after the # sign, which Google Analytics leaves out, so give each one a path. */
export const pathOf = (hash) => (hash === '#lessons' ? '/' : `/${hash.slice(1)}`);

function gtag() {
  window.dataLayer.push(arguments); // Google's script expects the arguments object itself
}

function run() {
  if (running) return;
  running = true;
  if (ready) return release();
  if (!window.dataLayer) {
    // On starting, Google's script always reports a visit to the bare address, even with
    // send_page_view off. Its own off switch holds that back, so each visit is counted once.
    window[`ga-disable-${id}`] = true;
    window.dataLayer = [];
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    const onload = () => setTimeout(() => {
      ready = true;
      if (running) release();
    }, 300);
    document.head.append(h('script', { async: '', src: `https://www.googletagmanager.com/gtag/js?id=${id}`, onload }));
  }
}

function release() {
  window[`ga-disable-${id}`] = false;
  if (page) sendPage();
}

function sendPage() {
  gtag('set', page); // later events belong to this page too
  gtag('event', 'page_view');
}

function stop() {
  running = false;
  window[`ga-disable-${id}`] = true;
  for (const name of document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n.startsWith('_ga')))
    for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
}

export function startAnalytics(useId = ID, host = location.hostname, zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '') {
  if (!useId || host !== SITE) return;
  id = useId;
  if (choice() === 'no' || (choice() !== 'yes' && navigator.globalPrivacyControl)) return;
  if (choice() === 'yes' || !asksFirst(zone)) return run();
  const answer = (value) => () => {
    remember(value);
    box.remove();
    if (value === 'yes') run();
    redraw();
  };
  const box = h('section', { id: 'consent', 'aria-label': 'Visit statistics' },
    h('p', {}, 'May we count your visit and lesson scores with Google Analytics? It uses cookies and shows us which lessons need work. The course is the same either way.'),
    h('div', { className: 'row' },
      h('button', { onclick: answer('yes') }, 'Allow'),
      h('button', { onclick: answer('no') }, 'No thanks')));
  document.getElementById('app').before(box);
}

export function countPage(hash) {
  page = { page_title: document.title, page_location: location.origin + pathOf(hash) + location.search };
  if (running && ready) sendPage();
}

export function count(name, details) {
  if (running && ready) gtag('event', name, details);
}

/** A line for the footer, with a switch. Absent while analytics isn't set up. */
export function analyticsNote() {
  if (!id) return null;
  const note = h('p');
  const draw = () => note.replaceChildren(
    running ? 'We count visits and lesson scores, without names, using Google Analytics and its cookies. ' : 'Your visits are not being counted. ',
    h('button', { className: 'link', onclick: () => {
      remember(running ? 'no' : 'yes');
      document.getElementById('consent')?.remove();
      if (running) stop();
      else run();
      draw();
    } }, running ? 'Turn this off' : 'Allow counting'));
  redraw = draw;
  draw();
  return note;
}
