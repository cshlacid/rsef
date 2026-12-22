import { letters, linked, split } from './hangul.js';
import { EXTRA_WORDS, LISTEN_WORDS } from './words.en.js';

// The course for English speakers. Rules the tests enforce:
//  - a word only uses letters already taught, and has a real recording
//  - every new letter shows up in at least one word of its own lesson
// Look-alike letters (ㅏ/ㅓ, ㅗ/ㅜ) are deliberately taught in different lessons.
// `loan: true` marks words an English speaker can recognise once they are read aloud.

export const LETTERS = {
  ㅇ: 'Silent at the start of a block. It holds the place when a syllable begins with a vowel.',
  ㄴ: 'n. The shape is your tongue, tip raised behind the teeth.',
  ㅣ: 'ee, as in “see”.',
  ㅏ: 'a, as in “father”.',
  ㅗ: 'o with round lips. Like the start of “go”, but hold it still: no slide to “oo”.',
  ㅁ: 'm. A closed mouth, drawn as a box.',
  ㅅ: 's. Before ㅣ it softens to something like “sh”.',
  ㅂ: 'Between b and p, with only a light puff of air.',
  ㄱ: 'Between g and k. The shape is the back of the tongue lifting.',
  ㄷ: 'Between d and t. It is ㄴ with a line on top: same tongue position.',
  ㅜ: 'oo, as in “moon”. Lips round. The short stroke points down; in ㅗ it points up.',
  ㄹ: 'A quick tap, like the tt in American “water”. At the end of a block, closer to l.',
  ㅈ: 'Between j and ch.',
  ㅎ: 'h.',
  ㅓ: 'Near the u in “cut”, further back, with relaxed open lips. Not ㅗ: don’t round.',
  ㅡ: 'No English match. Say “oo”, then spread your lips flat without moving your tongue.',
  ㅋ: 'k with a strong puff. It is ㄱ plus one stroke.',
  ㅌ: 't with a strong puff. It is ㄷ plus one stroke.',
  ㅍ: 'p with a strong puff.',
  ㅊ: 'ch with a strong puff. It is ㅈ plus one stroke.',
  ㅑ: 'ya. ㅏ with a second short stroke.',
  ㅕ: 'yuh. ㅓ with a second short stroke.',
  ㅛ: 'yo. ㅗ with a second short stroke.',
  ㅠ: 'yoo. ㅜ with a second short stroke.',
  ㅐ: 'e, as in “bed”. Most speakers today say it the same way as ㅔ.',
  ㅔ: 'e, as in “bed”. Most speakers today say it the same way as ㅐ.',
  ㄲ: 'Tight k with no puff, like the k in “sky”.',
  ㄸ: 'Tight t with no puff, like the t in “sty”.',
  ㅃ: 'Tight p with no puff, like the p in “spy”.',
  ㅆ: 'Tight, sharp s.',
  ㅉ: 'Tight j with no puff.',
  ㅘ: 'wa. ㅗ + ㅏ, said in one go.',
  ㅝ: 'wuh. ㅜ + ㅓ.',
  ㅟ: 'wee. ㅜ + ㅣ.',
  ㅚ: 'we, as in “wet”. Usually sounds the same as ㅙ and ㅞ.',
  ㅙ: 'we, as in “wet”. Usually sounds the same as ㅚ and ㅞ.',
  ㅞ: 'we, as in “wet”. Usually sounds the same as ㅚ and ㅙ.',
  ㅢ: 'Start with flat-lipped ㅡ and glide quickly to ㅣ. Later in a word it is often just ㅣ.',
  ㅒ: 'ye, as in “yes”. Rare, and usually the same sound as ㅖ.',
  ㅖ: 'ye, as in “yes”. After most consonants it is just “e”.',
};

