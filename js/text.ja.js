// Interface text for the Japanese edition. Same keys as text.en.js; see the notes there.
export const T = {
  menu: { lessons: 'レッスン', how: 'しくみ', letters: '文字', practice: '練習', signs: '看板' },
  home: 'rsef、ホーム',
  progress: '進みぐあい',
  languages: '言語',
  continue: '続ける',
  stop: '。',

  title: {
    home: 'rsef – ハングルの読み方を学ぶ', step: (name) => `${name} – ハングル`, how: 'ハングルのしくみ', letters: '文字の表 – ハングル',
    practice: '練習 – ハングル', signs: '看板を読む – ハングル', voices: '声 – ハングル',
  },

  audio: {
    listen: '聞く', slower: 'ゆっくり', blocked: '「聞く」を押すと音が流れます。',
    failed: '音声を読み込めませんでした。接続を確認して、もう一度「聞く」を押してください。',
    failedTap: '音声を読み込めませんでした。接続を確認して、もう一度お試しください。',
  },

  lessons: {
    firstTitle: 'ハングルを読もう', title: 'レッスン',
    intro: '日本語の音と漢字の知識を手がかりに、ハングルの読み書きを学びます。音声はすべて韓国語話者の録音です。どこから始めてもかまいません。メニューからいつでも移れます。',
    seeHow: 'まず、しくみを見る', jumpIn: 'レッスン1を始める',
    stillOpen: (name) => `「${name}」が途中です。`,
    due: (n) => `復習する単語が${n}個あります。`,
    startOver: '最初からやり直す', reviewNow: '復習する', next: '次はここ',
    scope: '学ぶのは文字の読み書きで、韓国語の文法は扱いません。進みぐあいは、このブラウザーだけに保存されます。',
    voices: (names) => `声：${names}（Wikimedia Commonsに録音を提供したボランティア）。`, sources: '出典とライセンス',
  },

  lesson: {
    name: (id) => `レッスン${id}`,
    result: (percent) => `一回で正解：${percent}%`,
    another: 'もう一度見ておきたい単語：', comeBack: '。今日の単語は、明日また復習に出ます。',
    noMistakes: '間違いなし。今日の単語は、明日から復習に出ます。',
    missed: (n) => `間違えた${n}問を練習する`,
    shaky: 'まだあやふやなところがあります。間違えた問題をもう一度練習しておくと、次が楽になります。',
    last: 'これが最後のレッスンでした。今度は、本物の看板やメニューを読んでみましょう。',
    nextUp: (title) => `次へ：${title}`, again: 'もう一度', all: 'レッスン一覧', start: '始める',
  },

  review: {
    name: '復習', result: (percent) => `${percent}%覚えていました`,
    missed: '間違えた単語は明日また出ます。ほかの単語は、もう少し間をあけて出ます。', allRight: 'この単語は、次はもっと間をあけて出ます。',
  },

  practice: {
    name: '練習', title: '練習', finished: '練習が終わりました',
    kinds: {
      mix: 'いろいろ混ぜて', finals: '似た音：三つの「ん」ㄴ・ㅁ・ㅇ', stops: '似た音：三つの「っ」ㄱ・ㅂ・ㅅ', vowels: '似た音：二つの「オ」と二つの「ウ」', strength: '似た音：平音・激音・濃音',
      read: '読んで、合う音声を選ぶ', faces: '看板や手書きの文字を読む',
      pick: '聞いて、つづりを選ぶ', build: '聞いて、組み立てる', write: '思い出して書く', decode: '知っている言葉を読む',
    },
    intro: (n) => `好きなところから始められます。一回は最大${n}問で、間違えた問題はもう一度出ます。`,
    what: '練習の内容', which: '使う単語', done: '終えたレッスン', upTo: (n) => `レッスン1〜${n}`, all: 'すべてのレッスン',
    mixUps: 'よく聞き間違える音：', mixUpsStart: 'この音を練習する',
    fixed: '「似た音」の練習では、どの単語を選んでも、いつも同じ組み合わせが出ます。',
    none: 'この範囲には、まだ合う単語がありません。範囲を広げてみてください。',
    start: '始める', another: 'もう一回', change: '内容を変える', lookUp: '文字を調べる',
    lab: 'ブロックで遊ぶ', labText: '文字を組み合わせて、隠れた単語を探しましょう。',
  },

  // ---------- 問題 ----------
  step: {
    meet: '聞きながら、全体の形を見る', apart: '分けて見る',
    which: 'どちらが聞こえましたか？',
    yesMeans: (word, means) => ['正解。', word, `は「${means}」です。`],
    itIs: (word) => ['正解は', word, '。'],
    withBottom: (letter) => ['下に', letter, 'があります。'], noBottom: (letter) => ['下に', letter, 'はありません。'],
    with: (letter) => [letter, 'です。'], not: (letter) => [letter, 'ではありません。'],
    listenAgain: 'もう一度聞いてみましょう。', lookAgain: '上の文字をもう一度見てみましょう。',

    read: '自分で読む', readNew: '初めての単語ですが、文字はすべて習いました。声に出して読んでから、合う音声を選んでください。',
    readKnown: '声に出して読んでから、合う音声を選んでください。',
    itsTake: (name) => `${name}を選ぶ`, playTake: (name) => `${name}を聞く`,
    readRight: (word, means, isNew) => ['正解。', word, `は「${means}」です。`, isNew && '習っていない単語を、自分の力で読めました。'],
    readWrong: (word, means) => ['違います。', word, `は「${means}」です。もう一度聞き比べてみましょう。`],

    whichWord: 'どの単語でしょう？', style: (label) => `書体：${label}`,

    sideBySide: (ok, word) => [ok ? '正解。' : '正解は', word, ok ? 'です。並べて聞いてみましょう。' : '。並べて聞いてみましょう。'], hear: (word) => `${word}を聞く`,
    pitch: '線は、この録音の声の高さです。点が出だしの高さを示します。',

    slides: (letter, block) => [letter, 'が', block, 'の席に移ります。'],
    hSilent: (h, first) => [h, 'は消え、', first, 'が隣の席に移ります。'],
    secondSlides: (first, second) => [first, 'は残り、', second, 'が隣の席に移ります。'],
    hPuffs: (first, h) => [first, 'を発音し、', h, 'は次の文字に強い息を加えます。'],
    oneSaid: (said, silent) => [said, 'を発音し、', silent, 'は発音しません。'],
    tightens: (letter) => ['次の', letter, 'は濃音になります。'],
    twoWays: 'つづりと発音が違う単語', itIsSaid: (said) => ['発音は', said, 'です。'],
    howSaid: 'どう発音しますか？', howSaidText: '声に出して読んでください。その発音を表しているのはどれですか？',
    linkReply: (ok, why) => [ok ? '正解。' : '違います。', why, '聞いてみましょう。'],

    build: '聞こえたとおりに組み立てる', undo: '一つ戻す',
    built: (means) => `正解。「${means}」です。`,
    sameSound: (word) => ['音は合っています。同じ発音ですが、この単語は', word, 'と書きます。'],
    youBuilt: (got, word, letters) => ['作ったのは', got, '。正解は', word, '（', letters, '）です。'],

    clear: '消す', writingArea: (s) => `${s}を書く場所`, partOf: (word) => ['このブロックは', word, 'の一部です。'],
    trace: 'なぞって書く', traceText: '番号の順に書きます。小さい文字を押すと、書き順が動きます。音を声に出しながら書きましょう。', hideGuide: '見本を隠す',
    recall: '思い出して書く', recallText: '同じブロックを、見本なしで書いてみましょう。', compare: '見比べる',
    compareText: '線は全部ありますか？ 正しい側についていますか？', tryAgain: 'もう一度', looksRight: 'よく書けた',
    strokes: (letter, n) => `${letter}：${n}画。書き順を見る`,

    decode: 'もう知っている言葉です', decodeText: '一ブロックずつ、声に出して読んでください。何のことでしょう？', hint: 'ヒントを見る',
    decoded: '自分で読めました。韓国語ではこう発音します。', decodeWrong: (means) => `「${means}」と書いてあります。韓国語ではこう発音します。`,
  },

  // ---------- しくみ ----------
  lab: {
    tall: (vowel, onset) => [vowel, 'は縦長なので、', onset, 'の右に置きます。'],
    flat: (vowel, onset) => [vowel, 'は横長なので、', onset, 'の下に置きます。'],
    coda: (coda) => [coda, 'はいちばん下です。'],
    realWord: (word, means) => ['本当にある単語です：', word, `「${means}」。`],
    notWord: 'このブロックも読めますが、隠れた単語ではありません。',
    found: (n, all) => `見つけた単語：${n} / ${all}`,
    consonant: '子音', vowel: '母音', bottom: '下の子音', none: 'なし',
  },
  how: {
    title: 'ハングルのしくみ',
    intro: 'ハングルは、だれでも覚えやすいようにと1440年代に作られた文字です。いくつかの規則で、ほとんどが説明できます。このページの文字を暗記する必要はありません。',
    blocks: '文字を組んでブロックにする', blocksText: '一つのブロックが一音節です。かなと違って、中を子音と母音に分けられます。漢字のへんとつくりのように部品を組みますが、部品が表すのは意味ではなく音です。いろいろ組み合わせてみましょう。',
    mouth: '子音は口の形', mouthText: '基本の五つは、発音するときの口やのどの形を描いたものです。図の顔は左を向いています。', mouthLabel: (j) => `${j}を発音するときの口を横から見た図`,
    strokes: '線を足すと、音が強くなる', strokesText: 'ほかの子音は、この五つから作られます。線を足すと音が強くなり、多くは強い息が加わります（激音）。二つ並べると、のどを詰めた音になります（濃音）。文字を押すと音が聞けます。',
    vowels: '母音は長い線と短い線', vowelsText: '縦か横の長い線から始めます。短い線をどちら側につけるかで母音が変わり、二本にするとヤ行になります。',
    linking: '下の文字は空いた席に移る', linkingText: 'ブロックの最初のㅇは音がない「空席」です。前のブロックが子音で終わると、その子音がそこに移ります。「はん + おう」が「はんのう（反応）」になるのと似ています。음악（音楽）は으막と発音します。',
    linkingTry: '聞いて試す',
    guess: '規則だけで当ててみよう', yes: '正解。', no: '違います。',
    start: 'レッスン1を始める', practice: '練習する',
  },

  // ---------- 文字 ----------
  letters: {
    title: '文字の表', intro: '文字を押すと、書き順と発音、その文字を使った単語の音声が出ます。',
    more: (n) => `あと${n}個`, hear: (word, means) => `${word}（${means}）を聞く`, practise: (id) => `レッスン${id}で練習する`,
    same: '聞き分けなくてよい違い', sameText: 'つづりは違っても、日常の韓国語では同じ音になる文字があります。違いが聞こえなくても心配いりません。多くの韓国人も区別していません。つづりは単語ごとに覚えましょう。練習で聞き分けを求めることはありません。',
    double: '二つ並ぶパッチム', doubleText: 'ブロックの下に二つ並ぶ組み合わせは11種類あります。発音するのは片方だけで、次に母音が来ると両方が聞こえます。ほかにㄳとㄽもありますが、ほとんど見かけません。', doubleTry: '練習する',
    different: '聞き分ける価値のある違い', differentText: '初めは同じに聞こえるかもしれませんが、韓国語では別の音です。混同すると、別の単語になることがあります。',
    shared: '漢字とカタカナ語を手がかりに',
    sharedText: [
      '韓国語には、漢字がもとになった単語がたくさんあります。音読みを知っていれば、パッチムの見当がつきます。例外もあるので、迷ったときの手がかりとして使ってください。',
      'カタカナ語にも決まった対応があります。ただし、これは書き方の話です。発音するときは、韓国語の音を使いましょう。',
    ],
  },

  // ---------- 看板 ----------
  signs: {
    title: '看板を読んでみよう', intro: '韓国の看板やメニューには、地名やカタカナ語、漢字の言葉がたくさんあります。全レッスンの文字を使うので、読めないものがあれば、あとでまた来てください。',
    where: (means) => `「${means}」はどれ？`, says: (ok, word, means) => [ok ? '正解。' : '違います。', word, `は「${means}」です。`],
    done: (n, thing) => `${n}個すべて読めました。もう${thing}が読めます。`, again: 'もう一度',
    study: 'まず意味を見ながら声に出して読み、それから意味を隠してください。', hide: '意味を隠す',
    looks: '同じ文字、違う書体', looksText: '看板や本、手書きの文字は、教科書の形とは少し違います。迷いやすいのは、ほぼ次の五つです。',
    practise: '読む練習をする',
    faces: { serif: '本', sign: '店の看板', road: '道路標識', round: 'ポスター', pen: '手書き', brush: '筆文字' },
  },

  voices: {
    title: '声', intro: '単語の音声は、ボランティアが録音し、Wikimedia Commonsで公開しているものです。単語を押すと、もとのページが開きます。',
    converted: '。OggファイルをMP3に変換したほかは、変更していません。',
    lettering: '書体', letteringText: '看板のページの書体は、SIL Open Font Licenseで公開されている無料のものです：',
  },

  feedback: {
    label: 'ご意見', ask: 'レッスンは役に立っていますか？', about: '短い質問が4つです。ログインは不要で、Googleフォームが開きます。',
    write: '意見を送る', no: '今はしない', footer: 'わかりにくいところや間違いを見つけたら：',
  },

  analytics: {
    label: '訪問の統計', ask: '訪問とレッスンの結果を、Googleアナリティクスで集計してもよいですか？ Cookieを使い、改善が必要なレッスンを知るために役立てます。どちらを選んでも、内容は同じです。',
    allow: '許可する', deny: '許可しない',
    on: '訪問とレッスンの結果を、名前なしで、Googleアナリティクス（Cookieを使用）で集計しています。', off: '訪問は集計していません。',
    turnOff: '集計を止める', turnOn: '集計を許可する',
  },
};
