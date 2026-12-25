// The addresses of the pages. Every page has one of its own (how/, es/lesson-3/), with a file made by tools/pages.mjs,
// so that search engines find it. Moving within the site changes the address without loading anything again (js/app.js).
import { LANG } from './course.js';

/** Where each edition lives, seen from js/. */
const HOMES = { en: '../', es: '../es/', ja: '../ja/', zh: '../zh/', tw: '../tw/' };
export const editionUrl = (lang) => new URL(HOMES[lang], import.meta.url).href;

/** What belongs to one visitor has no file. It stays behind the # of the start page. */
const OWN = ['session', 'progress', 'practice-faces'];
const pathOf = (name) => (name === 'lessons' ? '' : OWN.includes(name) ? `#${name}` : `${name}/`);

/** The address of a page, in this edition or another one. */
export const to = (name, lang = LANG) => editionUrl(lang) + pathOf(name);

/** The page at an address, null outside this edition. Until 2026-12-24 every page was behind a #; those links still work. */
export function nameAt(url) {
  const home = editionUrl(LANG), [, address, hash] = /^([^?#]*)[^#]*#?(.*)$/.exec(url);
  if (!address.startsWith(home)) return null;
  return address.slice(home.length).replace(/(index\.html)?$/, '').replace(/\/$/, '') || hash || 'lessons';
}
