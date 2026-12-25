// The panel on a YouTube page. It reads the captions only from the transcript that YouTube itself shows for the open
// video, when the person asks, and forgets them: only what the person marks and types is kept.
(() => {
  const { EXPRESSIONS, typed, seconds, stamp, search, videoId, problem } = globalThis.rsefClips;
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const el = (tag, props = {}, ...inside) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...inside);
    return node;
  };
  const button = (text, onclick, props) => el('button', { type: 'button', textContent: text, onclick, ...props });

  let mark = {}, rows = null, clips = [], stopAt = null;
  const video = () => document.querySelector('#movie_player video, ytd-shorts video, video');
  const ad = () => !!document.querySelector('#movie_player.ad-showing');

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; }
    :host([hidden]) { display: none; }
    * { box-sizing: border-box; font: 14px/1.5 "Malgun Gothic", "Apple SD Gothic Neo", sans-serif; }
    section { width: 360px; max-width: calc(100vw - 32px); max-height: calc(100vh - 100px); overflow-y: auto; background: #fff; color: #14211e;
      border: 1px solid #cbd6d2; border-radius: 12px; padding: 12px; box-shadow: 0 6px 24px #0004; }
    h2 { font-size: 15px; font-weight: 700; margin: 12px 0 6px; } h2:first-child { margin-top: 0; }
    p { margin: 6px 0; } .muted { color: #53645f; }
    button { min-height: 34px; padding: 4px 10px; border: 1px solid #cbd6d2; border-radius: 8px; background: #fff; color: inherit; cursor: pointer; }
    button:hover { border-color: #0b5d52; } button.main { background: #0b5d52; color: #fff; }
    :focus-visible { outline: 3px solid #0b5d52; outline-offset: 1px; }
    input, select { width: 100%; min-height: 34px; padding: 4px 8px; border: 1px solid #7d8d88; border-radius: 8px; background: #fff; color: inherit; }
    label { display: block; margin: 8px 0; } .row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 6px 0; }
    .row button.nudge { padding: 4px 5px; font-size: 13px; } .row input { flex: 1; width: auto; min-width: 0; } output { min-width: 58px; font-weight: 700; }
    ul { list-style: none; margin: 6px 0; padding: 0; } li { margin: 0 0 4px; }
    .hits { max-height: 170px; overflow-y: auto; } .hits button { width: 100%; text-align: left; }
    .clip { display: flex; gap: 6px; align-items: center; justify-content: space-between; border-top: 1px solid #cbd6d2; padding-top: 4px; }`);

  const host = el('div', { id: 'rsef-clip-marker', hidden: true });
  const root = host.attachShadow({ mode: 'open' });
  root.adoptedStyleSheets = [sheet];
  // YouTube listens for single keys everywhere; typing here must not pause or skip the video
  for (const kind of ['keydown', 'keypress', 'keyup']) host.addEventListener(kind, event => event.stopPropagation());

  // 1. find
  const chips = el('div', { className: 'row' }), hits = el('ul', { className: 'hits' }), found = el('p', { className: 'muted' });
  found.setAttribute('role', 'status');
  const words = el('input', { type: 'search', placeholder: '찾을 말' });
  words.setAttribute('aria-label', '자막에서 찾을 말');

  const shownRows = () => [...document.querySelectorAll('transcript-segment-view-model, ytd-transcript-segment-renderer')]
    .filter(row => row.getClientRects().length)
    .map(row => ({
      time: seconds(row.querySelector('.segment-timestamp, [class$="Timestamp"]')?.textContent ?? ''),
      text: (row.querySelector('.segment-text, [role="text"]')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
    })).filter(row => row.time != null && row.text);

  /** Opens YouTube's own transcript, as a person would, and waits until it has stopped growing. */
  async function readTranscript() {
    if (!shownRows().length) {
      document.querySelector('ytd-watch-metadata #description-inline-expander #expand, #description-inline-expander #expand')?.click();
      await wait(500);
      const open = document.querySelector('ytd-video-description-transcript-section-renderer button');
      if (!open) return [];
      open.click();
    }
    let before = -1, now = [];
    for (let i = 0; i < 25 && (!now.length || now.length !== before); i++) {
      before = now.length;
      await wait(400);
      now = shownRows();
    }
    return now;
  }

  async function lookUp(find, name) {
    const id = videoId(location.href);
    if (!id) return found.textContent = '영상을 먼저 열어 주세요.';
    if (!rows) {
      found.textContent = '자막을 여는 중…';
      const read = await readTranscript();
      if (videoId(location.href) !== id) return; // moved on to another video meanwhile
      if (!read.length) return found.textContent = '이 영상에는 펼쳐 볼 자막이 없습니다.';
      if (!read.some(row => /[가-힣]/.test(row.text))) return found.textContent = '한국어 자막이 아닙니다. 스크립트 창에서 한국어로 바꾼 뒤 다시 눌러 주세요.';
      rows = read;
      chips.replaceChildren(...EXPRESSIONS.map(expression => [expression, search(rows, expression.find).length]).filter(([, count]) => count)
        .map(([expression, count]) => button(`${expression.name} ${count}`, () => { use.value = expression.name; lookUp(expression.find, expression.name); })));
    }
    if (!find) return found.textContent = chips.childElementCount ? `자막 ${rows.length}줄. 표현을 누르면 나오는 곳을 보여 줍니다.` : '배울 표현이 이 자막에는 없습니다.';
    const lines = search(rows, find);
    found.textContent = `${name}: ${lines.length}곳. 누르면 그 순간으로 갑니다.`;
    hits.replaceChildren(...lines.map(line => el('li', {}, button(`${stamp(line.time).replace(/\.0$/, '')} ${line.text}`, () => {
      stopAt = null;
      video().currentTime = line.time;
      video().play();
    }))));
  }

  // 2. mark
  const times = { start: el('output', { textContent: '–' }), end: el('output', { textContent: '–' }) };
  const say = el('input', { type: 'text', placeholder: '들리는 문장' });
  const use = el('select', {}, el('option', { value: '', textContent: '표현 고르기' }),
    ...EXPRESSIONS.map(({ unit, name }) => el('option', { value: name, textContent: `${unit}. ${name}` })));
  const note = el('p');
  note.setAttribute('role', 'status');

  const setMark = (which, time) => {
    mark[which] = time == null ? undefined : Math.max(0, Math.round(time * 100) / 100);
    times[which].textContent = mark[which] == null ? '–' : stamp(mark[which]);
  };
  const press = which => {
    note.textContent = '';
    if (!videoId(location.href)) return note.textContent = '영상을 먼저 열어 주세요.';
    if (ad()) return note.textContent = '광고가 끝난 뒤에 눌러 주세요.';
    setMark(which, video().currentTime);
  };
  const nudge = (which, by) => { if (mark[which] != null) setMark(which, mark[which] + by); };
  const line = (which, label) => el('div', { className: 'row' }, button(label, () => press(which), { className: 'main' }), times[which],
    ...[-.5, -.1, .1, .5].map(by => {
      const b = button(`${by > 0 ? '+' : '−'}${Math.abs(by)}`, () => nudge(which, by), { className: 'nudge' });
      b.setAttribute('aria-label', `${label} ${Math.abs(by)}초 ${by > 0 ? '뒤로' : '앞으로'}`);
      return b;
    }));

  function hear(clip) {
    if (clip.start == null || clip.end == null) return note.textContent = '시작과 끝을 먼저 눌러 주세요.';
    if (ad()) return note.textContent = '광고가 끝난 뒤에 눌러 주세요.';
    video().currentTime = clip.start;
    stopAt = clip.end;
    video().play();
  }
  setInterval(() => {
    const player = stopAt != null && video();
    if (player && !player.seeking && player.currentTime >= stopAt) { player.pause(); stopAt = null; }
  }, 25);

  /** YouTube's public address for embedding tells the title, the channel and whether other sites may play it. */
  async function about(id) {
    try {
      const reply = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`);
      if (reply.ok) { const { title, author_name: channel } = await reply.json(); return { title, channel, embeds: true }; }
      return { title: document.title.replace(/ - YouTube$/, ''), channel: '', embeds: [401, 403].includes(reply.status) ? false : null };
    } catch { return { title: document.title.replace(/ - YouTube$/, ''), channel: '', embeds: null }; }
  }

  async function save() {
    const id = videoId(location.href), clip = { id, ...mark, say: say.value.trim(), use: use.value };
    const wrong = id ? problem(clip) : '영상을 먼저 열어 주세요.';
    if (wrong) return note.textContent = wrong;
    note.textContent = '저장하는 중…';
    const page = await about(id);
    if (page.embeds === false) return note.textContent = '이 영상은 다른 사이트에서 재생할 수 없게 되어 있어 쓸 수 없습니다.';
    const { clips: kept = [] } = await chrome.storage.local.get('clips'); // another tab may have added some
    await chrome.storage.local.set({ clips: [...kept, { ...clip, ...page }] });
    reset();
    note.textContent = page.embeds ? '저장했습니다.' : '저장했습니다. 다른 사이트에서 재생되는지는 확인하지 못했습니다.';
  }
  function reset() {
    mark = {}; stopAt = null; say.value = '';
    setMark('start'); setMark('end');
  }

  // 3. the list
  const list = el('ul'), count = el('h2');
  const text = () => JSON.stringify(clips, null, 1);
  function show(kept) {
    clips = kept;
    count.textContent = `모은 구간 ${clips.length}개`;
    list.replaceChildren(...clips.map((clip, i) => {
      const drop = button('지우기', async () => {
        const { clips: now = [] } = await chrome.storage.local.get('clips');
        await chrome.storage.local.set({ clips: now.filter(other => JSON.stringify(other) !== JSON.stringify(clip)) });
      });
      drop.setAttribute('aria-label', `${i + 1}번 지우기`);
      const place = videoId(location.href) === clip.id ? button('듣기', () => hear(clip))
        : el('a', { href: `https://www.youtube.com/watch?v=${clip.id}&t=${Math.floor(clip.start)}s`, textContent: '영상' });
      return el('li', { className: 'clip' }, el('span', { textContent: `${clip.say} (${(clip.end - clip.start).toFixed(1)}초)` }), el('span', { className: 'row' }, place, drop));
    }));
  }
  const download = () => {
    const link = el('a', { href: URL.createObjectURL(new Blob([text()], { type: 'application/json' })), download: 'korean-clips.json' });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };

  words.onkeydown = event => { if (event.key === 'Enter' && !event.isComposing) searchTyped(); };
  const searchTyped = () => { const find = typed(words.value); if (find) lookUp(find, words.value.trim()); else lookUp(); };
  root.append(el('section', {},
    el('h2', { textContent: '1. 자막에서 찾기' }),
    button('배울 표현 찾기', () => { hits.replaceChildren(); lookUp(); }, { className: 'main' }), chips,
    el('div', { className: 'row' }, words, button('찾기', searchTyped)), found, hits,
    el('h2', { textContent: '2. 구간 표시' }), line('start', '시작'), line('end', '끝'),
    el('label', {}, '문장', say), el('label', {}, '표현', use),
    el('div', { className: 'row' }, button('들어 보기', () => hear(mark)), button('저장', save, { className: 'main' })), note,
    count, list, el('div', { className: 'row' }, button('목록 파일 받기', download))));

  // YouTube changes videos without loading a page
  let last = videoId(location.href);
  document.addEventListener('yt-navigate-finish', () => {
    const id = videoId(location.href);
    if (id === last) return;
    last = id; rows = null;
    chips.replaceChildren(); hits.replaceChildren(); found.textContent = ''; note.textContent = '';
    reset(); show(clips);
  });

  chrome.storage.onChanged.addListener(changes => {
    if (changes.clips) show(changes.clips.newValue ?? []);
  });
  chrome.runtime.onMessage.addListener(message => {
    if (message !== 'toggle') return;
    host.hidden = !host.hidden;
    chrome.storage.local.set({ open: !host.hidden });
  });
  chrome.storage.local.get(['clips', 'open']).then(({ clips: kept = [], open }) => { show(kept); host.hidden = !open; });
  document.documentElement.append(host);
})();
