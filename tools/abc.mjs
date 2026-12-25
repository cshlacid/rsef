// The abc/ pages: how the letters and sounds of each language are written in Hangul. Kana for Japanese, pinyin and
// bopomofo for Chinese, the alphabet for Spanish and English. The spellings are worked out by the same code that writes
// names (js/names.js), which follows the official rules (외래어 표기법), so the two pages can't disagree.
import { join, split as letters } from '../js/hangul.js';
import { japanese, spanish, syllable } from '../js/names.js';

// ---------- Japanese ----------
const rows = (text) => text.trim().split('\n').map((row) => row.trim().split(/\s+/).map((k) => (k === '-' ? '' : k)));
export const KANA = {
  plain: rows(`あ い う え お
    か き く け こ
    さ し す せ そ
    た ち つ て と
    な に ぬ ね の
    は ひ ふ へ ほ
    ま み む め も
    や - ゆ - よ
    ら り る れ ろ
    わ - - - を`),
  voiced: rows(`が ぎ ぐ げ ご
    ざ じ ず ぜ ぞ
    だ ぢ づ で ど
    ば び ぶ べ ぼ
    ぱ ぴ ぷ ぺ ぽ`),
  small: rows(`きゃ きゅ きょ
    しゃ しゅ しょ
    ちゃ ちゅ ちょ
    にゃ にゅ にょ
    ひゃ ひゅ ひょ
    みゃ みゅ みょ
    りゃ りゅ りょ
    ぎゃ ぎゅ ぎょ
    じゃ じゅ じょ
    びゃ びゅ びょ
    ぴゃ ぴゅ ぴょ`),
};
/** At the start of a word, and later in it where that differs. */
export const kana = (k) => [...new Set([japanese(k), japanese(`に${k}`).slice(1)])];

// ---------- Chinese ----------
const ZHUYIN = Object.fromEntries('b ㄅ p ㄆ m ㄇ f ㄈ d ㄉ t ㄊ n ㄋ l ㄌ g ㄍ k ㄎ h ㄏ j ㄐ q ㄑ x ㄒ zh ㄓ ch ㄔ sh ㄕ r ㄖ z ㄗ c ㄘ s ㄙ'.split(' ').map((x, i, all) => [x, all[i + 1]]).filter((_, i) => i % 2 === 0));
/** Finals as they are written after a consonant, and alone. */
export const FINALS = 'a a ㄚ|o o ㄛ|e e ㄜ|ai ai ㄞ|ei ei ㄟ|ao ao ㄠ|ou ou ㄡ|an an ㄢ|en en ㄣ|ang ang ㄤ|eng eng ㄥ|- er ㄦ|i yi ㄧ|ia ya ㄧㄚ|ie ye ㄧㄝ|iao yao ㄧㄠ|iu you ㄧㄡ|ian yan ㄧㄢ|in yin ㄧㄣ|iang yang ㄧㄤ|ing ying ㄧㄥ|u wu ㄨ|ua wa ㄨㄚ|uo wo ㄨㄛ|uai wai ㄨㄞ|ui wei ㄨㄟ|uan wan ㄨㄢ|un wen ㄨㄣ|uang wang ㄨㄤ|ong weng ㄨㄥ|ü yu ㄩ|üe yue ㄩㄝ|üan yuan ㄩㄢ|ün yun ㄩㄣ|iong yong ㄩㄥ'
  .split('|').map((x) => x.split(' '));
