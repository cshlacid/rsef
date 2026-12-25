import { makeCourse } from './make-course.js';
import { EXTRA_WORDS, LISTEN_WORDS } from './words.en.js';

// The course for English speakers. Rules the tests enforce:
//  - a word only uses letters already taught, and has a real recording
//  - every new letter shows up in at least one word of its own lesson
// Look-alike letters (ㅏ/ㅓ, ㅗ/ㅜ) are deliberately taught in different lessons.
// `sets` are similar words compared side by side within the lesson. ㅓ/ㅗ comes back when bottoms are taught, and
// ㄲ/ㅋ one lesson after ㄲ, so that each contrast is met more than once.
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

const lessons = [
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
    sets: [['거기', '고기'], ['그', '구'], ['거리', '구리'], ['이르다', '이루다']],
  },
  {
    title: 'Add a stroke, add a puff', fresh: 'ㅋㅌㅍㅊ',
    tip: 'Don’t listen only for the puff of air. At the start of a word, the syllable after ㅋ ㅌ ㅍ ㅊ starts higher in pitch, and after ㄱ ㄷ ㅂ ㅈ it starts lower. Koreans rely on that pitch.',
    words: [['코', 'nose'], ['차', 'tea; car'], ['피', 'blood'], ['파리', 'a fly; Paris'], ['기차', 'train'], ['포도', 'grapes'], ['토마토', 'tomato', true], ['피자', 'pizza', true], ['치즈', 'cheese', true], ['포크', 'fork', true], ['쿠바', 'Cuba', true]],
    sets: [['바다', '파다'], ['비우다', '피우다']],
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
    sets: [['점', '좀']],
  },
  {
    title: 'Stop without letting go', fresh: '', bottom: 'ㄹㄱㅂㅅ',
    tip: 'At the bottom, ㄱ ㅂ ㅅ are caught, not released: stop as if someone cut you off mid-word. ㅅ becomes a caught “t”.',
    words: [['발', 'foot'], ['별', 'star'], ['돌', 'stone'], ['목', 'neck'], ['북', 'drum; north'], ['입', 'mouth'], ['옷', 'clothes'], ['서울', 'Seoul', true], ['초콜릿', 'chocolate', true], ['인터넷', 'internet', true]],
    sets: [['각', '갑'], ['박', '방'], ['몸', '못'], ['덜다', '돌다'], ['덜다', '털다']],
  },
  {
    title: 'Doubled and tight', fresh: 'ㄲㄸㅃㅆㅉ', bottom: 'ㅊ',
    tip: 'You already make these sounds after s: sky, sty, spy. Say “spy”, then drop the s and keep the p just as tight. No air comes out: that is what sets ㅃ apart from ㅍ.',
    words: [['빵', 'bread'], ['뿔', 'horn'], ['꽃', 'flower'], ['땀', 'sweat'], ['씨', 'seed'], ['꼬리', 'tail'], ['토끼', 'rabbit'], ['오빠', 'older brother (of a woman)'], ['뿌리', 'root'], ['짜다', 'salty'], ['코끼리', 'elephant']],
    sets: [['풀', '뿔'], ['덜다', '털다', '떨다'], ['빨다', '팔다'], ['가다', '까다'], ['자다', '짜다'], ['갈다', '깔다']],
  },
  {
    title: 'Two vowels in one go', fresh: 'ㅘㅝㅟㅢ',
    tip: 'Nothing new to memorise: each one is two vowels you know, said quickly. ㅗ + ㅏ is ㅘ, “wa”. ㅜ + ㅣ is ㅟ, “wee”. ㅢ is the odd one: your lips stay flat while you slide from ㅡ to ㅣ.',
    words: [['귀', 'ear'], ['쥐', 'mouse'], ['월', 'month'], ['사과', 'apple; apology'], ['과일', 'fruit'], ['과자', 'snack'], ['가위', 'scissors'], ['의사', 'doctor'], ['의자', 'chair'], ['병원', 'hospital'], ['화산', 'volcano']],
    sets: [['뛰다', '튀다'], ['거리', '구리']],
  },
  {
    title: 'Three spellings, one sound', fresh: 'ㅚㅙㅞㅖ',
    tip: 'ㅚ, ㅙ and ㅞ usually all sound like the “we” in “wet”. Koreans don’t hear a difference either, so you learn which one a word takes, as with “see” and “sea”. ㅖ is ㅔ with one more short line: “ye”. (A last one, ㅒ, also “ye”, is rare enough to learn when you meet it.)',
    words: [['뇌', 'brain'], ['왜', 'why'], ['예', 'yes'], ['돼지', 'pig'], ['시계', 'clock'], ['외우다', 'to memorise'], ['계란', 'egg'], ['계절', 'season'], ['스웨덴', 'Sweden', true], ['쿠웨이트', 'Kuwait', true], ['노르웨이', 'Norway', true]],
    sets: [['깨다', '캐다'], ['이르다', '이루다']],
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
  {
    title: 'Said through the nose', fresh: '', changes: true, sample: '국민 → 궁민',
    tip: 'ㄴ and ㅁ are said through the nose, and they pull the letter before them along. A caught ㄱ turns into ㅇ (ng), a caught ㅂ into ㅁ, and a caught “t” into ㄴ. Say 국민 quickly and it comes out as 궁민. English does something like it: “ten pounds” often sounds like “tem pounds”. The spelling doesn’t show it, so it is easy to miss. In one study, Chinese beginners did it 7% of the time, and Koreans always did.',
    words: [['국민', 'the people of a country'], ['학년', 'school year, grade'], ['식물', 'plant'], ['낱말', 'word'], ['업무', 'work, duties'], ['한국말', 'Korean (the spoken language)'], ['박물관', 'museum'], ['끝나다', 'to end'], ['감사합니다', 'thank you']],
  },
  {
    title: 'ㄹ and ㅎ change their neighbours', fresh: '', changes: true, sample: '북한 → 부칸',
    tip: 'Three more rules. ㄴ next to ㄹ turns into ㄹ: 핀란드 is said 필란드. ㄹ after ㅁ or ㅇ turns into ㄴ: 대통령 is said 대통녕. And ㅎ melts into the caught letter before it, which gives a puffed one: 북한 is said 부칸. Say each word fast and you will feel why.',
    words: [['핀란드', 'Finland'], ['관리하다', 'to manage'], ['공룡', 'dinosaur'], ['능력', 'ability'], ['대통령', 'president (of a country)'], ['정리하다', 'to tidy up'], ['북한', 'North Korea'], ['특히', 'especially'], ['못하다', 'to be unable to'], ['시작하다', 'to start'], ['축하하다', 'to congratulate'], ['생각하다', 'to think']],
  },
  {
    title: 'The letter after a caught one', fresh: '', changes: true, sample: '학교 → 학꾜',
    tip: 'One last rule, and you can say nearly any word you read. After a caught ㄱ, ㄷ or ㅂ, a plain ㄱ ㄷ ㅂ ㅅ ㅈ comes out tight: 학교 is said 학꾜, and 먹방, the word behind “mukbang”, is said 먹빵. The air is already stopped, so there is none to let out in a puff. Don’t push the tight letter. Stop the air fully on the bottom letter, wait a moment, and the next one turns tight almost by itself.',
    words: [['학교', 'school'], ['학생', 'student'], ['식당', 'restaurant'], ['축구', 'football, soccer'], ['맥주', 'beer'], ['먹방', 'a show of someone eating (“mukbang”)'], ['먹다', 'to eat'], ['받다', 'to receive'], ['입술', 'lips'], ['옥수수', 'corn']],
  },
];

