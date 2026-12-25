import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { ONSETS, VOWELS, split, join, letters, compose, soundKey, nearMisses, firstDifference, samePlace, choicesFor, cueFor, mixUps, linked, slides, spoken, changed, changes, distance, CLUSTERS } from '../js/hangul.js';
import { RECORDINGS, UNCLEAR_START, sharedVoices } from '../js/audio.js';
import { lessonPlan, oldWords, comingBack, againPlan, mixUpPlan, stillValid, checkPlan, seldomTurn, doneWith, reviewRound } from '../js/plan.js';
import { LEVELS, NAMED, ROWS, SHIFTED, keysFor, nameOf, typed, wordsAt } from '../js/typing.js';
import { combine, dueWords, endOfDay, grade, noteReview, renumber, reviewedToday } from '../js/store.js';
import { calendarFile, DAYS, firstTime, fold, googleLink } from '../js/remind.js';
import { findPacked, langOf, mark, pack, unpack } from '../js/pack.js';
import { sizes, worker } from '../tools/offline.mjs';
import { COMMON } from '../tools/common-names.mjs';
import { squareSize } from '../js/name-picture.js';
import { EDITIONS, exampleOf, modulesOf, pages, soundGroups, spellingsOf, wordsToWrite } from '../tools/pages.mjs';
import { bySound, kana, KANA, LETTER_NAMES, spelled, toRead, zhuyin } from '../tools/abc.mjs';
import { pickList, rate, verdict } from '../js/speed.js';
import '../tools/clip-marker/clips.js'; // a plain script for a browser extension
import { recordedIn } from '../js/lines.js';
import { chinese, english, japanese, listFrom, readingsFrom, spanish, syllable } from '../js/names.js';
import * as ENGLISH from '../js/names.en.js';
import { READINGS } from '../js/pinyin.js';
import { READINGS as TRADITIONAL } from '../js/pinyin.tw.js';
import { lessonFor } from '../js/name.js';
import { STROKES } from '../js/strokes.js';
import { FACES, faceBlocks } from '../js/faces.js';
import { PITCH } from '../js/pitch.js';
import { compareStarts, contour, linesOf, pitchPairs, startOf, wordIn } from '../js/voice.js';
import { FORMS, formLink } from '../js/feedback.js';
import { speakers, sourcePage } from '../js/credits.js';

const COURSES = {};
for (const lang of ['en', 'es', 'ja', 'zh', 'tw'])
  COURSES[lang] = {
    ...(await import(`../js/lessons.${lang}.js`)), ...(await import(`../js/words.${lang}.js`)), ...(await import(`../js/text.${lang}.js`)),
  };

test('split and join are inverses for every block', () => {
  for (let c = 0xac00; c <= 0xd7a3; c++) {
    const s = String.fromCharCode(c);
    assert.equal(join(...split(s)), s);
  }
});

test('compose shows loose letters while typing', () => {
  assert.equal(compose([...'ㄴ']), 'ㄴ');
  assert.equal(compose([...'ㅅㅏㄴ']), '산');
  assert.equal(compose([...'ㅅㅏㄴㅏ']), '사나');
  assert.equal(compose([]), '');
});

test('homophones share a sound key; different sounds do not', () => {
  for (const [a, b] of [['배', '베'], ['옷', '옻'], ['돼지', '되지'], ['시계', '시게']]) assert.equal(soundKey(a), soundKey(b));
  for (const [a, b] of [['코', '고'], ['너', '노'], ['산', '상']]) assert.notEqual(soundKey(a), soundKey(b));
});

test('firstDifference names the confused letter', () => {
  assert.deepEqual(firstDifference('나무', '나모'), { want: 'ㅜ', got: 'ㅗ' });
});

test('every recording has a speaker, a known licence and a source page', () => {
  for (const s of speakers()) {
    assert.ok(s.by);
    assert.ok(['CC0', 'CC BY-SA 4.0'].includes(s.license), s.license);
    for (const [w, take] of s.takes) assert.match(sourcePage(take), /File:(LL-Q9176|Ko-).+\.(wav|ogg)$/, w);
  }
});

test('the font files hold every block they may have to show (if not: npm run fetch-fonts)', () => {
  const file = (f) => new URL(`../${f}`, import.meta.url);
  const have = new Set(fs.readFileSync(file('fonts/blocks.txt'), 'utf8').trim());
  assert.deepEqual([...faceBlocks(Object.values(COURSES))].filter((b) => !have.has(b)), []);
  const css = fs.readFileSync(file('css/fonts.css'), 'utf8');
  for (const name of Object.keys(FACES)) {
    assert.ok(css.includes(`fonts/${name}.woff2`), name);
    assert.ok(fs.existsSync(file(`fonts/${name}.woff2`)) && fs.existsSync(file(`fonts/${name}-OFL.txt`)), name);
  }
});

test('where a pitch line is drawn, the plain word really starts lower than its rivals', () => {
  let drawn = 0;
  for (const { CONTRASTS, LESSONS } of Object.values(COURSES))
    for (const set of [...CONTRASTS.strength, ...LESSONS.flatMap((l) => l.sets ?? [])]) {
      const plain = set.find((w) => 'ㄱㄷㅂㅈ'.includes(split(w[0])[0]));
      if (!plain || new Set(set.map((w) => split(w[0])[0])).size < set.length) continue; // 가지, 가치 differ later on
      for (const by of sharedVoices(set)) {
        if (!set.every((w) => PITCH[w]?.[by])) continue;
        drawn++;
        const start = (w) => PITCH[w][by][0][0][1];
        for (const w of set) if (w !== plain) assert.ok(start(w) - start(plain) >= 1.5, `${plain} ${start(plain)}, ${w} ${start(w)}`);
      }
    }
  assert.ok(drawn >= 6);
});

test('mix-ups name the sounds, wherever they are in the word', () => {
  assert.deepEqual(mixUps('고기', '거기'), ['ㅓ/ㅗ']);
  assert.deepEqual(mixUps('각', '갑'), ['_ㄱ/_ㅂ']);
  assert.deepEqual(mixUps('간', '가'), ['_/_ㄴ']);
  assert.deepEqual(mixUps('고', '커'), ['ㄱ/ㅋ', 'ㅓ/ㅗ']);
  assert.deepEqual(mixUps('개', '게'), []); // the same sound today
  assert.deepEqual(mixUps('고기', '고'), []);
});

test('every language has its own feedback form, with the finished lessons filled in', () => {
  assert.deepEqual(Object.keys(FORMS).sort(), Object.keys(COURSES).sort());
  assert.equal(new Set(Object.values(FORMS)).size, Object.keys(COURSES).length - 1); // both Chinese editions share one
  const url = new URL(formLink('ja', [1, 2, 5], 16));
  assert.equal(url.pathname, `/forms/d/e/${FORMS.ja}/viewform`);
  assert.ok([...url.searchParams.values()].includes('1, 2, 5 / 16'));
  assert.ok(formLink('en', [], 14).includes('0+%2F+14'));
});

test('a part of a line plays only its own word', () => {
  const some = { 서울: 1, 아이: 1, 사람: 1 };
  assert.deepEqual(['서울에서', '아이스', '사람이에요', '사람', '가요'].map((x) => recordedIn(x, some)), ['서울', '', '사람', '사람', '']);
});

test('the reading-speed exercise puts accuracy before speed', () => {
  assert.equal(rate(['나비', '물'], 3000), 60);
  assert.equal(verdict([{ rate: 40, slips: 2 }]), 'first');
  assert.equal(verdict([{ rate: 40, slips: 0 }, { rate: 90, slips: 3 }]), 'careful');
  assert.equal(verdict([{ rate: 40, slips: 0 }, { rate: 41, slips: 1 }]), 'faster');
  assert.equal(verdict([{ rate: 40, slips: 0 }, { rate: 40, slips: 0 }]), 'steady');
});

test('progress saved before the combined vowels became two lessons is moved along', () => {
  const old = {
    done: { 1: 90, 12: 80, 13: 70 }, cards: { 나: { box: 1, due: 5 } }, mixed: { 'ㅓ/ㅗ': 3 },
    open: { type: 'lesson', id: 14, step: 1, wrong: [['pick', '귀', 12]], steps: [{ show: ['tip', 14] }, { show: ['pick', '나', 1], retry: true }, { show: ['read', '나', true] }] },
  };
  const s = renumber(structuredClone(old), 12);
  assert.deepEqual(s.done, { 1: 90, 12: 80, 13: 80, 14: 70 });
  assert.deepEqual([s.cards, s.mixed, s.open.id, s.open.step], [old.cards, old.mixed, 15, 1]);
  assert.deepEqual(s.open.steps, [{ show: ['tip', 15] }, { show: ['pick', '나', 1], retry: true }, { show: ['read', '나', true] }]);
  assert.deepEqual(s.open.wrong, [['pick', '귀', 13]]);
  assert.deepEqual(renumber({ done: { 3: 100 }, cards: {} }, 12).done, { 3: 100 });
});

