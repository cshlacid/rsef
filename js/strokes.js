// Standard stroke order for all 40 letters, drawn as numbered lines that can be played back.
// A stroke is a list of points in a 100 x 100 box, in the direction it is written.
import { T } from './course.js';
const circle = (cx, cy, r) =>
  Array.from({ length: 33 }, (_, i) => {
    const a = -Math.PI / 2 - (i / 32) * 2 * Math.PI; // from the top, anticlockwise
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const BASIC = {
  ㄱ: ['22,24 76,24 76,80'],
  ㄴ: ['24,20 24,76 80,76'],
  ㄷ: ['24,24 78,24', '24,24 24,76 80,76'],
  ㄹ: ['24,20 76,20 76,50', '24,50 76,50', '24,50 24,80 80,80'],
  ㅁ: ['25,24 25,76', '25,24 75,24 75,76', '25,76 75,76'],
  ㅂ: ['26,20 26,78', '74,20 74,78', '26,48 74,48', '26,78 74,78'],
  ㅅ: ['50,20 46,42 36,62 20,80', '48,44 58,62 80,80'],
  ㅇ: [circle(50, 50, 30)],
  ㅈ: ['22,24 76,24 62,48 44,66 20,80', '54,56 66,70 82,80'],
  ㅊ: ['40,10 60,10', '22,30 76,30 62,52 44,69 20,82', '54,60 66,73 82,82'],
  ㅋ: ['22,24 76,24 76,80', '22,50 76,50'],
  ㅌ: ['24,22 78,22', '24,49 76,49', '24,22 24,78 80,78'],
  ㅍ: ['18,24 82,24', '38,24 38,76', '62,24 62,76', '16,76 84,76'],
  ㅎ: ['40,8 60,8', '20,28 80,28', circle(50, 62, 20)],
  ㅏ: ['45,10 45,90', '45,48 72,48'],
  ㅑ: ['45,10 45,90', '45,36 72,36', '45,60 72,60'],
  ㅓ: ['28,48 56,48', '56,10 56,90'],
  ㅕ: ['28,36 56,36', '28,60 56,60', '56,10 56,90'],
  ㅗ: ['50,30 50,66', '12,66 88,66'],
  ㅛ: ['36,30 36,66', '64,30 64,66', '12,66 88,66'],
  ㅜ: ['12,34 88,34', '50,34 50,78'],
  ㅠ: ['12,34 88,34', '36,34 36,78', '64,34 64,78'],
  ㅡ: ['12,50 88,50'],
  ㅣ: ['50,12 50,88'],
  ㅐ: ['32,10 32,90', '32,48 64,48', '64,10 64,90'],
  ㅒ: ['32,10 32,90', '32,38 64,38', '32,58 64,58', '64,10 64,90'],
  ㅔ: ['18,48 44,48', '44,10 44,90', '68,10 68,90'],
  ㅖ: ['18,38 44,38', '18,58 44,58', '44,10 44,90', '68,10 68,90'],
  ㅘ: ['34,44 34,70', '8,70 60,70', '72,10 72,90', '72,46 92,46'],
  ㅙ: ['28,44 28,70', '6,70 50,70', '62,10 62,90', '62,46 82,46', '82,10 82,90'],
  ㅚ: ['34,44 34,70', '8,70 60,70', '78,10 78,90'],
  ㅝ: ['6,46 62,46', '30,46 30,86', '52,66 78,66', '78,10 78,90'],
  ㅞ: ['4,46 50,46', '19,46 19,86', '43,66 64,66', '64,10 64,90', '84,10 84,90'],
  ㅟ: ['8,46 62,46', '34,46 34,86', '78,10 78,90'],
  ㅢ: ['8,68 62,68', '78,10 78,90'],
};

// A doubled letter is the same letter written twice, side by side.
const half = (stroke, shift) => stroke.split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => `${x * 0.5 + shift},${y}`).join(' ');
const twice = (j) => [0, 50].flatMap((shift) => BASIC[j].map((s) => half(s, shift)));

export const STROKES = { ...BASIC, ㄲ: twice('ㄱ'), ㄸ: twice('ㄷ'), ㅃ: twice('ㅂ'), ㅆ: twice('ㅅ'), ㅉ: twice('ㅈ') };

const svg = (tag, props, ...kids) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(props)) el.setAttribute(k, v);
  el.append(...kids);
  return el;
};

/** The number sits just before the point where the stroke starts, or beside it where that would cover another stroke. */
export function numberAt(stroke) {
  const points = stroke.split(' ').map((p) => p.split(',').map(Number));
  const [[x, y], [x2, y2]] = points;
  if (points.length > 20) return [x, y + 14]; // a circle: just inside the top
  if (x2 > x && y2 > y) return [x + 13, y - 4]; // the right leg of ㅅ and ㅈ
  const length = Math.hypot(x2 - x, y2 - y);
  return [x - ((x2 - x) / length) * 10, y - ((y2 - y) / length) * 10];
}
const label = (stroke, n) => {
  const [x, y] = numberAt(stroke);
  return svg('text', { x, y }, String(n));
};

/** A button showing one letter with numbered strokes. It plays when made and again on every tap. */
export function strokeOrder(j, autoplay = false) {
  const strokes = STROKES[j];
  const lines = strokes.map((points, i) => svg('polyline', { points, pathLength: 1, class: 'ink', style: `animation-delay: ${i * 0.55}s` }));
  const picture = svg('svg', { viewBox: '-8 -8 116 116', 'aria-hidden': 'true' },
    ...strokes.map((points) => svg('polyline', { points, class: 'under' })), ...lines, ...strokes.map((s, i) => label(s, i + 1)));
  const button = document.createElement('button');
  button.className = 'strokes';
  button.setAttribute('aria-label', T.step.strokes(j, strokes.length));
  button.append(picture);
  const start = () => {
    picture.classList.remove('playing');
    picture.getBoundingClientRect(); // restart the animation
    picture.classList.add('playing');
  };
  button.addEventListener('click', start);
  if (autoplay) picture.classList.add('playing');
  return button;
}
