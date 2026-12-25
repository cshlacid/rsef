// Personal names in Hangul. Spanish, Japanese and Chinese names follow the official rules for foreign words
// (외래어 표기법, https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0003). English spelling doesn't tell
// the sound, so English names come from a list (js/names.en.js).
import { join, split } from './hangul.js';

/** Blocks under construction. */
function writer() {
  const blocks = [];
  return {
    blocks,
    add: (onset, vowel) => blocks.push([onset, vowel, '']),
    /** A consonant at the bottom of the last block or, where that isn't possible, a block of its own. */
    close(bottom, onset = bottom) {
      const last = blocks.at(-1);
      if (last && !last[2]) last[2] = bottom;
      else blocks.push(onset === 'ㅇ' || onset === 'ㄴ' ? ['ㅇ', 'ㅡ', bottom] : [onset, 'ㅡ', '']);
    },
    text: () => blocks.map((b) => join(...b)).join(''),
  };
}
const plain = (text, keep = '') => [...text.normalize('NFC')].map((c) => (keep.includes(c) ? c : c.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))).join('');

// ---------- Spanish ----------
const GLIDE = {
  '': { a: 'ㅏ', e: 'ㅔ', i: 'ㅣ', o: 'ㅗ', u: 'ㅜ' }, y: { a: 'ㅑ', e: 'ㅖ', i: 'ㅣ', o: 'ㅛ', u: 'ㅠ' }, w: { a: 'ㅘ', e: 'ㅞ', i: 'ㅟ', o: 'ㅝ', u: 'ㅜ' },
};
const ES = { b: 'ㅂ', d: 'ㄷ', f: 'ㅍ', g: 'ㄱ', k: 'ㅋ', r: 'ㄹ', s: 'ㅅ', t: 'ㅌ', v: 'ㅂ', z: 'ㅅ' };
/** The x of these is said like a j. */
const ES_KNOWN = { ximena: '히메나', xavier: '하비에르' };

export function spanish(name) {
  const low = plain(name.toLowerCase(), 'ñ');
  if (!/^[a-zñ]+$/.test(low)) return null;
  if (ES_KNOWN[low]) return ES_KNOWN[low];
  // One sign per sound: C is ch, S is sh, L is ll. An h that is left is silent.
  const s = low.replace(/ch/g, 'C').replace(/sh/g, 'S').replace(/ph/g, 'f').replace(/h/g, '').replace(/ck/g, 'c')
    .replace(/lly$/, 'li').replace(/ll(?=[aeiou])/g, 'L').replace(/([a-zñ])\1+/g, (m, c) => (c === 'c' ? 'cc' : 'aeiou'.includes(c) ? m : c));
  const w = writer();
  let onset = 'ㅇ', glide = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i], next = s[i + 1] ?? '', vowel = /^([aeiou]|[yw](?![aeiou]))/.test(s.slice(i + 1)), soft = /[ei]/.test(next);
    const start = (o, g = '') => { onset = o; glide = g; };
    const isVowel = 'aeiou'.includes(c) || ('yw'.includes(c) && !vowel);
    if (isVowel) {
      w.add(onset, GLIDE[glide][c === 'y' ? 'i' : c === 'w' ? 'u' : c]);
      start('ㅇ');
    } else if (c === 'y' || c === 'w') start('ㅇ', c);
    else if ('qg'.includes(c) && next === 'u' && /[eia]/.test(s[i + 2] ?? '') && !/ü/.test(name.toLowerCase().normalize('NFC'))) {
      start(c === 'q' ? 'ㅋ' : 'ㄱ', s[i + 2] === 'a' ? 'w' : '');
      i++; // the u is silent, or part of 과/콰
    } else if (c === 'q') vowel ? start('ㅋ') : w.add('ㅋ', 'ㅡ');
    else if (c === 'c') {
      if (vowel) start(soft ? 'ㅅ' : 'ㅋ');
      else if (/[lr]/.test(next)) w.add('ㅋ', 'ㅡ');
      else w.close('ㄱ', 'ㅋ');
    } else if (c === 'p') {
      if (vowel) start('ㅍ');
      else if (/[lr]/.test(next)) w.add('ㅍ', 'ㅡ');
      else w.close('ㅂ', 'ㅍ');
    } else if (c === 'l') {
      if (!vowel || (w.blocks.length && !w.blocks.at(-1)[2])) w.close('ㄹ');
      if (vowel) start('ㄹ');
    } else if (c === 'm') vowel ? start('ㅁ') : w.close('ㅁ');
    else if (c === 'n') vowel ? start('ㄴ') : w.close(/[gqk]/.test(next) || (next === 'c' && !/[ei]/.test(s[i + 2] ?? '')) ? 'ㅇ' : 'ㄴ');
    else if (c === 'ñ') vowel ? start('ㄴ', 'y') : w.close('ㄴ');
    else if (c === 'L') start('ㅇ', 'y');
    else if (c === 'C') vowel ? start('ㅊ') : w.add('ㅊ', 'ㅣ');
    else if (c === 'S') vowel ? start('ㅅ', 'y') : w.add('ㅅ', 'ㅣ');
    else if (c === 'j') vowel && start('ㅎ');
    else if (c === 'x') {
      if (i) w.close('ㄱ', 'ㅋ');
      if (vowel) start('ㅅ');
      else w.add('ㅅ', 'ㅡ');
    } else if (c === 'g' && soft) start('ㅎ');
    else vowel ? start(ES[c]) : w.add(ES[c], 'ㅡ');
  }
  return w.text();
}

