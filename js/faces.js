// Korean typefaces and handwriting. The files are in fonts/, and browsers fetch one only when it is shown.

/**
 * Typefaces from Google Fonts (all under the SIL Open Font License). Every stroke must be there:
 * Gugi was dropped because it cuts ㅜ short, so it reads like ㄱ.
 */
export const FACES = {
  serif: { source: 'Nanum Myeongjo', scale: 1 },
  sign: { source: 'Black Han Sans', scale: 1 },
  road: { source: 'Gothic A1', weight: 700, scale: 0.95 },
  round: { source: 'Jua', scale: 1 },
  pen: { source: 'Nanum Pen Script', scale: 1.4 },
  brush: { source: 'East Sea Dokdo', scale: 1.45 },
};

/** Every block that may be shown in a special typeface, over the given courses. The font files hold only these. */
export function faceBlocks(courses) {
  const words = courses.flatMap(({ WORDS, SCENES, LOOKS }) => [
    ...Object.values(WORDS).filter((w) => w.lesson !== Infinity).map((w) => w.ko),
    ...SCENES.flatMap((s) => s.items.map(([ko]) => ko)),
    ...LOOKS.map((l) => l.sample),
  ]);
  return [...new Set(words.join('').replace(/\s/g, ''))].sort().join('');
}

/** Inline style that sets text in a typeface; handwriting runs small, so it is scaled up. */
export const faceStyle = (name) => `font-family: "face-${name}", var(--ko); font-size: ${FACES[name].scale}em; font-weight: 400`;
