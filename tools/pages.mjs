// Writes the parts of the site that must be readable without running any code, for search engines and printing:
//  - pages of their own: the letter chart (chart/), writing sheets (write/), names (name/), sounds side by side (compare/) and
//    the visitor's own alphabet in Hangul (abc/, tools/abc.mjs) of each edition
//  - a file for every address of the site itself (how/, lesson-3/ …), holding what a newcomer sees there (tools/render.mjs)
//  - the header, the list of files and the first look of each start page, inside its index.html
//  - sitemap.xml
// Everything comes from the lessons and texts the site itself uses. Run after changing those: npm run pages
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { RECORDINGS, sharedVoices, UNCLEAR_START } from '../js/audio.js';
import { firstDifference, join, letters } from '../js/hangul.js';
import { pitchLines } from '../js/pitch-line.js';
import { numberAt, STROKES } from '../js/strokes.js';
import { chinese, english, japanese, readingsFrom, spanish } from '../js/names.js';
import * as ENGLISH from '../js/names.en.js';
import { READINGS } from '../js/pinyin.js';
import { READINGS as TRADITIONAL } from '../js/pinyin.tw.js';
import { globe } from '../js/languages.js';
import { nameOf } from '../js/typing.js';
import { abc } from './abc.mjs';
import { COMMON } from './common-names.mjs';

const root = new URL('../', import.meta.url), SITE = 'https://rsef.net/';
export const EDITIONS = { en: ['', 'English', 'en'], es: ['es/', 'Español', 'es'], ja: ['ja/', '日本語', 'ja'], zh: ['zh/', '简体中文', 'zh-Hans'], tw: ['tw/', '繁體中文', 'zh-Hant'] };