export const BOTTOM = {
  ㄴ: 'At the bottom: n. The tongue tip stays up.',
  ㅁ: 'At the bottom: m. The lips stay closed.',
  ㅇ: 'At the bottom: ng, as in “song”. The mouth stays open.',
  ㄹ: 'At the bottom: a light l, tongue tip up.',
  ㄱ: 'At the bottom: a k you stop but never release.',
  ㅂ: 'At the bottom: a p you stop but never release. The lips stay shut.',
  ㅅ: 'At the bottom: a t you stop but never release. Not an s.',
  ㅊ: 'At the bottom: the same caught t as ㅅ. Only the spelling differs.',
  ㄷ: 'At the bottom: a t you stop but never release.',
  ㅆ: 'At the bottom: the same caught t as ㅅ. Not an s.',
  ㅈ: 'At the bottom: the same caught t as ㅅ. Only the spelling differs.',
  ㅌ: 'At the bottom: the same caught t as ㅅ. Only the spelling differs.',
  ㄲ: 'At the bottom: the same caught k as ㄱ.',
  ㅋ: 'At the bottom: the same caught k as ㄱ.',
  ㅍ: 'At the bottom: the same caught p as ㅂ.',
  ㅎ: 'At the bottom: no sound of its own. It adds a puff to the next consonant, or goes silent before a vowel.',
};

