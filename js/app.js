// Pages, menu and the running of lessons. Pages live in the address (#how, #lesson-3),
// so the browser's back button works and learners can move around freely.
import { LANG, LESSONS, WORDS, CONTRASTS, RANGES, T } from './course.js';
import { split } from './hangul.js';
import { preload } from './audio.js';
import { h, ko, shuffle, show } from './ui.js';
import { tip, meet, pick, read, typeface, compare, meetLink, link, build, write, decode, firstMeetings } from './steps.js';
import { letterRows, lettersPage } from './letters.js';
import { blockLab, howPage } from './how.js';
import { signsPage } from './signs.js';
import { creditsPage, speakers } from './credits.js';
import { brandLink } from './brand.js';
import { languageMenu } from './languages.js';
import { startAnalytics, countPage, count, analyticsNote } from './analytics.js';
import { feedbackCard, feedbackNote } from './feedback.js';
import * as store from './store.js';

// ---------- sessions: a lesson, a review or a practice round in progress ----------
let session = null; // survives moving to another page, so it can be continued

function begin(hash, name, steps, onEnd) {
  let i = 0, asked = 0, right = 0, answered = false;
  const missed = new Set(), seen = new Set(), retries = new Set();
  const bar = h('progress', { 'aria-label': T.progress });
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
    document.title = T.title.step(name);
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

/** Two passes over the sets, so most contrasts come up with either word as the answer. */
const twoPasses = (sets) => [...shuffle(sets), ...shuffle(sets)];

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
    if (l.sets) {
      preload(l.sets.flat());
      twoPasses(l.sets).slice(0, 6).forEach((set) => steps.push(compare(set, shuffle(set)[0])));
    }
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

  begin(`#lesson-${l.id}`, T.lesson.name(l.id), steps, (result) => {
    recordAnswers(result);
    store.finishLesson(l.id, result.percent);
    count('lesson_complete', { language: LANG, lesson: l.id, percent: result.percent });
    const next = LESSONS[l.id];
    show(
      h('h1', {}, T.lesson.result(result.percent)),
      result.missed.length
        ? h('p', {}, T.lesson.another, ko(result.missed.join(', ')), T.lesson.comeBack)
        : h('p', {}, T.lesson.noMistakes),
      h('div', { className: 'row' },
        next && h('a', { className: 'button primary', href: `#lesson-${next.id}` }, T.lesson.nextUp(next.title)),
        h('button', { onclick: () => lesson(l) }, T.lesson.again),
        h('a', { className: 'button', href: '#lessons' }, T.lesson.all)),
      feedbackCard());
  });
}

function review(words) {
  preload(words);
  begin('#session', T.review.name, shuffle(words).map((w, i) => (WORDS[w].said ? link(w) : i % 3 === 2 ? read(w) : (i % 3 ? build : pick)(w, WORDS[w].lesson))), (result) => {
    recordAnswers(result);
    show(
      h('h1', {}, T.review.result(result.percent)),
      h('p', {}, result.missed.length ? T.review.missed : T.review.allRight),
      h('div', { className: 'row' }, h('a', { className: 'button primary', href: '#lessons' }, T.lesson.all)));
  });
}

// ---------- pages ----------
const resumeBox = () => session && h('section', { className: 'notice' },
  h('p', {}, T.lessons.stillOpen(session.name)),
  h('a', { className: 'button primary', href: session.hash }, T.continue));

function lessonsPage() {
  document.title = T.title.home;
  const fresh = !store.started();
  const next = LESSONS.find((l) => store.scoreOf(l.id) == null);
  const due = store.dueWords().filter((w) => WORDS[w]);
  show(
    h('h1', {}, fresh ? T.lessons.firstTitle : T.lessons.title),
    fresh && !session && h('div', {},
      h('p', {}, T.lessons.intro),
      h('div', { className: 'row' },
        h('a', { className: 'button primary', href: '#how' }, T.lessons.seeHow),
        h('a', { className: 'button', href: '#lesson-1' }, T.lessons.jumpIn))),
    resumeBox(),
    due.length > 0 && h('section', { className: 'notice' },
      h('p', {}, T.lessons.due(due.length)),
      h('button', { className: 'primary', onclick: () => review(due.slice(0, 12)) }, T.lessons.reviewNow)),
    h('ol', { className: 'lessons' }, LESSONS.map((l) => {
      const score = store.scoreOf(l.id);
      return h('li', {}, h('a', { className: l === next ? 'next' : '', href: `#lesson-${l.id}` },
        h('b', {}, `${l.id}. ${l.title}`),
        h('span', { className: 'state' }, score != null ? `${score}%` : l === next && !fresh ? T.lessons.next : ''),
        ko(l.sample ?? [...(l.fresh || l.bottom)].join(' '), 'ko')));
    })),
    h('footer', {},
      h('p', {}, T.lessons.scope),
      h('p', {}, T.lessons.voices([...new Set(speakers().map((s) => s.by))].join(', ')),
        h('a', { href: '#credits' }, T.lessons.sources)),
      feedbackNote(),
      analyticsNote()),
  );
}

