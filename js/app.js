// Pages, menu and the running of lessons. Every page has an address (how/, lesson-3/),
// so the browser's back button works and learners can move around freely.
import { nameAt, to } from './address.js';
import { LANG, LESSONS, WORDS, CONTRASTS, RANGES, knownAt, bottomsAt, T } from './course.js';
import { join, mixUps } from './hangul.js';
import { preload } from './audio.js';
import { h, ko, shuffle, show } from './ui.js';
import { tip, meet, pick, read, typeface, compare, meetLink, link, build, write, decode } from './steps.js';
import { lessonPlan, againPlan, checkPlan, mixUpPlan, reviewRound, doneWith, twoPasses, stillValid } from './plan.js';
import { letterRows, lettersPage } from './letters.js';
import { blockLab, howPage } from './how.js';
import { signsPage } from './signs.js';
import { creditsPage, speakers } from './credits.js';
import { brandLink } from './brand.js';
import { languageMenu } from './languages.js';
import { startAnalytics, countPage, count, analyticsNote } from './analytics.js';
import { feedbackCard, feedbackNote } from './feedback.js';
import { keyboardPage } from './keyboard.js';
import { speakPage } from './speak.js';
import { linesPage } from './lines.js';
import { speedPage } from './speed.js';
import { installBox } from './install.js';
import { reminderBox } from './remind.js';
import { keepLesson, offlineBox, startOffline } from './offline.js';
import * as store from './store.js';
import { carryBox, carryPage, takeFromAddress } from './carry.js';

// ---------- sessions: a lesson, a review or a practice round in progress ----------
/** How to show each kind of step. A session keeps its steps as plain data, so it can be saved half-way. */
const SHOW = {
  tip: (id) => tip(LESSONS[id - 1]),
  meet: (w, id) => meet(w, new Set(LESSONS[id - 1].fresh), new Set(LESSONS[id - 1].bottom)),
  pick, read, build, write, decode, compare, meetLink, link, faces: typeface,
};
/** What follows when a session of each type is finished. */
const FINISH = { lesson: lessonDone, again: againDone, review: reviewDone, practice: practiceDone, check: checkDone };
const nameOf = ({ type, id }) => (type !== 'check' && id ? T.lesson.name(id) : T[type].name);
const pageOf = ({ type, id }) => (type === 'lesson' ? `lesson-${id}` : 'session');
const KEEP = 7 * 86400000;

let session = restore(); // survives moving to another page and closing the browser

function restore() {
  const s = store.openSession();
  try {
    const usable = Date.now() - s.at < KEEP && s.step < s.steps.length && FINISH[s.type]
      && s.steps.every(({ show: x }) => SHOW[x[0]] && stillValid(x, WORDS)) && (!s.id || LESSONS[s.id - 1]);
    if (!usable) return null;
    preload(s.steps.slice(s.step, s.step + 12).flatMap(({ show: [, w] }) => w).filter((w) => WORDS[w]));
    return s;
  } catch { return null; }
}
const keep = () => store.keepSession(Object.assign(session, { at: Date.now() }));

function begin(type, plan, more = {}) {
  session = { type, ...more, steps: plan.map((x) => ({ show: x })), step: 0, asked: 0, right: 0, answered: false, missed: [], wrong: [], seen: [] };
  if (nameAt(location.href) === pageOf(session)) draw();
  else go(pageOf(session)); // the router resumes it
}

function next() {
  session.step++;
  session.answered = false;
  if (session.type === 'lesson') {
    if (session.step === 1) count('lesson_start', 'lesson', `${LANG} ${session.id}`);
    if (session.step === Math.round(session.steps.length / 2)) count('lesson_half', 'lesson', `${LANG} ${session.id}`);
  }
  if (session.step < session.steps.length) return draw();
  const s = session;
  session = null;
  store.keepSession(null);
  FINISH[s.type]({ ...s, percent: s.asked ? Math.round((s.right / s.asked) * 100) : 100 });
}

