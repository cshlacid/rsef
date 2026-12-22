// Who recorded what, where it came from and under which licence.
import { RECORDINGS } from './audio.js';
import { FACES } from './lessons.en.js';
import { h, ko, show } from './ui.js';

const LICENCES = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};

/** The Wikimedia Commons page of a recording, worked out from its file address. */
export function sourcePage({ source, url }) {
  const parts = (source ?? url).split('/');
  const file = parts.at(parts.includes('transcoded') ? -2 : -1);
  return `https://commons.wikimedia.org/wiki/File:${file}`;
}

/** [{ by, license, takes: [[word, take]] }], the most prolific speaker first. */
export function speakers() {
  const all = new Map();
  for (const [word, takes] of Object.entries(RECORDINGS))
    for (const take of takes) {
      const license = take.license ?? 'CC0', key = `${take.by}|${license}`;
      if (!all.has(key)) all.set(key, { by: take.by, license, takes: [] });
      all.get(key).takes.push([word, take]);
    }
  return [...all.values()].sort((a, b) => b.takes.length - a.takes.length);
}

export function creditsPage() {
  document.title = 'Voices – Hangul';
  const faces = Object.entries(FACES);
  show(
    h('h1', {}, 'Voices'),
    h('p', {}, 'Every word was recorded by a volunteer and shared on Wikimedia Commons. Tap a word to see its original page.'),
    ...speakers().map(({ by, license, takes }) => h('section', { className: 'rule' },
      h('h2', {}, by),
      h('p', {}, h('a', { href: LICENCES[license] }, license),
        license !== 'CC0' && '. Converted from Ogg to MP3, otherwise unchanged.'),
      h('p', { className: 'sources' }, takes.flatMap(([word, take]) => [h('a', { href: sourcePage(take) }, ko(word)), ' '])))),
    h('section', { className: 'rule' },
      h('h2', {}, 'Lettering'),
      h('p', {}, 'The typefaces on the Signs page are free under the SIL Open Font License: ',
        faces.map(([name, f], i) => [i > 0 && ', ', h('a', { href: `fonts/${name}-OFL.txt` }, f.source)]), '.')));
}