for (const [lang, { WORDS, LESSONS }] of Object.entries(COURSES))
  test(`${lang}: progress survives the trip through a link`, () => {
    const words = Object.keys(WORDS), HOUR = 3600000, now = 497000 * HOUR;
    assert.equal(new Set(words.map((w) => mark(w))).size, words.length); // no two words share a mark
    const state = {
      done: Object.fromEntries(LESSONS.filter((l) => l.id !== 2).map((l) => [l.id, 40 + 4 * l.id > 100 ? 100 : 40 + 4 * l.id])),
      cards: Object.fromEntries(words.map((w, i) => [w, { box: 1 + (i % 5), due: now + (i % 30) * 24 * HOUR }])),
      mixed: { 'ㅓ/ㅗ': 8, '_ㄱ/_ㅂ': 3 }, speeds: [31, 120, 1295],
    };
    const packed = pack(state, lang), course = { words, lessons: LESSONS.length, now };
    assert.match(packed, /^[a-z0-9.-]+$/);
    assert.ok(packed.length < 2500, String(packed.length));
    assert.deepEqual(unpack(packed, course), state);
    assert.equal(langOf(packed), lang);
    for (const text of [`https://rsef.net/#progress-${packed}`, ` ${packed.toUpperCase()}. `, `see <https://rsef.net/ja/#progress-${packed}>\n`]) assert.equal(findPacked(text), packed);
    for (let i = 5; i < packed.length; i += 7) { // cut short, or a character changed
      const cut = findPacked(packed.slice(0, i));
      assert.ok(!cut || !unpack(cut, course));
      const other = packed.slice(0, i) + (packed[i] === '7' ? '8' : '7') + packed.slice(i + 1), found = findPacked(other);
      assert.ok(!found || !unpack(found, course));
    }
    const empty = { done: {}, cards: {}, mixed: {}, speeds: [] };
    assert.deepEqual(unpack(findPacked(pack({ done: {}, cards: {} }, lang)), course), empty);
    // A link from a newer or older course: what is unknown here is left out.
    assert.deepEqual(unpack(pack({ done: { 1: 90, 40: 90 }, cards: { 없는말: { box: 1, due: now } }, mixed: { '<b/': 5 } }, lang), course), { ...empty, done: { 1: 90 } });
    assert.equal(unpack(pack({ done: {}, cards: { [words[0]]: { box: 5, due: now * 2 } } }, lang), course).cards[words[0]].due, now + 35 * 24 * HOUR);
  });

test('progress from two devices is combined without losing any', () => {
  const DAY = 86400000;
  const mine = { done: { 1: 90, 2: 50 }, cards: { 나: { box: 3, due: 20 * DAY }, 오이: { box: 1, due: 30 * DAY } }, open: { id: 3 }, split: true };
  const theirs = { done: { 2: 80, 3: 70 }, cards: { 나: { box: 1, due: 19 * DAY }, 오이: { box: 2, due: 25 * DAY }, 소: { box: 1, due: DAY } }, mixed: { 'ㅓ/ㅗ': 4 }, speeds: [30] };
  const both = combine(mine, theirs);
  assert.deepEqual(both, {
    done: { 1: 90, 2: 80, 3: 70 }, open: { id: 3 }, split: true, mixed: { 'ㅓ/ㅗ': 4 }, speeds: [30],
    cards: { 나: { box: 1, due: 19 * DAY }, 오이: { box: 1, due: 30 * DAY }, 소: { box: 1, due: DAY } }, // 나 came up on day 18 there, day 13 here
  });
  assert.deepEqual(combine(both, theirs), both);
});

// Mostly the examples in the official rules (외래어 표기법), then well-known names.
const readings = readingsFrom(READINGS), traditional = readingsFrom(TRADITIONAL);
for (const [lang, write, examples] of [
  ['es', spanish, `biz 비스, blandon 블란돈, braceo 브라세오, colcren 콜크렌, Cecilia 세실리아, coccion 콕시온, bistec 비스텍, dictado 딕타도, chicharra 치차라, felicidad 펠리시다드, fuga 푸가, fran 프란, ganga 강가, geologia 헤올로히아, yungla 융글라, hipo 이포, quehacer 케아세르, jueves 후에베스, reloj 렐로, kapok 카포크, lacrar 라크라르, Lulio 룰리오, ocal 오칼, llama 야마, lluvia 유비아, membrete 멤브레테, noche 노체, flan 플란, ñoñez 뇨녜스, mañana 마냐나, pepsina 펩시나, plantón 플란톤, quisquilla 키스키야, rascador 라스카도르, sastreria 사스트레리아, tetraetro 테트라에트로, viudedad 비우데다드, xenón 세논, laxante 락산테, yuxta 육스타, zagal 사갈, liquidez 리키데스, walkirias 왈키리아스, guerra 게라, queso 케소, Guipuzcoa 기푸스코아, antiguo 안티구오, Quórum 쿠오룸, Nicaragua 니카라과, Quarai 콰라이, carrera 카레라, carretera 카레테라, accion 악시온, cifra 시프라, georgico 헤오르히코, giganta 히간타, coquito 코키토, gato 가토, xilofono 실로포노, blanco 블랑코, José 호세, Juan 후안, Javier 하비에르, Francisco 프란시스코, Guillermo 기예르모, Miguel 미겔, Ángel 앙헬, Víctor 빅토르, Héctor 엑토르, Raúl 라울, Guadalupe 과달루페, Sofía 소피아, Begoña 베고냐, Íñigo 이니고, Enrique 엔리케, Eloy 엘로이, Sánchez 산체스, Agüero 아구에로, Elizabeth 엘리사베트, Carlos 카를로스, Rodríguez 로드리게스, Barranquilla 바랑키야, Cruz 크루스, Wendy 웬디`],
  ['ja', japanese, `サッポロ 삿포로, トットリ 돗토리, ヨッカイチ 욧카이치, キュウシュウ 규슈, ニイガタ 니가타, トウキョウ 도쿄, オオサカ 오사카, さとう 사토, たろう 다로, いのうえ 이노우에, いしい 이시이, ふじい 후지이, まつうら 마쓰우라, おおうち 오우치, おおおか 오오카, ひろおか 히로오카, やまのうち 야마노우치, かのう 가노, しんいち 신이치, けんた 겐타, じゅん 준, ちひろ 지히로, しょうた 쇼타, りょう 료, きょうこ 교코, つよし 쓰요시, みつき 미쓰키, はっとり 핫토리, ゆうこ 유코, いいだ 이다, けいこ 게이코, たいち 다이치, まちだ 마치다, しずか 시즈카, カンダ 간다, ちゃや 자야, かとう 가토, わたなべ 와타나베, えいいち 에이이치`],
  ['zh', (s) => chinese(s, readings)?.text, `毛泽东 마오쩌둥, 习近平 시진핑, 邓小平 덩샤오핑, 王小明 왕샤오밍, Li Xiaolong 리샤오룽, 张艺谋 장이머우, 巩俐 궁리, 周杰伦 저우제룬, 曾国强 쩡궈창, xi'an 시안, 江泽民 장쩌민, 胡锦涛 후진타오, 温家宝 원자바오, 朱镕基 주룽지, 刘德华 류더화, 陈凯歌 천카이거, 章子怡 장쯔이, 郎朗 랑랑, 吕 뤼, lü 뤼, 徐静蕾 쉬징레이, 薛 쉐, 袁隆平 위안룽핑, 曹雪芹 차오쉐친, 任正非 런정페이, 马云 마윈, 谢霆锋 셰팅펑, 欧阳娜娜 어우양나나, 钱学森 첸쉐썬, 琼 충, 熊 슝, 军 쥔, 娟 쥐안, 日 르, 儿 얼, Wáng Fāng 왕팡, 哈尔滨 하얼빈`],
  ['tw', (s) => chinese(s, traditional)?.text, `陳家豪 천자하오, 蔡英文 차이잉원, 馬英九 마잉주, 賴清德 라이칭더, 周杰倫 저우제룬, 蔡依林 차이이린, 張惠妹 장후이메이, 鄧麗君 덩리쥔, 林志玲 린즈링, 侯孝賢 허우샤오셴, 楊德昌 양더창, 李安 리안, 曾雅妮 쩡야니, 戴資穎 다이쯔잉, 歐陽娜娜 어우양나나, 臺北 타이베이, 台北 타이베이, 高雄 가오슝, 單 산, 長孫 장쑨, Chen Jiahao 천자하오`],
])
  test(`${lang}: names are written by the official rules`, () => {
    for (const pair of examples.split(', ')) {
      const at = pair.lastIndexOf(' ');
      assert.equal(write(pair.slice(0, at)), pair.slice(at + 1), pair);
    }
  });

test('what cannot be read as a name is refused, not guessed', () => {
  for (const x of ['', '佐藤', 'Ivan!', '123', 'Иван']) assert.equal(spanish(x), null);
  for (const x of ['', '佐藤', 'Sato', 'ゃ', '한글']) assert.equal(japanese(x), null);
  for (const x of ['', 'Schmidt', 'さとう', '123', '김']) assert.equal(chinese(x, readings), null);
});