// Only first attempts count towards the score. A missed question returns once, a few steps
// later; after that it waits for tomorrow's review, so nobody gets stuck on one sound.
// `got` and `options` tell which sounds were taken for each other, or told apart.
function answer(word, ok, got, options = []) {
  const s = session, now = s.steps[s.step];
  s.answered = true;
  if (!s.seen.includes(word)) s.seen.push(word);
  if (!ok && !s.missed.includes(word)) s.missed.push(word);
  if (!now.retry) {
    s.asked++;
    if (!ok && got) {
      const pairs = mixUps(word, got);
      if (pairs.length === 1) (s.mixed ??= []).push(pairs[0]);
      pairs.forEach((p) => store.noteMixUp(p, pairs.length > 1 ? 1 : 2));
    }
    if (ok) for (const o of options) if (mixUps(word, o).length === 1) store.noteMixUp(mixUps(word, o)[0], -1);
    if (ok) s.right++;
    else {
      s.wrong.push(now.show);
      s.steps.splice(s.step + 4, 0, { show: now.show, retry: true });
    }
  }
  keep();
}

function draw() {
  const name = nameOf(session), [kind, ...args] = session.steps[session.step].show;
  document.title = session.type === 'lesson' ? T.title.lesson(name, LESSONS[session.id - 1].title) : T.title.step(name);
  const bar = h('progress', { 'aria-label': T.progress });
  bar.max = session.steps.length;
  bar.value = session.step;
  const body = SHOW[kind](...args)({ next, answer });
  show(h('div', { className: 'top' }, h('h1', { className: 'muted' }, name), bar), body.el ?? body);
  body.start?.();
  if (session.step) keep(); // opening a lesson and leaving again is not worth remembering
}

// Coming back after answering moves on, so the same question isn't counted twice.
const resume = () => (session.answered ? next() : draw());

const recordAnswers = ({ seen, missed }) => seen.forEach((w) => store.grade(w, !missed.includes(w)));

function lesson(l) {
  preload([...l.words.map((w) => w.ko), ...(l.sets ?? []).flat()]);
  keepLesson(l);
  begin('lesson', lessonPlan(l, { LESSONS, WORDS }), { id: l.id });
}

const ENOUGH = 70; // below this, the missed questions are suggested before the next lesson

/** Where to go after a lesson: the next one or, after the last, real signs. */
const onward = (id, main) => {
  const l = LESSONS[id];
  return l ? h('a', { className: `button${main}`, href: to(`lesson-${l.id}`) }, T.lesson.nextUp(l.title))
    : h('a', { className: `button${main}`, href: to('signs') }, T.signs.title);
};

/** Which sounds were taken for each other, to see what the lessons should explain better. */
const countMixUps = ({ mixed = [] }) => [...new Set(mixed)].slice(0, 5).forEach((pair) => count('mix_up', 'mix_up', `${LANG} ${pair}`));

function lessonDone(result) {
  const { id, percent, missed, wrong } = result, l = LESSONS[id - 1], shaky = percent < ENOUGH;
  recordAnswers(result);
  store.finishLesson(id, percent);
  count('lesson_complete', 'lesson', `${LANG} ${id}`, { percent });
  if (shaky) count('lesson_shaky', 'lesson', `${LANG} ${id}`, { percent });
  countMixUps(result);
  const again = wrong.length > 0 && h('button', { className: shaky ? 'primary' : '', onclick: () => begin('again', againPlan(wrong, id), { id }) }, T.lesson.missed(wrong.length));
  const on = onward(id, shaky || !LESSONS[id] ? '' : ' primary');
  show(
    h('h1', {}, T.lesson.result(percent)),
    missed.length
      ? h('p', {}, T.lesson.another, ko(missed.join(', ')), T.lesson.comeBack)
      : h('p', {}, T.lesson.noMistakes),
    shaky && h('p', {}, T.lesson.shaky),
    !LESSONS[id] && h('p', {}, T.lesson.last),
    h('div', { className: 'row' },
      shaky && again,
      !LESSONS[id] && h('button', { className: shaky ? '' : 'primary', onclick: check }, T.check.start),
      on, !shaky && again,
      h('a', { className: 'button', href: to('speak') }, T.speak.after),
      !LESSONS[id] && h('a', { className: 'button', href: to('lines') }, T.lines.link),
      !LESSONS[id] && h('a', { className: 'button', href: to('speed') }, T.speed.link),
      h('button', { onclick: () => lesson(l) }, T.lesson.again),
      h('a', { className: 'button', href: to('lessons') }, T.lesson.all)),
    feedbackCard(),
    reminderBox());
}

