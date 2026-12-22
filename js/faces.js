// Korean typefaces and handwriting. The files are in fonts/, and browsers fetch one only when it is shown.
import { WORDS, SCENES, LOOKS, FACES } from './lessons.en.js';

/** Every block that may be shown in a special typeface. The font files hold only these. */
export function faceBlocks() {
  const words = [
    ...Object.values(WORDS).filter((w) => w.lesson !== Infinity).map((w) => w.ko),
    ...SCENES.flatMap((s) => s.items.map(([ko]) => ko)),
    ...LOOKS.map((l) => l.sample),
  ];
  return [...new Set(words.join('').replace(/\s/g, ''))].sort().join('');
}

/** Inline style that sets text in a typeface; handwriting runs small, so it is scaled up. */
export const faceStyle = (name) => `font-family: "face-${name}", var(--ko); font-size: ${FACES[name].scale}em; font-weight: 400`;