test('English names: spellings are Hangul, and a second one differs from the first', () => {
  const list = listFrom(ENGLISH.NAMES), entries = ENGLISH.NAMES.trim().split(/\s*[,\n]\s*/).filter(Boolean);
  for (const [names, hangul] of entries.map((e) => e.split(' '))) // a name listed twice has the same spellings both times
    for (const n of names.split('=')) assert.equal(list.get(n).join('/'), hangul, n);
  for (const [name, spellings] of list) {
    assert.match(name, /^[a-z]+$/);
    assert.ok(spellings.length <= 2 && new Set(spellings).size === spellings.length, name);
    for (const s of spellings) assert.match(s, /^[가-힣]+$/, name);
  }
  assert.deepEqual(['Michael', 'ZOË', "O'Brien"].map((n) => english(n, ENGLISH)?.[0] ?? null), ['마이클', '조이', '오브라이언']);
});

for (const [lang, { LESSONS }] of Object.entries(COURSES))
  test(`${lang}: every name can be read after some lesson`, () => {
    const all = {
      en: () => [...listFrom(ENGLISH.NAMES).values(), ...ENGLISH.SPANISH.map((n) => english(n, ENGLISH))].flat(), es: () => ['José', 'Ñuño', 'Guadalupe', 'Yolanda', 'Wenceslao', 'Xochitl', 'Llanos'].map(spanish),
      ja: () => ['さとう', 'しょうた', 'きょうへい', 'ゆい', 'りゅう', 'わかな', 'はっとり', 'つばさ'].map(japanese), zh: () => READINGS.match(/[a-zêü]+/g).map((p) => chinese(p, readings)?.text).filter(Boolean),
      tw: () => [...traditional.values()].map((p) => chinese(p, readings)?.text).filter(Boolean),
    }[lang]();
    for (const x of all) assert.ok(lessonFor(x, LESSONS) <= LESSONS.length, x);
  });

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: the page about names lists every common name once, in Hangul`, () => {
    const html = fs.readFileSync(new URL(`../${dir}name/index.html`, import.meta.url), 'utf8');
    for (const names of COMMON[lang]) {
      assert.equal(new Set(names).size, names.length);
      for (const x of names) for (const s of spellingsOf[lang](x)[1]) assert.match(s, /^[가-힣]+$/, x);
    }
    assert.equal(html.match(/<li>/g).length, COMMON[lang].flat().length);
    assert.ok(html.includes('id="my-name"'));
  });

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: the start page asks for all its code at once, and for nothing else`, () => {
    const html = fs.readFileSync(new URL(`../${dir}index.html`, import.meta.url), 'utf8');
    const listed = [...html.matchAll(/rel="modulepreload" fetchpriority="low" href="(?:\.\.\/)?js\/([^"]+)"/g)].map((m) => m[1]);
    for (const f of ['app.js', 'course.js', 'audio.js', `lessons.${lang}.js`, `words.${lang}.js`, `text.${lang}.js`]) assert.ok(listed.includes(f), f);
    for (const other of Object.keys(EDITIONS).filter((l) => l !== lang)) assert.ok(!listed.includes(`lessons.${other}.js`), other);
    assert.deepEqual([...modulesOf('app.js', lang)], listed);
  });

test('every text the code asks for exists in every edition', () => {
  const asked = new Set();
  for (const f of fs.readdirSync(new URL('../js/', import.meta.url)).filter((x) => !/^(text|compare)\b/.test(x))) // compare.js gets its texts from the page
    for (const [, path] of fs.readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8').matchAll(/\bT\.(\w+(?:\.\w+)?)/g)) asked.add(path);
  assert.ok(asked.size > 200, String(asked.size));
  for (const [lang, { T }] of Object.entries(COURSES)) for (const path of asked) {
    const [group, name] = path.split('.');
    assert.ok(T[group] != null && (!name || typeof T[group] !== 'object' || name in T[group]), `${lang}: T.${path}`);
  }
});

test('a word is shown the way it is said only where the spelling hides it', () => {
  for (const [w, said] of [['입구', '입꾸'], ['약국', '약꾹'], ['택시', '택씨'], ['레몬에이드', '레모네이드'], ['병원', null], ['초콜릿 케이크', null], ['한국말', '한궁말'], ['국립', null], ['좋다', null], ['닭', null]])
    assert.equal(spoken(w), said, w);
});

test('the picture of a name has room for long names and for several', () => {
  for (const words of [['유'], ['크리스토퍼', '윌리엄스'], ['알렉산드리아나'], ['마리아', '구아달루페', '로드리게스', '산체스']]) {
    const step = squareSize(words) + 16;
    assert.ok(step > 60 && step * Math.max(...words.map((w) => w.length)) <= 940 && 560 - (words.length * step) / 2 >= 210 && 560 + (words.length * step) / 2 <= 930, `${words}: ${step}`);
  }
});

test('no recording is left uncompressed (if one is: python tools/shrink.py)', () => {
  assert.deepEqual(Object.values(RECORDINGS).flat().map((t) => t.url).filter((u) => u.startsWith('audio/') && !u.endsWith('.mp3')), []);
});

test('the offline copy lists every file as it is now (if not: npm run offline)', () => {
  const read = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
  const megabytes = (text) => text.match(/\d+(?=[,\s}])/g).map(Number);
  megabytes(read('js/sizes.js')).forEach((mb, i) => assert.ok(Math.abs(mb - megabytes(sizes())[i]) <= 2));
  assert.equal(read('sw.js'), worker(read('js/sizes.js')));
  const name = /SOUNDS = '([\w-]+)'/;
  assert.equal(read('sw.js').match(name)[1], read('js/offline.js').match(name)[1]);
});

test('every word comes out right when typed key by key', () => {
  assert.deepEqual(['ㄴ', 'ㄴㅏ', 'ㄴㅏㅂ', 'ㄴㅏㅂㅣ'].map((x) => typed([...x])), ['ㄴ', '나', '납', '나비']);
  assert.deepEqual(['ㄷㅏㄹㄱ', 'ㄷㅏㄹㄱㅑ', 'ㄱㅗㅏ', 'ㅂㅅ'].map((x) => typed([...x])), ['닭', '달갸', '과', 'ㅂㅅ']);
  const keys = new Set([...ROWS.flat().map(([, j]) => j), ...Object.values(SHIFTED)]);
  assert.equal(keys.size, 33);
  assert.deepEqual([...'rsef'].map((k) => ROWS.flat().find(([latin]) => latin === k)[1]), [...'ㄱㄴㄷㄹ']);
  for (const word of new Set(Object.values(COURSES).flatMap(({ WORDS }) => Object.keys(WORDS)))) {
    assert.ok(keysFor(word).every((k) => keys.has(k)), word);
    assert.equal(typed(keysFor(word)), word);
  }
});

/** A voice-like buzz between two silences: [seconds, Hz] parts, at 48 kHz. */
function buzz(...parts) {
  const rate = 48000, out = new Float32Array(rate * (1 + parts.reduce((t, [s]) => t + s, 0)));
  let i = rate / 2, phase = 0;
  for (const [seconds, hz] of parts)
    for (const end = i + seconds * rate; i < end; i++) {
      phase += (2 * Math.PI * hz) / rate;
      out[i] = 0.1 * (Math.sin(phase) + 0.6 * Math.sin(2 * phase) + 0.4 * Math.sin(3 * phase));
    }
  return [out, rate];
}

test('the start of a voice is measured, for low and high voices', () => {
  for (const hz of [90, 130, 180, 240, 320]) assert.ok(Math.abs(startOf(contour(...buzz([0.3, hz]))) / hz - 1) < 0.02, `${hz}`);
  const [low, high] = [150, 180].map((hz) => contour(...buzz([0.15, hz], [0.2, 130])));
  assert.equal(compareStarts(low, high), 'higher');
  assert.equal(compareStarts(high, low), 'lower');
  assert.equal(compareStarts(low, low), 'same');
  const [a, b] = linesOf([low, high]);
  assert.ok(a.flat(2).every(Number.isFinite) && b[0][0][1] - a[0][0][1] > 2);
  assert.deepEqual(contour(new Float32Array(48000), 48000), []);
});

test('a recording is cut down to the word, without clicks or silence', () => {
  const [x, rate] = buzz([0.4, 150]);
  for (let i = 2000; i < 2400; i++) x[i] = i % 2 ? 0.4 : -0.4; // a tap on the screen
  const [from, to] = wordIn(x, rate);
  assert.ok(from > 0.35 * rate && from < 0.5 * rate && to > 0.9 * rate && to < 1.1 * rate, `${from / rate} ${to / rate}`);
  assert.equal(wordIn(new Float32Array(48000), 48000), null);
});

test('letter names follow the pattern the Letters page explains, except the three it mentions', () => {
  assert.equal(NAMED.length, 19);
  for (const j of NAMED) {
    const name = nameOf(j).replace('쌍', ''), plain = { ㄲ: 'ㄱ', ㄸ: 'ㄷ', ㅃ: 'ㅂ', ㅆ: 'ㅅ', ㅉ: 'ㅈ' }[j] ?? j;
    assert.equal(split(name[0])[0], plain, name);
    assert.equal(split(name[1])[2], plain, name);
    if (!'ㄱㄷㅅ'.includes(plain)) assert.equal(name, join(plain, 'ㅣ') + join('ㅇ', 'ㅡ', plain));
  }
  assert.deepEqual([nameOf('ㄱ'), nameOf('ㄷ'), nameOf('ㅅ'), nameOf('ㅏ'), nameOf('ㅢ')], ['기역', '디귿', '시옷', '아', '의']);
});