// ---------- Japanese ----------
const KANA = Object.fromEntries(Object.entries({
  あいうえお: 'ㅇ', かきくけこ: 'ㅋ', がぎぐげご: 'ㄱ', さしすせそ: 'ㅅ', ざじずぜぞ: 'ㅈ', だぢづでど: 'ㄷ', なにぬねの: 'ㄴ',
  はひふへほ: 'ㅎ', ばびぶべぼ: 'ㅂ', ぱぴぷぺぽ: 'ㅍ', まみむめも: 'ㅁ', らりるれろ: 'ㄹ', たちつてと: 'ㅌ',
}).flatMap(([row, onset]) => [...row].map((k, i) => [k, [onset, 'ㅏㅣㅜㅔㅗ'[i]]])));
Object.assign(KANA, {
  す: ['ㅅ', 'ㅡ'], ず: ['ㅈ', 'ㅡ'], ぢ: ['ㅈ', 'ㅣ'], づ: ['ㅈ', 'ㅡ'], ち: ['ㅊ', 'ㅣ'], つ: ['ㅆ', 'ㅡ'], ゔ: ['ㅂ', 'ㅜ'],
  や: ['ㅇ', 'ㅑ'], ゆ: ['ㅇ', 'ㅠ'], よ: ['ㅇ', 'ㅛ'], わ: ['ㅇ', 'ㅘ'], ゐ: ['ㅇ', 'ㅣ'], ゑ: ['ㅇ', 'ㅔ'], を: ['ㅇ', 'ㅗ'],
});
const AT_START = { ㅋ: 'ㄱ', ㅌ: 'ㄷ', ㅊ: 'ㅈ' };
/** う and お that belong to the next part of the name (井上, 山ノ内, 松浦, 広岡), not to a long vowel. */
const PARTS = /のうえ|のうち|つうら|[ろのもそ]おか/g;

