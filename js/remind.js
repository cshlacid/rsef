// A daily reminder in the learner's own calendar. The words of a lesson come back over days, and a site without a
// server can't call anyone back. Nothing leaves the browser unless the learner opens their calendar with it.
import { to } from './address.js';
import { count } from './analytics.js';
import { T } from './course.js';
import { h } from './ui.js';

export const DAYS = 14, MINUTES = 10;
const KEY = 'rsef.reminder'; // when the reminder was made; it isn't offered again while it lasts
const two = (n) => String(n).padStart(2, '0');
/** 20261226T190000: the learner's own clock, whatever the time zone. */
const stamp = (d) => `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}T${two(d.getHours())}${two(d.getMinutes())}00`;

/** Tomorrow at '19:30'. */
export function firstTime(clock, now = new Date()) {
  const [hours, minutes] = clock.split(':').map(Number);
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, hours, minutes);
}
const until = (start) => new Date(start.getFullYear(), start.getMonth(), start.getDate(), start.getHours(), start.getMinutes() + MINUTES);

export const googleLink = (start, title, details) => `https://calendar.google.com/calendar/render?${new URLSearchParams({
  action: 'TEMPLATE', text: title, details, dates: `${stamp(start)}/${stamp(until(start))}`, recur: `RRULE:FREQ=DAILY;COUNT=${DAYS}`,
})}`;

/** No line of a calendar file may be longer than 75 bytes; the rest goes on after a space. */
export function fold(line) {
  const lines = [''];
  let size = 0;
  for (const c of line) {
    const bytes = new TextEncoder().encode(c).length;
    if (size + bytes > 74) { lines.push(''); size = 0; }
    lines[lines.length - 1] += c;
    size += bytes;
  }
  return lines.join('\r\n ');
}
/** The same as a file, for every other calendar (RFC 5545). */
export function calendarFile(start, title, details, url, now = new Date()) {
  const safe = (s) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//rsef.net//Hangul//EN', 'BEGIN:VEVENT',
    `UID:${now.getTime()}@rsef.net`, `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(until(start))}`, `RRULE:FREQ=DAILY;COUNT=${DAYS}`,
    `SUMMARY:${safe(title)}`, `DESCRIPTION:${safe(details)}`, `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${safe(title)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].map(fold).join('\r\n');
}

let made = 0; // for private windows, where nothing is remembered
const running = () => {
  try { made = Math.max(made, +localStorage.getItem(KEY) || 0); } catch { /* only for this visit then */ }
  return Date.now() - made < DAYS * 86400000;
};
const remember = () => {
  made = Date.now();
  try { localStorage.setItem(KEY, made); } catch { /* offered again on the next visit */ }
};

/** For the end of a lesson or review. Empty while a reminder is running. */
export function reminderBox() {
  if (running()) return null;
  const url = to('lessons'), details = `${T.remind.details}\n${url}`, now = new Date();
  const clock = h('input', { type: 'time', id: 'remind-at', value: `${two(now.getHours())}:${two(now.getMinutes() - (now.getMinutes() % 5))}` });
  const start = () => firstTime(clock.value || '19:00');
  const note = h('p', { className: 'muted note', role: 'status' });
  const done = (how) => {
    remember();
    count('reminder', 'reminder', how);
    note.textContent = T.remind.done;
  };
  const google = h('a', { className: 'button', target: '_blank', rel: 'noopener noreferrer', onclick: () => done('google') }, T.remind.google);
  const aim = () => google.setAttribute('href', googleLink(start(), T.remind.event, details));
  clock.addEventListener('input', aim);
  aim();
  const file = () => {
    const link = URL.createObjectURL(new Blob([calendarFile(start(), T.remind.event, details, url)], { type: 'text/calendar' }));
    h('a', { href: link, download: 'rsef.ics' }).click();
    setTimeout(() => URL.revokeObjectURL(link), 60000);
    done('file');
  };
  return h('section', { className: 'rule' },
    h('h2', {}, T.remind.title),
    h('p', {}, T.remind.text(DAYS)),
    h('p', { className: 'at' }, h('label', { for: 'remind-at' }, T.remind.at), clock),
    h('div', { className: 'row' }, google, h('button', { onclick: file }, T.remind.file)),
    note);
}