test('stroke counts match the standard order', () => {
  const counts = 'ㄱ1ㄴ1ㄷ2ㄹ3ㅁ3ㅂ4ㅅ2ㅇ1ㅈ2ㅊ3ㅋ2ㅌ3ㅍ4ㅎ3ㄲ2ㄸ4ㅃ8ㅆ4ㅉ4ㅏ2ㅑ3ㅓ2ㅕ3ㅗ2ㅛ3ㅜ2ㅠ3ㅡ1ㅣ1ㅐ3ㅒ4ㅔ3ㅖ4ㅘ4ㅙ5ㅚ3ㅝ4ㅞ5ㅟ3ㅢ2';
  assert.equal(Object.keys(STROKES).length, 40);
  for (const [, j, n] of counts.matchAll(/(.)(\d)/g)) assert.equal(STROKES[j].length, Number(n), j);
});

test('every edition has the same interface texts, of the same kind', () => {
  const shape = (x) => (Array.isArray(x) ? 'list' : typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, shape(x[k])])) : typeof x);
  const [en, ...others] = Object.values(COURSES).map(({ T }) => ({ ...T, practice: { ...T.practice, kinds: '' } }));
  for (const other of others) assert.deepEqual(shape(other), shape(en));
});

for (const [lang, page, count, image] of [['en', 'index.html', /(\d+) short lessons/, 'share.png'], ['es', 'es/index.html', /(\d+) lecciones cortas/, 'share-es.png'], ['ja', 'ja/index.html', /(\d+)の短いレッスン/, 'share-ja.png'], ['zh', 'zh/index.html', /(\d+)节短课程/, 'share-zh.png'], ['tw', 'tw/index.html', /(\d+)節短課程/, 'share-tw.png']])
  test(`${lang}: the page head has the right language and lesson count, and every linked file exists`, () => {
    const at = new URL(`../${page}`, import.meta.url), html = fs.readFileSync(at, 'utf8');
    assert.ok(html.includes(`<html lang="${EDITIONS[lang][2]}">`));
    assert.equal(Number(html.match(count)[1]), COURSES[lang].LESSONS.length);
    for (const [l, url] of [['en', 'https://rsef.net/'], ['es', 'https://rsef.net/es/'], ['ja', 'https://rsef.net/ja/'], ['zh-Hans', 'https://rsef.net/zh/'], ['zh-Hant', 'https://rsef.net/tw/'], ['x-default', 'https://rsef.net/']])
      assert.ok(html.includes(`<link rel="alternate" hreflang="${l}" href="${url}">`), l);
    const linked = [...html.matchAll(/(?:href|src|content)="([^"\s]+\.(?:css|js|png|webmanifest))"/g)].map((m) => m[1].replace('https://rsef.net/', page === 'index.html' ? '' : '../'));
    assert.ok(linked.some((f) => f.endsWith(`images/${image}`)));
    const manifest = new URL(linked.find((f) => f.endsWith('.webmanifest')), at);
    for (const file of linked) assert.ok(fs.existsSync(new URL(file, at)), file);
    for (const { src } of JSON.parse(fs.readFileSync(manifest, 'utf8')).icons) assert.ok(fs.existsSync(new URL(src, manifest)), src);
  });

