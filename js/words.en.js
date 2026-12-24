// Extra words for the letter cards and for practice rounds. They are not part of any lesson.
// Only words that are spelled the way they sound belong here (the tests check the common cases):
// a learner should never be marked wrong for hearing correctly.
// Format: [Korean, English, true if an English speaker can recognise it by reading it aloud]
export const EXTRA_WORDS = [
  // people and body
  ['아기', 'baby'], ['누나', 'older sister (of a man)'], ['형', 'older brother (of a man)'], ['형제', 'brothers'],
  ['할머니', 'grandmother'], ['남자', 'man'], ['남편', 'husband'], ['소년', 'boy'], ['선생', 'teacher'], ['가족', 'family'],
  ['우리', 'we, us'], ['누구', 'who'], ['피부', 'skin'], ['눈썹', 'eyebrow'], ['손톱', 'fingernail'], ['팔꿈치', 'elbow'], ['털', 'fur'],
  // animals
  ['개', 'dog'], ['고양이', 'cat'], ['개미', 'ant'], ['개구리', 'frog'], ['거위', 'goose'], ['양', 'sheep'], ['벌', 'bee'], ['벌레', 'bug'],
  ['뱀', 'snake'], ['사자', 'lion'], ['호랑이', 'tiger'], ['원숭이', 'monkey'], ['다람쥐', 'chipmunk'], ['돌고래', 'dolphin'], ['상어', 'shark'],
  ['참새', 'sparrow'], ['표범', 'leopard'], ['황소', 'bull'], ['잠자리', 'dragonfly'], ['코뿔소', 'rhinoceros'],
  ['고릴라', 'gorilla', true], ['캥거루', 'kangaroo', true],
  // food
  ['감자', 'potato'], ['당근', 'carrot'], ['양파', 'onion'], ['양배추', 'cabbage'], ['마늘', 'garlic'], ['호박', 'pumpkin'], ['콩', 'bean'],
  ['딸기', 'strawberry'], ['수박', 'watermelon'], ['계란', 'egg'], ['과자', 'snack'], ['꿀', 'honey'], ['설탕', 'sugar'], ['소금', 'salt'],
  ['기름', 'oil'], ['귀리', 'oats'], ['보리', 'barley'], ['음식', 'food'],
  ['버터', 'butter', true], ['코코넛', 'coconut', true], ['아보카도', 'avocado', true], ['요구르트', 'yogurt', true],
  // nature and time
  ['봄', 'spring (season)'], ['여름', 'summer'], ['가을', 'autumn'], ['겨울', 'winter'], ['계절', 'season'], ['날씨', 'weather'], ['바람', 'wind'],
  ['구름', 'cloud'], ['무지개', 'rainbow'], ['태양', 'the Sun'], ['빛', 'light'], ['섬', 'island'], ['호수', 'lake'], ['모래', 'sand'],
  ['풀', 'grass'], ['장미', 'rose'], ['화산', 'volcano'], ['행성', 'planet'], ['금', 'gold'], ['은', 'silver'], ['철', 'iron'],
  ['내일', 'tomorrow'], ['매일', 'every day'], ['저녁', 'evening'], ['생일', 'birthday'], ['언제', 'when'], ['그때', 'at that time'], ['항상', 'always'],
  ['사월', 'April'], ['구월', 'September'], ['토요일', 'Saturday'],
  // things and places
  ['의자', 'chair'], ['의미', 'meaning'], ['왜', 'why'],
  ['가방', 'bag'], ['가위', 'scissors'], ['거울', 'mirror'], ['공책', 'notebook'], ['연필', 'pencil'], ['종이', 'paper'], ['편지', 'letter (mail)'],
  ['우산', 'umbrella'], ['양말', 'socks'], ['바퀴', 'wheel'], ['비누', 'soap'], ['침대', 'bed'], ['창문', 'window'], ['칼', 'knife'], ['초', 'candle; second'],
  ['자동차', 'car'], ['비행기', 'airplane'], ['도서관', 'library'], ['마을', 'village'], ['남쪽', 'south'], ['저기', 'over there'],
  ['공항', 'airport'],
  ['아이스크림', 'ice cream', true], ['기타', 'guitar', true], ['피아노', 'piano', true], ['바이올린', 'violin', true], ['텔레비전', 'television', true], ['레스토랑', 'restaurant', true],
  // these also serve the side-by-side listening practice (CONTRASTS in lessons.en.js)
  ['가다', 'to go'], ['까다', 'to peel'], ['자다', 'to sleep'], ['덜다', 'to take some away'], ['털다', 'to shake off'], ['돌다', 'to turn'],
  ['갈다', 'to grind'], ['깔다', 'to spread out'], ['팔다', 'to sell'], ['캐다', 'to dig up'], ['파다', 'to dig'],
  ['비우다', 'to empty'], ['피우다', 'to light; to smoke'], ['거기', 'there'], ['구리', 'copper'], ['이르다', 'to be early; to reach'], ['이루다', 'to achieve'], ['골', 'goal (in sport)'], ['점', 'dot, point'], ['각', 'angle; each'], ['갑', 'small box, pack'], ['곡', 'song, tune'], ['공', 'ball'], ['박', 'gourd'], ['방', 'room'], ['몸', 'body'], ['못', 'nail (for wood)'], ['일', 'work; one; day'], ['좀', 'a little; please'],
  // ideas
  ['꿈', 'dream'], ['춤', 'dance'], ['글씨', 'handwriting'], ['냄새', 'smell'], ['과학', 'science'], ['화학', 'chemistry'], ['의학', 'medicine (the field)'],
  ['교육', 'education'], ['평화', 'peace'], ['천사', 'angel'], ['도깨비', 'goblin'], ['농구', 'basketball'], ['배구', 'volleyball'], ['영어', 'English'],
  ['조금', 'a little'], ['둘', 'two'], ['셋', 'three'], ['다섯', 'five'], ['여섯', 'six'], ['일곱', 'seven'], ['아홉', 'nine'], ['열', 'ten'],
  // verbs and adjectives, in the dictionary form
  ['하다', 'to do'], ['오다', 'to come'], ['크다', 'to be big'], ['쓰다', 'to write; to be bitter'], ['타다', 'to ride; to burn'], ['뛰다', 'to run; to jump'],
  ['쉬다', 'to rest'], ['뜨다', 'to float'], ['서다', 'to stand'], ['살다', 'to live'], ['놀다', 'to play'], ['울다', 'to cry'], ['깨다', 'to wake up; to break'],
  ['끌다', 'to pull'], ['떨다', 'to tremble'], ['빨다', 'to wash (clothes)'], ['튀다', 'to bounce'], ['그리다', 'to draw'], ['마시다', 'to drink'],
  ['고치다', 'to fix'], ['다치다', 'to get hurt'], ['싸우다', 'to fight'], ['찌르다', 'to poke'], ['따르다', 'to follow; to pour'], ['외우다', 'to memorise'],
  ['배우다', 'to learn'], ['도와주다', 'to help'], ['나빠지다', 'to get worse'], ['기뻐하다', 'to be glad'], ['청소하다', 'to clean'], ['사랑하다', 'to love'],
  // countries
  ['미국', 'the USA'], ['영국', 'the UK'], ['중국', 'China'], ['일본', 'Japan'], ['태국', 'Thailand'], ['호주', 'Australia'],
  ['피지', 'Fiji', true], ['필리핀', 'the Philippines', true], ['알제리', 'Algeria', true], ['시리아', 'Syria', true], ['네덜란드', 'the Netherlands', true],
  ['네팔', 'Nepal', true], ['칠레', 'Chile', true], ['프랑스', 'France', true], ['스페인', 'Spain', true], ['이탈리아', 'Italy', true], ['브라질', 'Brazil', true],
  ['베트남', 'Vietnam', true], ['노르웨이', 'Norway', true], ['쿠웨이트', 'Kuwait', true], ['뉴질랜드', 'New Zealand', true], ['싱가포르', 'Singapore', true],
];

