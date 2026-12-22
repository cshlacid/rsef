// Pages, menu and the running of lessons. Pages live in the address (#how, #lesson-3),
// so the browser's back button works and learners can move around freely.
import { LESSONS, WORDS, CONTRASTS } from './lessons.en.js';
import { split } from './hangul.js';
import { preload } from './audio.js';
import { h, ko, shuffle, show } from './ui.js';
import { tip, meet, pick, read, typeface, compare, meetLink, link, build, write, decode, firstMeetings } from './steps.js';
import { letterRows, lettersPage } from './letters.js';
import { blockLab, howPage } from './how.js';
import { signsPage } from './signs.js';
import { creditsPage, speakers } from './credits.js';
import { brandLink } from './brand.js';
import { startAnalytics, countPage, count, analyticsNote } from './analytics.js';
import * as store from './store.js';

// ---------- sessions: a lesson, a review or a practice round in progress ----------
let session = null; // survives moving to another page, so it can be continued

function begin(hash, name, steps, onEnd) {
  let i = 0, asked = 0, right = 0, answered = false;
  const missed = new Set(), seen = new Set(), retries = new Set();
  const bar = h('progress', { 'aria-label': 'Progress' });
  const top = h('div', { className: 'top' }, h('span', { className: 'muted' }, name), bar);

  function next() {
    i++;
    answered = false;
    if (i < steps.length) return draw();
    session = null;
    onEnd({ asked, percent: asked ? Math.round((right / asked) * 100) : 100, missed: [...missed], seen: [...seen] });
  }
  const ctx = {
    next,
    // Only first attempts count towards the score. A missed question returns once, a few steps
    // later; after that it waits for tomorrow's review, so nobody gets stuck on one sound.
    answer(word, ok) {
      const step = steps[i];
      answered = true;
      seen.add(word);
      if (!ok) missed.add(word);
      if (retries.has(step)) return;
      asked++;
      if (ok) right++;
      else {
        const retry = (c) => step(c);
        retries.add(retry);
        steps.splice(i + 4, 0, retry);
      }
    },
  };
  function draw() {
    document.title = `${name} – Hangul`;
    bar.max = steps.length;
    bar.value = i;
    const body = steps[i](ctx);
    show(top, body.el ?? body);
    body.start?.();
  }
  session = {
    hash, name,
    // Coming back after answering moves on, so the same question isn't counted twice.
    resume: () => (answered ? next() : draw()),
  };
  if (location.hash === hash) draw();
  else location.hash = hash; // the router resumes it
}

const recordAnswers = ({ seen, missed }) => seen.forEach((w) => store.grade(w, !missed.includes(w)));

function lesson(l) {
  preload(l.words.map((w) => w.ko));
  const fresh = new Set(l.fresh), bottoms = new Set(l.bottom);
  const meets = firstMeetings(l);
  const plain = l.words.filter((w) => !w.loan).map((w) => w.ko);
  const loans = l.words.filter((w) => w.loan).map((w) => w.ko);

  const steps = [tip(l)];
  if (l.linking || l.clusters) {
    const some = shuffle(plain);
    some.slice(0, 3).forEach((w) => steps.push(meetLink(w), link(w)));
    some.slice(3, 8).forEach((w) => steps.push(link(w)));
    some.slice(8).forEach((w) => steps.push(read(w)));
  } else {
    for (const w of meets) steps.push(meet(w, fresh, bottoms), pick(w, l.id));
    shuffle(plain).slice(0, 8).forEach((w, i) => steps.push([build, pick, read][i % 3](w, i % 3 < 2 && l.id)));
    // Words from outside the course show whether the letters were learned, not just the words.
    shuffle(Object.values(WORDS).filter((w) => w.extra && !w.loan && w.lesson === l.id)).slice(0, 2).forEach((w) => steps.push(read(w.ko, true)));
  }
  const blocks = new Map();
  for (const w of meets)
    for (const s of w) {
      const [o, v, c] = split(s);
      if (fresh.has(o) || fresh.has(v) || bottoms.has(c)) blocks.set(s, w);
    }
  shuffle([...blocks]).slice(0, 2).forEach(([s, w]) => steps.push(write(s, w)));
  shuffle(loans).slice(0, 3).forEach((w) => steps.push(decode(w)));

  begin(`#lesson-${l.id}`, `Lesson ${l.id}`, steps, (result) => {
    recordAnswers(result);
    store.finishLesson(l.id, result.percent);
    count('lesson_complete', { lesson: l.id, percent: result.percent });
    const next = LESSONS[l.id];
    show(
      h('h1', {}, `${result.percent}% right first time`),
      result.missed.length
        ? h('p', {}, 'Worth another look: ', ko(result.missed.join(', ')), '. Today’s words come back for review tomorrow.')
        : h('p', {}, 'No mistakes. Today’s words come back for review, starting tomorrow.'),
      h('div', { className: 'row' },
        next && h('a', { className: 'button primary', href: `#lesson-${next.id}` }, `Next: ${next.title}`),
        h('button', { onclick: () => lesson(l) }, 'Do it again'),
        h('a', { className: 'button', href: '#lessons' }, 'All lessons')));
  });
}