test('the written pages, the start pages and the sitemap are up to date (npm run offline)', async () => {
  const site = new URL('../', import.meta.url), map = fs.readFileSync(new URL('sitemap.xml', site), 'utf8'), all = await pages();
  const worker = eval(fs.readFileSync(new URL('sw.js', site), 'utf8').match(/const INSIDE = (.*);/)[1]);
  const titles = {}, descriptions = {};
  for (const [file, content] of Object.entries(all)) {
    assert.ok(fs.readFileSync(new URL(file, site), 'utf8').replaceAll('\r\n', '\n') === content, file);
    if (file === 'sitemap.xml') continue;
    assert.ok(map.includes(`<loc>https://rsef.net/${file.replace('index.html', '')}</loc>`), `${file} in the sitemap`);
    assert.ok(!/undefined|NaN|\[object|file:/.test(content), file);
    assert.equal(content.match(/<h1/g).length, 1, `${file}: one main heading`);
    assert.ok(!/href="[^"]*#(?!practice-faces)/.test(content.replaceAll('href="#', '')), `${file}: no page behind a #`);
    if (content.includes('js/app.js"></script>') && !/^(..\/)?index/.test(file)) assert.ok(worker.test(file.replace('index.html', '')), `${file} opens without a connection`);
    const [, title] = content.match(/<title>(.*?)<\/title>/), [, description] = content.match(/name="description" content="(.*?)"/);
    assert.equal(titles[title], undefined, `${file} and ${titles[title]} have the same title`);
    assert.equal(descriptions[description], undefined, `${file} and ${descriptions[description]} have the same description`);
    titles[title] = descriptions[description] = file;
    for (const [, link] of content.matchAll(/(?:href|src)="((?!https?:|data:|#)[^"#]*)["#]/g)) {
      const at = new URL(link, new URL(file, site));
      assert.ok(fs.existsSync(at.href.endsWith('/') ? new URL('index.html', at) : at), `${file}: ${link}`);
    }
  }
});

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: the writing sheets cover all 40 letters, with words made of letters taught so far`, () => {
    const { LESSONS } = COURSES[lang];
    const html = fs.readFileSync(new URL(`../${dir}write/index.html`, import.meta.url), 'utf8');
    assert.equal(new Set(html.match(/href="#n[ㄱ-ㅣ]"/g)).size, 40);
    assert.equal(html.match(/class="sheet"/g).length, LESSONS.length);
    assert.ok(!/undefined|NaN|\[object/.test(html));
    for (const l of LESSONS) {
      const words = wordsToWrite(l);
      assert.ok(words.length >= 3, `lesson ${l.id}`);
      assert.ok(l.fresh.length + l.fresh.includes('ㅖ') + words.length <= 11, `lesson ${l.id} fits on one page`);
    }
  });

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: the chart has all 40 letters, each with a word that can be heard`, () => {
    const { CHART, wordsWith } = COURSES[lang], all = CHART.flatMap((r) => [...r.letters]);
    assert.equal(new Set(all).size, 40);
    for (const j of all) assert.ok(exampleOf(j, wordsWith), j);
    const html = fs.readFileSync(new URL(`../${dir}chart/index.html`, import.meta.url), 'utf8');
    assert.equal(html.match(/data-word=/g).length, 40);
    assert.ok(!/undefined|\[object/.test(html));
  });

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: easily confused sounds are set side by side, each pair in one voice`, () => {
    const course = COURSES[lang], groups = soundGroups(course, lang);
    assert.deepEqual(Object.keys(course.CONTRASTS).sort(), [...new Set(groups.map((g) => g.kind))].sort(), 'every kind of contrast has a place');
    for (const g of groups) for (const set of g.sets) {
      assert.ok(sharedVoices(set).length, `${set}`);
      for (const w of set) assert.ok(g.letters.some((j) => letters(w).includes(j)), `${w}: ${g.letters}`);
    }
    const html = fs.readFileSync(new URL(`../${dir}compare/index.html`, import.meta.url), 'utf8');
    assert.equal(html.match(/class="quiz"/g).length, groups.length);
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.equal(html.split(`id="${id}"`).length, 2, id);
    for (const [, word, by] of html.matchAll(/data-word="([^"]+)" data-by="([^"]+)"/g)) assert.ok(RECORDINGS[word].some((t) => t.by === by), `${word} by ${by}`);
    assert.ok(!/undefined|NaN|\[object/.test(html));
  });

test('rsef.net/ opens the language used last, or the one the browser prefers', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const script = html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
  assert.deepEqual(eval(script.match(/editions = (\[.*?\])/)[1]), Object.keys(COURSES));
  const storage = (items) => ({ getItem: (k) => items[k] ?? null, setItem: (k, v) => (items[k] = v) });
  const arrive = ({ prefers = ['en-US'], stored = {}, hash = '', search = '', referrer = '', blocked = false }) => {
    let to = null;
    const window = {}, session = {};
    const location = { hash, search, origin: 'https://rsef.net', replace: (url) => (to = url) };
    const local = blocked ? { getItem() { throw new Error('blocked'); } } : storage(stored);
    new Function('window', 'location', 'document', 'navigator', 'localStorage', 'sessionStorage', script)(window, location, { referrer }, { languages: prefers }, local, storage(session));
    assert.equal(!!window.leaving, to != null);
    return [to, session['rsef.from']];
  };
  const goes = (visit) => arrive(visit)[0];
  // first visit
  assert.equal(goes({ prefers: ['ja', 'en-US'] }), 'ja/');
  assert.equal(goes({ prefers: ['es-MX', 'en'] }), 'es/');
  assert.equal(goes({ prefers: ['ca', 'ES-es', 'en'] }), 'es/', 'the first one we have');
  assert.equal(goes({ prefers: ['en-GB', 'ja'] }), null);
  for (const l of ['zh-TW', 'zh-HK', 'zh-Hant', 'zh-Hant-TW', 'zh-MO']) assert.equal(goes({ prefers: [l, 'en'] }), 'tw/', l);
  for (const l of ['zh', 'zh-CN', 'zh-SG', 'zh-Hans-HK']) assert.equal(goes({ prefers: [l, 'en'] }), 'zh/', l);
  assert.equal(goes({ prefers: ['ko-KR'] }), null, 'no edition: English');
  assert.equal(goes({ prefers: ['ja'], blocked: true }), 'ja/');
  // later visits
  assert.equal(goes({ stored: { 'rsef.language': 'es' }, prefers: ['ja'] }), 'es/');
  assert.equal(goes({ stored: { 'rsef.language': 'en' }, prefers: ['ja'] }), null);
  assert.equal(goes({ stored: { 'hangul-first.en.v1': '{}' }, prefers: ['ja'] }), null, 'already learning in English');
  assert.equal(goes({ stored: { 'rsef.language': 'xx' }, prefers: ['ja'] }), 'ja/');
  // left alone: links to a page, and the language menu
  assert.equal(goes({ prefers: ['ja'], hash: '#letters' }), null);
  assert.equal(goes({ prefers: ['ja'], hash: '#lessons' }), 'ja/');
  assert.equal(goes({ stored: { 'rsef.language': 'ja' }, referrer: 'https://rsef.net/ja/' }), null);
  assert.deepEqual(arrive({ prefers: ['ja'], referrer: 'https://www.google.com/', search: '?utm_source=x' }), ['ja/?utm_source=x', 'https://www.google.com/']);
});

for (const [lang, course] of Object.entries(COURSES))
  test(`${lang}: the check has every letter that is taught, and seldom letters come back in later lessons`, () => {
    const { LESSONS, WORDS } = course, asked = (steps) => steps.map((x) => x[1]).join('');
    const steps = checkPlan(course), used = new Set(letters(asked(steps)));
    assert.ok(steps.length >= 12 && steps.length <= 26, `${steps.length} questions`);
    for (const j of LESSONS.flatMap((l) => [...l.fresh])) assert.ok(used.has(j), j);
    const bottoms = new Set([...asked(steps)].map((s) => split(s)[2]));
    for (const j of LESSONS.flatMap((l) => [...l.bottom])) assert.ok(bottoms.has(j), `${j} at the bottom`);
    for (const l of LESSONS) for (const x of seldomTurn(l, course)) {
      const back = oldWords(l, course).flatMap((w) => [...w].flatMap((s) => split(s).map((j, k) => (k === 2 ? '_' + j : j))));
      assert.ok(back.includes(x), `${x} in lesson ${l.id}: ${back}`);
    }
  });

// ---------- each language edition ----------
for (const [lang, course] of Object.entries(COURSES)) {
  const { LESSONS, LETTERS, WORDS, knownAt, bottomsAt, CHART, FAMILIES, VOWEL_ROWS, GUESSES, LAB, SAME_SOUND, STILL_DIFFERENT, SHARED_LETTER, LOAN_HINTS, CONTRASTS, CUES, SCENES, LINES, LOOKS, DOUBLE_BOTTOMS, wordsWith, EXTRA_WORDS, LISTEN_WORDS, T } = course;
  const last = LESSONS.length;

  test(`${lang}: typing the letters of any course word rebuilds it`, () => {
    for (const w of Object.keys(WORDS)) assert.equal(compose(letters(w)), w);
  });

  for (const l of LESSONS) {
    const known = knownAt(l.id);
    test(`${lang}: lesson ${l.id} is teachable`, () => {
      for (const j of l.fresh) {
        assert.ok(LETTERS[j], `${j} has a hint`);
        assert.ok(l.words.some((w) => letters(w.ko).includes(j)), `${j} appears in a word`);
      }
      const bottoms = bottomsAt(l.id);
      for (const { ko } of l.words) {
        for (const j of letters(ko)) assert.ok(known.has(j) || (l.clusters && CLUSTERS[j]), `${ko}: ${j} is taught`);
        for (const s of ko) {
          const coda = split(s)[2];
          if (coda) assert.ok(bottoms.has(coda) || (l.clusters && CLUSTERS[coda]) || (l.changes && 'ㄷㅌ'.includes(coda)), `${ko}: bottom ${coda} is taught`);
        }
        assert.ok(RECORDINGS[ko]?.length, `${ko} has a recording`);
        const wrong = nearMisses(ko, known, bottoms);
        assert.ok(wrong.length >= 2, `${ko} has enough wrong answers (${wrong})`);
        for (const w of wrong) assert.notEqual(soundKey(w), soundKey(ko));
      }
    });
  }

  test(`${lang}: plain and puffed letters are offered against each other`, () => {
    const id = LESSONS.find((l) => l.fresh.includes('ㅋ')).id;
    const misses = nearMisses('코', knownAt(id), bottomsAt(id));
    assert.ok(misses.includes('고'));
    assert.ok(samePlace(firstDifference('코', '고')));
    assert.ok(!samePlace(firstDifference('코', '카')));
  });

  test(`${lang}: the right answer can't be found by looking for what the answers have in common`, () => {
    let guessed = 0, asked = 0;
    for (const { ko, lesson, said } of Object.values(WORDS)) {
      if (lesson === Infinity || said) continue;
      for (let i = 0; i < 5; i++) {
        const all = choicesFor(ko, knownAt(lesson), bottomsAt(lesson));
        assert.ok(all.includes(ko) && new Set(all.map(soundKey)).size === all.length && all.length >= 3, `${ko}: ${all}`);
        const far = all.map((a) => all.reduce((sum, b) => sum + distance(a, b), 0));
        const closest = all.filter((_, k) => far[k] === Math.min(...far));
        asked++;
        if (closest.includes(ko)) guessed += 1 / closest.length;
      }
    }
    assert.ok(guessed / asked < 0.3, `${Math.round((100 * guessed) / asked)}% without listening`);
  });

  for (const l of LESSONS)
    test(`${lang}: lesson ${l.id} asks nothing it has just shown, and brings earlier letters back`, () => {
      const WORD = ['meet', 'meetLink', 'pick', 'link', 'build', 'read'];
      for (let i = 0; i < 20; i++) {
        const plan = lessonPlan(l, course);
        assert.deepEqual(JSON.parse(JSON.stringify(plan)), plan, 'can be saved');
        assert.ok(plan.length >= 12 && plan.length <= 31, `${plan.length} steps`);
        for (const step of plan) assert.ok(stillValid(step, WORDS), step.join(' '));
        plan.forEach(([kind, w], k) => {
          const before = plan[k - 1];
          if (before && WORD.includes(kind) && WORD.includes(before[0])) assert.notEqual(before[1], w, `${before} then ${kind}`);
        });
        for (const f of l.fresh) assert.ok(plan.some(([k, w]) => k === 'pick' && letters(w).includes(f)), f);
        const old = oldWords(l, course), seen = old.flatMap((w) => [...w].flatMap((s) => split(s).map((j, k) => (k === 2 ? '_' + j : j))));
        for (const j of comingBack(l, LESSONS)) assert.ok(seen.includes(j), `${j} comes back (${old})`);
        for (const w of old) assert.ok(WORDS[w].lesson < l.id && !WORDS[w].said, w);
        assert.ok(l.id === 1 || old.length >= 3);
      }
    });

  test(`${lang}: a round about mixed-up sounds always offers the very sound it is mixed up with`, () => {
    for (const pair of ['ㅓ/ㅗ', 'ㅜ/ㅡ', 'ㄱ/ㅋ', 'ㄲ/ㅋ', 'ㅂ/ㅍ', '_ㄱ/_ㅂ', '_ㅁ/_ㅇ', 'ㅏ/ㅓ'])
      for (const reached of [1, last]) {
        const plan = mixUpPlan([pair], course, reached, 10).filter(([kind]) => kind !== 'build');
        assert.ok(plan.length >= 6, `${pair} after ${reached}: ${plan.length}`);
        for (const step of plan) {
          assert.ok(stillValid(step, WORDS), step.join(' '));
          const [kind, x, y] = step;
          const [word, options] = kind === 'compare' ? [y, x] : [x, choicesFor(x, knownAt(y), bottomsAt(y), undefined, step[3])];
          assert.ok(options.some((o) => mixUps(word, o).join() === pair), `${pair}: ${word} in ${options}`);
        }
      }
    assert.equal(mixUpPlan(['ㅓ/ㅗ', '_ㄱ/_ㅂ', 'ㄱ/ㅋ'], course, last, 10).length, 10);
    assert.deepEqual(mixUpPlan([], course, last, 10), []);
    assert.equal(mixUpPlan(['_ㅁ/_ㅅ'], course, last, 10).length, 10); // a pair with a single set
  });

  test(`${lang}: whatever a lesson teaches returns within three lessons`, () => {
    for (const l of LESSONS.slice(0, -1)) for (const j of [...l.fresh, ...[...l.bottom].map((c) => '_' + c)])
      assert.equal(LESSONS.filter((x) => comingBack(x, LESSONS).includes(j)).length, 1, j);
    assert.deepEqual(againPlan([['pick', '나', 1]], 1), [['build', '나', 1]]);
    assert.ok(!stillValid(['compare', ['나', '없는말'], '나'], WORDS));
  });

  test(`${lang}: the Korean voice starts the second word of every spoken pair higher`, () => {
    const pairs = pitchPairs(CONTRASTS);
    assert.ok(pairs.length >= 6, `${pairs.length}`);
    for (const { words: [low, high], by } of pairs) assert.ok(PITCH[high][by][0][0][1] - PITCH[low][by][0][0][1] >= 1.5, `${low} ${high}`);
  });

  test(`${lang}: the reading-speed exercise offers known words, and other ones the next time`, () => {
    const start = pickList(WORDS, []);
    assert.ok(start.length === 10 && start.every((w) => WORDS[w].lesson <= 3), start.join(' '));
    const done = [1, 2, 3], one = pickList(WORDS, done), two = pickList(WORDS, done, one);
    assert.equal(new Set([...one, ...two]).size, 20);
    for (const w of [...one, ...two]) assert.ok(done.includes(WORDS[w].lesson) && !WORDS[w].said, w);
  });

  test(`${lang}: every keyboard step has words to type`, () => {
    LEVELS.forEach((_, i) => assert.ok(wordsAt(i, WORDS).length >= 10, `step ${i}: ${wordsAt(i, WORDS).length}`));
    assert.equal(T.keyboard.levels.length, LEVELS.length);
  });

  test(`${lang}: the chart shows all 40 letters once, each with a hint`, () => {
    const all = CHART.flatMap((r) => [...r.letters]);
    assert.deepEqual([...all].sort(), [...ONSETS, ...VOWELS].sort());
    for (const j of all) assert.ok(LETTERS[j], j);
  });

  test(`${lang}: the principles page covers every consonant once and only uses real letters`, () => {
    assert.deepEqual(FAMILIES.flatMap((r) => [...r.letters]).sort(), [...ONSETS].sort());
    for (const j of VOWEL_ROWS.flatMap((r) => [...r.letters])) assert.ok(VOWELS.includes(j));
    for (const g of GUESSES) assert.ok(g.options.includes(g.answer) && (!g.hear || RECORDINGS[g.hear]));
  });

  test(`${lang}: the block lab hides enough recorded words to be worth exploring`, () => {
    const words = [...LAB.onsets].flatMap((o) => [...LAB.vowels].flatMap((v) => ['', ...LAB.codas].map((c) => join(o, v, c)))).filter((s) => WORDS[s]);
    assert.ok(words.length >= 10, words.join(' '));
  });

  test(`${lang}: letters we call identical really are treated as identical by the quizzes`, () => {
    for (const { bottom, words } of SAME_SOUND) {
      const spell = (j) => (bottom ? join('ㅇ', 'ㅗ', j) : join('ㅇ', j));
      assert.equal(new Set(Object.keys(words).map((j) => soundKey(spell(j)))).size, 1, Object.keys(words).join(''));
    }
    for (const { words } of STILL_DIFFERENT) {
      const row = Object.keys(words), spell = (j) => (VOWELS.includes(j) ? join('ㅇ', j) : join(j, 'ㅗ'));
      assert.equal(new Set(row.map((j) => soundKey(spell(j)))).size, row.length, row.join(''));
    }
  });

  test(`${lang}: every letter in a sound group has recorded examples that contain it in the right place`, () => {
    for (const { bottom, words } of [...SAME_SOUND, ...STILL_DIFFERENT])
      for (const [j, list] of Object.entries(words)) {
        assert.ok(list.length, j);
        for (const w of list) {
          assert.ok(RECORDINGS[w]?.length, `${w} has a recording`);
          const parts = [...w].map(split);
          assert.ok(parts.some(([o, v, c]) => (bottom ? c === j : o === j || v === j)), `${w} shows ${j}`);
        }
      }
    const bottoms = SAME_SOUND.filter((g) => g.bottom).flatMap((g) => Object.keys(g.words));
    assert.deepEqual([...bottoms].sort(), [...'ㄱㄲㄷㅂㅅㅆㅈㅊㅋㅌㅍㅎ'].sort(), 'every bottom letter except the ones that keep their sound');
  });

  test(`${lang}: every letter in the chart can be heard`, () => {
    for (const j of CHART.flatMap((r) => [...r.letters])) assert.ok(wordsWith(j).some((w) => RECORDINGS[w.ko]?.length), j);
  });

  test(`${lang}: listening-only words are recorded and never reach a quiz`, () => {
    for (const [w] of LISTEN_WORDS) {
      assert.ok(RECORDINGS[w]?.length, w);
      assert.equal(WORDS[w].lesson, Infinity, w);
    }
  });

  test(`${lang}: extra words are recorded, readable, quizzable and spelled as they sound`, () => {
    const list = EXTRA_WORDS.map(([w]) => w);
    assert.equal(new Set(list).size, list.length, 'no duplicates');
    for (const w of list) {
      const { lesson } = WORDS[w];
      assert.ok(RECORDINGS[w]?.length, `${w} has a recording`);
      assert.ok(letters(w).every((j) => knownAt(last).has(j)), w);
      assert.ok(nearMisses(w, knownAt(lesson), bottomsAt(lesson)).length >= 2, `${w} has wrong answers`);
      const parts = [...w].map(split);
      parts.slice(0, -1).forEach(([, , coda], i) => {
        const onset = parts[i + 1][0];
        if (!coda) return;
        assert.ok('ㄴㅁㅇㄹ'.includes(coda), `${w}: a caught stop inside a word changes sound`);
        if (coda !== 'ㅇ') assert.ok(!'ㅇㅎ'.includes(onset), `${w}: ${coda} would carry over`);
        assert.ok(!['ㄴㄹ', 'ㄹㄴ', 'ㅁㄹ', 'ㅇㄹ'].includes(coda + onset), `${w}: ${coda}${onset} changes sound`);
      });
    }
  });

  test(`${lang}: English sounds that share a letter have recorded borrowed words using that letter`, () => {
    for (const { letter, words } of SHARED_LETTER)
      for (const w of Object.values(words).flat()) {
        assert.ok(RECORDINGS[w]?.length, `${w} has a recording`);
        if (!letter) continue; // a remark about borrowed words in general
        assert.ok(WORDS[w].loan, `${w} is a borrowed word`);
        assert.ok(letters(w).includes(letter), `${w} shows ${letter}`);
      }
    for (const j of Object.keys(LOAN_HINTS)) assert.ok(SHARED_LETTER.some((g) => g.letter === j), j);
  });

  test(`${lang}: bottom letters slide into an empty seat, and only there`, () => {
    for (const [w, said] of [['음악', '으막'], ['일요일', '이료일'], ['한국어', '한구거'], ['할아버지', '하라버지'], ['중국어', '중구거'], ['안녕', '안녕'], ['강아지', '강아지']])
      assert.equal(linked(w), said);
    for (const { ko, said } of LESSONS.find((l) => l.linking).words) {
      assert.ok(slides(ko).length, ko);
      assert.equal(new Set([said, linked(ko, { drop: true }), linked(ko, { keep: true })].map(soundKey)).size, 3, `${ko} has three different answers`);
    }
  });

  test(`${lang}: neighbouring consonants change each other by rule, and a lesson shows every rule before it asks`, () => {
    const spoken = { 국민: '궁민', 끝나다: '끈나다', 감사합니다: '감사함니다', 박물관: '방물관', 핀란드: '필란드', 칼날: '칼랄', 대통령: '대통녕', 정리하다: '정니하다', 북한: '부칸', 못하다: '모타다', 입학: '이팍', 학교: '학꾜', 옥수수: '옥쑤수', 받다: '받따', 안녕: '안녕', 한국: '한국' };
    for (const [w, said] of Object.entries(spoken)) assert.equal(changed(w).said, said);
    for (const l of LESSONS.filter((x) => x.changes)) {
      for (const { ko, said, wrongs } of l.words) {
        assert.equal(changes(ko).length, 1, `${ko}: one thing at a time`);
        assert.equal(new Set([said, ...wrongs].map(soundKey)).size, 3, `${ko}: ${said} ${wrongs}`);
      }
      const shown = lessonPlan(l, course).filter((x) => x[0] === 'meetLink').map((x) => changes(x[1])[0]);
      const all = l.words.map((w) => changes(w.ko)[0]);
      if (all.every((x) => x.rule === 'tight')) { // one rule for five letters: three of them are enough to see it
        assert.equal(new Set(shown.map((x) => x.to)).size, 3);
        continue;
      }
      for (const part of ['rule', ...(new Set(all.map((x) => x.rule)).size > 1 ? [] : ['to'])]) assert.deepEqual(new Set(shown.map((x) => x[part])), new Set(all.map((x) => x[part])));
    }
  });

  test(`${lang}: words said differently from their spelling only appear where that is taught`, () => {
    for (const w of Object.values(WORDS)) if (w.lesson !== Infinity) assert.equal(slides(w.ko).length > 0 || [...w.ko].some((s) => CLUSTERS[split(s)[2]]) || (changes(w.ko).length > 0 && !w.loan), !!w.said, w.ko) // 멕시코: Koreans differ on borrowed words;
  });

  test(`${lang}: contrast sets differ in one letter with a cue, and one speaker recorded the whole set`, () => {
    for (const set of Object.values(CONTRASTS).flat()) {
      assert.ok(sharedVoices(set).length, `${set} share a speaker`);
      for (const a of set) {
        assert.ok(WORDS[a], a);
        for (const b of set) if (a !== b) {
          assert.equal(distance(a, b), 1, `${a}/${b}`);
          assert.ok(cueFor(firstDifference(a, b), CUES), `${a}/${b} has a cue`);
        }
      }
    }
  });

  test(`${lang}: unclear recordings stay out of the contrast sets and still have wrong answers left`, () => {
    for (const w of UNCLEAR_START) {
      assert.ok(WORDS[w], w);
      assert.ok(!Object.values(CONTRASTS).flat(2).includes(w), w);
      const left = nearMisses(w, knownAt(WORDS[w].lesson), bottomsAt(WORDS[w].lesson))
        .filter((x) => split(x[0])[0] === split(w[0])[0] || !samePlace({ want: split(w[0])[0], got: split(x[0])[0] }));
      assert.ok(left.length >= 2, `${w}: ${left}`);
    }
  });

  test(`${lang}: every sign can be read with letters from the lessons, and each answer is unique`, () => {
    const known = knownAt(last), bottoms = bottomsAt(last);
    for (const s of SCENES) {
      assert.ok(FACES[s.face], s.name);
      assert.equal(new Set(s.items.map(([, en]) => en)).size, s.items.length, s.name);
      for (const [ko] of s.items)
        for (const b of ko.replace(/ /g, '')) {
          const [o, v, c] = split(b);
          assert.ok(known.has(o) && known.has(v) && (!c || bottoms.has(c)), `${ko}: ${b}`);
        }
    }
    for (const l of LOOKS) assert.ok(letters(l.sample).includes(l.letter), l.letter);
  });

  test(`${lang}: whole lines hold only what was taught, and each question has one answer`, () => {
    const known = knownAt(last), bottoms = bottomsAt(last);
    assert.equal(LINES.length, 10);
    for (const [where, line, question, answers, means, parts, note = ''] of LINES) {
      assert.ok(where && question && means, line);
      assert.equal(new Set(answers).size, 3, line);
      for (const b of line.match(/[가-힣]/g)) {
        const [o, v, c] = split(b);
        const told = c === 'ㅆ' && LINES.some(([, , , , , , n = '']) => n.includes('ㅆ')); // explained on the page itself
        assert.ok(known.has(o) && known.has(v) && (!c || bottoms.has(c) || told), `${line}: ${b}`);
      }
      assert.ok(parts.every(([ko, meaning]) => line.includes(ko) && meaning), `${line}: parts`);
      for (const w of note.match(/[가-힣]{2,}/g) ?? []) assert.ok(line.includes(w) || w === '임니다', `${line}: ${w}`);
    }
  });

  test(`${lang}: visitors are asked for the right thing in the right place`, () => {
    for (const x of [T.analytics.ask, T.analytics.on]) assert.match(x, /Google\s?(Analytics|アナリティクス)/);
    assert.ok(T.analytics.ask.length > 60);
    for (const x of Object.values(T.feedback)) assert.doesNotMatch(x, /Analytics|アナリティクス|cookie/i);
  });

  test(`${lang}: double bottoms: each quiz has three different answers, and the right one keeps the letter that is said`, () => {
    for (const { ko, said, wrongs } of LESSONS.find((l) => l.clusters).words) {
      assert.equal(new Set([said, ...wrongs].map(soundKey)).size, 3, ko);
      const at = [...ko].findIndex((s) => CLUSTERS[split(s)[2]]);
      if (split(ko[at + 1] ?? '가')[0] !== 'ㅇ') assert.equal(split(said[at])[2], CLUSTERS[split(ko[at])[2]].said, ko);
    }
    for (const { words } of DOUBLE_BOTTOMS)
      for (const [j, list] of Object.entries(words))
        for (const w of list) assert.ok(RECORDINGS[w]?.length && [...w].some((s) => split(s)[2] === j), `${w} shows ${j}`);
  });

  test(`${lang}: the lessons compare the hard vowels, and plain, puffed and tight consonants`, () => {
    const met = new Set(LESSONS.flatMap((l) => l.sets ?? []).flatMap((set) => set.flatMap((a) => set.filter((b) => b !== a).map((b) => {
      const { want, got, bottom } = firstDifference(a, b);
      return (bottom ? '_' : '') + want + got;
    }))));
    for (const pair of ['ㅓㅗ', 'ㅡㅜ', 'ㅂㅍ', 'ㄱㄲ', 'ㅋㄲ', 'ㅍㅃ', 'ㅌㄸ', '_ㄱㅂ', '_ㄱㅇ', '_ㅅㅁ']) assert.ok(met.has(pair), pair);
  });

  test(`${lang}: every practice kind has a name, and lesson sets use only letters already taught`, () => {
    for (const k of Object.keys(CONTRASTS)) assert.ok(T.practice.kinds[k], k);
    for (const l of LESSONS)
      for (const set of l.sets ?? []) {
        assert.ok(sharedVoices(set).length, `${set} share a speaker`);
        for (const w of set) {
          assert.ok(WORDS[w] && WORDS[w].lesson !== Infinity && !WORDS[w].said, `${w} can also come up in a review`);
          assert.ok(!UNCLEAR_START.has(w), w);
          for (const s of w) {
            const [o, v, c] = split(s);
            assert.ok(knownAt(l.id).has(o) && knownAt(l.id).has(v) && (!c || bottomsAt(l.id).has(c)), `lesson ${l.id}: ${w}`);
          }
          for (const x of set) if (x !== w) assert.ok(distance(w, x) === 1 && cueFor(firstDifference(w, x), CUES), `${w}/${x}`);
        }
      }
  });
}