export const { LESSONS, WORDS, wordsWith, knownAt, bottomsAt } = makeCourse(lessons, EXTRA_WORDS, LISTEN_WORDS);

/** Practice ranges: "lessons 1 to n". */
export const RANGES = [4, 8];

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
  stops: [['각', '갑'], ['박', '방'], ['몸', '못'], ['곡', '곧'], ['일', '입'], ['격', '겹'], ['곡', '공']],
  strength: [
    ['풀', '뿔'], ['바다', '파다'], ['빨다', '팔다'], ['비우다', '피우다'], ['덜다', '털다', '떨다'], ['뛰다', '튀다'],
    ['가다', '까다'], ['갈다', '깔다'], ['깨다', '캐다'], ['자다', '짜다'],
  ],
  vowels: [
    ['거기', '고기'], ['덜다', '돌다'], ['넣다', '놓다'], ['걸', '골'], ['점', '좀'], ['접다', '좁다'], ['그', '구'], ['긁다', '굵다'],
    ['거리', '구리'], ['이르다', '이루다'],
  ],
};

/** What to listen for. */
export const CUES = {
  ...Object.fromEntries([...'ㄱㄷㅂㅈㅅ'].map((j) => [j, 'soft, and starts low'])),
  ...Object.fromEntries([...'ㅋㅌㅍㅊ'].map((j) => [j, 'a burst of air, and starts higher'])),
  ...Object.fromEntries([...'ㄲㄸㅃㅉㅆ'].map((j) => [j, 'no air, a hard and sudden start'])),
  ㅓ: 'open, relaxed lips', ㅗ: 'round lips', ㅡ: 'flat, spread lips', ㅜ: 'round lips',
  // the same letters at the bottom of a block
  _ㄱ: 'stopped short at the back of the tongue', _ㅂ: 'stopped short by closing the lips', _ㅅ: 'stopped short by the tongue tip', _ㄷ: 'stopped short by the tongue tip',
  _ㅇ: 'ng, hums on with the mouth open', _ㅁ: 'm, hums on with the lips closed', _ㄹ: 'l, tongue tip up',
};

