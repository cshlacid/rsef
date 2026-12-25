// What the panel knows about expressions, captions and clips. No page and no browser here, so the tests can use it.
(() => {
  const FINALS = 28, BASE = 0xac00, COUNT = 11172;
  /** Every syllable with this final consonant (ㄹ is 8, ㅆ is 20), for endings that attach to the letter before them. */
  const ending = (final, except = '') => Array.from({ length: COUNT }, (_, i) => i)
    .filter(i => i % FINALS === final).map(i => String.fromCharCode(BASE + i)).filter(s => !except.includes(s)).join('');

  /** The expressions of the first twelve units (research/korean-course.md). Captions write 예요 as 에요 as well. */
  const EXPRESSIONS = [
    { unit: 1, name: '안녕하세요', find: /안녕하세요/ },
    { unit: 1, name: '감사합니다', find: /감사합니다/ },
    { unit: 1, name: '저는 ~예요', find: /(^|\s)저는\s.{1,12}?(예요|에요|입니다)/ },
    { unit: 2, name: '뭐예요?', find: /뭐\s*[예에]요/ },
    { unit: 2, name: '이거', find: /(^|\s)이거/ },
    { unit: 2, name: '~이에요/예요', find: /[가-힣]이[예에]요|(?=[가-힣])[^거]예요/ },
    { unit: 3, name: '~ 주세요', find: /주세요/ },
    { unit: 4, name: '있어요', find: /있어요/ },
    { unit: 4, name: '없어요', find: /없어요/ },
    { unit: 5, name: '어디예요?', find: /어디\s*([예에]요|있어요)/ },
    { unit: 6, name: '얼마예요?', find: /얼마\s*[예에]요/ },
    { unit: 7, name: '가요', find: /(^|\s)가요/ },
    { unit: 7, name: '먹어요', find: /먹어요/ },
    { unit: 7, name: '봐요', find: /(^|\s)봐요/ },
    { unit: 9, name: '안 ~', find: /(^|\s)안(\s[가-힣]{1,4}|[가돼되해와봐]|먹어)요/ },
    { unit: 9, name: '못 ~', find: /(^|\s)못\s?[가-힣]{1,4}요/ },
    { unit: 10, name: '~았/었어요', find: new RegExp(`[${ending(20, '있겠')}]어요`) },
    { unit: 11, name: '~고 싶어요', find: /고\s*싶어요/ },
    { unit: 12, name: '~(으)ㄹ 거예요', find: new RegExp(`[${ending(8)}]\\s*거[예에]요`) },
  ];

  /** Finds typed words wherever the caption puts its spaces. */
  const typed = words => {
    const letters = [...words.replace(/\s+/g, '')].map(c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return letters.length ? new RegExp(letters.join('\\s*'), 'i') : null;
  };

  /** '1:02:03' → 3723; anything else → null. */
  const seconds = stamp => /^\s*\d+(:[0-5]\d){1,2}\s*$/.test(stamp) ? stamp.split(':').reduce((sum, part) => sum * 60 + +part, 0) : null;
  const stamp = time => `${Math.floor(time / 60)}:${(time % 60).toFixed(1).padStart(4, '0')}`;

  /** The caption lines with the words in them. A phrase cut in two by a line break counts for the first line. */
  const search = (rows, find) => rows.filter((row, i) => {
    if (find.test(row.text)) return true;
    const next = rows[i + 1];
    return next && !find.test(next.text) && find.test(`${row.text} ${next.text}`);
  });

  /** The caption at this place, with the next line if the phrase runs into it, cut to whole words near the expression. */
  const around = (rows, row, find, most = 20) => {
    const text = find.test(row.text) ? row.text : `${row.text} ${rows[rows.indexOf(row) + 1]?.text ?? ''}`.trim();
    const hit = find.exec(text);
    if (!hit) return text;
    const from = hit.index <= most ? 0 : text.indexOf(' ', hit.index - most) + 1, end = hit.index + hit[0].length + most;
    const to = end >= text.length ? text.length : text.lastIndexOf(' ', end);
    return text.slice(from > hit.index ? hit.index : from, Math.max(to, hit.index + hit[0].length)).trim();
  };

  /** Where to listen for each expression in one video: at most three places, the shortest lines, as beginners need them.
      Of the captions only the words around the expression come out. */
  const spots = (rows, most = 3) => EXPRESSIONS.flatMap(({ name, find }) => search(rows, find)
    .sort((a, b) => a.text.length - b.text.length || a.time - b.time).slice(0, most)
    .map(row => ({ time: row.time, use: name, text: around(rows, row, find) }))).sort((a, b) => a.time - b.time);

  const videoId = address => {
    const url = new URL(address);
    const id = url.pathname === '/watch' ? url.searchParams.get('v') : /^\/shorts\/([^/]+)/.exec(url.pathname)?.[1];
    return /^[\w-]{11}$/.test(id ?? '') ? id : null;
  };

  /** What still keeps a clip from being saved, in words for the panel; null when it is ready. */
  const problem = ({ start, end, say }) =>
    start == null ? '시작을 눌러 주세요.'
      : end == null ? '끝을 눌러 주세요.'
        : end <= start ? '끝이 시작보다 앞에 있습니다.'
          : end - start < .4 ? '구간이 너무 짧습니다.'
            : end - start > 10 ? '구간이 10초보다 깁니다. 배울 표현이 든 부분만 남겨 주세요.'
              : !/[가-힣]/.test(say) ? '들리는 문장을 적어 주세요.' : null;

  globalThis.rsefClips = { EXPRESSIONS, typed, seconds, stamp, search, around, spots, videoId, problem };
})();
