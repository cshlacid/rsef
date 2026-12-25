// The letter chart, the writing sheets and the lists of names (chart/, write/, name/ and compare/, made by tools/pages.mjs) work
// without any code. This adds the sound, the print buttons and the box for the visitor's own name.
import { countPage, startAnalytics } from './analytics.js';
import { play } from './audio.js';
import { LANG, T } from './course.js';
import { remember } from './languages.js';
import { startOffline } from './offline.js';

const main = document.getElementById('app'), note = document.getElementById('note');
main.addEventListener('click', async (e) => {
  const { word, by } = e.target.closest('[data-word]')?.dataset ?? {};
  if (word) note.textContent = (await play(word, 1, by)) === 'failed' ? T.audio.failedTap : '';
});

// "Print" beside one lesson prints only that sheet. The browser's own Print command always prints everything.
const sheets = [...document.querySelectorAll('.sheet')];
addEventListener('afterprint', () => sheets.forEach((s) => s.classList.remove('skip')));
for (const b of document.querySelectorAll('[data-print]')) {
  b.hidden = false;
  b.addEventListener('click', () => {
    const only = b.closest('.sheet');
    sheets.forEach((s) => s.classList.toggle('skip', !!only && s !== only));
    window.print();
  });
}
if (document.getElementById('my-name')) import('./name.js').then((m) => m.startNames());
if (document.querySelector('.quiz')) import('./compare.js').then((m) => m.startCompare(main, note, T.audio.failedTap));
remember(LANG);
startAnalytics();
countPage(main.dataset.page);
startOffline();
