// A square picture of a name in Hangul, drawn in the browser. It goes nowhere unless the visitor sends it.
const SIDE = 1080, KO = '"Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif', PLAIN = 'system-ui, "Segoe UI", sans-serif';

/** How big the squares are, so that every word fits on a line of its own. */
export const squareSize = (words) => Math.floor(Math.min(260, 920 / Math.max(...words.map((w) => w.length)) - 16, 620 / words.length - 16));

export function drawName(canvas, name, words, caption) {
  canvas.width = canvas.height = SIDE;
  const c = canvas.getContext('2d'), size = squareSize(words), step = size + 16;
  const box = (x, y, side, colour, radius) => {
    c.fillStyle = colour;
    c.beginPath();
    c.roundRect ? c.roundRect(x, y, side, side, radius) : c.rect(x, y, side, side);
    c.fill();
  };
  const write = (text, x, y, font, colour, most) => {
    c.font = font;
    c.fillStyle = colour;
    c.fillText(text, x, y, most);
  };
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = '#eef2f0';
  c.fillRect(0, 0, SIDE, SIDE);
  write(caption, SIDE / 2, 90, `500 38px ${PLAIN}`, '#53645f', 960);
  write(name, SIDE / 2, 165, `700 64px ${PLAIN}`, '#14211e', 960);
  const top = 560 - (words.length * step) / 2;
  words.forEach((word, row) => [...word].forEach((block, i) => {
    const x = SIDE / 2 - (word.length * step - 16) / 2 + i * step, y = top + row * step;
    box(x, y, size, '#fff', size * .14);
    write(block, x + size / 2, y + size * .53, `700 ${size * .74}px ${KO}`, '#0b5d52');
  }));
  [...'rsef'].forEach((key, i) => {
    box(SIDE / 2 - 112 + i * 57, 945, 52, '#d8e9e4', 11);
    write(key, SIDE / 2 - 86 + i * 57, 972, `700 32px ${PLAIN}`, '#0b5d52');
  });
  write('rsef.net', SIDE / 2, 1035, `500 28px ${PLAIN}`, '#53645f');
}

/** The picture as a file, sent through the device's own share menu where there is one, saved otherwise. */
export async function pictureOf(name, words, caption) {
  const canvas = document.createElement('canvas');
  drawName(canvas, name, words, caption);
  const blob = await new Promise((done) => canvas.toBlob(done, 'image/png'));
  return new File([blob], `hangul-${words.join('-')}.png`, { type: 'image/png' });
}