/** Texts found only on those pages of their own. */
const TEXT = {
  en: {
    compare: {
      title: 'ㅓ or ㅗ, ㅐ or ㅔ, ㄱ ㅋ ㄲ: Korean sounds that are easy to confuse', h1: 'Korean sounds that are easy to confuse',
      description: 'Hear ㅓ and ㅗ, ㅡ and ㅜ, or ㄱ, ㅋ and ㄲ side by side, each pair said by the same Korean speaker. With a quick ear test, and the letters most Koreans no longer tell apart.',
      intro: 'The words in each pair differ in one letter, and the same person says both. So that letter is the only thing to listen for. Tap a word to hear it.',
      head: (l) => `The difference between ${l}`, bottom: (l) => `${l} at the bottom of a block`, same: (l) => `${l}: usually no difference`, and: ' and ', comma: ', ',
      quiz: 'Test your ears', next: 'Play another', right: 'Yes, it was {word}.', wrong: 'No, it was {word}.', score: '{right} of {all} right',
      learn: 'To train this over several days, use Practice. It brings back the pairs you miss.',
    },
    name: {
      title: 'Your name in Hangul: write your name in Korean', description: 'Type your name and see it in Hangul, the Korean alphabet, block by block. With the Korean spelling of 160 common first names and surnames.',
      list: 'Common names in Hangul', listText: 'The first spelling follows the official Korean rules. Where people often write it another way, that comes second.', first: 'First names', last: 'Surnames',
      sound: 'Written by sound', soundText: 'Korean has no f, v, z or th, so Sophia begins like “so-pee-a” and Smith ends in 스. A consonant without a vowel gets the light vowel ㅡ: in Chris the k and the final s both get one, 크리스. That is why your name may have more syllables in Korean.',
      learn: 'Read it instead of recognising it', learnText: 'Your name uses only a few of the 40 letters. The lessons teach them a few at a time, in real words with Korean voices.',
    },
    write: {
      title: 'Hangul writing practice sheets to print, with stroke order', h1: 'Writing practice sheets',
      description: 'Free printable sheets for writing Hangul by hand: every letter with numbered strokes, tracing boxes and real Korean words. One page for each lesson.',
      intro: 'One page for each lesson. Follow the numbered strokes, trace the grey ones, then fill the empty boxes. Say the sound every time you write.',
      last: 'For the last two boxes, cover the row and write from memory.',
      why: 'Why by hand?', whyText: 'In a study with 42 adults learning the Arabic alphabet, those who wrote the letters on paper learned them faster than those who typed or watched videos, and were better at reading and spelling words they hadn’t seen before. Nobody has tested this with Hangul as far as we know.', source: 'About the study',
      all: 'Print all', one: 'Print', from: 'Writing practice sheets, one page per lesson',
    },
    title: 'Hangul chart: all 40 Korean letters with sound', h1: 'Hangul chart',
    description: 'Every letter of the Korean alphabet on one page: name, sound and a word recorded by a Korean speaker. Free to print, with a table of syllable blocks.',
    intro: 'All 40 letters of the Korean alphabet, with their names and sounds. Tap a word to hear a Korean speaker say it.',
    print: 'Print this chart', learn: 'Learn them step by step', letter: 'Letter', sound: 'Sound', word: 'Word', hear: 'Hear',
    blocks: 'Letters come in blocks', blocksText: 'Korean is written in syllable blocks, never letter by letter. Take a consonant from the left and a vowel from the top. With ㅇ the block starts with the vowel itself. Up to two more consonants can go underneath, as in 한글.',
    next: 'A chart is for looking things up. To read without one, start with the lessons: a few letters at a time, always in real words.',
  },
  es: {
    compare: {
      title: 'ㅓ o ㅗ, ㅐ o ㅔ, ㄱ ㅋ ㄲ: sonidos coreanos fáciles de confundir', h1: 'Sonidos coreanos fáciles de confundir',
      description: 'Oye ㅓ y ㅗ, ㅡ y ㅜ o ㄱ, ㅋ y ㄲ uno al lado del otro, cada par en la voz del mismo hablante coreano. Con una prueba rápida de oído y las letras que casi nadie distingue ya.',
      intro: 'Las palabras de cada par se diferencian en una sola letra y las dice la misma persona. Así, esa letra es lo único que hay que escuchar. Toca una palabra para oírla.',
      head: (l) => `Diferencia entre ${l}`, bottom: (l) => `${l} debajo del bloque`, same: (l) => `${l}: casi siempre suenan igual`, and: ' y ', comma: ', ',
      quiz: 'Prueba tu oído', next: 'Otra', right: 'Sí, era {word}.', wrong: 'No, era {word}.', score: '{right} de {all} bien',
      learn: 'Para entrenarlo varios días, usa Práctica: vuelve a traer los pares que fallas.',
    },
    name: {
      title: 'Tu nombre en hangul: escribe tu nombre en coreano', description: 'Escribe tu nombre y míralo en hangul, el alfabeto coreano, bloque a bloque. Con más de 140 nombres y apellidos frecuentes en coreano.',
      list: 'Nombres frecuentes en hangul', listText: 'Están escritos según las reglas oficiales coreanas para el español.', first: 'Nombres', last: 'Apellidos',
      sound: 'Se escribe como suena', soundText: 'La h muda desaparece y la j se escribe con ㅎ: Hugo es 우고 y José es 호세. El coreano no tiene f ni distingue r y l como el español: Sofía empieza por 소피. Una consonante sin vocal recibe la vocal ligera ㅡ, así que Carlos pasa a tener cuatro sílabas: 카를로스.',
      learn: 'Léelo, no solo lo reconozcas', learnText: 'Tu nombre usa solo unas pocas de las 40 letras. Las lecciones las enseñan poco a poco, en palabras reales con voces coreanas.',
    },
    write: {
      title: 'Hojas para practicar la escritura del hangul, con el orden de los trazos', h1: 'Hojas de escritura',
      description: 'Hojas gratis para imprimir y escribir hangul a mano: todas las letras con los trazos numerados, casillas para repasar y palabras coreanas reales. Una página por lección.',
      intro: 'Una página por lección. Sigue los trazos numerados, repasa los grises y rellena las casillas vacías. Di el sonido cada vez que escribas.',
      last: 'En las dos últimas casillas, tapa la fila y escribe de memoria.',
      why: '¿Por qué a mano?', whyText: 'En un estudio con 42 adultos que aprendían el alfabeto árabe, quienes escribieron las letras en papel las aprendieron antes que quienes las teclearon o vieron vídeos, y leyeron y deletrearon mejor palabras que no conocían. Que sepamos, nadie lo ha comprobado con el hangul.', source: 'Sobre el estudio (en inglés)',
      all: 'Imprimir todas', one: 'Imprimir', from: 'Hojas de escritura, una por lección',
    },
    title: 'Tabla del hangul: las 40 letras del alfabeto coreano con sonido', h1: 'Tabla del hangul',
    description: 'Todas las letras del alfabeto coreano en una página: nombre, sonido y una palabra grabada por un hablante coreano. Gratis para imprimir, con la tabla de sílabas.',
    intro: 'Las 40 letras del alfabeto coreano, con su nombre y su sonido. Toca una palabra para oírla en voz de un hablante coreano.',
    print: 'Imprimir la tabla', learn: 'Aprenderlas paso a paso', letter: 'Letra', sound: 'Sonido', word: 'Palabra', hear: 'Oír',
    blocks: 'Las letras forman bloques', blocksText: 'El coreano se escribe en bloques de una sílaba, nunca letra a letra. Toma una consonante de la izquierda y una vocal de arriba. Con ㅇ, el bloque empieza por la propia vocal. Debajo caben hasta dos consonantes más, como en 한글.',
    next: 'Una tabla sirve para consultar. Para leer sin ella, empieza por las lecciones: unas pocas letras cada vez, siempre en palabras reales.',
  },
  ja: {
    compare: {
      title: 'ㅓとㅗ、ㅐとㅔ、平音・激音・濃音の違い – 聞き比べ', h1: '間違えやすい音の聞き比べ',
      description: 'ㅓとㅗ、ㅡとㅜ、ㄱ・ㅋ・ㄲ、三つの「ん」。一文字だけ違う単語を、同じ韓国語話者の声で聞き比べられます。耳だめしのミニクイズと、今はほとんど区別されない文字の説明つき。',
      intro: '組になった単語は一文字だけ違い、同じ人が読んでいます。ですから、聞くところはその一文字だけです。単語を押すと音声が流れます。',
      head: (l) => `${l}の違い`, bottom: (l) => `パッチムの${l}`, same: (l) => `${l}は、ほとんど同じ音`, and: 'と', comma: '、',
      quiz: '耳だめし', next: 'もう一問', right: '正解、{word}です。', wrong: '残念、{word}でした。', score: '{all}問中{right}問正解',
      learn: '何日か続けて練習するなら「練習」へ。間違えた組がまた出てきます。',
    },
    name: {
      title: '自分の名前をハングルで書くと？ 日本人の名前のハングル変換', description: 'ひらがなで名前を入力すると、ハングルでの書き方をブロックごとに表示します。佐藤、鈴木など、よくある名字と名前120以上のハングル一覧つき。',
      list: 'よくある名前のハングル', listText: '韓国の公式の決まり（外来語表記法）に従った書き方です。', first: '名前', last: '名字',
      sound: '日本語の音をハングルで書くと', soundText: 'カ行とタ行は、名前の最初ではㄱ・ㄷ、途中ではㅋ・ㅌで書きます。加藤は가토、中村は나카무라です。のばす音は書かないので、佐藤は사토、大野と小野はどちらも오노になります。「つ」は쓰、「ん」はブロックの下に入るㄴです。',
      learn: '見分けるだけでなく、読めるように', learnText: '名前に使う文字は、40文字のうちのほんの一部です。レッスンでは、韓国語話者の音声つきの単語の中で、数文字ずつ覚えます。',
    },
    write: {
      title: 'ハングルの書き取り練習シート（書き順つき・無料印刷）', h1: '書き取り練習シート',
      description: 'ハングルを手で書いて覚えるための無料の印刷用シート。全文字の書き順、なぞり書き、実際の韓国語の単語。レッスンごとに1ページです。',
      intro: 'レッスンごとに1ページです。番号の順に書き方を確かめ、灰色の文字をなぞってから、空いたマスに書きましょう。書くたびに声に出してください。',
      last: '最後の二マスは、左側を隠して、思い出しながら書きましょう。',
      why: 'なぜ手で書くのか', whyText: 'アラビア文字を学ぶ大人42人の研究では、紙に書いて覚えた人のほうが、キーボードで打った人や動画を見た人より早く文字を覚え、初めて見る単語の読み書きもよくできました。ハングルで確かめた研究は、私たちの知るかぎりまだありません。', source: '研究について（英語）',
      all: 'すべて印刷', one: '印刷', from: '書き取り練習シート（レッスンごとに1ページ）',
    },
    title: 'ハングル一覧表 – 全40文字の読み方と音声', h1: 'ハングル一覧表',
    description: 'ハングル全40文字の名前、読み方、韓国語話者が読む単語の音声を1ページにまとめました。母音と子音の組み合わせ表つき。無料で印刷できます。',
    intro: 'ハングルの全40文字の名前と読み方です。単語を押すと、韓国語話者の音声が流れます。',
    print: '表を印刷する', learn: 'レッスンで順に覚える', letter: '文字', sound: '読み方', word: '単語', hear: '聞く',
    blocks: '文字を組み合わせてブロックを作る', blocksText: '韓国語は、一音節を一つのブロックにまとめて書きます。左の子音と上の母音を組み合わせましょう。ㅇのときは、母音だけの音になります。한글のように、下にさらに子音（パッチム）が入ることもあります。',
    next: '一覧表は、確かめるためのものです。表を見ずに読めるようになるには、レッスンから始めましょう。数文字ずつ、いつも実際の単語の中で覚えます。',
  },
  zh: {
    compare: {
      title: 'ㅓ和ㅗ、ㅐ和ㅔ、松音送气音紧音的区别 – 对比听音', h1: '容易混淆的韩语发音',
      description: '把ㅓ和ㅗ、ㅡ和ㅜ、ㄱㅋㄲ、收音ㄴㅁㅇ放在一起听：每组单词只差一个字母，由同一位韩国人朗读。附听力小测验，以及现在大多数韩国人已经不区分的字母。',
      intro: '每组单词只差一个字母，而且是同一个人读的，所以只需要听那一个字母。点单词就能听到录音。',
      head: (l) => `${l}的区别`, bottom: (l) => `收音${l}的区别`, same: (l) => `${l}：现在几乎一样`, and: '和', comma: '、',
      quiz: '测测耳朵', next: '再来一个', right: '对，是{word}。', wrong: '不对，是{word}。', score: '{all}题答对{right}题',
      learn: '想连续练几天，就用“练习”：听错的组合会再次出现。',
    },
    name: {
      title: '你的名字用韩文怎么写？中文名转韩文', description: '输入汉字或拼音，马上看到你的名字用韩文怎么写，并逐个方块拆开字母。附常见姓氏和名字的韩文对照表。',
      list: '常见姓名的韩文写法', listText: '按照韩国官方的外来语标记法，根据普通话读音书写。', first: '名字', last: '姓氏',
      sound: '按读音来写', soundText: '韩文不标声调，所以读音只有声调不同的姓，写法也一样：王和汪都是왕。zh 和 j 都写成ㅈ，ch、c 和 q 都写成ㅊ，因此张是장，江也是장。一个汉字有时要写成两三个方块：小是샤오，刘却只有一个：류。',
      learn: '不只是认出来，而是读出来', learnText: '你的名字只用到40个字母中的几个。课程每次只教几个字母，都放在有韩国人录音的真实单词里。',
    },
    write: {
      title: '韩文字母书写练习纸（带笔顺，可免费打印）', h1: '书写练习纸',
      description: '免费打印的韩文字母手写练习纸：全部字母的笔顺编号、描红格和真实的韩语单词。每课一页。',
      intro: '每课一页。先按编号看笔顺，再描灰色的字，然后写满空格。每写一次，都把读音念出来。',
      last: '最后两格，把左边遮住，凭记忆写。',
      why: '为什么要用手写？', whyText: '一项研究让42名成年人学习阿拉伯字母。用纸笔书写的人，比用键盘打字或看视频的人学得更快，读写没见过的单词也更好。据我们所知，还没有人用韩文字母做过同样的研究。', source: '了解这项研究（英文）',
      all: '全部打印', one: '打印', from: '书写练习纸（每课一页）',
    },
    title: '韩文字母表 – 40个字母的发音和录音', h1: '韩文字母表',
    description: '一页看完全部40个韩文字母：名称、发音，以及韩语母语者朗读的单词录音。附辅音和元音组合表，可免费打印。',
    intro: '全部40个韩文字母的名称和发音。点单词，听韩语母语者的录音。',
    print: '打印字母表', learn: '跟着课程一步步学', letter: '字母', sound: '发音', word: '单词', hear: '听',
    blocks: '字母要拼成方块', blocksText: '韩文把一个音节写成一个方块，不是一个字母接一个字母地排。从左边选辅音，从上边选元音。选ㅇ时，方块直接从元音开始。下面还可以再放辅音（收音），比如한글。',
    next: '字母表适合用来查。想不看表也能读，就从课程开始：每次只学几个字母，而且总是放在真实的单词里。',
  },
  tw: {
    compare: {
      title: 'ㅓ和ㅗ、ㅐ和ㅔ、平音激音硬音的差別 – 比較聽聽看', h1: '容易搞混的韓文發音',
      description: '把ㅓ和ㅗ、ㅡ和ㅜ、ㄱㅋㄲ、收尾音ㄴㅁㅇ放在一起聽：每組單字只差一個字母，由同一位韓國人念。附聽力小測驗，以及現在大多數韓國人已經不分的字母。',
      intro: '每組單字只差一個字母，而且是同一個人念的，所以只需要聽那一個字母。點單字就能聽到錄音。',
      head: (l) => `${l}的差別`, bottom: (l) => `收尾音${l}的差別`, same: (l) => `${l}：現在幾乎一樣`, and: '和', comma: '、',
      quiz: '考考耳朵', next: '再來一題', right: '對，是{word}。', wrong: '不對，是{word}。', score: '{all}題答對{right}題',
      learn: '想連續練幾天，就用「練習」：聽錯的組合會再次出現。',
    },
    name: {
      title: '你的名字用韓文怎麼寫？中文名字轉韓文', description: '輸入中文名字，馬上看到用韓文怎麼寫，並逐個方塊拆開字母。附台灣常見姓氏和名字的韓文對照表。',
      list: '台灣常見姓名的韓文寫法', listText: '按照韓國官方的外來語標記法，根據國語讀音書寫。', first: '名字', last: '姓氏',
      sound: '按讀音來寫', soundText: '韓文不標聲調，所以讀音只有聲調不同的姓，寫法也一樣：王和汪都是왕。ㄓ和ㄐ都寫成ㅈ，ㄔ、ㄘ和ㄑ都寫成ㅊ，因此張是장，江也是장。一個漢字有時要寫成兩三個方塊：蕭是샤오，劉卻只有一個：류。',
      learn: '不只是認出來，而是讀出來', learnText: '你的名字只用到40個字母中的幾個。課程每次只教幾個字母，都放在有韓國人錄音的真實單字裡。',
    },
    write: {
      title: '韓文40音書寫練習紙（附筆順，可免費列印）', h1: '書寫練習紙',
      description: '免費列印的韓文字母手寫練習紙：全部字母的筆順編號、描寫格和真實的韓語單字。每課一頁。',
      intro: '每課一頁。先按編號看筆順，再描灰色的字，然後寫滿空格。每寫一次，都把讀音念出來。',
      last: '最後兩格，把左邊遮住，憑記憶寫。',
      why: '為什麼要用手寫？', whyText: '一項研究讓42名成年人學習阿拉伯字母。用紙筆書寫的人，比用鍵盤打字或看影片的人學得更快，讀寫沒見過的單字也更好。據我們所知，還沒有人用韓文字母做過同樣的研究。', source: '了解這項研究（英文）',
      all: '全部列印', one: '列印', from: '書寫練習紙（每課一頁）',
    },
    title: '韓文40音 – 字母表、注音對照和錄音', h1: '韓文40音字母表',
    description: '一頁看完韓文40音：每個字母的名稱、用注音說明的發音，以及韓語母語者念的單字錄音。附子音和母音組合表，可免費列印。',
    intro: '全部40個韓文字母的名稱和發音。點單字，聽韓語母語者的錄音。',
    print: '列印字母表', learn: '跟著課程一步步學', letter: '字母', sound: '發音', word: '單字', hear: '聽',
    blocks: '字母要拼成方塊', blocksText: '韓文把一個音節寫成一個方塊，不是一個字母接一個字母地排。從左邊選子音，從上邊選母音。選ㅇ時，方塊直接從母音開始。下面還可以再放子音（收尾音），例如한글。',
    next: '字母表適合用來查。想不看表也能讀，就從課程開始：每次只學幾個字母，而且總是放在真實的單字裡。',
  },
};