function review(words) {
  preload(words);
  begin('#session', 'Review', shuffle(words).map((w, i) => (WORDS[w].said ? link(w) : i % 3 === 2 ? read(w) : (i % 3 ? build : pick)(w, WORDS[w].lesson))), (result) => {
    recordAnswers(result);
    show(
      h('h1', {}, `${result.percent}% remembered`),
      h('p', {}, result.missed.length ? 'Missed words come back tomorrow. The others wait longer.' : 'These words now wait longer before they return.'),
      h('div', { className: 'row' }, h('a', { className: 'button primary', href: '#lessons' }, 'All lessons')));
  });
}

// ---------- pages ----------
const resumeBox = () => session && h('section', { className: 'notice' },
  h('p', {}, `${session.name} is still open.`),
  h('a', { className: 'button primary', href: session.hash }, 'Continue'));

function lessonsPage() {
  document.title = 'rsef – Learn to read Hangul';
  const fresh = !store.started();
  const next = LESSONS.find((l) => store.scoreOf(l.id) == null);
  const due = store.dueWords().filter((w) => WORDS[w]);
  show(
    h('h1', {}, fresh ? 'Learn to read Hangul' : 'Lessons'),
    fresh && !session && h('div', {},
      h('p', {}, 'Made for English speakers, with real Korean voices and no romanization to unlearn later. Start whichever way suits you. You can switch at any time from the menu.'),
      h('div', { className: 'row' },
        h('a', { className: 'button primary', href: '#how' }, 'See how it works first'),
        h('a', { className: 'button', href: '#lesson-1' }, 'Jump into lesson 1'))),
    resumeBox(),
    due.length > 0 && h('section', { className: 'notice' },
      h('p', {}, due.length === 1 ? '1 word is ready to review.' : `${due.length} words are ready to review.`),
      h('button', { className: 'primary', onclick: () => review(due.slice(0, 12)) }, 'Review now')),
    h('ol', { className: 'lessons' }, LESSONS.map((l) => {
      const score = store.scoreOf(l.id);
      return h('li', {}, h('a', { className: l === next ? 'next' : '', href: `#lesson-${l.id}` },
        h('b', {}, `${l.id}. ${l.title}`),
        h('span', { className: 'state' }, score != null ? `${score}%` : l === next && !fresh ? 'Next' : ''),
        ko(l.sample ?? [...(l.fresh || l.bottom)].join(' '), 'ko')));
    })),
    h('footer', {},
      h('p', {}, 'This course teaches reading and writing the alphabet, not Korean grammar. Your progress is saved in this browser only.'),
      h('p', {}, `Voices: volunteers ${speakers().map((s) => s.by).join(', ')}, on Wikimedia Commons. `,
        h('a', { href: '#credits' }, 'Sources and licences')),
      analyticsNote()),
  );
}

const ROUND = 10;
const KINDS = {
  mix: 'A mix of everything',
  read: 'Read it, find the matching sound',
  faces: 'Read signs and handwriting',
  strength: 'Similar sounds: plain, puffed or tight',
  vowels: 'Similar sounds: ㅓ or ㅗ, ㅡ or ㅜ',
  pick: 'Hear it, pick the spelling',
  build: 'Hear it, build the word',
  write: 'Write from memory',
  decode: 'Read words you already know',
};
const choice = { kind: 'mix', upTo: null }; // remembered while the page is open

