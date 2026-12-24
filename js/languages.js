// The language menu in the header of every page.
import { LANG, T } from './course.js';
import { h } from './ui.js';

/** Every edition, named in its own language. Paths are from js/. */
const EDITIONS = { en: ['../', 'English'], es: ['../es/', 'Español'], ja: ['../ja/', '日本語'], zh: ['../zh/', '简体中文'] };

export const globe = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/></svg>';

/** Where an edition lives. */
export const editionUrl = (lang) => new URL(EDITIONS[lang][0], import.meta.url).href;

/** The language used last. index.html opens the site in it next time. */
export const remember = (lang) => {
  try { localStorage.setItem('rsef.language', lang); } catch {} // private window
};

export function languageMenu() {
  remember(LANG);
  const icon = h('span', { className: 'globe' });
  icon.innerHTML = globe;
  const links = Object.entries(EDITIONS).map(([lang, [, name]]) =>
    h('a', { href: editionUrl(lang), lang, hreflang: lang, onclick: () => remember(lang), ...(lang === LANG && { 'aria-current': 'true' }) }, name));
  const summary = h('summary', { 'aria-label': `${T.languages}: ${EDITIONS[LANG][1]}` }, icon, EDITIONS[LANG][1]);
  const menu = h('details', { id: 'languages' }, summary, h('div', {}, links));
  const close = () => { menu.open = false; };
  document.addEventListener('click', (e) => menu.contains(e.target) || close());
  menu.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    close();
    summary.focus();
  });
  return {
    menu,
    /** Point the links at the same page in the other languages. */
    keep(hash) {
      close();
      for (const a of links) a.href = a.href.split('#')[0] + hash;
    },
  };
}