/** The name of the menu, as in each index.html. */
const MENU = { en: 'Main', es: 'Principal', ja: 'メインメニュー', zh: '主菜单', tw: '主選單' };

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** Korean inside a sentence gets its own language mark, for the right font and for screen readers. */
const text = (s) => esc(s).replace(/[ㄱ-ㅣ가-힣]+/g, '<span lang="ko">$&</span>');
const CONSONANTS = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', VOWELS = 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ';

/** A recorded word that shows the letter well: it starts with it if possible, and sounds the way it is written. */
export const exampleOf = (j, wordsWith) => wordsWith(j).find((w) => !w.said && RECORDINGS[w.ko]?.length && !UNCLEAR_START.has(w.ko));

/** Every file a script needs, in the edition of a language, so that the browser can fetch them all at once. */
export function modulesOf(entry, lang, seen = new Set()) {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const code = fs.readFileSync(new URL(`js/${entry}`, root), 'utf8');
  for (const [, file] of code.matchAll(/^(?:import|export)\b[^;]*?from '\.\/([^']+)'/gm)) modulesOf(file, lang, seen);
  if (entry === 'course.js') for (const file of [`lessons.${lang}.js`, `text.${lang}.js`]) modulesOf(file, lang, seen);
  return seen;
}
const NOSCRIPT = { en: 'This course needs JavaScript.', es: 'Este curso necesita JavaScript.', ja: 'このサイトを使うにはJavaScriptを有効にしてください。', zh: '请启用 JavaScript 后使用本网站。', tw: '請啟用 JavaScript 後使用本網站。' };
/** Shown when the code can't be loaded or the browser is too old for it. The page that starts takes it away. */
const STUCK = {
  en: 'This page didn’t start. <a href="">Load it again</a>. If that doesn’t help, update your browser.',
  es: 'Esta página no ha arrancado. <a href="">Cárgala otra vez</a>. Si no funciona, actualiza el navegador.',
  ja: 'ページを開始できませんでした。<a href="">もう一度読み込む</a>か、だめならブラウザーを更新してください。',
  zh: '页面没能启动。请<a href="">重新加载</a>；如果还不行，请更新浏览器。',
  tw: '頁面無法啟動。請<a href="">重新載入</a>；如果還是不行，請更新瀏覽器。',
};
const WATCH = `<script>['error', 'unhandledrejection'].forEach(function (e) { addEventListener(e, function () { var p = document.getElementById('stuck'); if (p) p.hidden = false; }, true); });</script>`;

