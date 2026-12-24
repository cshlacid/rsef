// Writes the parts of the site that must be readable without running any code, for search engines and printing:
// the letter chart of each edition (chart/index.html) and the first look of the start page (inside each index.html).
// Everything comes from the lessons and texts the site itself uses. Run after changing those: npm run pages
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { RECORDINGS, UNCLEAR_START } from '../js/audio.js';
import { join } from '../js/hangul.js';
import { nameOf } from '../js/typing.js';

const root = new URL('../', import.meta.url), SITE = 'https://rsef.net/';
export const EDITIONS = { en: ['', 'English', 'en'], es: ['es/', 'Español', 'es'], ja: ['ja/', '日本語', 'ja'], zh: ['zh/', '简体中文', 'zh-Hans'] };

/** Texts found only on the chart page. */
const TEXT = {
  en: {
    title: 'Hangul chart: all 40 Korean letters with sound', h1: 'Hangul chart',
    description: 'Every letter of the Korean alphabet on one page: name, sound and a word recorded by a Korean speaker. Free to print, with a table of syllable blocks.',
    intro: 'All 40 letters of the Korean alphabet, with their names and sounds. Tap a word to hear a Korean speaker say it.',
    print: 'Print this chart', learn: 'Learn them step by step', letter: 'Letter', sound: 'Sound', word: 'Word', hear: 'Hear',
    blocks: 'Letters come in blocks', blocksText: 'Korean is written in syllable blocks, never letter by letter. Take a consonant from the left and a vowel from the top. With ㅇ the block starts with the vowel itself. Up to two more consonants can go underneath, as in 한글.',
    next: 'A chart is for looking things up. To read without one, start with the lessons: a few letters at a time, always in real words.',
  },
  es: {
    title: 'Tabla del hangul: las 40 letras del alfabeto coreano con sonido', h1: 'Tabla del hangul',
    description: 'Todas las letras del alfabeto coreano en una página: nombre, sonido y una palabra grabada por un hablante coreano. Gratis para imprimir, con la tabla de sílabas.',
    intro: 'Las 40 letras del alfabeto coreano, con su nombre y su sonido. Toca una palabra para oírla en voz de un hablante coreano.',
    print: 'Imprimir la tabla', learn: 'Aprenderlas paso a paso', letter: 'Letra', sound: 'Sonido', word: 'Palabra', hear: 'Oír',
    blocks: 'Las letras forman bloques', blocksText: 'El coreano se escribe en bloques de una sílaba, nunca letra a letra. Toma una consonante de la izquierda y una vocal de arriba. Con ㅇ, el bloque empieza por la propia vocal. Debajo caben hasta dos consonantes más, como en 한글.',
    next: 'Una tabla sirve para consultar. Para leer sin ella, empieza por las lecciones: unas pocas letras cada vez, siempre en palabras reales.',
  },
  ja: {
    title: 'ハングル一覧表 – 全40文字の読み方と音声', h1: 'ハングル一覧表',
    description: 'ハングル全40文字の名前、読み方、韓国語話者が読む単語の音声を1ページにまとめました。母音と子音の組み合わせ表つき。無料で印刷できます。',
    intro: 'ハングルの全40文字の名前と読み方です。単語を押すと、韓国語話者の音声が流れます。',
    print: '表を印刷する', learn: 'レッスンで順に覚える', letter: '文字', sound: '読み方', word: '単語', hear: '聞く',
    blocks: '文字を組み合わせてブロックを作る', blocksText: '韓国語は、一音節を一つのブロックにまとめて書きます。左の子音と上の母音を組み合わせましょう。ㅇのときは、母音だけの音になります。한글のように、下にさらに子音（パッチム）が入ることもあります。',
    next: '一覧表は、確かめるためのものです。表を見ずに読めるようになるには、レッスンから始めましょう。数文字ずつ、いつも実際の単語の中で覚えます。',
  },
  zh: {
    title: '韩文字母表 – 40个字母的发音和录音', h1: '韩文字母表',
    description: '一页看完全部40个韩文字母：名称、发音，以及韩语母语者朗读的单词录音。附辅音和元音组合表，可免费打印。',
    intro: '全部40个韩文字母的名称和发音。点单词，听韩语母语者的录音。',
    print: '打印字母表', learn: '跟着课程一步步学', letter: '字母', sound: '发音', word: '单词', hear: '听',
    blocks: '字母要拼成方块', blocksText: '韩文把一个音节写成一个方块，不是一个字母接一个字母地排。从左边选辅音，从上边选元音。选ㅇ时，方块直接从元音开始。下面还可以再放辅音（收音），比如한글。',
    next: '字母表适合用来查。想不看表也能读，就从课程开始：每次只学几个字母，而且总是放在真实的单词里。',
  },
};