function againDone(result) {
  const { id, percent, missed } = result;
  recordAnswers(result);
  show(
    h('h1', {}, T.lesson.result(percent)),
    missed.length > 0 && h('p', {}, T.lesson.another, ko(missed.join(', ')), T.lesson.comeBack),
    h('div', { className: 'row' },
      onward(id, ' primary'),
      h('button', { onclick: () => lesson(LESSONS[id - 1]) }, T.lesson.again),
      h('a', { className: 'button', href: to('lessons') }, T.lesson.all)));
}

function review(words) {
  preload(words);
  begin('review', shuffle(words).map((w, i) => (WORDS[w].said ? ['link', w] : i % 3 === 2 ? ['read', w] : [i % 3 ? 'build' : 'pick', w, WORDS[w].lesson])));
}

/** The lesson to take now, as a link. After the last one: the check of every letter. */
const nextLesson = (main) => {
  const l = LESSONS.find((x) => store.scoreOf(x.id) == null);
  return l ? h('a', { className: `button${main}`, href: to(`lesson-${l.id}`) }, T.lesson.nextUp(`${l.id}. ${l.title}`))
    : h('button', { className: main.trim(), onclick: check }, T.check.start);
};
const dueNow = () => store.dueWords().filter((w) => WORDS[w]);
/** The words of the next review: a few of those that are due (js/plan.js). */
const nextRound = () => reviewRound(dueNow(), store.boxOf, 12);
const reviewButton = (words, main = 'primary') => h('button', { className: main, onclick: () => review(words) }, T.lessons.reviewNow);

/** The lessons that missed words belong to. */
const lessonsOf = (missed) => {
  const lessons = LESSONS.filter((l) => missed.some((w) => WORDS[w].lesson === l.id));
  return lessons.length > 0 && h('div', {}, h('p', {}, T.check.where),
    h('ul', {}, lessons.map((l) => h('li', {}, h('a', { href: to(`lesson-${l.id}`) }, `${l.id}. ${l.title}`)))));
};

/** Every letter once, for the end of the course or for someone who can read some Hangul already. */
function check() {
  const steps = checkPlan({ LESSONS, WORDS });
  preload(steps.map(([, w]) => w));
  begin('check', steps, { id: LESSONS.length });
}

function checkDone(result) {
  const { percent, missed, wrong, id } = result;
  recordAnswers({ ...result, seen: result.seen.filter((w) => store.scoreOf(WORDS[w].lesson) != null) });
  count('check_complete', 'check', LANG, { percent });
  countMixUps(result);
  show(
    h('h1', {}, T.lesson.result(percent)),
    missed.length ? h('p', {}, T.lesson.another, ko(missed.join(', ')), T.stop) : h('p', {}, T.check.perfect),
    lessonsOf(missed),
    h('div', { className: 'row' },
      wrong.length > 0 && h('button', { className: 'primary', onclick: () => begin('again', againPlan(wrong, id), { id }) }, T.lesson.missed(wrong.length)),
      h('a', { className: `button${wrong.length ? '' : ' primary'}`, href: to('signs') }, T.signs.title),
      h('a', { className: 'button', href: to('lines') }, T.lines.link),
      h('a', { className: 'button', href: to('lessons') }, T.lesson.all)));
}

function reviewDone(result) {
  recordAnswers(result);
  doneWith(dueNow(), result.seen, result.missed).forEach((w) => store.grade(w, true));
  store.noteReview();
  count('review_complete', 'review', LANG, { percent: result.percent });
  // After a long break much may be gone. Then the way leads back first, not on to the next lesson.
  const { percent, missed, wrong } = result, shaky = percent < ENOUGH, more = shaky ? [] : nextRound(), id = Math.max(1, ...store.finished());
  show(
    h('h1', {}, T.review.result(percent)),
    h('p', {}, missed.length ? T.review.missed : T.review.allRight),
    shaky && h('p', {}, T.lesson.shaky),
    shaky && lessonsOf(missed),
    more.length > 0 && h('p', {}, T.review.more),
    h('div', { className: 'row' },
      wrong.length > 0 && h('button', { className: shaky ? 'primary' : '', onclick: () => begin('again', againPlan(wrong, id), { id }) }, T.lesson.missed(wrong.length)),
      nextLesson(shaky ? '' : ' primary'),
      more.length > 0 && reviewButton(more, ''),
      h('a', { className: 'button', href: to('lessons') }, T.lesson.all)),
    reminderBox());
}