export const LESSONS = [
  {
    title: 'Your first blocks', fresh: 'ㅇㄴㅣㅏㅗ',
    tip: 'Korean letters are packed into square blocks, one block per syllable. Tall vowels (ㅣ ㅏ) sit to the right. Flat vowels (ㅗ) sit underneath.',
    words: [['나', 'I, me'], ['오', 'five'], ['이', 'two; tooth'], ['오이', 'cucumber']],
  },
  {
    title: 'Lips and teeth', fresh: 'ㅁㅅㅂ',
    tip: 'Consonants are drawings of the mouth. ㅁ is closed lips. ㅂ is made with the same lips, so it looks related.',
    words: [['소', 'cow'], ['비', 'rain'], ['사', 'four'], ['이마', 'forehead'], ['나비', 'butterfly'], ['바나나', 'banana', true]],
  },
  {
    title: 'ㅜ, the one that points down', fresh: 'ㅜㄱㄷ',
    tip: 'ㄱ and ㄷ sound harder at the start of a word (nearer k, t) and softer between vowels (nearer g, d). The letter stays the same.',
    words: [['구', 'nine'], ['나무', 'tree'], ['바다', 'sea'], ['고기', 'meat'], ['모기', 'mosquito'], ['도시', 'city'], ['가수', 'singer'], ['수도', 'capital city']],
  },
  {
    title: 'Tap, j and h', fresh: 'ㄹㅈㅎ',
    tip: 'ㄹ is neither English r nor l. Let the tongue tap once and move on.',
    words: [['다리', 'leg; bridge'], ['하나', 'one'], ['바지', 'trousers'], ['모자', 'hat'], ['지구', 'the Earth'], ['우주', 'space'], ['하마', 'hippo'], ['라디오', 'radio', true]],
  },
  {
    title: 'Two vowels English lacks', fresh: 'ㅓㅡ',
    tip: 'ㅓ is the mirror image of ㅏ. ㅓ and ㅗ are easy to confuse by ear, so watch the lips: ㅗ is round, ㅓ is not.',
    words: [['너', 'you'], ['그', 'that; he'], ['저', 'I (polite)'], ['거미', 'spider'], ['머리', 'head; hair'], ['거리', 'street'], ['어머니', 'mother'], ['아버지', 'father'], ['러시아', 'Russia', true]],
  },
  {
    title: 'Add a stroke, add a puff', fresh: 'ㅋㅌㅍㅊ',
    tip: 'Don’t listen only for the puff of air. At the start of a word, the syllable after ㅋ ㅌ ㅍ ㅊ starts higher in pitch, and after ㄱ ㄷ ㅂ ㅈ it starts lower. Koreans rely on that pitch.',
    words: [['코', 'nose'], ['차', 'tea; car'], ['피', 'blood'], ['파리', 'a fly; Paris'], ['기차', 'train'], ['포도', 'grapes'], ['토마토', 'tomato', true], ['피자', 'pizza', true], ['치즈', 'cheese', true], ['포크', 'fork', true], ['쿠바', 'Cuba', true]],
  },
  {
    title: 'Double the stroke for y', fresh: 'ㅑㅕㅛㅠ',
    tip: 'One rule gives you four vowels. A second short stroke puts a y in front of the sound.',
    words: [['혀', 'tongue'], ['여우', 'fox'], ['야구', 'baseball'], ['우유', 'milk'], ['유리', 'glass'], ['여기', 'here'], ['여자', 'woman'], ['아니요', 'no']],
  },
  {
    title: 'Two letters, one sound', fresh: 'ㅐㅔ',
    tip: 'Don’t strain to hear a difference between ㅐ and ㅔ. Most Koreans don’t make one. You learn the spelling word by word.',
    words: [['새', 'bird'], ['배', 'pear; boat; belly'], ['해', 'sun'], ['노래', 'song'], ['고래', 'whale'], ['어제', 'yesterday'], ['제비', 'swallow (bird)'], ['캐나다', 'Canada', true], ['페루', 'Peru', true]],
  },
  {
    title: 'A letter underneath', fresh: '', bottom: 'ㄴㅁㅇ',
    tip: 'A consonant can sit at the bottom of a block and close the syllable. ㅇ is silent on top, but at the bottom it is “ng”.',
    words: [['산', 'mountain'], ['눈', 'eye; snow'], ['손', 'hand'], ['문', 'door'], ['밤', 'night; chestnut'], ['곰', 'bear'], ['강', 'river'], ['안녕', 'hi; bye'], ['레몬', 'lemon', true], ['오렌지', 'orange', true]],
  },
  {
    title: 'Stop without letting go', fresh: '', bottom: 'ㄹㄱㅂㅅ',
    tip: 'At the bottom, ㄱ ㅂ ㅅ are caught, not released: stop as if someone cut you off mid-word. ㅅ becomes a caught “t”.',
    words: [['발', 'foot'], ['별', 'star'], ['돌', 'stone'], ['목', 'neck'], ['북', 'drum; north'], ['입', 'mouth'], ['옷', 'clothes'], ['서울', 'Seoul', true], ['초콜릿', 'chocolate', true], ['인터넷', 'internet', true]],
  },
  {
    title: 'Doubled and tight', fresh: 'ㄲㄸㅃㅆㅉ', bottom: 'ㅊ',
    tip: 'You already make these sounds after s: sky, sty, spy. Say “spy”, then drop the s and keep the p just as tight.',
    words: [['빵', 'bread'], ['뿔', 'horn'], ['꽃', 'flower'], ['땀', 'sweat'], ['씨', 'seed'], ['꼬리', 'tail'], ['토끼', 'rabbit'], ['오빠', 'older brother (of a woman)'], ['뿌리', 'root'], ['짜다', 'salty'], ['코끼리', 'elephant']],
  },
  {
    title: 'Vowels that combine', fresh: 'ㅘㅝㅟㅚㅙㅞㅢㅖ',
    tip: 'Nothing new to memorise: each one is two vowels you know, said quickly. ㅙ, ㅚ and ㅞ usually sound the same, so don’t strain to tell them apart. (A last one, ㅒ “ye”, is rare enough to learn when you meet it.)',
    words: [['귀', 'ear'], ['쥐', 'mouse'], ['뇌', 'brain'], ['월', 'month'], ['예', 'yes'], ['사과', 'apple; apology'], ['과일', 'fruit'], ['의사', 'doctor'], ['돼지', 'pig'], ['시계', 'clock'], ['병원', 'hospital'], ['스웨덴', 'Sweden', true]],
  },
  {
    title: 'When letters slide over', fresh: '', linking: true, sample: '음악 → 으막',
    tip: 'ㅇ at the start of a block is an empty seat. If the block before it ends in a consonant, that consonant slides over and fills the seat. English does it too: “an apple” sounds like “a napple”. The spelling doesn’t change, only the way it is said.',
    words: [['음악', 'music'], ['얼음', 'ice'], ['언어', 'language'], ['발음', 'pronunciation'], ['일요일', 'Sunday'], ['월요일', 'Monday'], ['목요일', 'Thursday'], ['한국어', 'Korean (language)'], ['일본어', 'Japanese (language)'], ['중국어', 'Chinese (language)'], ['어린이', 'child'], ['할아버지', 'grandfather'], ['파인애플', 'pineapple', true]],
  },
  {
    // 읽다 and 넓다 are left out on purpose: Koreans themselves say them in two ways.
    title: 'Two letters at the bottom', fresh: '', clusters: true, sample: '닭 → 닥',
    tip: 'Some blocks have two letters at the bottom. There is only room to say one of them, and usually it is the first. When a vowel follows, the second one slides over, so both get used. ㅎ is the odd one: it is never heard, but it adds a puff to the next letter.',
    words: [
      ['닭', 'chicken', false, '닥', ['달', '다']], ['삶', 'life', false, '삼', ['살', '사']], ['여덟', 'eight', false, '여덜', ['여덥', '여더']],
      ['없다', 'to not exist', false, '업따', ['얻따', '어따']], ['앉다', 'to sit', false, '안따', ['앋따', '아따']],
      ['많다', 'to be many', false, '만타', ['만다', '마타']], ['끊다', 'to cut off', false, '끈타', ['끈다', '끄타']],
      ['잃다', 'to lose', false, '일타', ['일다', '이타']], ['끓다', 'to boil', false, '끌타', ['끌다', '끄타']],
      ['많이', 'a lot', false, '마니', ['만히', '마히']], ['없이', 'without', false, '업씨', ['어비', '어시']],
      ['싫어하다', 'to dislike', false, '시러하다', ['실허하다', '시허하다']],
    ],
  },
].map((l, i) => ({
  bottom: '', ...l, id: i + 1,
  // `said` is set where the spelling and the sound part ways. Those words never go into hear-and-spell
  // quizzes, where someone who hears correctly would be marked wrong.
  words: l.words.map(([ko, en, loan = false, said, wrongs]) => ({
    ko, en, loan,
    ...(l.linking && { said: linked(ko), wrongs: [linked(ko, { drop: true }), linked(ko, { keep: true })] }),
    ...(said && { said, wrongs }),
  })),
}));

