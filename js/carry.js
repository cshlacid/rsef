// Taking progress to another device, or keeping a copy, as a link (#progress). The progress is in the part after #,
// which browsers never send to a server.
import { LANG, LESSONS, WORDS, T } from './course.js';
import { editionUrl, to } from './address.js';
import { findPacked, langOf, pack, unpack } from './pack.js';
import { addProgress, progress, started } from './store.js';
import { h, show } from './ui.js';

const PREFIX = '#progress-';
const linkFor = (packed) => editionUrl(langOf(packed)) + PREFIX + packed;
let arrived = null; // what a link brought

/** A link with progress has been opened: keep what it brings and take it out of the address. */
export function takeFromAddress() {
  if (!location.hash.startsWith(PREFIX)) return;
  arrived = decodeURIComponent(location.hash.slice(PREFIX.length).replace(/%(?![0-9a-f]{2})/gi, ''));
  history.replaceState(null, '', '#progress');
}

export function carryPage() {
  document.title = T.title.carry;
  const text = arrived;
  arrived = null;
  if (text != null) receive(text);
  else overview();
}

function receive(text) {
  const packed = findPacked(text);
  if (packed && langOf(packed) !== LANG) return location.assign(linkFor(packed)); // it belongs to another edition
  const found = packed && unpack(packed, { words: Object.keys(WORDS), lessons: LESSONS.length });
  if (!found) return overview(T.carry.bad);
  show(
    h('h1', {}, T.carry.title),
    h('p', {}, T.carry.found(Object.keys(found.done).length, Object.keys(found.cards).length)),
    started() && h('p', {}, T.carry.both),
    h('div', { className: 'row' },
      h('button', { className: 'primary', onclick: () => {
        const kept = addProgress(found);
        show(
          h('h1', {}, kept ? T.carry.added : T.carry.title),
          !kept && h('p', { role: 'alert' }, T.carry.notKept),
          h('a', { className: 'button primary', href: to('lessons') }, T.lesson.all));
      } }, T.carry.add),
      h('a', { className: 'button', href: to('lessons') }, T.carry.leave)));
}

function overview(problem) {
  const paste = h('input', { id: 'paste', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });
  show(
    h('h1', {}, T.carry.title),
    problem && h('p', { role: 'alert' }, problem),
    h('p', {}, T.carry.why),
    started() ? giving() : h('p', { className: 'muted' }, T.carry.nothing),
    h('section', { className: 'rule' },
      h('h2', {}, T.carry.paste), h('p', {}, T.carry.pasteHow),
      h('form', { className: 'link-row', onsubmit: (e) => {
        e.preventDefault();
        receive(paste.value);
      } }, h('label', { for: 'paste' }, T.carry.pasteLabel), paste, h('button', {}, T.carry.read))));
}

function giving() {
  const url = linkFor(pack(progress(), LANG));
  const field = h('input', { id: 'my-link', type: 'text', readonly: '', value: url, onfocus: () => field.select() });
  const note = h('p', { className: 'muted note', role: 'status' });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      note.textContent = T.carry.copied;
    } catch {
      field.focus();
      note.textContent = T.carry.copyFailed;
    }
  };
  const share = () => navigator.share({ title: T.carry.shareTitle, url }).catch(() => {}); // closed without choosing
  return h('div', {},
    h('p', {}, T.carry.how),
    h('div', { className: 'link-row' }, h('label', { for: 'my-link' }, T.carry.label), field,
      h('div', { className: 'row' },
        h('button', { className: 'primary', onclick: copy }, T.carry.copy),
        navigator.share && h('button', { onclick: share }, T.carry.share))),
    note,
    h('p', { className: 'muted' }, T.carry.inside));
}

/** The part of the start page that leads here. */
export const carryBox = () => (started()
  ? h('section', { className: 'rule' }, h('h2', {}, T.carry.title), h('p', {}, T.carry.teaser), h('a', { className: 'button', href: to('progress') }, T.carry.link))
  : h('p', {}, h('a', { href: to('progress') }, T.carry.linkNew)));
