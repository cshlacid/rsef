// Visit counts with Google Analytics 4. Nothing is loaded or sent while ID is empty,
// on any address other than the real site, or when the visitor said no.
import { to } from './address.js';
import { T } from './course.js';
import { h } from './ui.js';

const ID = 'G-P3LTZ48T4M'; // measurement ID
const SITE = 'rsef.net';
const KEY = 'rsef.analytics'; // YES or 'no', once the visitor has chosen
const YES = 'yes-2'; // on 2026-12-25 the question came to cover more than visits and scores, so an older yes isn't enough

/** Where the visitor came from, when index.html sent them on to another language. */
const from = (() => {
  try {
    const url = sessionStorage.getItem('rsef.from');
    sessionStorage.removeItem('rsef.from');
    return url;
  } catch { return null; }
})();

let id = '';
let running = false; // the visitor may be counted
let ready = false; // Google's script has started
let redraw = () => {}; // brings the footer line up to date
let page = null; // the page on screen, sent as soon as counting starts
let waiting = []; // what happened while Google's script was loading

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
  for (const event of waiting.splice(0)) gtag('event', ...event);
}

function sendPage() {
  gtag('set', page); // later events belong to this page too
  gtag('event', 'page_view');
}

function stop() {
  running = false;
  waiting = [];
  window[`ga-disable-${id}`] = true;
  for (const name of document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n.startsWith('_ga')))
    for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
}

export function startAnalytics(useId = ID, host = location.hostname, zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '') {
  if (!useId || host !== SITE) return;
  id = useId;
  if (choice() === 'no' || (choice() !== YES && navigator.globalPrivacyControl)) return;
  if (choice() === YES || !asksFirst(zone)) return run();
  const answer = (value) => () => {
    remember(value);
    box.remove();
    if (value === YES) run();
    redraw();
  };
  const box = h('section', { id: 'consent', 'aria-label': T.analytics.label },
    h('p', {}, T.analytics.ask),
    h('div', { className: 'row' },
      h('button', { onclick: answer(YES) }, T.analytics.allow),
      h('button', { onclick: answer('no') }, T.analytics.deny)));
  document.getElementById('app').before(box);
}

/** `name` as in js/address.js. Google Analytics leaves out what follows a #, so a page like #progress is given a path. */
export function countPage(name) {
  page = { page_title: document.title, page_location: to(name).replace('#', '') + location.search, ...(from && { page_referrer: from }) };
  if (running && ready) sendPage();
}

/**
 * Something that happened. `type` and `id` say to what, such as 'lesson' and 'es 3'. Google Analytics shows these two
 * (content_type, content_id) in its reports without any setting up.
 */
export function count(name, type = '', id = '', details = {}) {
  const event = [name, { ...(type && { content_type: type, content_id: id }), ...details }];
  if (running && ready) gtag('event', ...event);
  else if (running) waiting.push(event);
}

/** A line for the footer, with a switch. Absent while analytics isn't set up. */
export function analyticsNote() {
  if (!id) return null;
  const note = h('p');
  const draw = () => note.replaceChildren(
    running ? T.analytics.on : T.analytics.off,
    h('button', { className: 'link', onclick: () => {
      remember(running ? 'no' : YES);
      document.getElementById('consent')?.remove();
      if (running) stop();
      else run();
      draw();
    } }, running ? T.analytics.turnOff : T.analytics.turnOn));
  redraw = draw;
  draw();
  return note;
}