const split = (p) => /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])?(.+)$/.exec(p).slice(1);
/** xiong → ㄒㄩㄥ */
export function zhuyin(p) {
  if (p === 'yo') return 'ㄧㄛ';
  const [initial, rest] = split(p);
  if (!initial) return FINALS.find(([, alone]) => alone === rest)?.[2] ?? null;
  if (/^(zh|ch|sh|r|z|c|s)$/.test(initial) && rest === 'i') return ZHUYIN[initial];
  const final = 'jqx'.includes(initial) ? rest.replace(/^u/, 'ü') : rest.replace(/^ue$/, 'üe'), found = FINALS.find(([after]) => after === final);
  return found ? ZHUYIN[initial] + found[2] : null;
}
export const INITIALS = Object.keys(ZHUYIN);
/** The syllables of a reading list by their first sound: Map { b: [ba, bai, …], …, '': [a, ai, …] } */
export function bySound(readings) {
  const out = new Map([...INITIALS, ''].map((i) => [i, []]));
  for (const p of [...new Set(readings)].sort()) if (syllable(p) && zhuyin(p)) out.get(split(p)[0] ?? '').push(p);
  return out;
}
/** The Korean letter for an initial, and the blocks for a final after one. */
const onset = (i) => letters(syllable(`${i}a`))[0];
const ending = (final) => { const [first, ...others] = syllable(`l${final}`), [, vowel, bottom] = letters(first); return join('ㅇ', vowel, bottom) + others.join(''); };

// ---------- Spanish ----------
/** [letter, before a vowel, elsewhere, example]. '' where it doesn't occur or has no sound. */
export const ABECEDARIO = [
  ['b', 'ㅂ', '브', 'Bárbara'], ['c', 'ㅋ', 'ㄱ, 크', 'Carla'], ['c (ce, ci)', 'ㅅ', '', 'Celia'], ['ch', 'ㅊ', '', 'Chema'], ['d', 'ㄷ', '드', 'David'],
  ['f', 'ㅍ', '프', 'Fabio'], ['g', 'ㄱ', '그', 'Gabriel'], ['g (ge, gi)', 'ㅎ', '', 'Gema'], ['h', '', '', 'Hugo'], ['j', 'ㅎ', '', 'Juan'], ['k', 'ㅋ', '크', 'Kiko'],
  ['l', 'ㄹ', 'ㄹ', 'Laura'], ['ll', 'ㅇ', '', 'Llanos'], ['m', 'ㅁ', 'ㅁ', 'Marta'], ['n', 'ㄴ', 'ㄴ', 'Nadia'], ['ñ', 'ㄴ', '', 'Íñigo'], ['p', 'ㅍ', 'ㅂ, 프', 'Pablo'],
  ['qu', 'ㅋ', '', 'Quique'], ['r, rr', 'ㄹ', '르', 'Ramón'], ['s', 'ㅅ', '스', 'Sara'], ['t', 'ㅌ', '트', 'Teresa'], ['v', 'ㅂ', '', 'Víctor'], ['x', 'ㄱㅅ', '', 'Maxi'], ['y', 'ㅇ', '', 'Yolanda'], ['z', 'ㅅ', '스', 'Zoraida'],
];

// ---------- English ----------
/** What Koreans call the Latin letters. The more formal spelling comes first. */
export const LETTER_NAMES = Object.fromEntries('A 에이|B 비|C 시/씨|D 디|E 이|F 에프|G 지|H 에이치|I 아이|J 제이|K 케이|L 엘|M 엠|N 엔|O 오|P 피|Q 큐|R 아르/알|S 에스|T 티|U 유|V 브이|W 더블유|X 엑스|Y 와이|Z 제트/지'.split('|').map((x) => x.split(' ')).map(([l, names]) => [l, names.split('/')]));
export const spelled = (short) => [...short].map((l) => LETTER_NAMES[l][0]).join('');
const SHORT = [['TV'], ['PC'], ['OK'], ['VIP'], ['KTX', 'Korea’s fast train'], ['SNS', 'social media'], ['BTS', 'the band'], ['DNA'], ['USB'], ['ATM'], ['MBC', 'a Korean TV station'], ['CD']];
/** [sound, as in, Hangul before a vowel, elsewhere, a recorded word] */
const SOUNDS = {
  consonants: [['b', '', 'ㅂ', '버터'], ['ch', '', 'ㅊ', '치즈'], ['d', '', 'ㄷ', '라디오'], ['f', '', 'ㅍ', '포크'], ['g', 'go', 'ㄱ', '고릴라'], ['h', 'hotel', 'ㅎ', ''], ['j', '', 'ㅈ', '오렌지'], ['k', '', 'ㅋ', '쿠바'], ['l', '', 'ㄹ', '레몬'], ['m', '', 'ㅁ', '레몬'], ['n', '', 'ㄴ', '바나나'], ['ng', 'song', 'ㅇ', '싱가포르'],
    ['p', '', 'ㅍ', '피아노'], ['r', '', 'ㄹ', '페루'], ['s', '', 'ㅅ', '스웨덴'], ['sh', '', 'ㅅ', '러시아'], ['t', '', 'ㅌ', '토마토'], ['th', 'think', 'ㅅ', ''], ['th', 'this', 'ㄷ', '네덜란드'], ['v', '', 'ㅂ', '바이올린'], ['z', '', 'ㅈ', '브라질']],
  vowels: [['a', 'cat', 'ㅐ', '캐나다'], ['a', 'father', 'ㅏ', '바나나'], ['e', 'bed', 'ㅔ', '레몬'], ['i, ee', 'sit, seat', 'ㅣ', '치즈'], ['o', 'more', 'ㅗ', '포크'], ['oo', 'book, moon', 'ㅜ', '쿠웨이트'], ['u', 'cut', 'ㅓ', ''], ['er', 'butter', 'ㅓ', '버터'], ['ay', 'day', 'ㅔ이', ''], ['y, i', 'my', 'ㅏ이', '바이올린'], ['oh', 'go', 'ㅗ', '피아노']],
};