// Words to listen to on the Letters page only. Their spelling and sound differ, or they use letters
// the lessons leave out, so they never appear in a quiz. Format: [Korean, English]
export const LISTEN_WORDS = [
  ['얘기', 'talk, story'],
  ['격', 'rank, status'], ['겹', 'layer'], ['곧', 'soon'], ['듣다', 'to listen'], ['닫다', 'to close'], ['믿다', 'to believe'], ['숟가락', 'spoon'],
  ['빗다', 'to comb'], ['있다', 'to exist; to have'], ['겠', 'will (verb ending)'],
  ['찾다', 'to look for'], ['맞다', 'to be right'], ['잊다', 'to forget'], ['쫓다', 'to chase'],
  ['끝', 'end'], ['밑', 'underneath'], ['붙다', 'to stick'], ['뱉다', 'to spit out'],
  ['좋다', 'to be good'], ['놓다', 'to put down'], ['닿다', 'to touch'], ['어떻게', 'how'],
  ['넣다', 'to put in'], ['접다', 'to fold'], ['좁다', 'to be narrow'], ['굵다', 'to be thick'], ['넓다', 'to be wide'], ['짧다', 'to be short'], ['읽다', 'to read'], ['핥다', 'to lick'], ['읊다', 'to recite'], ['옮기다', 'to move something'], ['긁다', 'to scratch'], ['걸', 'thing (short for 것을)'],
  ['은행', 'bank'],
  ['닦다', 'to wipe'], ['부엌', 'kitchen'],
  ['앞', 'front'], ['숲', 'forest'], ['잎', 'leaf'], ['무릎', 'knee'],
];