/** At low priority: the styles, and with them the first thing to read, come before the code. */
const preload = (files, up) => [...files].map((f) => `<link rel="modulepreload" fetchpriority="low" href="${up}js/${f}">`).join('\n');

/** The header. `home` is the way to the start page and `other(path)` the way to the same page of another edition. */
const header = (lang, T, home, here, other) => `<header><a id="brand" href="${home || './'}" aria-label="${esc(T.home)}">${[...'rsef'].map((k, i) => `<span class="flip" aria-hidden="true" style="--i: ${i}"><span class="front">${k}</span><span class="back" lang="ko">${'ㄱㄴㄷㄹ'[i]}</span></span>`).join('')}</a>
<nav id="menu" aria-label="${MENU[lang]}">${Object.entries(T.menu).map(([entry, label]) => `<a href="${entry === 'lessons' ? home || './' : `${home}${entry}/`}"${entry === here ? ' aria-current="true"' : ''}>${esc(label)}</a>`).join('')}</nav>
<details id="languages"><summary aria-label="${esc(`${T.languages}: ${EDITIONS[lang][1]}`)}"><span class="globe">${globe}</span>${EDITIONS[lang][1]}</summary><div>${Object.entries(EDITIONS).map(([l, [path, name, tag]]) => `<a href="${other(path)}" lang="${tag}" hreflang="${tag}"${l === lang ? ' aria-current="true"' : ''}>${name}</a>`).join('')}</div></details></header>`;

