// The letter chart and the writing sheets (chart/ and write/, made by tools/pages.mjs) work without any code.
// This adds the sound and the print buttons.
import { countPage, startAnalytics } from './analytics.js';
import { play } from './audio.js';
import { LANG, T } from './course.js';
import { remember } from './languages.js';
import { startOffline } from './offline.js';

const main = document.getElementById('app'), note = document.getElementById('note');
main.addEventListener('click', async (e) => {
  const word = e.target.closest('[data-word]')?.dataset.word;
  if (word) note.textContent = (await play(word)) === 'failed' ? T.audio.failedTap : '';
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
remember(LANG);
startAnalytics();
countPage(`#${main.dataset.page}/`);
startOffline();
