# Hangul First

한글을 읽고, 듣고, 쓰게 하는 사이트. 영어판(https://rsef.net/, 레슨 18개), 스페인어판(https://rsef.net/es/, 레슨 20개), 일본어판(https://rsef.net/ja/, 레슨 20개), 중국어 간체판(https://rsef.net/zh/, 레슨 20개), 대만에 맞춘 번체판(https://rsef.net/tw/, 레슨 20개)이 있고, 번역이 아니라 모국어에 맞춰 순서와 설명을 따로 짠다. 메뉴에서 레슨, 한글의 원리, 글자표, 자유 연습, 간판 읽기를 자유롭게 오간다. 서버와 빌드 과정이 없는 정적 사이트라 GitHub Pages에 그대로 올릴 수 있다.

이름 rsef는 한글 자판(두벌식)에서 ㄱㄴㄷㄹ이 되는 네 글쇠다. 주소는 https://rsef.net 이고, 이 도메인은 `CNAME` 파일로 GitHub Pages에 연결한다.

- 실행: `npm start` → http://localhost:4173
- 테스트: `npm test`

## 구조
- `index.html`(영어), `es/index.html`(스페인어), `ja/index.html`(일본어), `zh/index.html`(중국어 간체), `tw/index.html`(번체). `<html lang>`이 언어를 정하고(`zh-Hant`는 `tw`), `js/course.js`가 그 언어의 레슨과 문구를 불러온다.
- 언어별 파일: `js/lessons.*.js` 레슨 순서와 설명, `js/words.*.js` 레슨 밖의 추가 단어와 듣기 전용 단어, `js/text.*.js` 화면 문구(모든 언어의 항목이 같아야 하고, 테스트가 확인한다)
- 언어를 추가할 때: 위 세 파일과 `<언어>/index.html`, `<언어>/site.webmanifest`를 만들고, `js/languages.js`의 `EDITIONS`, 각 `index.html`의 `hreflang`, `js/address.js`, `js/feedback.js`, `js/name.js`, `js/pack.js`, `js/store.js`, `sw.js`의 `INSIDE`, `tools/`의 `pages.mjs`·`offline.mjs`·`fetch-fonts.mjs`·`common-names.mjs`·`images.html`·`make-images.mjs`, `404.html`, 테스트의 언어 목록에 넣는다. 언어별 근거와 계획은 `research/languages.md`에 있다. 앞으로 만들 한국어 공부 섹션의 조사와 계획은 `research/korean-course.md`에 있다.
- `js/make-course.js` 레슨 목록을 단어 사전으로 바꾸는 공통 코드
- `js/app.js` 메뉴, 페이지 이동, 진행 중인 레슨 이어하기. 레슨, 복습, 연습은 한 문제마다 저장되어 브라우저를 닫아도 7일 안에는 이어서 할 수 있다.
- `js/plan.js` 레슨에서 무엇을 어떤 순서로 물을지 정한다. 방금 보여준 단어는 바로 묻지 않고, 배운 글자는 다음 세 레슨 안에 반드시 다시 나온다(테스트가 확인한다). 단어가 적은 글자(ㅉ, ㅠ, ㅙ 등)는 그 뒤에도 차례를 정해 레슨마다 한두 개씩 돌아온다. `checkPlan`은 모든 글자를 한 번씩 묻는 확인으로, 마지막 레슨 뒤와 연습 메뉴에 있다. 정답률이 70%보다 낮으면 다음 레슨보다 틀린 문제 연습을 먼저 권한다.
- 소리 변화 레슨(`changes: true`): 국민 → 궁민, 북한 → 부칸처럼 이웃한 자음이 바뀌는 단어. 발음과 오답은 적지 않고 `js/hangul.js`의 `changes`와 `changed`가 규칙으로 만든다.
- `js/steps.js` 문제 유형(보고 읽기, 듣고 고르기, 비슷한 소리 비교, 연음, 조합하기, 쓰기, 외래어 읽기)
- `js/signs.js` 간판·메뉴판 읽기와 글꼴 비교, `js/faces.js` 글꼴
- `fonts/` 간판용 글꼴 6종(SIL OFL, 라이선스 문서 포함). 사이트에 나오는 글자만 들어 있어, 단어나 간판을 추가하면 `npm run fetch-fonts`를 다시 실행한다. `css/fonts.css`도 이 도구가 만든다.
- `js/how.js` 한글의 원리, `js/letters.js` 글자표
- `rsef.net/`으로 들어오면 마지막에 쓴 언어로, 첫 방문이면 브라우저의 선호 언어로 연다(`index.html`의 스크립트). 특정 페이지 링크(`letters/`, 예전 주소 `#letters` 등)와 사이트 안에서의 이동은 그대로 둔다. `zh-TW`, `zh-HK`, `zh-Hant`는 번체판으로, 다른 중국어는 간체판으로 간다. 언어를 추가하면 이 스크립트의 `editions`에도 넣는다.
- `js/brand.js` 상단 이름(rsef ↔ ㄱㄴㄷㄹ), `js/languages.js` 상단 언어 메뉴
- `js/feedback.js` 레슨을 3개 마친 사람에게 의견 카드를 한 번 보여주고, 언어별 Google 설문지로 연결한다(중국어 두 판은 같은 설문지). 마친 레슨 번호가 미리 채워진다. 응답은 설문지를 만든 Google 계정에서 본다(문서 이름 `rsef feedback - 언어`).
- `js/analytics.js` 구글 애널리틱스(GA4). rsef.net이 아니면(로컬 실행 포함) 아무것도 불러오지 않는다. 유럽 시간대 방문자에게는 먼저 동의를 묻는다. `#progress`처럼 `#` 뒤에 있는 화면은 경로로 바꿔 보낸다. 구글 태그가 시작할 때 스스로 보내는 방문은 중복이라 막는다. 세는 일: `lesson_start`(첫 문제를 넘김), `lesson_half`, `lesson_complete`, `lesson_shaky`(70% 미만), `mix_up`(혼동한 소리 쌍), `check_complete`, `review_complete`, `practice_complete`, `install`, `feedback_open`. 대상은 따로 설정하지 않아도 보고서에 나오는 `content_type`과 `content_id`(예: `lesson`, `es 3`)에 담는다. 세는 내용을 늘리면 동의 문구도 고치고 `YES`의 숫자를 올려 다시 묻는다.
- `js/pitch.js` 비교 문제에 그리는 음높이 곡선. `python tools/pitch.py`(numpy, scipy, soundfile 필요)가 `audio/`의 녹음에서 재서 만든다. 평음이 들어간 비교에만 그리고, 평음이 실제로 낮게 시작하는지 테스트가 확인한다.
- `js/strokes.js` 40자의 표준 획순과 애니메이션
- 겹모음 레슨은 2026-12-24에 둘로 나뉘었다(ㅘㅝㅟㅢ / ㅚㅙㅞㅖ). 그 전에 저장된 기록은 `js/store.js`의 `renumber`가 새 번호로 옮긴다. 레슨을 또 끼워 넣을 때도 같은 처리가 필요하다. 애널리틱스의 레슨 번호는 이날 전후가 다르다.
- 녹음은 모두 MP3다. `npm run fetch-audio`로 새로 받은 WAV는 `python tools/shrink.py`로 바꾼다(용량 7분의 1, 음높이와 숨소리가 그대로인 품질). 원본은 각 녹음의 `source` 주소에 있다.
- 오프라인: `sw.js`가 화면 파일을, `js/offline.js`가 녹음을 브라우저에 저장한다. **사이트 파일을 고친 뒤에는 `npm run offline`을 실행해야 한다**(파일 목록과 지문을 `sw.js`에 다시 적는다. 안 하면 테스트가 실패한다). 실제 사이트에서만 켜진다. 로컬에서 시험하려면 `localStorage['rsef.offline'] = 'test'`로 두고, 끝나면 서비스 워커를 해제한다. 이미 있는 녹음 파일의 내용을 바꿀 때는 파일 이름도 바꿔야 방문자에게 새 소리가 간다.
- 주소: 메뉴와 레슨은 `how/`, `es/lesson-3/`처럼 `#` 없는 주소를 갖는다. 검색엔진이 `#` 뒤를 읽지 않기 때문이다. 이름과 주소의 관계는 `js/address.js`, 이동은 `js/app.js`(다시 불러오지 않고 주소만 바꾼다)에 있다. 주소마다 있는 `index.html`은 `tools/render.mjs`가 사이트 코드를 브라우저 없이 돌려 얻은 화면을 `tools/pages.mjs`가 저장한 것이라, 직접 고치지 않고 `npm run offline`으로 다시 만든다. `sitemap.xml`도 함께 만든다. 한 사람에게만 뜻이 있는 화면(`#session`, `#progress`)은 `#`로 남고, 예전 `#` 주소는 모두 새 주소로 바뀐다. 오프라인에서는 `sw.js`가 새 주소를 저장된 첫 화면의 `#` 주소로 돌려 연다. 새 화면을 더하면 `js/app.js`, `tools/render.mjs`, `sw.js`의 `INSIDE`에 넣는다.
- `chart/`, `write/`, `name/`, `es/chart/` … 검색과 인쇄용 글자표, 쓰기 연습장, 이름 표(레슨마다 한 쪽). 코드 없이도 읽힌다. 첫 화면 본문과 함께 `tools/pages.mjs`가 레슨 자료에서 만든다(`npm run offline`에 포함). 직접 고치지 않는다.
- `googlec71f1d16269f7dd0.html` 구글 서치 콘솔의 소유 확인용. 지우면 확인이 풀린다.
- `js/install.js` 홈 화면에 추가하기. 레슨을 하나 마친 사람에게만 보인다. 안드로이드와 PC의 크롬·엣지는 브라우저의 설치 창을 띄우고, 아이폰과 아이패드에는 공유 메뉴에서 하는 방법을 적는다. 홈 화면의 앱은 Safari가 기록을 지우지 않는 대신 기록을 따로 저장하므로 옮기는 링크를 함께 안내한다.
- `js/remind.js` 달력 알림. 레슨이나 복습을 마치면 2주 동안 매일 10분 일정을 자기 달력에 넣을 수 있다(구글 캘린더 링크 또는 `.ics` 파일). 서버가 없어 다시 부를 방법이 이것뿐이다. 넣은 뒤 14일 동안은 다시 권하지 않는다.
- 복습은 날짜로 센다(`js/store.js`의 `endOfDay`). 하루는 새벽 4시에 끝나므로, 저녁에 배운 단어도 다음 날 아침부터 복습에 나온다.
- 복습은 하루 한 번, 12개까지만 권한다. 하루 한 레슨이면 돌아오는 단어가 하루 30~50개라 다 할 수 없다. 그래서 글자를 고루 담은 단어를 고르고(`js/plan.js`의 `reviewRound`), 거기서 맞힌 글자로만 된 나머지 단어는 함께 넘긴다(`doneWith`).
- `js/carry.js` 학습 기록 옮기기(`#progress`): 기록을 링크 하나에 담아 다른 기기에서 열거나 보관한다. 서버는 없다. 기록은 주소의 `#` 뒤에 있어 전송되지 않고, 애널리틱스가 시작하기 전에 주소에서 지운다. Safari는 7일 동안 쓰면서 이 사이트에 오지 않으면 저장된 기록을 지운다([WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)). `js/pack.js`가 링크의 형식이다. 이미 나간 링크가 계속 열려야 하므로 형식을 바꾸면 버전 숫자(`en1`의 1)를 올리고 옛 버전도 읽게 한다. 레슨 번호를 바꿀 때도 마찬가지다.
- `name/`, `es/name/` … 내 이름을 한글로. 흔한 이름 표(`tools/common-names.mjs`)가 담긴 페이지를 `tools/pages.mjs`가 만들고, 입력 칸은 `js/name.js`가 움직인다. 예전 주소 `#name`은 여기로 넘긴다. 입력한 이름은 저장하지도 보내지도 않는다. 변환은 `js/names.js`: 스페인어·일본어·중국어는 [외래어 표기법](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0003)의 표와 조항을 따르고, 규정의 예시 단어가 테스트에 들어 있다. 규정으로 갈리지 않는 일본 이름(이시이와 이다, 이노우에의 우)은 이름의 짜임으로 구별한다. 영어는 철자로 소리를 알 수 없어 `js/names.en.js`의 목록에서 찾는다(공식 표기 먼저, 흔한 표기 다음). 1950년 이후 미국 출생아의 약 90%가 이 목록에 있고, 스페인어계 이름은 스페인어 규칙으로 바꾼다. 목록에 없는 이름은 추측하지 않는다. `js/pinyin.js`는 유니코드 Unihan 자료로 만든 한자 읽기다. 이름은 복사하거나, 브라우저 안에서 그린 그림(`js/name-picture.js`)으로 저장·공유하거나, 획순을 보며 손으로 써 볼 수 있다.
- `abc/`, `es/abc/` … 방문자의 글자를 한글로 쓰는 표: 일본어 あいうえお, 중국어 병음, 대만 주음, 스페인어 자모, 영어 글자 이름과 소리. `tools/abc.mjs`가 만든다. 표기는 이름 변환과 같은 `js/names.js`가 계산하므로 둘이 어긋나지 않는다. 근거는 [외래어 표기법](https://ko.wikisource.org/wiki/외래어_표기법_(제2014-43호)) 표 2·4·5이고, 영어 글자 R은 '아르'와 '알'이 모두 [인정된다](https://www.asiae.co.kr/en/article/2023011915050663789).
- `compare/`, `es/compare/` … 헷갈리는 소리를 나란히 듣는 페이지. `CONTRASTS`의 단어 짝을 글자별로 묶고, 짝마다 같은 사람의 녹음을 쓴다. 귀 시험은 `js/compare.js`가 움직인다. 언어마다 가장 어려운 것이 먼저 나온다(`HARDEST`).
- 첫 방문 속도: 각 `index.html`의 머리글과 파일 목록(`modulepreload`)도 `tools/pages.mjs`가 쓴다. 코드를 한꺼번에, 스타일보다 낮은 우선순위로 받게 하고, 메뉴가 나중에 나타나 화면을 미는 일을 막는다. 코드 파일을 더하거나 빼면 `npm run offline`이 목록을 고친다.
- 코드를 불러오지 못하거나 브라우저가 너무 오래되면 `#stuck` 안내가 나타난다(`tools/pages.mjs`의 `WATCH`, 시작 화면은 다섯 `index.html`에 직접). 앱이 시작되면 저절로 사라진다. 다른 탭에서 배운 기록은 `js/store.js`가 `storage` 이벤트로 받아 덮어쓰지 않는다.
- `js/lines.js` 한 줄 읽기(`lines/`): 문자 메시지, 지하철 안내 같은 줄 열 개. 문법을 몰라도 외래어, 지명, 한자어를 읽어 내면 답할 수 있다. 줄은 `lessons.xx.js`의 `LINES`에 언어마다 따로 있다. 줄 전체의 녹음은 아직 없고, 안에 든 단어에 녹음이 있으면 들려준다.
- `js/speed.js` 빠르게 읽기(`speed/`): 아는 단어 10개를 시간을 재며 세 번 읽는다. 기록에는 새 목록을 처음 읽은 속도만 남긴다(이유는 `research/languages.md`).
- `js/speak.js` 발음 녹음 화면(`speak/`): 녹음하면 한국인 목소리와 자기 목소리를 이어서 들려주고, 평음·격음·경음 짝은 첫 음의 높이를 재서 비교한다. `js/recorder.js` 마이크와 재생(녹음은 브라우저 메모리에만 있고 어디에도 보내거나 저장하지 않는다), `js/voice.js` 음높이 측정(`tools/pitch.py`와 같은 방식).
- `js/typing.js` 두벌식 자판 배열, 눌린 글자를 블록으로 조합하기, 글자 이름(기역, 니은…). `js/keyboard.js` 자판 연습 화면(`keyboard/`). 연습 메뉴와 글자 표에서 들어간다. 실제 키보드는 키의 위치로 읽으므로 한글 입력기를 켜지 않아도 된다.
- 헷갈린 소리 연습: 틀릴 때마다 어떤 소리를 어떤 소리로 들었는지(ㅓ/ㅗ, 받침 ㄱ/ㅂ 등) `js/store.js`가 세고, 두 번 넘게 헷갈린 소리가 있으면 첫 화면과 연습 메뉴에 그 소리만 모은 연습이 나온다(`js/plan.js`의 `mixUpPlan`).
- `js/hangul.js` 글자 조합·분해, 오답 만들기. 보기 네 개는 고·코·거·커처럼 서로 엇갈리게 만들어, 듣지 않고 모양만 보고는 정답을 고를 수 없게 한다.
- `js/recordings.js`, `js/recordings.extra.js`, `js/recordings.{es,ja,zh}.js`(다른 목록에 없는 각 언어판 단어) 원어민 녹음 목록 (Wikimedia Commons). 대부분 CC0이고, `license`가 적힌 것은 CC BY-SA 4.0이라 출처 표시가 필요하다. `js/credits.js`가 출처 페이지(`#credits`)를 만든다.
- `images/` 공유 미리보기 그림과 아이콘. `npm start`를 켠 채 `npm run make-images`로 다시 만든다(원본은 `tools/images.html`). 이름, 글자 대조표, 비교 페이지는 언어마다 그림이 따로 있다.
- `tools/fetch-audio.mjs` 목록에 있는 녹음을 `audio/`로 내려받는다. `npm run fetch-audio`, 중단 후 다시 실행해도 이어서 받는다.

## 설계 근거
- 글자보다 음절 블록을 먼저 보여주고 바로 분해한다: Brennan & Heneman-Lee (2025), https://doi.org/10.1186/s40862-025-00348-7
- 듣고 고르기 훈련: Uchihara, Karas & Thomson, HVPT meta-analysis
- 기억해서 손으로 쓰기: Wiley & Rapp (2021)
- 원리를 직접 가르친다(단, 레슨 순서는 이 연구의 순서와 다르다): https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003185955

## 공개 전 할 일
- `npm run fetch-audio`로 녹음을 모두 내려받았는지 확인 (목록에 `http` 주소의 `url`이 남아 있지 않아야 한다)
- 영어·스페인어·일본어·중국어 원어민과 한국어 교사의 내용 검수

## 한국어 섹션용 구간 모으기 (`tools/clip-marker/`)

유튜브 화면에 붙는 크롬 확장이다. 열어 둔 영상의 자막에서 배울 표현을 찾아가고, 레슨에 쓸 구간과 문장을 모은다. 웹 스토어에는 올리지 않고 직접 넣어 쓴다.

1. 크롬에서 `chrome://extensions`를 열고 오른쪽 위 **개발자 모드**를 켠다.
2. **압축해제된 확장 프로그램을 로드합니다**를 누르고 `tools/clip-marker` 폴더를 고른다.
3. 유튜브 영상을 새로 열고 도구 모음의 확장 아이콘을 누르면 오른쪽 아래에 패널이 나온다.
4. **영상을 보는 동안 알아서 찾아 적어 두기**를 켜면, 10초쯤 본 한국어 영상마다 배울 표현이 나오는 곳을 표현별로 세 곳까지 적어 둔다(짧은 줄부터). 나중에 **찾아 둔 곳**에서 눌러 듣고 고른다.
5. 바로 찾으려면 **배울 표현 찾기** → 표현 → 줄을 누르면 그 순간으로 간다. **시작**과 **끝**을 누르고 **들어 보기**로 맞춘다. 문장 칸에는 자막이 채워지는데 틀릴 수 있으니 듣고 고친 뒤 **저장**한다.
6. 다 모으면 **목록 파일 받기**로 `korean-clips.json`을 받는다.

코드를 새로 받으면 `chrome://extensions`에서 이 확장의 새로고침 단추를 누르고 유튜브 화면도 새로 연다. 모은 것은 그대로 남는다.

자막은 유튜브가 화면에 펼친 것을 찾을 때만 읽고, 전체는 저장하지 않는다. 적어 두는 것은 영상 번호, 제목, 채널, 시각, 표현 이름, 그 표현 앞뒤의 짧은 자막 한 줄이고, 사람이 본 영상만 다룬다. 이 컴퓨터의 브라우저에만 남는다. 표현 목록은 `clips.js`에 있다. 유튜브가 스크립트 화면의 구조를 바꾸면 `panel.js`의 `shownRows`를 고친다.
