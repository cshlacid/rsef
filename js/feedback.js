// Asking learners what they think. The answers go to a Google form, one per language (Chinese readers of both editions share one).
import { LANG, LESSONS, T } from './course.js';
import { h } from './ui.js';
import { finished } from './store.js';
import { count } from './analytics.js';

export const FORMS = {
  en: '1FAIpQLSfAZE3NvZO4sS7UJbDe7xhCtJq5hFDSUExqlyRboQ-fpfcobg',
  es: '1FAIpQLSc3VOBPgega792J5nfrnKfKmkGYs6rd0r4kHlpCqihYjiHLnA',
  ja: '1FAIpQLSf166sZaUXVZEd_8KJvOzJ8Yg0_rDi_d5YCU2q_xZogr_mz_g',
  zh: '1FAIpQLSctHbvM054N68gTwUarZLQ8hv3vDSZgZBceK22P9fUXo4uF5g',
  tw: '1FAIpQLSctHbvM054N68gTwUarZLQ8hv3vDSZgZBceK22P9fUXo4uF5g',
};
const LESSONS_FIELD = 'entry.376819119'; // "Lessons you have finished"; the forms are copies, so they share it
const KEY = 'rsef.feedback'; // set once the card has been shown
export const ENOUGH = 3; // finished lessons before we ask

/** The form, with the finished lessons filled in: "1, 2, 5 / 16". */
export const formLink = (lang, done, all) =>
  `https://docs.google.com/forms/d/e/${FORMS[lang]}/viewform?${new URLSearchParams({ usp: 'pp_url', [LESSONS_FIELD]: `${done.join(', ') || 0} / ${all}` })}`;

let asked = false; // for private windows, where nothing is remembered
const wasAsked = () => {
  try { return asked || localStorage.getItem(KEY) != null; } catch { return asked; }
};
const rememberAsked = () => {
  asked = true;
  try { localStorage.setItem(KEY, 'asked'); } catch { /* asked again on the next visit */ }
};

const link = (from, props, onclick) => h('a', {
  ...props, href: formLink(LANG, finished(), LESSONS.length), target: '_blank', rel: 'noopener',
  onclick: () => { count('feedback_open', 'feedback', `${LANG} ${from}`); onclick?.(); },
}, T.feedback.write);

/** A card for the end of a lesson. Shown a single time, to people who have used the course a little. */
export function feedbackCard() {
  if (finished().length < ENOUGH || wasAsked()) return null;
  rememberAsked();
  const card = h('section', { className: 'feedback-card', 'aria-label': T.feedback.label },
    h('p', {}, h('strong', {}, T.feedback.ask)),
    h('p', { className: 'muted' }, T.feedback.about),
    h('div', { className: 'row' },
      link('card', { className: 'button' }, () => card.remove()),
      h('button', { className: 'link', onclick: () => card.remove() }, T.feedback.no)));
  return card;
}

/** The line in the footer, always there. */
export const feedbackNote = () => h('p', {}, T.feedback.footer, link('footer', {}));