export function japanese(name) {
  const s = name.normalize('NFKC').replace(/[ァ-ヴ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[ー゛・]/g, '');
  if (!/^[ぁ-ゔ]+$/.test(s)) return null;
  const apart = new Set([...s.matchAll(PARTS)].map((m) => m.index + 1));
  const w = writer();
  let long = false; // the last kana only made a vowel longer
  for (let i = 0; i < s.length; i++) {
    const c = s[i], small = s[i + 1] ?? '', last = w.blocks.at(-1);
    if (c === 'っ') { if (last && i < s.length - 1) w.close('ㅅ', 'ㅅ'); continue; }
    if (c === 'ん') { w.close('ㄴ'); long = false; continue; }
    if (!KANA[c]) return null; // a small letter with nothing before it
    if (last && !last[2] && !long && !apart.has(i)) {
      const v = last[1];
      // いい is one long sound at the start of a name (飯田), but 石井 and 藤井 end in 井.
      if ((c === 'う' && 'ㅗㅛㅜㅠ'.includes(v)) || (c === 'お' && 'ㅗㅛ'.includes(v)) || (c === 'あ' && 'ㅏㅑ'.includes(v)) || (c === 'え' && v === 'ㅔ')
        || (c === 'い' && v === 'ㅣ' && i === 1 && s.length > 2)) { long = true; continue; }
    }
    long = false;
    let [onset, vowel] = KANA[c];
    const at = 'ゃゅょ'.indexOf(small), extra = 'ぁぃぅぇぉ'.indexOf(small);
    if (small && at >= 0) {
      vowel = ('ㅈㅊ'.includes(onset) ? 'ㅏㅜㅗ' : 'ㅑㅠㅛ')[at];
      i++;
    } else if (small && extra >= 0) { // sounds borrowed from other languages: ファ, ティ, シェ, ウィ
      if (c === 'ふ') onset = 'ㅍ';
      vowel = c === 'う' ? ['ㅘ', 'ㅟ', 'ㅜ', 'ㅞ', 'ㅝ'][extra] : c === 'し' && small === 'ぇ' ? 'ㅖ' : 'ㅏㅣㅜㅔㅗ'[extra];
      i++;
    }
    w.add(w.blocks.length ? onset : AT_START[onset] ?? onset, vowel);
  }
  return w.text() || null;
}

// ---------- Chinese ----------
const INITIALS = { b: 'ㅂ', p: 'ㅍ', m: 'ㅁ', f: 'ㅍ', d: 'ㄷ', t: 'ㅌ', n: 'ㄴ', l: 'ㄹ', g: 'ㄱ', k: 'ㅋ', h: 'ㅎ', j: 'ㅈ', q: 'ㅊ', x: 'ㅅ', zh: 'ㅈ', ch: 'ㅊ', sh: 'ㅅ', r: 'ㄹ', z: 'ㅉ', c: 'ㅊ', s: 'ㅆ' };
const ALONE = {
  a: '아', o: '오', e: '어', ai: '아이', ei: '에이', ao: '아오', ou: '어우', an: '안', en: '언', ang: '앙', eng: '엉', er: '얼',
  yi: '이', wu: '우', yu: '위', ya: '야', yo: '요', ye: '예', yai: '야이', yao: '야오', you: '유', yan: '옌', yin: '인', yang: '양', ying: '잉',
  wa: '와', wo: '워', wai: '와이', wei: '웨이', wan: '완', wen: '원', wang: '왕', weng: '웡', yue: '웨', yuan: '위안', yun: '윈', yong: '융',
};
const FINALS = {
  a: '아', o: '오', e: '어', ai: '아이', ei: '에이', ao: '아오', ou: '어우', an: '안', en: '언', ang: '앙', eng: '엉', i: '이', u: '우', ü: '위',
  ia: '야', ie: '예', iao: '야오', iu: '유', ian: '옌', in: '인', iang: '양', ing: '잉', ua: '와', uo: '워', uai: '와이', ui: '우이', uan: '완', un: '운', uang: '왕', ong: '웅',
  üe: '웨', üan: '위안', ün: '윈', iong: '융',
};
const BUZZ = /^(zhi|chi|shi|ri|zi|ci|si)$/; // here the i is ㅡ
const NO_Y = { ㅑ: 'ㅏ', ㅖ: 'ㅔ', ㅛ: 'ㅗ', ㅠ: 'ㅜ' };

/** One syllable of pinyin, or null. */
export function syllable(p) {
  if (ALONE[p]) return ALONE[p];
  const [, initial, rest] = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])(.+)$/.exec(p) ?? [];
  const final = initial && FINALS['jqx'.includes(initial) ? rest.replace(/^u/, 'ü') : rest.replace(/^ue$/, 'üe')];
  if (!final) return null;
  const onset = INITIALS[initial], [first, ...others] = final;
  if (BUZZ.test(p)) return join(onset, 'ㅡ');
  const [, vowel, bottom] = split(first);
  return join(onset, 'ㅈㅉㅊ'.includes(onset) ? NO_Y[vowel] ?? vowel : vowel, bottom) + others.join('');
}