// ---------- pages ----------
const resumeBox = () => session && h('section', { className: 'notice' },
  h('p', {}, T.lessons.stillOpen(nameOf(session))),
  h('div', { className: 'row' },
    h('a', { className: 'button primary', href: to(pageOf(session)) }, T.continue),
    session.type === 'lesson' && h('button', { onclick: () => lesson(LESSONS[session.id - 1]) }, T.lessons.startOver)));

function lessonsPage() {
  document.title = T.title.home;
  const fresh = !store.started();
  const next = LESSONS.find((l) => store.scoreOf(l.id) == null);
  const due = store.reviewedToday() ? [] : nextRound();
  show(
    h('h1', {}, fresh ? T.lessons.firstTitle : T.lessons.title),
    fresh && !session && h('div', {},
      h('p', {}, T.lessons.intro),
      h('div', { className: 'row' },
        h('a', { className: 'button primary', href: to('how') }, T.lessons.seeHow),
        h('a', { className: 'button', href: to('lesson-1') }, T.lessons.jumpIn))),
    resumeBox(),
    due.length > 0 && h('section', { className: 'notice' },
      h('p', {}, T.lessons.due(due.length)),
      reviewButton(due)),
    !due.length && mixUpBox(),
    !fresh && h('div', { className: 'row onward' }, nextLesson(due.length || session ? '' : ' primary')),
    h('ol', { className: 'lessons' }, LESSONS.map((l) => {
      const score = store.scoreOf(l.id);
      return h('li', {}, h('a', { className: l === next ? 'next' : '', href: to(`lesson-${l.id}`) },
        h('b', {}, `${l.id}. ${l.title}`),
        h('span', { className: 'state' }, score != null ? `${score}%` : l === next && !fresh ? T.lessons.next : ''),
        ko(l.sample ?? [...(l.fresh || l.bottom)].join(' '), 'ko')));
    })),
    h('p', {}, h('a', { href: to('chart') }, T.letters.chart), h('br'), h('a', { href: to('write') }, T.letters.sheets), h('br'), h('a', { href: to('name') }, T.name.title), h('br'), h('a', { href: to('abc') }, T.letters.abc)),
    carryBox(),
    installBox(),
    offlineBox(),
    h('footer', {},
      h('p', {}, T.lessons.scope),
      h('p', {}, T.lessons.voices([...new Set(speakers().map((s) => s.by))].join(', ')),
        h('a', { href: to('credits') }, T.lessons.sources)),
      feedbackNote(),
      analyticsNote()),
  );
}

/** 'ㅓ/ㅗ' as it is; letters at the bottom inside a block, 각/갑. */
const pairLabel = (pair) => pair.split('/').map((j) => (j[0] === '_' ? join('ㄱ', 'ㅏ', j.slice(1)) : j)).join('/');
const mixUpBox = () => {
  const pairs = store.mixedUp();
  const shown = pairs.find((pair) => Object.values(CONTRASTS).flat().some((set) => set.some((a) => set.some((b) => mixUps(a, b).join() === pair)))); // compare/ has a place for it
  return pairs.length > 0 && !session && h('section', { className: 'notice' },
    h('p', {}, T.practice.mixUps, ko(pairs.map(pairLabel).join(', '))),
    h('button', { className: 'primary', onclick: () => {
      choice.kind = 'mixUps';
      practice();
    } }, T.practice.mixUpsStart),
    shown && h('p', {}, h('a', { href: `${to('compare')}#${shown.replace('/', '')}` }, T.letters.compare)));
};

const ROUND = 10;
const choice = { kind: 'mix', upTo: null }; // remembered while the page is open

