// The letter chart (chart/index.html, written by tools/pages.mjs) works without any code. This adds the sound.
import { countPage, startAnalytics } from './analytics.js';
import { play } from './audio.js';
import { LANG, T } from './course.js';
import { remember } from './languages.js';
import { startOffline } from './offline.js';

const note = document.getElementById('note');
for (const b of document.querySelectorAll('[data-word]'))
  b.addEventListener('click', async () => {
    note.textContent = (await play(b.dataset.word)) === 'failed' ? T.audio.failedTap : '';
  });
const print = document.getElementById('print');
print.hidden = false;
print.addEventListener('click', () => window.print());
remember(LANG);
startAnalytics();
countPage('#chart/');
startOffline();