/** The name of the menu, as in each index.html. */
const MENU = { en: 'Main', es: 'Principal', ja: 'メインメニュー', zh: '主菜单' };

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** Korean inside a sentence gets its own language mark, for the right font and for screen readers. */
const text = (s) => esc(s).replace(/[ㄱ-ㅣ가-힣]+/g, '<span lang="ko">$&</span>');
const CONSONANTS = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', VOWELS = 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ';

/** A recorded word that shows the letter well: it starts with it if possible, and sounds the way it is written. */
export const exampleOf = (j, wordsWith) => wordsWith(j).find((w) => !w.said && RECORDINGS[w.ko]?.length && !UNCLEAR_START.has(w.ko));

function chart(lang, course, T) {
  const [dir, , tag] = EDITIONS[lang], up = dir ? '../../' : '../', my = TEXT[lang], url = (l) => `${SITE}${EDITIONS[l][0]}chart/`;
  const row = (j) => {
    const w = exampleOf(j, course.wordsWith);
    return `<tr><th scope="row"><b lang="ko">${j}</b> <span lang="ko">${nameOf(j)}</span></th>
<td>${text(course.LETTERS[j])}${course.BOTTOM[j] ? `<br><span class="muted">${text(course.BOTTOM[j])}</span>` : ''}</td>
<td><button data-word="${w.ko}" aria-label="${esc(`${my.hear}: ${w.ko}, ${w.means}`)}"><span lang="ko">${w.ko}</span> <span class="muted">${esc(w.means)}</span></button></td></tr>`;
  };
  return `<!DOCTYPE html>
<!-- Written by npm run pages. Change tools/pages.mjs or the lessons instead. -->
<html lang="${tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(my.title)}</title>
<meta name="description" content="${esc(my.description)}">
<link rel="canonical" href="${url(lang)}">
${Object.keys(EDITIONS).map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="rsef">
<meta property="og:url" content="${url(lang)}">
<meta property="og:title" content="${esc(my.title)}">
<meta property="og:description" content="${esc(my.description)}">
<meta property="og:image" content="${SITE}images/share${lang === 'en' ? '' : `-${lang}`}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1a2724" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%230b5d52'/><path d='M8 9.5h15v15' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>">
<link rel="apple-touch-icon" href="${up}images/icon-180.png">
<link rel="manifest" href="../site.webmanifest">
<link rel="stylesheet" href="${up}css/style.css">
</head>
<body>
<header><a id="brand" href="../" aria-label="${esc(T.home)}">${[...'rsef'].map((k, i) => `<span class="flip" aria-hidden="true" style="--i: ${i}"><span class="front">${k}</span><span class="back" lang="ko">${'ㄱㄴㄷㄹ'[i]}</span></span>`).join('')}</a>
<nav id="menu" aria-label="${MENU[lang]}">${Object.entries(T.menu).map(([page, label]) => `<a href="../#${page}"${page === 'letters' ? ' aria-current="true"' : ''}>${esc(label)}</a>`).join('')}</nav>
<details id="languages"><summary aria-label="${esc(`${T.languages}: ${EDITIONS[lang][1]}`)}">${EDITIONS[lang][1]}</summary><div>${Object.entries(EDITIONS).map(([l, [path, name]]) => `<a href="${up}${path}chart/" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${name}</a>`).join('')}</div></details></header>
<main id="app" class="chart">
<h1>${esc(my.h1)}</h1>
<p>${esc(my.intro)}</p>
<div class="row"><a class="button primary" href="../#lesson-1">${esc(my.learn)}</a><button id="print" hidden>${esc(my.print)}</button></div>
<p class="muted note" id="note" role="status"></p>
${course.CHART.map(({ name, letters }) => `<section>
<h2>${text(name)}</h2>
<table class="letters"><thead><tr><th scope="col">${esc(my.letter)}</th><th scope="col">${esc(my.sound)}</th><th scope="col">${esc(my.word)}</th></tr></thead><tbody>
${[...letters].map(row).join('\n')}
</tbody></table>
</section>`).join('\n')}
<section>
<h2>${esc(my.blocks)}</h2>
<p>${text(my.blocksText)}</p>
<table class="blocks" lang="ko"><thead><tr><td></td>${[...VOWELS].map((v) => `<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>
${[...CONSONANTS].map((c) => `<tr><th scope="row">${c}</th>${[...VOWELS].map((v) => `<td>${join(c, v)}</td>`).join('')}</tr>`).join('\n')}
</tbody></table>
</section>
<p>${esc(my.next)}</p>
<p><a class="button primary" href="../#lesson-1">${esc(T.lessons.jumpIn)}</a></p>
<footer><p>rsef.net · <a href="../#credits">${esc(T.lessons.sources)}</a></p></footer>
</main>
<script type="module" src="${up}js/chart.js"></script>
</body>
</html>
`;
}

/** What stands in <main> until the site's code takes over: the same as a newcomer then sees. */
function start(lang, course, T) {
  return `<!-- from here: written by npm run pages -->
<script>
// Only a newcomer to the start page sees this first look. For anyone else another page is about to appear here.
try {
  if (window.leaving || !['', '#lessons'].includes(location.hash) || localStorage.getItem('hangul-first.${lang}.v1')) document.documentElement.classList.add('wait');
} catch {}
</script>
<div id="start">
<h1>${text(T.lessons.firstTitle)}</h1>
<p>${text(T.lessons.intro)}</p>
<div class="row"><a class="button primary" href="#how">${esc(T.lessons.seeHow)}</a><a class="button" href="#lesson-1">${esc(T.lessons.jumpIn)}</a></div>
<ol class="lessons">
${course.LESSONS.map((l) => `<li><a href="#lesson-${l.id}"${l.id === 1 ? ' class="next"' : ''}><b>${l.id}. ${text(l.title)}</b><span class="state"></span><span lang="ko" class="ko">${l.sample ?? [...(l.fresh || l.bottom)].join(' ')}</span></a></li>`).join('\n')}
</ol>
<p><a href="chart/">${esc(T.letters.chart)}</a></p>
</div>
<!-- to here -->`;
}

/** Every generated file: { path: content } */
export async function pages() {
  const out = {};
  for (const [lang, [dir]] of Object.entries(EDITIONS)) {
    const course = await import(`../js/lessons.${lang}.js`), { T } = await import(`../js/text.${lang}.js`);
    out[`${dir}chart/index.html`] = chart(lang, course, T);
    const html = fs.readFileSync(new URL(`${dir}index.html`, root), 'utf8').replaceAll('\r\n', '\n');
    out[`${dir}index.html`] = html.replace(/(<main id="app"[^>]*>)(?:<!-- from here[\s\S]*?<!-- to here -->)?/, (_, main) => main + start(lang, course, T));
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [file, content] of Object.entries(await pages())) {
    fs.mkdirSync(new URL('./', new URL(file, root)), { recursive: true });
    fs.writeFileSync(new URL(file, root), content);
  }
}
