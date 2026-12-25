// The ear test on the compare/ pages (tools/pages.mjs): one word of a pair is played, and the visitor says which.
import { play } from './audio.js';
import { shuffle } from './shuffle.js';

export function startCompare(main, note, failedText) {
  const T = JSON.parse(main.dataset.text);
  for (const box of main.querySelectorAll('.quiz')) {
    const rows = [...box.closest('section').querySelectorAll('.pairs li')].map((li) => [...li.querySelectorAll('[data-word]')].map((b) => b.dataset));
    let left = [], right = 0, all = 0;
    const start = box.querySelector('[data-quiz]');
    const reply = Object.assign(document.createElement('p'), { className: 'note' });
    reply.setAttribute('role', 'status');
    const choices = Object.assign(document.createElement('div'), { className: 'choices' });
    box.append(reply, choices);
    box.hidden = false;
    start.addEventListener('click', async () => {
      if (!left.length) left = shuffle(rows);
      const pair = left.pop(), { word, by } = shuffle(pair)[0];
      reply.textContent = T.which;
      choices.replaceChildren(...pair.map((x) => {
        const b = Object.assign(document.createElement('button'), { textContent: x.word, lang: 'ko' });
        b.addEventListener('click', () => {
          if (choices.dataset.done) { play(x.word, 1, x.by); return; } // afterwards both can be heard again
          choices.dataset.done = true;
          const ok = x.word === word;
          all++;
          right += ok;
          for (const other of choices.children) other.classList.toggle(other.textContent === word ? 'right' : 'wrong', other.textContent === word || other === b);
          const [before, after] = (ok ? T.right : T.wrong).split('{word}'), name = Object.assign(document.createElement('b'), { textContent: word, lang: 'ko' });
          reply.replaceChildren(before, name, `${after} ${T.score.replace('{right}', right).replace('{all}', all)}`);
          start.textContent = T.next;
          if (!ok) play(word, 1, by);
        });
        return b;
      }));
      delete choices.dataset.done;
      note.textContent = (await play(word, 1, by)) === 'failed' ? failedText : '';
    });
  }
  // The start page sends learners to a pair they mix up: #ㅓㅗ, or #_ㄴ_ㅇ at the bottom of a block.
  const asked = decodeURIComponent(location.hash.slice(1)), pair = asked.match(/[ㄱ-ㅣ]/g);
  if (pair) [...main.querySelectorAll('section[data-letters]')].find((s) => pair.every((j) => s.dataset.letters.includes(j)) && 'bottom' in s.dataset === asked.startsWith('_'))?.scrollIntoView();
}