// ---------- the texts ----------
const TEXT = {
  en: {
    title: 'ABC in Korean: letter names and English sounds in Hangul', h1: 'The ABC in Hangul',
    description: 'How Koreans say and write the letters A to Z in Hangul, and which Korean letter stands for each English sound. With words recorded by Korean speakers.',
    intro: 'Hangul spells sounds, so no Korean letter simply “is” an A or a B. But Koreans use the English alphabet every day, in TV, PC or KTX, and its letters have names that are written in Hangul.',
    names: 'A to Z, the way Koreans say it', namesText: 'Where there are two spellings, the first is the more formal one. You will see both.',
    sounds: 'English sounds in Hangul', soundsText: 'Borrowed words and names follow the sound, not the English spelling: coffee is 커피, with one ㅍ for the double f and one ㅣ for the double e. Tap a word to hear it.',
    sound: 'Sound', hangul: 'Hangul', word: 'Word', consonants: 'Consonants', vowels: 'Vowels',
    note: 'A consonant with no vowel after it gets the light vowel ㅡ, so bus is 버스. This table is for spelling only: when you speak Korean, use the Korean sound, which is often a little different.',
    read: 'Now read some', readText: 'Each of these is a short form you know. Sound it out, then tap to check.', name: 'Write your own name', learn: 'Learn to read them all',
  },
  es: {
    title: 'El abecedario español en hangul: qué letra coreana corresponde a cada una', h1: 'El abecedario en hangul',
    description: 'Tabla del abecedario español en letras coreanas, de la A a la Z, con un nombre de ejemplo para cada letra y las reglas oficiales coreanas.',
    intro: 'El hangul escribe sonidos, no letras: la c de Carla y la de Celia van con letras coreanas distintas. Esta tabla sigue las reglas oficiales coreanas para escribir nombres y palabras del español.',
    vowels: 'Vocales', vowelsText: 'Las cinco vocales tienen cada una su letra. Una sílaba nunca empieza por la vocal sola: delante va ㅇ, que ahí no suena.',
    consonants: 'Consonantes', letter: 'Letra', before: 'Ante vocal', end: 'Ante consonante o al final', word: 'Ejemplo',
    rules: 'Lo que conviene saber', ruleList: ['Si una consonante se queda sin vocal, recibe ㅡ de relleno: Marta es 마르타, con tres bloques.', 'La l entre vocales se escribe doble: Lola es 롤라. La r, sencilla: Mario es 마리오.', 'La n ante c o g suena con el fondo de la lengua y pasa a ㅇ: Blanca es 블랑카.', 'La ll, la ñ y la y se juntan con la vocal: Yolanda empieza por 욜 y Toño acaba en 뇨.', 'La h no se escribe, porque no suena: Hugo es 우고.'],
    note: 'Es solo ortografía. Al hablar coreano, usa el sonido coreano: ㅍ es una p con aire, nunca una f.',
    read: 'Ahora lee tú', readText: 'Son ciudades que conoces. Léelas en voz alta y toca para comprobar.', name: 'Escribir mi nombre', learn: 'Aprender a leerlas todas',
  },
  ja: {
    title: 'ハングルのあいうえお表（五十音）– 日本語をハングルで書く', h1: 'ハングルのあいうえお表',
    description: 'ひらがな五十音と濁音、拗音をハングルで書くとどうなるかの一覧表。韓国の公式の表記法にもとづき、「っ」「ん」、のばす音の書き方も例つきで説明します。',
    intro: '日本の人名や地名をハングルで書くときの一覧表です。韓国の公式の決まり（外来語表記法）に従っています。二つ並んでいるものは、左が単語の最初、右が途中や最後での書き方です。',
    plain: '清音', voiced: '濁音・半濁音', small: '拗音',
    rules: '表にない書き方', ruleList: ['「ん」は、前のブロックの下にㄴをつけます。仙台は센다이です。', '小さい「っ」は、前のブロックの下にㅅをつけます。札幌は삿포로です。', 'のばす音は書きません。東京は도쿄、大阪は오사카です。', '「か」や「た」が単語の最初に来ると、ㅋやㅌではなくㄱやㄷで書きます。京都は교토です。', '「す」「つ」「ず」の母音はㅜではなくㅡです。鈴木は스즈키です。'],
    note: 'これは日本語を書くための表です。韓国語の単語にふりがなをつけて覚えるのには向きません。ㅓとㅗはどちらも「オ」、ㅡとㅜはどちらも「ウ」になり、三つの「ん」の違いも消えてしまうからです。',
    read: '読んでみよう', readText: 'どれも日本の地名です。声に出して読んでから、押して確かめましょう。', name: '自分の名前を書いてみる', learn: 'ハングルを読めるようになる',
  },
  zh: {
    title: '拼音韩文对照表：声母、韵母和全部音节的韩文写法', h1: '拼音和韩文对照表',
    description: '汉语拼音怎么用韩文写？按照韩国官方的外来语标记法，列出全部声母、韵母和四百个音节的韩文写法，附中国城市名的阅读练习。',
    intro: '韩国人用这套官方规则（外来语标记法）书写中国的人名和地名。找到声母和韵母，拼在一起，就是韩文的写法。',
    initials: '声母', initialsText: '表里是韩文的辅音字母。zh、ch、sh、r、z、c、s 后面的 i 写成ㅡ，例如 shi 是스。',
    finals: '韵母', finalsText: '多数韵母只有一种写法。有两种时，左边用在声母后面，右边用在自成音节的时候。',
    all: '全部音节', allText: '点一个声母，看它的所有音节。', none: '没有声母',
    rules: '规律', ruleList: ['韩文不标声调，所以 mā 和 mǎ 都是마。', '几个声母会写成同一个字母：zh 和 j 都是ㅈ，ch、c 和 q 都是ㅊ，f 和 p 都是ㅍ，l 和 r 都是ㄹ。', 'ㅈ、ㅉ、ㅊ后面不写ㅑ、ㅖ、ㅛ、ㅠ：jia 是자，不是쟈。', 'wei 自成音节时是웨이，在声母后面却是우이：贵州(guizhou)是구이저우。'],
    note: '这张表只用来写中文的人名和地名，不能用来学韩语发音。比如ㅈ的实际发音介于 j 和 q 之间，ㅓ在拼音里也找不到。',
    read: '读一读', readText: '都是你熟悉的城市。先读出声，再点开核对。', name: '写我的名字', learn: '学会读韩文字母',
  },
  tw: {
    title: '注音韓文對照表：ㄅㄆㄇ和漢語拼音的韓文寫法', h1: '注音和韓文對照表',
    description: '注音符號怎麼用韓文寫？按照韓國官方的外來語標記法，列出全部聲母、韻母和四百個音節的韓文寫法，附漢語拼音和台灣地名的閱讀練習。',
    intro: '韓國人用這套官方規則（外來語標記法）書寫台灣的人名和地名。找到聲母和韻母，拼在一起，就是韓文的寫法。注音旁邊也附上漢語拼音。',
    initials: '聲母', initialsText: '表裡是韓文的子音字母。ㄓ、ㄔ、ㄕ、ㄖ、ㄗ、ㄘ、ㄙ自成音節時，加上母音ㅡ，例如「詩」是스。',
    finals: '韻母', finalsText: '多數韻母只有一種寫法。有兩種時，左邊用在聲母後面，右邊用在自成音節的時候。',
    all: '全部音節', allText: '點一個聲母，看它的所有音節。', none: '沒有聲母',
    rules: '規律', ruleList: ['韓文不標聲調，所以「媽」和「馬」都是마。', '幾個聲母會寫成同一個字母：ㄓ和ㄐ都是ㅈ，ㄔ、ㄘ和ㄑ都是ㅊ，ㄈ和ㄆ都是ㅍ，ㄌ和ㄖ都是ㄹ。', 'ㅈ、ㅉ、ㅊ後面不寫ㅑ、ㅖ、ㅛ、ㅠ：「家」是자，不是쟈。', 'ㄨㄟ自成音節時是웨이，在聲母後面卻是우이：「貴」是구이。', '有些注音和韓文字母長得像，聲音卻不同：注音ㄈ寫成ㅍ，不是ㄷ；注音ㄧ寫成ㅣ，不是ㅡ。'],
    note: '這張表只用來寫中文的人名和地名，不能用來學韓語發音。比如ㅈ的實際發音介於ㄐ和ㄑ之間，ㅓ在注音裡也找不到。',
    read: '讀讀看', readText: '都是台灣的地名。先讀出聲，再點開核對。', name: '寫我的名字', learn: '學會讀韓文字母',
  },
};