/** What a page of its own needs, compared with a page of the site itself. */
const OWN = {
  script: 'paper.js', css: ['style.css'],
  open: (page) => `<main id="app" class="${page}" data-page="${page}">`,
  close: (T) => `<footer><p>rsef.net · <a href="../credits/">${esc(T.lessons.sources)}</a></p></footer>\n`,
  files: (page, lang) => (page === 'compare' ? modulesOf('compare.js', lang, modulesOf('paper.js', lang)) : page === 'name' ? new Set([...modulesOf('paper.js', lang), ...modulesOf('name.js', lang), ...(lang === 'en' ? ['names.en.js'] : lang === 'zh' ? ['pinyin.js'] : lang === 'tw' ? ['pinyin.tw.js'] : [])]) : modulesOf('paper.js', lang)),
};
const SITES = {
  script: 'app.js', css: ['fonts.css', 'style.css'],
  open: () => '<main id="app" tabindex="-1">',
  close: (T, lang) => `<noscript><p>${NOSCRIPT[lang]}</p></noscript><p id="stuck" role="alert" hidden>${STUCK[lang]}</p>\n`,
  files: (page, lang) => modulesOf('app.js', lang),
};

/** A whole page around the content of <main>. `page` is its folder. The lessons differ between the editions, so they have no `twins`. */
const PICTURED = ['name', 'abc', 'compare']; // pages with a picture of their own for links (tools/images.html)
function frame(lang, T, page, { title, description }, main, here = 'letters', kind = OWN, twins = true) {
  const [dir, , tag] = EDITIONS[lang], up = dir ? '../../' : '../', url = (l) => `${SITE}${EDITIONS[l][0]}${page}/`;
  return `<!DOCTYPE html>
<!-- Written by npm run pages. Change tools/pages.mjs or the lessons instead. -->
<html lang="${tag}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url(lang)}">
${twins ? `${Object.keys(EDITIONS).map((l) => `<link rel="alternate" hreflang="${EDITIONS[l][2]}" href="${url(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en')}">
` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="rsef">
<meta property="og:url" content="${url(lang)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}images/${PICTURED.includes(page) ? `${page}-${lang}` : lang === 'en' ? 'share' : `share-${lang}`}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1a2724" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%230b5d52'/><path d='M8 9.5h15v15' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>">
<link rel="apple-touch-icon" href="${up}images/icon-180.png">
<link rel="manifest" href="../site.webmanifest">
${kind.css.map((f) => `<link rel="stylesheet" href="${up}css/${f}">`).join('\n')}
${preload(kind.files(page, lang), up)}
</head>
<body>
${header(lang, T, '../', here, (path) => `${up}${path}${twins ? `${page}/` : ''}`)}
${kind.open(page)}
${main}
${kind.close(T, lang)}</main>
${WATCH}
<script type="module" src="${up}js/${kind.script}"></script>
</body>
</html>
`;
}

function chart(lang, course, T) {
  const my = TEXT[lang];
  const row = (j) => {
    const w = exampleOf(j, course.wordsWith);
    return `<tr><th scope="row"><b lang="ko">${j}</b> <span lang="ko">${nameOf(j)}</span></th>
<td>${text(course.LETTERS[j])}${course.BOTTOM[j] ? `<br><span class="muted">${text(course.BOTTOM[j])}</span>` : ''}</td>
<td><button data-word="${w.ko}" aria-label="${esc(`${my.hear}: ${w.ko}, ${w.means}`)}"><span lang="ko">${w.ko}</span> <span class="muted">${esc(w.means)}</span></button></td></tr>`;
  };
  return frame(lang, T, 'chart', my, `<h1>${esc(my.h1)}</h1>
<p>${esc(my.intro)}</p>
<div class="row"><a class="button primary" href="../lesson-1/">${esc(my.learn)}</a><button data-print hidden>${esc(my.print)}</button></div>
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
<p><a href="../write/">${esc(my.write.from)}</a><br><a href="../compare/">${esc(T.letters.compare)}</a><br><a href="../abc/">${esc(T.letters.abc)}</a></p>
<p><a class="button primary" href="../lesson-1/">${esc(T.lessons.jumpIn)}</a></p>`);
}

// ---------- writing sheets ----------
const COLUMNS = 8;

/** Up to four short words of a lesson that together use as many of its new letters as possible. */
export function wordsToWrite(lesson) {
  const left = new Set([...lesson.fresh, ...lesson.bottom]), out = [];
  const upTo = (n) => lesson.words.filter((w) => w.ko.length <= n);
  const pool = upTo(2).length >= 3 ? upTo(2) : upTo(3);
  while (out.length < 4 && pool.length) {
    const score = (w) => letters(w.ko).filter((j) => left.has(j)).length;
    const [best] = pool.splice(pool.indexOf(pool.reduce((a, b) => (score(b) > score(a) ? b : a))), 1);
    out.push(best);
    letters(best.ko).forEach((j) => left.delete(j));
  }
  return out.sort((a, b) => a.ko.length - b.ko.length);
}

const line = (label, inside) => `<svg class="line" viewBox="-1 -1 ${COLUMNS * 100 + 2} 102" role="img" aria-label="${esc(label)}"><use href="#grid"/>${inside}</svg>`;
/** The letter with numbered strokes, twice in grey, then empty boxes. */
const letterLine = (j) => line(`${j} ${nameOf(j)}`, `<use href="#n${j}"/>${[1, 2].map((i) => `<use href="#s${j}" x="${i * 100}" class="trace"/>`).join('')}`);
/** The word, once more in grey, then empty boxes. A long word only once, in grey, to leave room for writing it. */
const wordLine = (ko) => line(ko, (ko.length > 2 ? [...ko] : [...ko, ...ko]).map((s, i) => `<text x="${i * 100 + 50}" y="51"${i < ko.length && ko.length <= 2 ? '' : ' class="trace"'}>${s}</text>`).join(''));

function shapes(all) {
  const strokes = (j) => STROKES[j].map((points) => `<polyline points="${points}"/>`).join('');
  const cell = Array.from({ length: COLUMNS }, (_, i) => `<path class="guide" d="M${i * 100 + 50} 0v100"/><path class="box" d="M${i * 100} 0v100"/>`).join('');
  return `<svg width="0" height="0" class="shapes" aria-hidden="true">
<g id="grid"><path class="guide" d="M0 50h${COLUMNS * 100}"/>${cell}<path class="box" d="M0 0h${COLUMNS * 100}v100H0"/></g>
${all.map((j) => `<g id="s${j}" class="letter-shape">${strokes(j)}</g>
<g id="n${j}">${`<use href="#s${j}"/>`}${STROKES[j].map((p, i) => { const [x, y] = numberAt(p); return `<text class="number" x="${+x.toFixed(1)}" y="${+y.toFixed(1)}">${i + 1}</text>`; }).join('')}</g>`).join('\n')}
</svg>`;
}

function write(lang, course, T) {
  const my = TEXT[lang].write;
  const fresh = (l) => [...(l.fresh.includes('ㅖ') ? `${l.fresh}ㅒ` : l.fresh)]; // no lesson introduces the rare ㅒ
  const sheet = (l) => `<section class="sheet" id="lesson-${l.id}">
<div class="head"><h2>${l.id}. ${text(l.title)}</h2><button data-print hidden aria-label="${esc(`${my.one}: ${T.lesson.name(l.id)}`)}">${esc(my.one)}</button></div>
${fresh(l).map(letterLine).join('\n')}
${wordsToWrite(l).map((w) => `<p class="say"><button data-word="${w.ko}" aria-label="${esc(`${TEXT[lang].hear}: ${w.ko}, ${w.means}`)}"><span lang="ko">${w.ko}</span> <span class="muted">${esc(w.means)}</span></button></p>
${wordLine(w.ko)}`).join('\n')}
<p class="foot muted">${esc(my.last)} <span class="site">rsef.net</span></p>
</section>`;
  return frame(lang, T, 'write', my, `${shapes([...new Set(course.LESSONS.flatMap(fresh))])}
<h1>${esc(my.h1)}</h1>
<p>${esc(my.intro)}</p>
<div class="row"><button data-print hidden>${esc(my.all)}</button><a class="button" href="../chart/">${esc(TEXT[lang].h1)}</a></div>
<p class="muted note" id="note" role="status"></p>
${course.LESSONS.map(sheet).join('\n')}
<section class="why">
<h2>${esc(my.why)}</h2>
<p>${esc(my.whyText)} <a href="https://www.psychologicalscience.org/news/2021-july-handwriting-learning-to-read.html">${esc(my.source)}</a></p>
</section>`);
}

// ---------- sounds side by side ----------
const FAMILIES = ['ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅈㅊㅉ'];
const ROMAN = Object.fromEntries('ㅓ eo ㅗ o ㅡ eu ㅜ u ㅏ a ㅐ ae ㅔ e ㅙ wae ㅚ oe ㅞ we ㅒ yae ㅖ ye ㄱ g ㅋ k ㄲ kk ㄷ d ㅌ t ㄸ tt ㅂ b ㅍ p ㅃ pp ㅈ j ㅊ ch ㅉ jj ㄴ n ㅁ m ㅇ ng'.split(' ').map((x, i, all) => [x, all[i + 1]]).filter((_, i) => i % 2 === 0));

/** What speakers of each language find hardest comes first (research/languages.md). */
const HARDEST = { en: ['vowels', 'strength', 'stops'], es: ['vowels', 'finals', 'strength', 'stops'], ja: ['finals', 'vowels', 'strength', 'stops'], zh: ['strength', 'vowels', 'finals', 'stops'], tw: ['strength', 'vowels', 'finals', 'stops'] };

/** The word pairs of an edition by the letters they tell apart: [{ letters, bottom, sets }]. */
export function soundGroups({ CONTRASTS }, lang) {
  const groups = new Map();
  for (const kind of HARDEST[lang]) for (const set of CONTRASTS[kind]) {
    if (CONTRASTS[kind].some((x) => x.length > set.length && set.every((w) => x.includes(w)))) continue; // 간/강 is in 감/간/강
    const differ = [...new Set(set.map((w) => firstDifference(w, set.find((x) => x !== w)).want))], bottom = kind === 'finals' || kind === 'stops';
    const all = kind === 'finals' ? 'ㄴㅁㅇ' : kind === 'stops' ? 'ㄱㄷㅂ' : kind === 'strength' ? FAMILIES.find((f) => f.includes(differ[0])) : [...'ㅓㅏㅡㅗㅜ'].filter((j) => differ.includes(j)).join('');
    if (!all || !differ.every((j) => all.includes(j))) continue; // 철/천 would need a group of its own
    const key = kind + all, group = groups.get(key) ?? { kind, all, bottom, sets: [] };
    groups.set(key, group);
    group.sets.push(set);
  }
  return [...groups.values()].filter((g) => g.sets.length > 1 || g.kind === 'strength')
    .map(({ kind, all, bottom, sets }) => ({ kind, bottom, sets, letters: [...all].filter((j) => sets.some((set) => set.some((w) => firstDifference(w, set.find((x) => x !== w)).want === j))) }));
}

function compare(lang, course, T) {
  const my = TEXT[lang].compare, { LETTERS, BOTTOM, CUES, SAME_SOUND, WORDS } = course;
  const named = (list) => list.map((j, i) => (i ? (i === list.length - 1 ? my.and : my.comma) : '') + j).join('');
  const button = (w, by) => `<button data-word="${w}"${by ? ` data-by="${esc(by)}"` : ''} aria-label="${esc(`${TEXT[lang].hear}: ${w}, ${WORDS[w].means}`)}"><span lang="ko">${w}</span> <span class="muted">${esc(WORDS[w].means)}</span></button>`;
  const id = (list, bottom) => (bottom ? 'end-' : '') + list.map((j) => ROMAN[j]).join('-');
  const row = (set) => {
    const voices = sharedVoices(set), by = voices.find((v) => pitchLines(set, v)) ?? voices[0], drawn = pitchLines(set, by);
    return `<li${drawn ? ' class="drawn"' : ''}>${set.map((w) => `<div>${button(w, by)}${drawn ? `<div class="pitch">${drawn(w)}</div>` : ''}</div>`).join('')}</li>`;
  };
  const groups = soundGroups(course, lang).map((g) => ({ ...g, id: id(g.letters, g.bottom), title: (g.bottom ? my.bottom : my.head)(named(g.letters)) }));
  const same = SAME_SOUND.filter((g) => !g.bottom && Object.keys(g.words).length > 1).map((g) => ({ ...g, letters: Object.keys(g.words), id: id(Object.keys(g.words)), title: my.same(named(Object.keys(g.words))) }));
  return frame(lang, T, 'compare', my, `<h1>${text(my.h1)}</h1>
<p>${text(my.intro)}</p>
<ul class="jump">${[...groups, ...same].map((g) => `<li><a href="#${g.id}"${g.bottom ? ` aria-label="${esc(g.title)}"` : ''}>${text(`${g.bottom ? '…' : ''}${g.letters.join(' ')}`)}</a></li>`).join('')}</ul>
<p class="muted note" id="note" role="status"></p>
${groups.map((g) => `<section id="${g.id}" data-letters="${g.letters.join('')}"${g.bottom ? ' data-bottom' : ''}>
<h2>${text(g.title)}</h2>
<ul class="hints">${g.letters.map((j) => `<li><span lang="ko">${j}</span><span>${text(g.bottom ? BOTTOM[j] : LETTERS[j])}${g.kind === 'strength' ? `<br><span class="muted">${text(CUES[j])}</span>` : ''}</span></li>`).join('')}</ul>
<ul class="pairs">
${g.sets.map(row).join('\n')}
</ul>
${g.sets.some((set) => sharedVoices(set).some((by) => pitchLines(set, by))) ? `<p class="muted note">${text(T.step.pitch)}</p>\n` : ''}<div class="quiz" hidden><button data-quiz>${esc(my.quiz)}</button></div>
</section>`).join('\n')}
${same.map((g) => `<section id="${g.id}">
<h2>${text(g.title)}</h2>
<p>${text(g.say)}${g.note ? ` ${text(g.note)}` : ''}</p>
<ul class="pairs">
${g.letters.map((j) => `<li>${g.words[j].slice(0, 3).map((w) => `<div>${button(w)}</div>`).join('')}</li>`).join('\n')}
</ul>
</section>`).join('\n')}
<p>${text(my.learn)}</p>
<div class="row"><a class="button primary" href="../practice/">${esc(T.menu.practice)}</a><a class="button" href="../lesson-1/">${esc(TEXT[lang].learn)}</a></div>`)
    .replace('<main id="app"', `<main id="app" data-text="${esc(JSON.stringify({ which: T.step.which, next: my.next, right: my.right, wrong: my.wrong, score: my.score }))}"`);
}

// ---------- names ----------
const byCharacter = (list) => {
  const readings = readingsFrom(list);
  return (x) => {
    const r = chinese(x, readings);
    return [`${x} <span class="muted" lang="zh-Latn">${r.reading}</span>`, [r.text]];
  };
};
/** A name as it is shown and its spellings in Hangul. */
export const spellingsOf = {
  en: (x) => [esc(x), english(x, ENGLISH)],
  es: (x) => [esc(x), [spanish(x)]],
  ja: (x) => {
    const [kanji, kana] = x.split(':');
    return [kana ? `<ruby>${kanji}<rp>（</rp><rt>${kana}</rt><rp>）</rp></ruby>` : x, [japanese(kana ?? x)]];
  },
  zh: byCharacter(READINGS),
  tw: byCharacter(TRADITIONAL),
};
const nameList = (lang, names) => `<ul class="name-list">
${names.map((x) => { const [shown, hangul] = spellingsOf[lang](x); return `<li><span>${shown}</span> <span lang="ko">${hangul.join(', ')}</span></li>`; }).join('\n')}
</ul>`;

function names(lang, course, T) {
  const my = TEXT[lang].name, [first, last] = COMMON[lang];
  const lists = [[my.first, first], [my.last, last]];
  if (['ja', 'zh', 'tw'].includes(lang)) lists.reverse(); // the surname comes first there
  return frame(lang, T, 'name', my, `<h1>${text(T.name.title)}</h1>
<p>${text(T.name.intro)}</p>
<noscript><style>#ask { display: none; }</style></noscript>
<div id="ask">
<div class="link-row"><label for="name">${esc(T.name.label)}</label><input id="name" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="40" placeholder="${esc(T.name.example)}"><p class="muted">${esc(T.name.how)}</p></div>
<div id="my-name" class="my-name" aria-live="polite"></div>
<p class="muted">${text(T.name.rules)}</p>
<p class="muted">${esc(T.name.private)}</p>
</div>
<section>
<h2>${esc(my.list)}</h2>
<p>${esc(my.listText)}</p>
${lists.map(([title, list]) => `<h3>${esc(title)}</h3>\n${nameList(lang, list)}`).join('\n')}
</section>
<section>
<h2>${esc(my.sound)}</h2>
<p>${text(my.soundText)}</p>
<p><a href="../abc/">${esc(T.letters.abc)}</a></p>
</section>
<section>
<h2>${esc(my.learn)}</h2>
<p>${esc(my.learnText)}</p>
<div class="row"><a class="button primary" href="../lesson-1/">${esc(T.lessons.jumpIn)}</a><a class="button" href="../chart/">${esc(TEXT[lang].h1)}</a></div>
</section>`, 'practice');
}

// ---------- the visitor's own alphabet ----------
const alphabet = (lang, course, T) => {
  const readings = { zh: READINGS, tw: TRADITIONAL }[lang];
  const { title, description, main } = abc(lang, { WORDS: course.WORDS, readings: readings && readingsFrom(readings).values(), text, esc, hear: TEXT[lang].hear });
  return frame(lang, T, 'abc', { title, description }, main);
};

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
<div class="row"><a class="button primary" href="how/">${esc(T.lessons.seeHow)}</a><a class="button" href="lesson-1/">${esc(T.lessons.jumpIn)}</a></div>
<ol class="lessons">
${course.LESSONS.map((l) => `<li><a href="lesson-${l.id}/"${l.id === 1 ? ' class="next"' : ''}><b>${l.id}. ${text(l.title)}</b><span class="state"></span><span lang="ko" class="ko">${l.sample ?? [...(l.fresh || l.bottom)].join(' ')}</span></a></li>`).join('\n')}
</ol>
<p><a href="chart/">${esc(T.letters.chart)}</a><br><a href="write/">${esc(T.letters.sheets)}</a><br><a href="name/">${esc(T.name.title)}</a><br><a href="abc/">${esc(T.letters.abc)}</a></p>
</div>
<!-- to here -->`;
}

// ---------- the pages of the site itself ----------
/** The first sentences that fit into a search result. */
export function short(s, most = 160) {
  if (s.length <= most) return s;
  const cut = s.slice(0, most), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'), cut.lastIndexOf('? '), cut.lastIndexOf('？'));
  return end > most / 3 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' ') > most / 2 ? cut.lastIndexOf(' ') : most - 1)}…`;
}

const plain = (html) => html.replace(/<[^>]*>/g, '').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&amp;', '&');
const run = promisify(execFile);

async function sitePages(lang, course, T) {
  const { stdout } = await run(process.execPath, [fileURLToPath(new URL('render.mjs', import.meta.url)), lang], { maxBuffer: 1e8 });
  const [dir] = EDITIONS[lang], up = dir ? '../../' : '../', stop = ['ja', 'zh', 'tw'].includes(lang) ? '。' : '. ';
  return Object.entries(JSON.parse(stdout)).map(([page, { title, html }]) => {
    const l = course.LESSONS.find((x) => `lesson-${x.id}` === page);
    const about = l ? [l.title, l.tip] : [title.split(' – ')[0], plain(html.match(/<p>(.*?)<\/p>/)[1])];
    const here = l ? 'lessons' : page in T.menu ? page : page === 'credits' ? '' : 'practice';
    // The site's links are whole addresses; in a file they lead from its folder.
    const main = html.replaceAll(`href="${root.href}${dir}"`, 'href="../"').replaceAll(`href="${root.href}${dir}`, 'href="../').replaceAll(`href="${root.href}`, `href="${up}`);
    return [`${dir}${page}/index.html`, frame(lang, T, page, { title, description: short(about.join(stop)) }, main, here, SITES, !l)];
  });
}