// ---------- Signs ----------
export const LOOKS = [
  { letter: 'ㅈ', sample: '자', note: 'comes in two shapes: a flat line with two legs, or a ㄱ with one extra leg. Same letter.' },
  { letter: 'ㅊ', sample: '차', note: 'is ㅈ plus a stroke on top. That stroke can lie flat, stand up or lean.' },
  { letter: 'ㅎ', sample: '하', note: 'has the same loose top stroke: flat, upright or leaning. Look for the circle under a line.' },
  { letter: 'ㄹ', sample: '라', note: 'is often written in one go, so it can look like a 3 or a Z.' },
  { letter: 'ㅁ', sample: '마', note: 'can lose its square corners in handwriting.' },
];

/** Whole lines to read: [where, line, question, answers (the right one first), meaning, its parts, what to know about the sound]. */
export const LINES = [
  ['Café counter', '아이스 아메리카노 한 잔 주세요.', 'What does the customer order?', ['An iced americano', 'An iced café latte', 'A hot chocolate'], 'One iced americano, please.', [['아이스', 'iced'], ['아메리카노', 'americano'], ['한 잔', 'one cup'], ['주세요', 'please give me']]],
  ['Text message', '호텔 로비에서 만나요.', 'Where do they meet?', ['In the hotel lobby', 'At the hotel bar', 'In a café'], 'Let’s meet in the hotel lobby.', [['호텔', 'hotel'], ['로비에서', 'in the lobby'], ['만나요', 'let’s meet']]],
  ['Travel plan', '서울에서 부산까지 버스로 가요.', 'Which trip is it?', ['Seoul to Busan by bus', 'Seoul to Busan by taxi', 'Seoul to Incheon by bus'], 'I’m going from Seoul to Busan by bus.', [['서울에서', 'from Seoul'], ['부산까지', 'to Busan'], ['버스로', 'by bus'], ['가요', 'go']]],
  ['On the subway', '이번 역은 명동, 명동역입니다.', 'Which stop is it?', ['Myeongdong', 'Hongdae', 'Gangnam'], 'This stop is Myeongdong, Myeongdong station.', [['이번 역은', 'this stop'], ['명동', 'Myeongdong'], ['명동역', 'Myeongdong station'], ['입니다', 'is']], 'You will read 입니다 everywhere. It is said 임니다: before ㄴ, the ㅂ turns into an m.'],
  ['Meeting people', '마이클은 캐나다 사람이에요.', 'Where is Michael from?', ['Canada', 'Kenya', 'Australia'], 'Michael is Canadian.', [['마이클은', 'Michael'], ['캐나다', 'Canada'], ['사람', 'person'], ['이에요', 'is']]],
  ['Outside a restaurant', '오늘의 메뉴: 치킨 샐러드', 'What is on today?', ['Chicken salad', 'Chicken sandwich', 'Tomato salad'], 'Today’s menu: chicken salad', [['오늘의', 'today’s'], ['메뉴', 'menu'], ['치킨', 'chicken'], ['샐러드', 'salad']], 'The 의 in 오늘의 means “of”. In this job most people say it like 에.'],
  ['Guesthouse', '와이파이 비밀번호는 카운터에 있습니다.', 'What can you get at the counter?', ['The Wi-Fi password', 'A bus ticket', 'A towel'], 'The Wi-Fi password is at the counter.', [['와이파이', 'Wi-Fi'], ['비밀번호는', 'password'], ['카운터에', 'at the counter'], ['있습니다', 'there is']], 'A ㅆ underneath sounds like ㅅ underneath: the tongue stops the air.'],
  ['Station board', '런던에서 파리까지 기차로 2시간', 'Which cities does the train connect?', ['London and Paris', 'London and Berlin', 'Lisbon and Paris'], 'London to Paris: 2 hours by train', [['런던에서', 'from London'], ['파리까지', 'to Paris'], ['기차로', 'by train'], ['2시간', '2 hours']]],
  ['Concert poster', '콘서트 티켓은 인터넷에서 사세요.', 'Where are the tickets sold?', ['On the internet', 'At the supermarket', 'At the hotel'], 'Please buy your concert tickets on the internet.', [['콘서트', 'concert'], ['티켓은', 'ticket'], ['인터넷에서', 'on the internet'], ['사세요', 'please buy']]],
  ['Social media', '주말에 제주에서 테니스를 쳤어요.', 'What did they play in Jeju?', ['Tennis', 'Golf', 'Table tennis'], 'I played tennis in Jeju at the weekend.', [['주말에', 'at the weekend'], ['제주에서', 'in Jeju'], ['테니스를', 'tennis'], ['쳤어요', 'played']]],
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