function practice() {
  if (choice.kind === 'mixUps') {
    const steps = mixUpPlan(store.mixedUp(), { LESSONS, WORDS, CONTRASTS, knownAt, bottomsAt }, Math.max(1, ...store.finished()), ROUND);
    if (steps.length) {
      preload(steps.flatMap(([, w]) => w));
      return begin('practice', steps, { choice: { ...choice } });
    }
    Object.assign(choice, { kind: 'mix', upTo: 'done' }); // all sorted out: on with a mix
  }
  const inRange = Object.values(WORDS).filter((w) => (choice.upTo === 'done' ? store.scoreOf(w.lesson) != null : w.lesson <= choice.upTo));
  const words = shuffle(inRange.filter((w) => !w.said || ['mix', 'read', 'faces', 'decode'].includes(choice.kind)).map((w) => w.ko));
  const loans = words.filter((w) => WORDS[w].loan);
  const make = {
    read: (w) => ['read', w],
    faces: (w) => ['faces', w, WORDS[w].lesson],
    pick: (w) => ['pick', w, WORDS[w].lesson],
    build: (w) => ['build', w, WORDS[w].lesson],
    write: (w) => ['write', shuffle([...w])[0], w],
    decode: (w) => ['decode', w],
    link: (w) => ['link', w],
  };
  let steps;
  if (CONTRASTS[choice.kind]) {
    const sets = CONTRASTS[choice.kind];
    steps = twoPasses(sets).slice(0, ROUND).map((set) => ['compare', set, shuffle(set)[0]]);
    preload(sets.flat());
  } else if (choice.kind === 'decode') steps = loans.slice(0, ROUND).map(make.decode);
  else if (choice.kind === 'mix')
    steps = words.slice(0, ROUND).map((w, i) => (WORDS[w].loan ? make.decode : WORDS[w].said ? make.link : [make.pick, make.build, make.read, make.write, make.read][i % 5])(w));
  else steps = words.slice(0, ROUND).map(make[choice.kind]);

  if (!steps.length) return practicePage(T.practice.none);
  if (!CONTRASTS[choice.kind]) preload(words.slice(0, ROUND));
  begin('practice', steps, { choice: { ...choice } });
}

function practiceDone(result) {
  count('practice_complete', 'practice', `${LANG} ${result.choice.kind}`);
  Object.assign(choice, result.choice); // the page may have been reloaded since
  // Words from lessons not yet taken stay out of the review pile.
  recordAnswers({ ...result, seen: result.seen.filter((w) => store.scoreOf(WORDS[w].lesson) != null) });
  show(
    h('h1', {}, result.asked ? T.lesson.result(result.percent) : T.practice.finished),
    result.missed.length > 0 && h('p', {}, T.lesson.another, ko(result.missed.join(', ')), T.stop),
    h('div', { className: 'row' },
      h('button', { className: 'primary', onclick: practice }, T.practice.another),
      h('a', { className: 'button', href: to('practice') }, T.practice.change),
      h('a', { className: 'button', href: to('letters') }, T.practice.lookUp)));
}

function practicePage(problem) {
  document.title = T.title.practice;
  const ranges = [
    ...(store.started() ? [['done', T.practice.done]] : []),
    ...RANGES.map((n) => [n, T.practice.upTo(n)]), [LESSONS.length, T.practice.all],
  ];
  choice.upTo ??= ranges[0][0];
  if (choice.kind === 'mixUps') choice.kind = 'mix';
  const option = (name, value, label) => h('label', { className: 'option' },
    h('input', { type: 'radio', name, value, ...(choice[name] === value && { checked: '' }), onchange: () => (choice[name] = value) }), label);
  show(
    h('h1', {}, T.practice.title),
    resumeBox(),
    mixUpBox(),
    h('p', {}, T.practice.intro(ROUND)),
    h('fieldset', {}, h('legend', {}, T.practice.what), Object.entries(T.practice.kinds).map(([k, label]) => option('kind', k, label))),
    h('fieldset', {}, h('legend', {}, T.practice.which), ranges.map(([v, label]) => option('upTo', v, label))),
    h('p', { className: 'muted' }, T.practice.fixed),
    problem && h('p', { role: 'alert' }, problem),
    h('button', { className: 'primary', onclick: practice }, T.practice.start),
    h('section', { className: 'rule' },
      h('h2', {}, T.check.name),
      h('p', {}, T.check.text),
      h('button', { onclick: check }, T.check.start)),
    h('section', { className: 'rule' },
      h('h2', {}, T.letters.compareTitle),
      h('p', {}, T.letters.compareTeaser),
      h('a', { className: 'button', href: to('compare') }, T.letters.compare)),
    h('section', { className: 'rule' },
      h('h2', {}, T.lines.title),
      h('p', {}, T.lines.teaser),
      h('a', { className: 'button', href: to('lines') }, T.lines.link)),
    h('section', { className: 'rule' },
      h('h2', {}, T.name.title),
      h('p', {}, T.name.teaser),
      h('a', { className: 'button', href: to('name') }, T.name.link)),
    h('section', { className: 'rule' },
      h('h2', {}, T.speak.title),
      h('p', {}, T.speak.teaser),
      h('a', { className: 'button', href: to('speak') }, T.speak.link)),
    h('section', { className: 'rule' },
      h('h2', {}, T.speed.title),
      h('p', {}, T.speed.teaser),
      h('a', { className: 'button', href: to('speed') }, T.speed.link)),
    h('section', { className: 'rule' },
      h('h2', {}, T.keyboard.title),
      h('p', {}, T.keyboard.teaser),
      h('a', { className: 'button', href: to('keyboard') }, T.keyboard.link)),
    h('section', { className: 'rule' },
      h('h2', {}, T.practice.lab),
      h('p', {}, T.practice.labText),
      blockLab()));
}