const sitemap = (files) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files.map((f) => `  <url><loc>${SITE}${f.replace('index.html', '')}</loc></url>`).join('\n')}
</urlset>
`;

/** Every generated file: { path: content } */
export async function pages() {
  const out = {}, courses = [];
  for (const [lang, [dir]] of Object.entries(EDITIONS)) {
    const course = await import(`../js/lessons.${lang}.js`), { T } = await import(`../js/text.${lang}.js`);
    courses.push([lang, course, T]);
    out[`${dir}chart/index.html`] = chart(lang, course, T);
    out[`${dir}write/index.html`] = write(lang, course, T);
    out[`${dir}name/index.html`] = names(lang, course, T);
    out[`${dir}compare/index.html`] = compare(lang, course, T);
    out[`${dir}abc/index.html`] = alphabet(lang, course, T);
    const html = fs.readFileSync(new URL(`${dir}index.html`, root), 'utf8').replaceAll('\r\n', '\n');
    const up = dir ? '../' : '';
    out[`${dir}index.html`] = html
      .replace(/(css\/style\.css">\n)[\s\S]*?<\/head>/, (_, css) => `${css}<!-- written by npm run pages, like the header and the list below -->\n${preload(modulesOf('app.js', lang), up)}\n</head>`)
      .replace(/<header>[\s\S]*?<\/header>/, () => header(lang, T, '', 'lessons', (path) => up + path || './'))
      .replace(/(<main id="app"[^>]*>)(?:<!-- from here[\s\S]*?<!-- to here -->)?/, (_, main) => main + start(lang, course, T));
  }
  for (const list of await Promise.all(courses.map((c) => sitePages(...c)))) Object.assign(out, Object.fromEntries(list));
  return { ...out, 'sitemap.xml': sitemap(Object.keys(out)) };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [file, content] of Object.entries(await pages())) {
    fs.mkdirSync(new URL('./', new URL(file, root)), { recursive: true });
    fs.writeFileSync(new URL(file, root), content);
  }
}
