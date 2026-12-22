# Hangul First

영어권 학습자가 한글을 읽고, 듣고, 쓰게 하는 사이트. 메뉴에서 레슨 14개, 한글의 원리, 글자표, 자유 연습, 간판 읽기를 자유롭게 오간다. 서버와 빌드 과정이 없는 정적 사이트라 GitHub Pages에 그대로 올릴 수 있다.

이름 rsef는 한글 자판(두벌식)에서 ㄱㄴㄷㄹ이 되는 네 글쇠다. 주소는 https://rsef.net 이고, 이 도메인은 `CNAME` 파일로 GitHub Pages에 연결한다.

- 실행: `npm start` → http://localhost:4173
- 테스트: `npm test`

## 구조
- `js/lessons.en.js` 영어권용 레슨 내용. 언어를 추가할 때 이 파일을 언어별로 새로 만든다(번역이 아니라 순서와 설명도 다시 짠다). 화면 문구는 아직 `app.js`, `steps.js`, `how.js`, `letters.js`, `ui.js`에 영어로 들어 있어, 두 번째 언어를 추가할 때 분리해야 한다.
- `js/app.js` 메뉴, 페이지 이동, 진행 중인 레슨 이어하기
- `js/steps.js` 문제 유형(보고 읽기, 듣고 고르기, 비슷한 소리 비교, 연음, 조합하기, 쓰기, 외래어 읽기)
- `js/signs.js` 간판·메뉴판 읽기와 글꼴 비교, `js/faces.js` 글꼴
- `fonts/` 간판용 글꼴 6종(SIL OFL, 라이선스 문서 포함). 사이트에 나오는 글자만 들어 있어, 단어나 간판을 추가하면 `npm run fetch-fonts`를 다시 실행한다. `css/fonts.css`도 이 도구가 만든다.
- `js/how.js` 한글의 원리, `js/letters.js` 글자표
- `js/brand.js` 상단 이름(rsef ↔ ㄱㄴㄷㄹ)
- `js/analytics.js` 구글 애널리틱스(GA4). rsef.net이 아니면(로컬 실행 포함) 아무것도 불러오지 않는다. 유럽 시간대 방문자에게는 먼저 동의를 묻는다. `#` 뒤의 페이지를 경로로 바꿔 보낸다(`#letters` → `/letters`). 구글 태그가 시작할 때 스스로 보내는 방문은 중복이라 막는다.
- `js/strokes.js` 40자의 표준 획순과 애니메이션
- `js/hangul.js` 글자 조합·분해, 오답 만들기
- `js/words.en.js` 레슨 밖의 추가 단어와 듣기 전용 단어
- `js/recordings.js`, `js/recordings.extra.js` 원어민 녹음 목록 (Wikimedia Commons). 대부분 CC0이고, `license`가 적힌 것은 CC BY-SA 4.0이라 출처 표시가 필요하다. `js/credits.js`가 출처 페이지(`#credits`)를 만든다.
- `images/` 공유 미리보기 그림과 아이콘. `npm start`를 켠 채 `npm run make-images`로 다시 만든다(원본은 `tools/images.html`).
- `tools/fetch-audio.mjs` 목록에 있는 녹음을 `audio/`로 내려받는다. `npm run fetch-audio`, 중단 후 다시 실행해도 이어서 받는다.

## 설계 근거
- 글자보다 음절 블록을 먼저 보여주고 바로 분해한다: Brennan & Heneman-Lee (2025), https://doi.org/10.1186/s40862-025-00348-7
- 듣고 고르기 훈련: Uchihara, Karas & Thomson, HVPT meta-analysis
- 기억해서 손으로 쓰기: Wiley & Rapp (2021)
- 원리를 직접 가르친다(단, 레슨 순서는 이 연구의 순서와 다르다): https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003185955

## 공개 전 할 일
- `npm run fetch-audio`로 녹음을 모두 내려받았는지 확인 (목록에 `http` 주소의 `url`이 남아 있지 않아야 한다)
- 영어 원어민과 한국어 교사의 내용 검수