export const WORDS = Object.fromEntries(LESSONS.flatMap((l) => l.words.map((w) => [w.ko, { ...w, lesson: l.id }])));

/** Every word the site can use. Extra words count as belonging to the first lesson where they can be read. */
for (const [ko, en, loan = false] of EXTRA_WORDS)
  WORDS[ko] ??= { ko, en, loan, extra: true, lesson: readableFrom(ko) };

// Listening-only words belong to no lesson, which keeps them out of every quiz.
for (const [ko, en] of LISTEN_WORDS) WORDS[ko] ??= { ko, en, loan: false, lesson: Infinity };

function readableFrom(word) {
  const top = new Set([...word].flatMap((s) => split(s).slice(0, 2)));
  const bottom = [...word].map((s) => split(s)[2]).filter(Boolean);
  return Math.max(
    ...[...top].map((j) => LESSONS.find((l) => l.fresh.includes(j)).id),
    ...bottom.map((j) => LESSONS.find((l) => l.bottom.includes(j)).id));
}

/** Words that use a letter, clearest first: letter at the start, then shorter words. */
export const wordsWith = (j) =>
  Object.values(WORDS)
    .filter((w) => letters(w.ko).includes(j))
    .sort((a, b) => !split(a.ko[0]).slice(0, 2).includes(j) - !split(b.ko[0]).slice(0, 2).includes(j) || a.ko.length - b.ko.length);

/** Letters taught up to and including a lesson. */
export const knownAt = (id) => new Set(LESSONS.filter((l) => l.id <= id).flatMap((l) => [...l.fresh]));

/** Consonants taught at the bottom of a block, up to and including a lesson. */
export const bottomsAt = (id) => new Set(LESSONS.filter((l) => l.id <= id).flatMap((l) => [...l.bottom]));

// ---------- How it works ----------
export const LAB = { onsets: 'ㄱㄴㅁㅅ', vowels: 'ㅏㅓㅣㅗㅜㅡ', codas: 'ㄱㄴㅁㅇ' };

export const MOUTH = [
  { letter: 'ㄱ', text: 'The back of the tongue rises (g, k).' },
  { letter: 'ㄴ', text: 'The tongue tip touches behind the teeth (n).' },
  { letter: 'ㅁ', text: 'The lips close (m).' },
  { letter: 'ㅅ', text: 'A tooth: air hisses past it (s).' },
  { letter: 'ㅇ', text: 'The open throat (silent, or ng at the bottom).' },
];

export const FAMILIES = [
  { name: 'Back of the tongue', letters: 'ㄱㅋㄲ' },
  { name: 'Tongue tip', letters: 'ㄴㄷㅌㄸㄹ' },
  { name: 'Lips', letters: 'ㅁㅂㅍㅃ' },
  { name: 'Teeth', letters: 'ㅅㅈㅊㅆㅉ' },
  { name: 'Throat', letters: 'ㅇㅎ' },
];

export const VOWEL_ROWS = [
  { name: 'Tall line', letters: 'ㅣㅏㅑㅓㅕ', note: 'Short strokes point right (ㅏ) or left (ㅓ).' },
  { name: 'Flat line', letters: 'ㅡㅗㅛㅜㅠ', note: 'Short strokes point up (ㅗ) or down (ㅜ).' },
];