/** Places to read: 'shown:how it is written' where the two differ. */
const PLACES = {
  es: 'Madrid Lima Barcelona Bogotá Sevilla Quito Valencia Santiago Granada Medellín Guadalajara Toledo',
  ja: '東京:とうきょう 大阪:おおさか 京都:きょうと 奈良:なら 横浜:よこはま 札幌:さっぽろ 広島:ひろしま 福岡:ふくおか 長崎:ながさき 別府:べっぷ 新宿:しんじゅく 箱根:はこね',
  zh: '北京:bei,jing 上海:shang,hai 广州:guang,zhou 深圳:shen,zhen 成都:cheng,du 重庆:chong,qing 西安:xi,an 杭州:hang,zhou 南京:nan,jing 青岛:qing,dao 厦门:xia,men 大连:da,lian',
  tw: '台北:tai,bei 高雄:gao,xiong 台中:tai,zhong 台南:tai,nan 花蓮:hua,lian 九份:jiu,fen 淡水:dan,shui 西門町:xi,men,ding 墾丁:ken,ding 桃園:tao,yuan 嘉義:jia,yi 阿里山:a,li,shan',
};
/** [[Hangul, what it is], …] to read at the end of the page */
export function toRead(lang) {
  if (lang === 'en') return SHORT.map(([short, means]) => [spelled(short), means ? `${short} (${means})` : short]);
  return PLACES[lang].split(' ').map((x) => {
    const [shown, sound = shown] = x.split(':');
    return [lang === 'es' ? spanish(sound) : lang === 'ja' ? japanese(sound) : sound.split(',').map(syllable).join(''), shown];
  });
}