test('abc: kana, bopomofo and letter names are written as in the official tables', () => {
  const said = (rows) => rows.map((row) => row.filter(Boolean).map((k) => kana(k).join('/')).join(' '));
  assert.deepEqual(said(KANA.plain), ['아 이 우 에 오', '가/카 기/키 구/쿠 게/케 고/코', '사 시 스 세 소', '다/타 지/치 쓰 데/테 도/토', '나 니 누 네 노', '하 히 후 헤 호', '마 미 무 메 모', '야 유 요', '라 리 루 레 로', '와 오']);
  assert.deepEqual(said(KANA.voiced), ['가 기 구 게 고', '자 지 즈 제 조', '다 지 즈 데 도', '바 비 부 베 보', '파 피 푸 페 포']);
  assert.deepEqual(said(KANA.small).slice(0, 3), ['갸/캬 규/큐 교/쿄', '샤 슈 쇼', '자/차 주/추 조/초']);
  for (const [pinyin, zhuyins] of Object.entries({ xiong: 'ㄒㄩㄥ', shi: 'ㄕ', ju: 'ㄐㄩ', lüe: 'ㄌㄩㄝ', yuan: 'ㄩㄢ', er: 'ㄦ', gui: 'ㄍㄨㄟ', ba: 'ㄅㄚ', yo: 'ㄧㄛ', dong: 'ㄉㄨㄥ' })) assert.equal(zhuyin(pinyin), zhuyins);
  assert.deepEqual([Object.keys(LETTER_NAMES).join(''), spelled('KTX')], ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', '케이티엑스']);
});

for (const list of [readings, traditional])
  test('abc: every syllable of Chinese is in the table, once', () => {
    const all = new Set([...list.values()].filter(syllable)), shown = [...bySound(all).values()].flat();
    assert.equal(shown.length, all.size);
    assert.equal(new Set(shown.map(zhuyin)).size, all.size);
  });

for (const [lang, [dir]] of Object.entries(EDITIONS))
  test(`${lang}: the page with the visitor's own alphabet has something to read, and only recorded words`, () => {
    const html = fs.readFileSync(new URL(`../${dir}abc/index.html`, import.meta.url), 'utf8');
    assert.ok(!/undefined|null|NaN/.test(html.match(/<main[\s\S]*<\/main>/)[0]));
    assert.equal(toRead(lang).length, 12);
    for (const [hangul] of toRead(lang)) assert.match(hangul, /^[가-힣]+$/);
    for (const [, w] of html.matchAll(/data-word="([^"]+)"/g)) assert.ok(RECORDINGS[w]?.length, w);
  });

test('words learned one day are ready from the next morning on, not only at the same hour', () => {
  const at = (day, hour, minute = 0) => new Date(2027, 2, day, hour, minute).getTime();
  assert.equal(endOfDay(at(5, 20)), at(6, 4));
  assert.equal(endOfDay(at(6, 1)), at(6, 4));
  grade('나', true, at(5, 20));
  const due = (now) => dueWords(now).includes('나');
  assert.deepEqual([due(at(5, 23)), due(at(6, 1)), due(at(6, 7))], [false, false, true]);
  grade('나', true, at(5, 21)); // again on the same day: nothing earned
  assert.equal(due(at(6, 7)), true);
  grade('나', true, at(6, 7)); // two boxes up: three days
  assert.deepEqual([due(at(8, 22)), due(at(9, 5))], [false, true]);
});

test('the reminder begins tomorrow, on the learner’s own clock, and ends by itself', () => {
  const start = firstTime('19:35', new Date(2026, 11, 31, 22, 10));
  assert.equal(start.getTime(), new Date(2027, 0, 1, 19, 35).getTime());
  const link = new URL(googleLink(start, 'a & b', 'x\nhttps://rsef.net/ja/')).searchParams;
  assert.deepEqual([link.get('dates'), link.get('recur'), link.get('text')], ['20270101T193500/20270101T194500', `RRULE:FREQ=DAILY;COUNT=${DAYS}`, 'a & b']);
  for (const [lang, { T }] of Object.entries(COURSES)) {
    const file = calendarFile(start, T.remind.event, `${T.remind.details}\nhttps://rsef.net/`, 'https://rsef.net/', new Date(0));
    for (const line of file.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, `${lang}: ${line}`);
    assert.ok(file.replaceAll('\r\n ', '').includes(`SUMMARY:${T.remind.event}`), lang);
    for (const x of ['BEGIN:VCALENDAR', 'DTSTAMP:19700101T000000Z', 'DTSTART:20270101T193500', 'DTEND:20270101T194500', 'END:VCALENDAR']) assert.ok(file.split('\r\n').includes(x), x);
  }
  assert.equal(fold('ㄱ'.repeat(60)).replaceAll('\r\n ', ''), 'ㄱ'.repeat(60));
});

test('a review asks a few words that hold as many letters as possible, and lets go of what they covered', () => {
  const due = ['나', '나나', '나이', '아이', '코', '우유', '의사'];
  const round = reviewRound(due, () => 2, 3);
  assert.equal(new Set(round).size, 3);
  assert.ok(round.includes('의사') && round.includes('코') && !round.includes('나나'), round.join());
  assert.deepEqual(reviewRound(due, () => 2, 99).sort(), [...due].sort()); // nothing lost, nothing twice
  assert.deepEqual(reviewRound([], () => 1, 12), []);
  assert.equal(reviewRound(['나', '너'], (w) => (w === '너' ? 1 : 3), 1)[0], '너'); // missed last goes first
  assert.deepEqual(doneWith(due, ['나이'], []), ['나', '나나', '아이']);
  assert.deepEqual(doneWith(due, ['나이', '나'], ['나']), []); // ㅏ was right once and wrong once
  assert.deepEqual(doneWith(['학교'], ['학', '교'], []), []); // the tight ㄲ of 학꾜 wasn't read
});

test('one review a day is asked for', () => {
  const at = (day, hour) => new Date(2027, 2, day, hour).getTime();
  assert.equal(reviewedToday(at(5, 9)), false);
  noteReview(at(5, 9));
  assert.deepEqual([reviewedToday(at(5, 23)), reviewedToday(at(6, 2)), reviewedToday(at(6, 8))], [true, true, false]);
});

for (const [lang, { LESSONS, WORDS }] of Object.entries(COURSES)) test(`${lang}: with one review a day the words don't pile up`, () => {
  const cards = new Map(), GAPS = [0, 1, 3, 7, 16, 35]; // as in js/store.js
  const grade2 = (w, day) => { const box = Math.min((cards.get(w)?.box ?? 0) + 1, 5); cards.set(w, { box, due: day + GAPS[box] }); };
  let last = 0;
  for (let day = 0; day < 60; day++) {
    const due = [...cards].filter(([, c]) => c.due <= day).map(([w]) => w), round = reviewRound(due, (w) => cards.get(w).box, 12);
    for (const w of [...round, ...doneWith(due, round, [])]) grade2(w, day);
    for (const { ko } of LESSONS[day]?.words ?? []) if (!cards.has(ko)) grade2(ko, day);
    last = due.length;
  }
  assert.ok(cards.size > 150 && last < 45, `${last} of ${cards.size}`);
});

test('the pages people pass on have a picture of their own, showing what the site itself writes', () => {
  const at = (file) => new URL(`../${file}`, import.meta.url), source = fs.readFileSync(at('tools/images.html'), 'utf8');
  for (const lang of Object.keys(COURSES)) for (const page of ['name', 'abc', 'compare']) {
    const html = fs.readFileSync(at(`${EDITIONS[lang][0]}${page}/index.html`), 'utf8');
    assert.ok(html.includes(`<meta property="og:image" content="https://rsef.net/images/${page}-${lang}.png">`), `${lang} ${page}`);
    const png = fs.readFileSync(at(`images/${page}-${lang}.png`));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  }
  const name = Object.fromEntries([...source.match(/name: (.*)/)[1].matchAll(/(\w\w): \['(.*?)', '(.*?)'\]/g)].map(([, lang, from, to]) => [lang, [from, to]]));
  const write = { en: (n) => english(n, ENGLISH)[0], es: spanish, ja: japanese, zh: (n) => chinese(n, readings).text, tw: (n) => chinese(n, traditional).text };
  assert.equal(Object.keys(name).length, 5);
  for (const [lang, [from, to]] of Object.entries(name)) assert.equal([write[lang](from)].flat()[0], to);
});

test('the clip marker finds the expressions as captions write them', () => {
  const { EXPRESSIONS, search, typed } = globalThis.rsefClips;
  const named = (text) => EXPRESSIONS.filter(({ find }) => search([{ time: 0, text }], find).length).map(({ name }) => name);
  assert.deepEqual(named('이거 얼마에요?'), ['이거', '얼마예요?']);
  assert.deepEqual(named('저는 학생이에요'), ['저는 ~예요', '~이에요/예요']);
  assert.deepEqual(named('커피 한 잔 주세요'), ['~ 주세요']);
  assert.deepEqual(named('화장실이 어디 있어요'), ['있어요', '어디예요?']);
  assert.deepEqual(named('어제 밥을 먹었어요'), ['~았/었어요']);
  assert.deepEqual(named('내일 갈 거예요'), ['~(으)ㄹ 거예요']);
  assert.deepEqual(named('저도 가고싶어요'), ['~고 싶어요']);
  assert.deepEqual(named('오늘은 안 가요'), ['가요', '안 ~']);
  assert.deepEqual(named('동안 미안해요 아니에요'), []);
  assert.deepEqual(named('안녕하세요'), ['안녕하세요']); // not 안 ~
  assert.deepEqual(named('그건 안돼요'), ['안 ~']);
  const rows = [{ time: 1, text: '이거 얼마' }, { time: 3, text: '예요 네' }, { time: 5, text: '천 원' }];
  assert.deepEqual(search(rows, typed('얼마예요')).map(({ time }) => time), [1]); // cut in two by the line break
  assert.equal(typed('  '), null);
  assert.ok(typed('a.b(').test('A. b('));
});

test('while someone watches, the clip marker notes places with only the words around the expression', () => {
  const { spots } = globalThis.rsefClips;
  const rows = ['정말 맛있는 커피 한 잔 주세요', '커피 주세요', '물 주세요', '여기 앉아 주세요 여러분', '안녕하세요'].map((text, i) => ({ time: i * 4, text }));
  assert.deepEqual(spots(rows).map(({ time, use, text }) => [time, use, text]),
    [[4, '~ 주세요', '커피 주세요'], [8, '~ 주세요', '물 주세요'], [12, '~ 주세요', '여기 앉아 주세요 여러분'], [16, '안녕하세요', '안녕하세요']]);
  assert.equal(spots([{ time: 1, text: '이거 얼마' }, { time: 3, text: '예요 네' }]).find(({ use }) => use === '얼마예요?').text, '이거 얼마예요 네'.replace('얼마예', '얼마 예'));
  const long = `${'가나다 라마바 '.repeat(20)}물 좀 주세요 ${'사아자 차카타 '.repeat(20)}`.trim(), [{ text }] = spots([{ time: 0, text: long }]);
  assert.ok(text.includes('물 좀 주세요') && text.length <= 50 && ` ${long} `.includes(` ${text} `), text);
});

test('the clip marker reads addresses and times, and keeps unfinished clips out', () => {
  const { videoId, seconds, stamp, problem } = globalThis.rsefClips;
  assert.equal(videoId('https://www.youtube.com/watch?t=3&v=jNQXAC9IVRw'), 'jNQXAC9IVRw');
  assert.equal(videoId('https://www.youtube.com/shorts/jNQXAC9IVRw'), 'jNQXAC9IVRw');
  assert.equal(videoId('https://www.youtube.com/results?search_query=a'), null);
  assert.deepEqual(['0:07', '1:02:03', '7초', '1:75'].map(seconds), [7, 3723, null, null]);
  assert.equal(stamp(63.25), '1:03.3');
  const clip = { start: 1, end: 3, say: '안녕하세요' };
  assert.equal(problem(clip), null);
  for (const wrong of [{ start: undefined }, { end: undefined }, { end: .5 }, { end: 1.2 }, { end: 20 }, { say: 'hello' }]) assert.ok(problem({ ...clip, ...wrong }));
});