export const GUESSES = [
  { ask: 'ㅁ is made with the lips. What makes ㅍ?', options: ['The throat', 'The lips', 'The back of the tongue'], answer: 'The lips', why: 'ㅁ, ㅂ and ㅍ share a boxy shape because they share the lips. ㅍ is a p with a puff.' },
  { ask: 'ㄷ is between d and t. ㅌ has one more stroke. What is it?', options: ['An m', 'A silent letter', 'A t with a strong puff'], answer: 'A t with a strong puff', why: 'The extra stroke makes the sound stronger.' },
  { ask: 'ㅗ is “o”. What is ㅛ?', options: ['yo', 'oo', 'a'], answer: 'yo', why: 'A second short stroke adds a y.' },
  { ask: 'ㄴ is n, ㅏ is a, ㅁ is m, ㅜ is oo. What does 나무 say?', options: ['moo-na', 'na-moo', 'no-ma'], answer: 'na-moo', why: 'You just read the Korean word for “tree”.', hear: '나무' },
];

// ---------- Letter chart ----------
export const CHART = [
  { name: 'Basic consonants', letters: 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅎ' },
  { name: 'With a puff of air', letters: 'ㅋㅌㅍㅊ' },
  { name: 'Doubled and tight', letters: 'ㄲㄸㅃㅆㅉ' },
  { name: 'Simple vowels', letters: 'ㅏㅓㅗㅜㅡㅣㅐㅔ' },
  { name: 'Vowels with y', letters: 'ㅑㅕㅛㅠㅒㅖ' },
  { name: 'Combined vowels', letters: 'ㅘㅙㅚㅝㅞㅟㅢ' },
];

// ---------- Letters that sound alike today ----------
// `words` lists examples per letter, so each spelling can be heard on its own.
export const SAME_SOUND = [
  { say: 'Both are “e”, as in “bed”.', note: 'Older textbooks describe two sounds. Most people now say them alike, especially younger speakers.', words: { ㅐ: ['개', '배', '새'], ㅔ: ['제비', '어제', '네팔'] } },
  { say: 'All three are “we”, as in “wet”.', note: 'Koreans mix these up in spelling too.', words: { ㅙ: ['왜', '돼지'], ㅚ: ['뇌', '외우다'], ㅞ: ['스웨덴', '쿠웨이트'] } },
  { say: 'Both are “ye”, as in “yes”.', note: 'After most consonants, ㅖ is usually just “e”. ㅒ is rare.', words: { ㅒ: ['얘기'], ㅖ: ['예', '시계', '계절'] } },
  { say: 'ㅢ changes with its position.', note: 'At the start of a word, say the full glide. Later in a word it is often just ㅣ. When 의 means “of”, it is often said like ㅔ.', words: { ㅢ: ['의사', '의자', '의미', '의학'] } },
  { bottom: true, say: 'At the bottom of a block: one caught “t”.', note: 'The spelling matters again when a vowel follows: 옷 plus 이 is said 오시.', words: { ㄷ: ['곧', '듣다', '닫다', '숟가락'], ㅅ: ['옷', '셋', '다섯', '빗다'], ㅆ: ['있다', '겠'], ㅈ: ['찾다', '맞다', '잊다'], ㅊ: ['꽃', '빛', '쫓다'], ㅌ: ['끝', '밑', '붙다', '뱉다'] } },
  { bottom: true, say: 'At the bottom of a block: one caught “k”.', words: { ㄱ: ['목', '북', '수박'], ㄲ: ['닦다'], ㅋ: ['부엌'] } },
  { bottom: true, say: 'At the bottom of a block: one caught “p”.', words: { ㅂ: ['입', '일곱', '눈썹'], ㅍ: ['앞', '숲', '잎', '무릎'] } },
  { bottom: true, say: 'ㅎ at the bottom has no sound of its own.', note: 'It adds a puff to the next consonant, so 좋다 is said 조타. Before a vowel it goes silent.', words: { ㅎ: ['좋다', '놓다', '닿다', '어떻게'] } },
];

export const STILL_DIFFERENT = [
  { say: 'Open lips for ㅓ, round lips for ㅗ.', words: { ㅓ: ['저기', '섬'], ㅗ: ['조금', '소'] } },
  { say: 'Flat lips for ㅡ, round lips for ㅜ.', words: { ㅡ: ['그', '금', '은'], ㅜ: ['구', '눈'] } },
  { say: 'Plain, puffed and tight.', note: 'The same goes for ㄷㅌㄸ, ㅂㅍㅃ and ㅈㅊㅉ.', words: { ㄱ: ['고기', '귀'], ㅋ: ['코', '콩'], ㄲ: ['꼬리', '꿀'] } },
];

// ---------- English sounds that end up on the same letter ----------
export const SHARED_LETTER = [
  { letter: 'ㅍ', say: 'p and f are both ㅍ.', note: '필리핀 (the Philippines) has one of each.', words: { p: ['피자', '피아노'], f: ['포크', '프랑스', '피지', '필리핀'] } },
  { letter: 'ㄹ', say: 'r and l are both ㄹ.', note: 'One clue: between vowels, a doubled ㄹㄹ usually stands for l. 고릴라 (gorilla) shows both. A single ㄹ can be either.', words: { r: ['라디오', '러시아', '고릴라'], l: ['레몬', '칠레', '초콜릿'] } },
  { letter: 'ㅂ', say: 'b and v are both ㅂ.', words: { b: ['바나나', '버터'], v: ['바이올린', '베트남', '텔레비전'] } },
  { letter: 'ㅈ', say: 'j and z are both ㅈ.', words: { j: ['오렌지', '알제리'], z: ['치즈', '브라질', '뉴질랜드'] } },
  { letter: 'ㅅ', say: 'Before ㅣ, s and sh are both ㅅ.', note: '“See” and “she” would look the same.', words: { s: ['시리아'], sh: ['러시아'] } },
  { letter: 'ㄷ', say: 'th has no letter of its own.', note: 'The th in “the” becomes ㄷ. The th in “think” usually becomes ㅅ, so Smith is written 스미스.', words: { th: ['네덜란드'] } },
  { letter: 'ㅡ', say: 'ㅡ is often just a spacer.', note: 'Korean doesn’t run consonants together, so ㅡ goes in between or at the end. “Spain” is one beat in English and three blocks in Korean.', words: { ㅡ: ['스페인', '프랑스', '치즈'] } },
  { letter: '', say: 'r after a vowel usually disappears.', note: 'Fork and butter keep their other sounds, but the r is gone.', words: { r: ['포크', '버터'] } },
];

/** What to try when a borrowed word makes no sense at first. */
export const LOAN_HINTS = { ㅍ: 'could be p or f', ㄹ: 'could be r or l', ㅂ: 'could be b or v', ㅈ: 'could be j or z', ㅡ: 'may only be a spacer' };

// ---------- Similar sounds, side by side ----------
// Every word in a set must be recorded by one and the same speaker, so the voice gives nothing away.
export const CONTRASTS = {
  strength: [
    ['풀', '뿔'], ['바다', '파다'], ['빨다', '팔다'], ['비우다', '피우다'], ['덜다', '털다', '떨다'], ['뛰다', '튀다'],
    ['가다', '까다'], ['갈다', '깔다'], ['깨다', '캐다'], ['자다', '짜다'],
  ],
  vowels: [
    ['거기', '고기'], ['덜다', '돌다'], ['넣다', '놓다'], ['걸', '골'], ['점', '좀'], ['접다', '좁다'], ['그', '구'], ['긁다', '굵다'],
  ],
};

/**
 * Recordings whose first consonant is hard to place even for a Korean ear, or whose starting pitch
 * is unusual for the speaker. No quiz offers their plain/puffed/tight rival (비 for 피).
 */
export const UNCLEAR_START = new Set(['비', '피', '도시', '차']);

/** What to listen for. */
export const CUES = {
  ...Object.fromEntries([...'ㄱㄷㅂㅈㅅ'].map((j) => [j, 'soft, and starts low'])),
  ...Object.fromEntries([...'ㅋㅌㅍㅊ'].map((j) => [j, 'a burst of air, and starts higher'])),
  ...Object.fromEntries([...'ㄲㄸㅃㅉㅆ'].map((j) => [j, 'no air, a hard and sudden start'])),
  ㅓ: 'open, relaxed lips', ㅗ: 'round lips', ㅡ: 'flat, spread lips', ㅜ: 'round lips',
};

// ---------- Signs ----------
/**
 * Typefaces from Google Fonts (all under the SIL Open Font License). Every stroke must be there:
 * Gugi was dropped because it cuts ㅜ short, so it reads like ㄱ.
 */
export const FACES = {
  serif: { source: 'Nanum Myeongjo', label: 'Books', scale: 1 },
  sign: { source: 'Black Han Sans', label: 'Shop signs', scale: 1 },
  road: { source: 'Gothic A1', weight: 700, label: 'Road signs', scale: 0.95 },
  round: { source: 'Jua', label: 'Posters', scale: 1 },
  pen: { source: 'Nanum Pen Script', label: 'Handwriting', scale: 1.4 },
  brush: { source: 'East Sea Dokdo', label: 'Brush', scale: 1.45 },
};

export const LOOKS = [
  { letter: 'ㅈ', sample: '자', note: 'comes in two shapes: a flat line with two legs, or a ㄱ with one extra leg. Same letter.' },
  { letter: 'ㅊ', sample: '차', note: 'is ㅈ plus a stroke on top. That stroke can lie flat, stand up or lean.' },
  { letter: 'ㅎ', sample: '하', note: 'has the same loose top stroke: flat, upright or leaning. Look for the circle under a line.' },
  { letter: 'ㄹ', sample: '라', note: 'is often written in one go, so it can look like a 3 or a Z.' },
  { letter: 'ㅁ', sample: '마', note: 'can lose its square corners in handwriting.' },
];

/** items: [Korean, what it says, small print]. `study` scenes show the meanings first. */
export const SCENES = [
  { name: 'Street', thing: 'these signs', face: 'sign', intro: 'You are looking for a few places. Every sign is a word you know from English.',
    items: [['버스', 'bus'], ['택시', 'taxi'], ['호텔', 'hotel'], ['카페', 'café'], ['마트', 'mart'], ['피자', 'pizza']] },
  { name: 'Café', thing: 'this menu', face: 'pen', intro: 'A handwritten café menu. Order without help.',
    items: [['아메리카노', 'americano', '4,500'], ['카페라떼', 'café latte', '5,000'], ['레몬에이드', 'lemonade', '5,500'], ['초콜릿 케이크', 'chocolate cake', '6,500'], ['치즈 케이크', 'cheesecake', '6,500'], ['샌드위치', 'sandwich', '7,000'], ['와플', 'waffle', '6,000'], ['아이스크림', 'ice cream', '4,000']] },
  { name: 'Restaurant', thing: 'this menu', face: 'brush', intro: 'Korean dishes and drinks whose names have travelled.',
    items: [['김치', 'kimchi'], ['불고기', 'bulgogi'], ['비빔밥', 'bibimbap'], ['김밥', 'gimbap'], ['갈비', 'galbi'], ['만두', 'mandu'], ['라면', 'ramyeon'], ['소주', 'soju']] },
  { name: 'Places', thing: 'these signs', face: 'road', intro: 'Cities and neighbourhoods. On real signs the English is there too, but smaller.',
    items: [['서울', 'Seoul'], ['부산', 'Busan'], ['인천', 'Incheon'], ['제주', 'Jeju'], ['강남', 'Gangnam'], ['명동', 'Myeongdong'], ['이태원', 'Itaewon'], ['홍대', 'Hongdae']] },
  { name: 'Good to know', thing: 'these signs', face: 'serif', study: true, intro: 'Eight signs worth knowing on sight when you travel.',
    items: [['화장실', 'toilet'], ['입구', 'entrance'], ['출구', 'exit'], ['지하철', 'subway'], ['공항', 'airport'], ['은행', 'bank'], ['병원', 'hospital'], ['약국', 'pharmacy']] },
];

// ---------- Two letters at the bottom, for the Letters page ----------
export const DOUBLE_BOTTOMS = [
  { say: 'Say the first one.', note: 'The most common pattern. With ㄼ you may also hear the ㅂ: Koreans differ on words like 넓다.', words: { ㄵ: ['앉다'], ㄶ: ['많다', '끊다'], ㄼ: ['여덟', '넓다', '짧다'], ㄾ: ['핥다'], ㅀ: ['잃다', '끓다'], ㅄ: ['없다'] } },
  { say: 'Say the second one.', note: 'Some Koreans say the ㄹ in words like 읽다 instead.', words: { ㄺ: ['닭', '읽다'], ㄻ: ['삶', '옮기다'], ㄿ: ['읊다'] } },
  { say: 'If a vowel follows, the second one slides over.', note: 'Except ㅎ, which goes silent and lets the first one slide.', words: { ㅄ: ['없이'], ㄶ: ['많이'], ㅀ: ['싫어하다'] } },
];