/** The page: { title, description, main }. `text` marks the Korean in a sentence, `esc` makes plain text safe. */
export function abc(lang, { WORDS, readings, text, esc, hear }) {
  const my = TEXT[lang], ko = (s) => `<span lang="ko">${s}</span>`;
  const section = (title, ...inside) => `<section>\n<h2>${text(title)}</h2>\n${inside.filter(Boolean).join('\n')}\n</section>`;
  const p = (s, className) => `<p${className ? ` class="${className}"` : ''}>${text(s)}</p>`;
  const grid = (list) => `<table class="grid"><tbody>\n${list.map((row) => `<tr>${row.map((k) => `<td>${k && `<span>${k}</span> <b lang="ko">${kana(k).join('·')}</b>`}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table>`;
  const tiles = (list) => `<ul class="tiles">${list.map(([a, b, c]) => `<li><span>${a}</span> <b lang="ko">${b}</b>${c ? ` <span class="muted">${c}</span>` : ''}</li>`).join('')}</ul>`;
  const table = (heads, list) => `<table><thead><tr>${heads.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>\n${list.map(([first, ...others]) => `<tr><th scope="row">${first}</th>${others.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('\n')}\n</tbody></table>`;
  const rules = () => section(my.rules, `<ul>${my.ruleList.map((x) => `<li>${text(x)}</li>`).join('')}</ul>`, p(my.note));
  const word = (w) => (w ? `<button data-word="${w}" aria-label="${esc(`${hear}: ${w}, ${WORDS[w].means}`)}">${ko(w)} <span class="muted">${esc(WORDS[w].means)}</span></button>` : '');

  const chinese = () => {
    const tw = lang === 'tw', shown = (py) => (tw ? zhuyin(py) : py), latin = (s) => `<span lang="zh-Latn">${s}</span>`, small = (py) => (tw ? latin(py) : '');
    return [
      section(my.initials, p(my.initialsText), tiles(INITIALS.map((i) => [tw ? ZHUYIN[i] : i, onset(i), small(i)]))),
      section(my.finals, p(my.finalsText), tiles(FINALS.map(([after, alone, z]) => {
        const all = after === '-' ? [alone] : [...new Set([after, alone])], hangul = [...new Set([...(after === '-' ? [] : [ending(after)]), syllable(alone)])];
        return tw ? [z, hangul.join('·'), latin(all.join(', '))] : [latin(all.join(', ')), hangul.join('·')];
      }))),
      section(my.all, p(my.allText), [...bySound(readings)].map(([i, list]) => `<details><summary>${i ? (tw ? `${ZHUYIN[i]} <span class="muted">${latin(i)}</span>` : latin(i)) : esc(my.none)}</summary>${tiles(list.map((s) => [shown(s), syllable(s), small(s)]))}</details>`).join('\n')),
      rules(),
    ];
  };
  const body = {
    en: () => [
      section(my.names, p(my.namesText), tiles(Object.entries(LETTER_NAMES).map(([l, names]) => [l, names.join(', ')]))),
      section(my.sounds, p(my.soundsText), '<p class="muted note" id="note" role="status"></p>', ...['consonants', 'vowels'].map((k) => `<h3>${my[k]}</h3>\n${table([my.sound, my.hangul, my.word], SOUNDS[k].map(([s, as, h, w]) => [`${esc(s)}${as ? ` <span class="muted">${esc(as)}</span>` : ''}`, ko(h), word(w)]))}`), p(my.note)),
    ],
    es: () => [
      section(my.vowels, p(my.vowelsText), tiles([['a', '아'], ['e', '에'], ['i', '이'], ['o', '오'], ['u', '우']])),
      section(my.consonants, table([my.letter, my.before, my.end, my.word], ABECEDARIO.map(([l, before, end, name]) => [esc(l), before ? ko(before) : '–', end ? ko(end) : '–', `${esc(name)} ${ko(spanish(name))}`]))),
      rules(),
    ],
    ja: () => [section(my.plain, grid(KANA.plain)), section(my.voiced, grid(KANA.voiced)), section(my.small, grid(KANA.small)), rules()],
    zh: chinese, tw: chinese,
  }[lang]();
  return { title: my.title, description: my.description, main: `<h1>${esc(my.h1)}</h1>
${p(my.intro)}
${body.join('\n')}
${section(my.read, p(my.readText), `<ul class="reveal">${toRead(lang).map(([hangul, is]) => `<li><details><summary lang="ko">${hangul}</summary>${esc(is)}</details></li>`).join('')}</ul>`)}
<div class="row"><a class="button primary" href="../lesson-1/">${esc(my.learn)}</a><a class="button" href="../name/">${esc(my.name)}</a></div>` };
}