/** xiaoming → [xiao, ming]. A syllable that begins with a, o or e needs an apostrophe before it: xi'an. */
function syllables(p, first = true) {
  if (!p) return [];
  for (let n = Math.min(6, p.length); n; n--) {
    const one = p.slice(0, n);
    if ((!first && /^[aoe]/.test(one)) || !syllable(one)) continue;
    const others = syllables(p.slice(n), false);
    if (others) return [one, ...others];
  }
  return null;
}

/** Surnames that are read differently from the everyday word. */
const SURNAMES = { 曾: 'zeng', 单: 'shan', 解: 'xie', 仇: 'qiu', 区: 'ou', 查: 'zha', 盖: 'ge', 朴: 'piao', 乐: 'yue', 尉迟: 'yu chi', 万俟: 'mo qi', 长孙: 'zhang sun', 缪: 'miao', 折: 'she', 员: 'yun', 种: 'chong', 覃: 'qin', 令狐: 'ling hu', 宁: 'ning', 召: 'shao', 洗: 'xian', 冼: 'xian', 黑: 'he', 逄: 'pang', 都: 'du',
  單: 'shan', 區: 'ou', 蓋: 'ge', 樂: 'yue', 尉遲: 'yu chi', 萬俟: 'mo qi', 長孫: 'zhang sun', 繆: 'miao', 員: 'yun', 種: 'chong', 寧: 'ning', 甯: 'ning' };

/** { text, reading } from characters or pinyin. `readings` comes from js/pinyin.js or js/pinyin.tw.js. Family and given name are written together. */
export function chinese(name, readings) {
  const s = name.normalize('NFKC').trim();
  let parts;
  if (/^[\p{Script=Han}\s·]+$/u.test(s)) {
    const han = s.replace(/[\s·]/g, ''), known = Object.keys(SURNAMES).filter((x) => han.startsWith(x)).sort((a, b) => b.length - a.length)[0] ?? '';
    parts = [...(known ? SURNAMES[known].split(' ') : []), ...[...han.slice(known.length)].map((c) => readings.get(c))];
  } else {
    const low = plain(s.toLowerCase().replace(/v|u:/g, 'ü'), 'üǖǘǚǜ').replace(/[ǖǘǚǜ]/g, 'ü').replace(/[1-5]/g, '');
    if (!/^[a-zü'’\s-]+$/.test(low)) return null;
    parts = low.split(/['’\s-]+/).filter(Boolean).map((p) => syllables(p));
    parts = parts.includes(null) ? [null] : parts.flat();
  }
  if (!parts.length || parts.some((p) => !p || !syllable(p))) return null;
  return { text: parts.map(syllable).join(''), reading: parts.join(' ') };
}
export const readingsFrom = (text) => new Map(text.split(' ').flatMap((g) => {
  const [, p, chars] = /^([a-zêü]+)(.+)$/u.exec(g);
  return [...chars].map((c) => [c, p]);
}));

// ---------- English ----------
export function english(name, { NAMES, SPANISH }) {
  const key = plain(name.toLowerCase()).replace(/['’.]/g, '');
  english.list ??= listFrom(NAMES);
  return english.list.get(key) ?? (SPANISH.includes(key) ? [spanish(key.replace(/^(mu|nu|pe)n/, '$1ñ'))] : null);
}
/** 'michael 마이클' or, with another common spelling, 'matthew 매슈/매튜' */
export const listFrom = (text) => new Map(text.trim().split(/\s*[,\n]\s*/).filter(Boolean).map((x) => {
  const [names, hangul] = x.split(' ');
  return [names, hangul.split('/')];
}).flatMap(([names, hangul]) => names.split('=').map((n) => [n, hangul])));