// ---------- menu and routing ----------
/** Pages that aren't in the menu, with the menu entry they belong to. */
const MORE = { speak: ['practice', speakPage], speed: ['practice', speedPage], lines: ['practice', linesPage], keyboard: ['practice', keyboardPage], progress: ['lessons', carryPage], credits: ['', creditsPage] };
const PAGES = {
  lessons: [T.menu.lessons, lessonsPage],
  how: [T.menu.how, () => howPage(letterRows)],
  letters: [T.menu.letters, lettersPage],
  practice: [T.menu.practice, () => practicePage()],
  signs: [T.menu.signs, signsPage],
};
const lessonAt = (name) => LESSONS.find((l) => `lesson-${l.id}` === name);

history.scrollRestoration = 'manual'; // every page starts at the top
// The page comes with a header, so that nothing moves when the working one takes its place.
document.getElementById('brand')?.remove();
document.getElementById('languages')?.remove();
const brand = brandLink();
document.getElementById('menu').before(brand);
const languages = languageMenu();
document.getElementById('menu').after(languages.menu);

let shown; // the address of the page on the screen

/** Show the page that belongs to the address. */
function route() {
  takeFromAddress();
  const name = nameAt(location.href), l = lessonAt(name);
  if (name === 'name') return location.replace(to('name')); // its address on the first day
  if (name === 'practice-faces') {
    choice.kind = 'faces';
    history.replaceState(null, '', to('practice'));
    return route();
  }
  const open = session && pageOf(session) === name;
  if (!l && !PAGES[name] && !MORE[name] && !open) {
    history.replaceState(null, '', to('lessons'));
    return route();
  }
  // An old address with a # becomes the present one.
  const address = new URL(to(name));
  address.search = location.search;
  if (address.href !== location.href) history.replaceState(null, '', address);
  shown = location.href;

  const here = PAGES[name] ? name : l ? 'lessons' : MORE[name]?.[0] ?? '';
  document.getElementById('menu').replaceChildren(...Object.entries(PAGES).map(([page, [label]]) =>
    h('a', { href: to(page), ...(page === here && { 'aria-current': page === name ? 'page' : 'true' }) }, label)));
  // The pages exist in every language; the lessons differ, so from a lesson you land on the other list.
  languages.keep(PAGES[name] || MORE[name] ? name : 'lessons');
  if (open) resume();
  else if (l) lesson(l);
  else (PAGES[name] ?? MORE[name])[1]();
  countPage(name);
}

const turnBrand = () => brand.classList.toggle('over');
function moved() {
  if (location.href === shown) return; // both events below can tell of the same move
  turnBrand();
  route();
}
/** Open a page of this edition without loading the site again. */
function go(name) {
  if (to(name) === shown) return route();
  history.pushState(null, '', to(name));
  moved();
}
window.addEventListener('popstate', moved);
window.addEventListener('hashchange', moved);
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target) return;
  const name = nameAt(a.href);
  if (!PAGES[name] && !MORE[name] && !lessonAt(name) && !['session', 'practice-faces'].includes(name)) return;
  e.preventDefault();
  go(name);
});
setTimeout(turnBrand, 900); // seen as rsef first, then as ㄱㄴㄷㄹ
takeFromAddress(); // before anything that counts visits can see the address
startAnalytics();
route();
startOffline();