function practice() {
  const inRange = Object.values(WORDS).filter((w) => (choice.upTo === 'done' ? store.scoreOf(w.lesson) != null : w.lesson <= choice.upTo));
  const words = shuffle(inRange.filter((w) => !w.said || ['mix', 'read', 'faces', 'decode'].includes(choice.kind)).map((w) => w.ko));
  const loans = words.filter((w) => WORDS[w].loan);
  const make = {
    read: (w) => read(w),
    faces: (w) => typeface(w, WORDS[w].lesson),
    pick: (w) => pick(w, WORDS[w].lesson),
    build: (w) => build(w, WORDS[w].lesson),
    write: (w) => write(shuffle([...w])[0], w),
    decode: (w) => decode(w),
  };
  let steps;
  if (CONTRASTS[choice.kind]) {
    // Two passes over the sets, so most contrasts come up with either word as the answer.
    const sets = CONTRASTS[choice.kind];
    steps = [...shuffle(sets), ...shuffle(sets)].slice(0, ROUND).map((set) => compare(set, shuffle(set)[0]));
    preload(sets.flat());
  } else if (choice.kind === 'decode') steps = loans.slice(0, ROUND).map(make.decode);
  else if (choice.kind === 'mix')
    steps = words.slice(0, ROUND).map((w, i) => (WORDS[w].loan ? make.decode : WORDS[w].said ? link : [make.pick, make.build, make.read, make.write, make.read][i % 5])(w));
  else steps = words.slice(0, ROUND).map(make[choice.kind]);

  if (!steps.length) return practicePage('There are no words like that in this range yet. Try a wider one.');
  if (!CONTRASTS[choice.kind]) preload(words.slice(0, ROUND));
  begin('#session', 'Practice', steps, (result) => {
    // Words from lessons not yet taken stay out of the review pile.
    recordAnswers({ ...result, seen: result.seen.filter((w) => store.scoreOf(WORDS[w].lesson) != null) });
    show(
      h('h1', {}, result.asked ? `${result.percent}% right first time` : 'Round finished'),
      result.missed.length > 0 && h('p', {}, 'Worth another look: ', ko(result.missed.join(', ')), '.'),
      h('div', { className: 'row' },
        h('button', { className: 'primary', onclick: practice }, 'Another round'),
        h('a', { className: 'button', href: '#practice' }, 'Change practice'),
        h('a', { className: 'button', href: '#letters' }, 'Look up letters')));
  });
}

function practicePage(problem) {
  document.title = 'Practice – Hangul';
  const ranges = [
    ...(store.started() ? [['done', 'Lessons I’ve finished']] : []),
    [4, 'Lessons 1 to 4'], [8, 'Lessons 1 to 8'], [LESSONS.length, 'All lessons'],
  ];
  choice.upTo ??= ranges[0][0];
  const option = (name, value, label) => h('label', { className: 'option' },
    h('input', { type: 'radio', name, value, ...(choice[name] === value && { checked: '' }), onchange: () => (choice[name] = value) }), label);
  show(
    h('h1', {}, 'Practice'),
    resumeBox(),
    h('p', {}, `Jump in anywhere. A round is up to ${ROUND} questions, and wrong answers come back once.`),
    h('fieldset', {}, h('legend', {}, 'What to do'), Object.entries(KINDS).map(([k, label]) => option('kind', k, label))),
    h('fieldset', {}, h('legend', {}, 'Which words'), ranges.map(([v, label]) => option('upTo', v, label))),
    h('p', { className: 'muted' }, 'Similar sounds always use the same fixed sets, whichever words you choose.'),
    problem && h('p', { role: 'alert' }, problem),
    h('button', { className: 'primary', onclick: practice }, 'Start a round'),
    h('section', { className: 'rule' },
      h('h2', {}, 'Or just play with blocks'),
      h('p', {}, 'Combine letters and hunt for the hidden words.'),
      blockLab()));
}

// ---------- menu and routing ----------
const PAGES = {
  '#lessons': ['Lessons', lessonsPage],
  '#how': ['How it works', () => howPage(letterRows)],
  '#letters': ['Letters', lettersPage],
  '#practice': ['Practice', () => practicePage()],
  '#signs': ['Signs', signsPage],
};

history.scrollRestoration = 'manual'; // every page starts at the top
const brand = brandLink();
document.getElementById('menu').before(brand);

function route() {
  const hash = location.hash || '#lessons';
  const l = LESSONS.find((x) => `#lesson-${x.id}` === hash);
  const known = l || PAGES[hash] || hash === '#credits' || session?.hash === hash;
  const here = PAGES[hash] ? hash : l ? '#lessons' : '';
  document.getElementById('menu').replaceChildren(...Object.entries(PAGES).map(([href, [label]]) =>
    h('a', { href, ...(href === here && { 'aria-current': PAGES[hash] ? 'page' : 'true' }) }, label)));
  if (session?.hash === hash) session.resume();
  else if (l) lesson(l);
  else if (PAGES[hash]) PAGES[hash][1]();
  else if (hash === '#credits') creditsPage();
  else if (hash === '#practice-faces') {
    choice.kind = 'faces';
    location.replace('#practice');
  }
  else location.replace('#lessons');
  if (known) countPage(hash);
}
window.addEventListener('hashchange', route);
const turnBrand = () => brand.classList.toggle('over');
window.addEventListener('hashchange', turnBrand);
setTimeout(turnBrand, 900); // seen as rsef first, then as ㄱㄴㄷㄹ
startAnalytics();
route();