const ROUND = 10;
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
    const sets = CONTRASTS[choice.kind];
    steps = twoPasses(sets).slice(0, ROUND).map((set) => compare(set, shuffle(set)[0]));
    preload(sets.flat());
  } else if (choice.kind === 'decode') steps = loans.slice(0, ROUND).map(make.decode);
  else if (choice.kind === 'mix')
    steps = words.slice(0, ROUND).map((w, i) => (WORDS[w].loan ? make.decode : WORDS[w].said ? link : [make.pick, make.build, make.read, make.write, make.read][i % 5])(w));
  else steps = words.slice(0, ROUND).map(make[choice.kind]);

  if (!steps.length) return practicePage(T.practice.none);
  if (!CONTRASTS[choice.kind]) preload(words.slice(0, ROUND));
  begin('#session', T.practice.name, steps, (result) => {
    // Words from lessons not yet taken stay out of the review pile.
    recordAnswers({ ...result, seen: result.seen.filter((w) => store.scoreOf(WORDS[w].lesson) != null) });
    show(
      h('h1', {}, result.asked ? T.lesson.result(result.percent) : T.practice.finished),
      result.missed.length > 0 && h('p', {}, T.lesson.another, ko(result.missed.join(', ')), T.stop),
      h('div', { className: 'row' },
        h('button', { className: 'primary', onclick: practice }, T.practice.another),
        h('a', { className: 'button', href: '#practice' }, T.practice.change),
        h('a', { className: 'button', href: '#letters' }, T.practice.lookUp)));
  });
}

function practicePage(problem) {
  document.title = T.title.practice;
  const ranges = [
    ...(store.started() ? [['done', T.practice.done]] : []),
    ...RANGES.map((n) => [n, T.practice.upTo(n)]), [LESSONS.length, T.practice.all],
  ];
  choice.upTo ??= ranges[0][0];
  const option = (name, value, label) => h('label', { className: 'option' },
    h('input', { type: 'radio', name, value, ...(choice[name] === value && { checked: '' }), onchange: () => (choice[name] = value) }), label);
  show(
    h('h1', {}, T.practice.title),
    resumeBox(),
    h('p', {}, T.practice.intro(ROUND)),
    h('fieldset', {}, h('legend', {}, T.practice.what), Object.entries(T.practice.kinds).map(([k, label]) => option('kind', k, label))),
    h('fieldset', {}, h('legend', {}, T.practice.which), ranges.map(([v, label]) => option('upTo', v, label))),
    h('p', { className: 'muted' }, T.practice.fixed),
    problem && h('p', { role: 'alert' }, problem),
    h('button', { className: 'primary', onclick: practice }, T.practice.start),
    h('section', { className: 'rule' },
      h('h2', {}, T.practice.lab),
      h('p', {}, T.practice.labText),
      blockLab()));
}

// ---------- menu and routing ----------
const PAGES = {
  '#lessons': [T.menu.lessons, lessonsPage],
  '#how': [T.menu.how, () => howPage(letterRows)],
  '#letters': [T.menu.letters, lettersPage],
  '#practice': [T.menu.practice, () => practicePage()],
  '#signs': [T.menu.signs, signsPage],
};

history.scrollRestoration = 'manual'; // every page starts at the top
const brand = brandLink();
document.getElementById('menu').before(brand);
const languages = languageMenu();
document.getElementById('menu').after(languages.menu);

function route() {
  const hash = location.hash || '#lessons';
  const l = LESSONS.find((x) => `#lesson-${x.id}` === hash);
  const known = l || PAGES[hash] || hash === '#credits' || session?.hash === hash;
  const here = PAGES[hash] ? hash : l ? '#lessons' : '';
  document.getElementById('menu').replaceChildren(...Object.entries(PAGES).map(([href, [label]]) =>
    h('a', { href, ...(href === here && { 'aria-current': PAGES[hash] ? 'page' : 'true' }) }, label)));
  // The pages exist in every language; the lessons differ, so from a lesson you land on the other list.
  languages.keep(PAGES[hash] && hash !== '#lessons' || hash === '#credits' ? hash : '');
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
