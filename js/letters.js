// The letter chart, and the card that opens when a letter is tapped.
import { LESSONS, LETTERS, BOTTOM, WORDS, CHART, SAME_SOUND, STILL_DIFFERENT, SHARED_LETTER, DOUBLE_BOTTOMS, wordsWith } from './lessons.en.js';
import { play } from './audio.js';
import { strokeOrder } from './strokes.js';
import { h, ko, show } from './ui.js';

const FIRST = 4, MOST = 16;

/** Buttons that play a word when tapped. A long list starts folded. */
function wordButtons(words) {
  const note = h('p', { className: 'muted note', role: 'status' });
  const say = async (word) => {
    const r = await play(word);
    note.textContent = r === 'failed' ? 'The recording didn’t load. Check your connection and try again.' : '';
  };
  const button = (w) => h('button', { onclick: () => say(w), 'aria-label': `Hear ${w}, ${WORDS[w].en}` }, ko(w), h('span', { className: 'muted' }, WORDS[w].en));
  const cut = words.length > FIRST + 2 ? FIRST : words.length;
  const more = h('button', { className: 'more', onclick: () => {
    const rest = words.slice(cut).map(button);
    more.replaceWith(...rest);
    rest[0].focus();
  } }, `${words.length - cut} more`);
  return [h('div', { className: 'examples' }, words.slice(0, cut).map(button), cut < words.length && more), note];
}

export function letterCard(j) {
  const lesson = LESSONS.find((l) => l.fresh.includes(j));
  const examples = wordsWith(j).slice(0, MOST).map((w) => w.ko);
  return h('div', { className: 'stage card' },
    strokeOrder(j, true),
    h('div', {},
      h('p', {}, LETTERS[j]),
      BOTTOM[j] && h('p', {}, BOTTOM[j]),
      examples.length > 0 && wordButtons(examples),
      lesson && h('a', { href: `#lesson-${lesson.id}` }, `Practise it in lesson ${lesson.id}`)));
}

/** Rows of letter buttons. Tapping one opens its card right under that row. */
export function letterRows(rows) {
  let openCard, pressed;
  return rows.map(({ name, letters: row, note }) => {
    const box = h('div', { className: 'family' },
      h('h3', {}, name),
      note && h('p', { className: 'muted' }, note),
      h('div', { className: 'keys' }, [...row].map((j) => h('button', { lang: 'ko', 'aria-expanded': 'false', onclick: (e) => {
        const same = pressed === e.currentTarget;
        openCard?.remove();
        pressed?.setAttribute('aria-expanded', 'false');
        openCard = pressed = undefined;
        if (same) return;
        pressed = e.currentTarget;
        pressed.setAttribute('aria-expanded', 'true');
        openCard = letterCard(j);
        box.append(openCard);
        openCard.scrollIntoView({ block: 'nearest' });
      } }, j))));
    return box;
  });
}

const soundGroup = ({ say, note, words }) => h('li', {},
  h('p', {}, h('b', {}, say), note && ' ' + note),
  Object.entries(words).map(([j, list]) => h('div', { className: 'by-letter' },
    h('div', { className: 'group-letters', lang: /[a-z]/.test(j) ? 'en' : 'ko' }, j),
    h('div', {}, wordButtons(list)))));

export function lettersPage() {
  document.title = 'Letters – Hangul';
  show(
    h('h1', {}, 'All the letters'),
    h('p', {}, 'Tap a letter to see how it’s written and said, and hear it in real words.'),
    letterRows(CHART).reduce((box, row) => (box.append(row), box), h('div')),
    h('section', { className: 'rule' },
      h('h2', {}, 'Differences you can stop listening for'),
      h('p', {}, 'Some letters are written differently but sound the same in everyday Korean. If you can’t hear a difference, neither can most Koreans. Learn the spelling with the word. The quizzes here never ask you to tell these apart by ear.'),
      h('ul', { className: 'groups' }, SAME_SOUND.map(soundGroup))),
    h('section', { className: 'rule' },
      h('h2', {}, 'Two letters at the bottom'),
      h('p', {}, 'Eleven pairs can share the bottom of a block. Only one letter of the pair is said, unless a vowel follows. ㄳ and ㄽ also exist, but you will rarely meet them.'),
      h('ul', { className: 'groups' }, DOUBLE_BOTTOMS.map(soundGroup)),
      h('p', {}, h('a', { href: `#lesson-${LESSONS.find((l) => l.clusters).id}` }, 'Practise them'))),
    h('section', { className: 'rule' },
      h('h2', {}, 'Differences worth the effort'),
      h('p', {}, 'These may sound alike to you at first, but Koreans hear them as different sounds. Mixing them up can change the word.'),
      h('ul', { className: 'groups' }, STILL_DIFFERENT.map(soundGroup))),
    h('section', { className: 'rule' },
      h('h2', {}, 'English sounds that share a letter'),
      h('p', {}, 'When English words and names are written in Hangul, some different English sounds land on the same letter. If a borrowed word makes no sense at first, try the other sound.'),
      h('p', {}, 'This is only about spelling. When you speak Korean, use the Korean sound: ㅍ is a puffed p, never an f.'),
      h('ul', { className: 'groups' }, SHARED_LETTER.map(soundGroup))));
}
