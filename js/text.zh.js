// Interface text for the Chinese edition (simplified). Same keys as text.en.js; see the notes there.
export const T = {
  menu: { lessons: '课程', how: '原理', letters: '字母', practice: '练习', signs: '招牌' },
  home: 'rsef，首页',
  progress: '进度',
  languages: '语言',
  continue: '继续',
  stop: '。',

  title: {
    home: 'rsef – 学会读韩文字母', step: (name) => `${name} – 韩文字母`,
    lesson: (name, title) => `${name}：${title} – 韩文字母`,
    how: '韩文字母的原理：方块、辅音和元音', letters: '韩文字母表和发音',
    practice: '韩文字母练习：读、听、写', signs: '读懂韩国的招牌 – 韩文字母', voices: '录音 – 韩文字母',
    keyboard: '韩文键盘打字练习 – 韩文字母',
    speak: '开口说韩语单词 – 韩文字母',
    speed: '练习快速读韩文 – 韩文字母',
    lines: '读整句韩文 – 韩文字母',
    carry: '学习进度 – 韩文字母',
  },

  audio: {
    listen: '听', slower: '慢一点', blocked: '点“听”播放录音。',
    failed: '录音没有加载出来。请检查网络，再点一次“听”。',
    failedTap: '录音没有加载出来。请检查网络后再试一次。',
  },

  offline: {
    title: '没有网络也能学', text: '你打开的课和下一课会保存在这台设备上，没有网络也能接着学。也可以把全部课程的录音一次存好。',
    save: (mb) => `保存全部录音（${mb} MB）`, saving: (n, all) => `正在保存：${n} / ${all}。你可以继续学习。`, stop: '停止',
    saved: '全部录音都已存在这台设备上。没有网络也能学完整个课程。', remove: '删除录音',
    failed: '没能全部保存。请检查网络和设备的剩余空间，然后从这里继续。',
  },

  name: {
    title: '用韩文写你的名字', teaser: '看看你的名字用韩文怎么写，一个方块一个方块地拆开看。', link: '写我的名字',
    intro: '韩语按照普通话的读音来写中国人的名字。输入你的名字，就能看到每个方块和里面的字母。',
    label: '你的名字', example: '王小明', how: '可以输入汉字或拼音。结果上方是我们采用的读音，如果有多音字读错了，请直接输入拼音。',
    also: '也有人这样写：', known: '里面的字母你都学过了。大声读出来吧！',
    after: (n) => `学完第 ${n} 课，你就能自己读出来。`, go: '开始学字母',
    missing: (names) => `没能读出：${names}。请输入简体汉字，或者用拼音，例如 wang xiaoming。`,
    rules: '这里按照韩国的官方规则（外来语标记法）书写。韩国人有时也用韩语的汉字音来读中国人的名字，写法会完全不同。',
    copy: '复制', copied: '已复制。', copyFailed: '没能复制。请选中上面的方块自己复制。',
    picture: '保存为图片', share: '分享图片', caption: '我的韩文名字', hand: '动手写一写', handText: '按顺序列出了用到的字母。每个方块都从左到右、从上到下写。',
    private: '你输入的名字只留在这个浏览器里，不会保存，也不会发送。',
  },

  remind: {
    title: '让日历提醒你', text: (days) => `今天的词明天会再出现，过几天还会再来一次。在日历里为接下来的${days}天每天留出十分钟，到时间它就会提醒你。`,
    at: '每天的时间', google: 'Google 日历', file: '其他日历（文件）',
    event: '韩文字母：十分钟', details: '先复习到期的词，再学下一课：', done: '请在日历里保存这个日程。以后随时可以在那里修改或删除。',
  },

  install: {
    title: '添加到主屏幕', text: '以后可以像应用一样直接打开，不用再找网页。', textApple: '以后可以像应用一样直接打开，不用再找网页；即使一周没来，Safari 也不会删除你的学习进度。', add: '添加到主屏幕',
    steps: ['点浏览器的分享按钮。', '选择“添加到主屏幕”。'], moves: '新图标里没有你现在的进度，请用链接带过去：',
  },

  carry: {
    title: '带走学习进度', teaser: '学习进度只保存在这个浏览器里。用一个链接，就能把它带到另一台设备，或者留一份备份。',
    link: '获取链接', linkNew: '已经在别的设备上开始学了？把进度带过来',
    why: '学习进度只保存在这个浏览器里。如果用 Safari 上网七天都没有回到这里，Safari 还会把进度删掉。',
    nothing: '这个浏览器里还没有可以带走的进度。学完一课后，这里会出现你的链接。',
    how: '把这个链接发给自己，在另一台设备上用你想用来学习的浏览器打开。也可以存在备忘录里作为备份。链接里是到目前为止的进度，之后学了新内容，请重新获取。',
    label: '你的链接', copy: '复制链接', copied: '已复制。', copyFailed: '没能复制。链接已经选中，请自己复制。',
    share: '分享链接', shareTitle: '我的韩文字母学习进度',
    inside: '链接里有学完的课、要复习的单词、容易混淆的音和阅读速度。没有你的名字或邮箱，也不会发送给我们。',
    paste: '把进度带到这里', pasteHow: '一般打开链接就行。如果链接在别的浏览器或应用里打开，请把它粘贴到这里。', pasteLabel: '另一台设备上的链接', read: '读取链接',
    found: (lessons, words) => `这个链接里有学完的 ${lessons} 课和要复习的 ${words} 个单词。`,
    both: '这个浏览器里也有进度，不会丢失。每一课保留较高的分数，每个单词保留最近一次复习的记录。',
    add: '加到这个浏览器', leave: '不加', added: '进度已经带过来了',
    notKept: '这个浏览器不保存任何内容，可能是因为开着无痕窗口。关闭窗口后进度会消失。',
    bad: '链接不完整或已损坏。请在另一台设备上重新复制整个链接。',
  },

  lessons: {
    firstTitle: '学会读韩文字母', title: '课程',
    intro: '从造字原理开始，借助拼音和汉字，学会读写韩文字母（한글）。所有录音都来自韩语母语者。从哪里开始都可以，随时能从菜单切换。',
    seeHow: '先看原理', jumpIn: '直接上第1课',
    stillOpen: (name) => `“${name}”还没有学完。`,
    due: (n) => `有${n}个词该复习了。`,
    startOver: '从头开始', reviewNow: '现在复习', next: '下一课',
    scope: '这里只教字母的读写，不教韩语语法。学习进度只保存在这个浏览器里。',
    voices: (names) => `录音：${names}，由志愿者录制，发布在 Wikimedia Commons。`, sources: '来源和许可',
  },

  lesson: {
    name: (id) => `第${id}课`,
    result: (percent) => `一次答对 ${percent}%`,
    another: '值得再看一遍的词：', comeBack: '。今天的词从明天起会再出现，供你复习。',
    noMistakes: '全部答对。今天的词从明天起会再出现，供你复习。',
    missed: (n) => `练习答错的${n}题`,
    shaky: '有些内容还不太熟。先把答错的题再练一遍，后面会更轻松。',
    last: '这是最后一课。接下来试着读读真实的招牌和菜单吧。',
    nextUp: (title) => `下一课：${title}`, again: '再来一遍', all: '全部课程', start: '开始',
    inside: '这一课的字母和单词',
  },

  review: {
    name: '复习', result: (percent) => `你记住了 ${percent}%`,
    missed: '答错的词很快会再出现，其他的词会隔得更久。', more: '今天的复习到这里就够了。想多练一会儿的话，还有别的词。', allRight: '这些词下次会隔得更久再出现。',
  },

  check: {
    name: '所有字母各考一次', start: '检查所有字母',
    text: '大约20道短题，合起来用到这门课的所有字母，包括收音。可以在学完最后一课后做；如果你已经认识一些韩文字母，也可以先做，看看需要学哪几课。',
    perfect: '所有字母都答对了。你已经会读韩文字母了！', where: '答错的单词出自这几课：',
  },

  practice: {
    name: '练习', title: '练习', finished: '这一轮完成了',
    kinds: {
      mix: '混合练习', strength: '相近的音：松音、送气音、紧音（听高低）', vowels: '相近的音：ㅗ、ㅜ、ㅓ、ㅡ', finals: '相近的音：收音ㄴ、ㅁ、ㅇ', stops: '相近的音：收音ㄱ、ㅂ、ㅅ',
      read: '读出来，选对应的录音', faces: '读招牌和手写字',
      pick: '听录音，选写法', build: '听录音，拼出单词', write: '凭记忆书写', decode: '读你已经认识的词',
    },
    intro: (n) => `从哪里开始都可以。一轮最多${n}题，答错的会再出现一次。`,
    what: '练什么', which: '用哪些词', done: '我学完的课', upTo: (n) => `第1至${n}课`, all: '全部课程',
    mixUps: '你常混淆的音：', mixUpsStart: '练习这些音',
    fixed: '“相近的音”总是用固定的几组词，不受所选范围影响。每天听一小会儿，比一次听很久更好。',
    none: '这个范围里还没有合适的词，换一个更大的范围试试。',
    start: '开始一轮', another: '再来一轮', change: '换个练习', lookUp: '查字母',
    lab: '或者随便拼拼看', labText: '组合字母，找出藏起来的单词。',
  },

  // ---------- 题目 ----------
  step: {
    meet: '边听边看整体的形状', apart: '拆开来看',
    which: '你听到的是哪一个？',
    yesMeans: (word, means) => ['对了。', word, `的意思是“${means}”。`],
    itIs: (word) => ['答案是', word, '。'],
    withBottom: (letter) => ['下面有', letter, '。'], noBottom: (letter) => ['下面没有', letter, '。'],
    with: (letter) => ['是', letter], not: (letter) => ['，不是', letter, '。'],
    listenAgain: '再听一遍。', lookAgain: '再看看上面的字。',

    read: '自己读', readNew: '这个词你没学过，但每个字母都认识。先读出声，再选出对应的录音。',
    readKnown: '先读出声，再选出对应的录音。',
    itsTake: (name) => `选${name}`, playTake: (name) => `播放${name}`,
    readRight: (word, means, isNew) => ['对了。', word, `的意思是“${means}”。`, isNew && '没人教过你这个词，你自己读出来了。'],
    readWrong: (word, means) => ['不是这个。', word, `的意思是“${means}”。再听一遍，比较一下。`],

    whichWord: '这是哪个词？', style: (label) => `字体：${label}`,

    sideBySide: (ok, word) => [ok ? '对了，是' : '答案是', word, '。放在一起听听看：'], hear: (word) => `听${word}`,
    pitch: '线表示这段录音里声音的高低，圆点是起点。',

    slides: (letter, block) => [letter, '搬到', block, '的空位上。'],
    hSilent: (h, first) => [h, '消失，', first, '搬到下一块。'],
    secondSlides: (first, second) => [first, '留下，', second, '搬到下一块。'],
    hPuffs: (first, h) => ['读', first, '，', h, '让后面的字母送气。'],
    oneSaid: (said, silent) => ['读', said, '，不读', silent, '。'],
    tightens: (letter) => ['后面的', letter, '变成紧音。'],
    turnsBefore: (letter, next, to) => [letter, '在', next, '前面读成', to, '。'],
    turnsAfter: (letter, before, to) => [letter, '在', before, '后面读成', to, '。'],
    melts: (a, b, to) => [a, '和', b, '合成', to, '。'],
    twoWays: '写法和读法不一样', itIsSaid: (said) => ['读作', said, '。'],
    howSaid: '怎么读？', howSaidText: '先读出声。哪一个写出了你的读音？',
    linkReply: (ok, why) => [ok ? '对了。' : '不对。', why, '听一听：'],

    build: '听到什么，就拼什么', undo: '撤销',
    built: (means) => `对了，意思是“${means}”。`,
    sameSound: (word) => ['读音对了，两个听起来一样。不过这个词写作', word, '。'],
    youBuilt: (got, word, letters) => ['你拼的是', got, '，答案是', word, '（', letters, '）。'],

    clear: '清除', writingArea: (s) => `书写${s}的区域`, partOf: (word) => ['这一块是', word, '的一部分。'],
    trace: '描一遍', traceText: '按数字的顺序写。点小字母可以看笔顺。一边写一边读出声。', hideGuide: '隐藏范字',
    recall: '现在凭记忆写', recallText: '不看范字，写出同一块。', compare: '对照',
    compareText: '每一笔都有吗？都在正确的一边吗？', tryAgain: '再写一次', looksRight: '写对了',
    strokes: (letter, n) => `${letter}：${n}画。看笔顺`,

    decode: '这个词你已经认识', decodeText: '一块一块读出声。这是什么？', hint: '需要提示吗？',
    decoded: '你自己读出来了。韩国人是这样说的：', decodeWrong: (means) => `写的是“${means}”。韩国人是这样说的：`,
  },

  // ---------- 原理 ----------
  lab: {
    tall: (vowel, onset) => [vowel, '是竖的，写在', onset, '的右边。'],
    flat: (vowel, onset) => [vowel, '是横的，写在', onset, '的下面。'],
    coda: (coda) => [coda, '写在最下面。'],
    realWord: (word, means) => ['这是一个真实的词：', word, `，“${means}”。`],
    notWord: '这一块你会读，不过它不是藏起来的单词。',
    found: (n, all) => `找到的单词：${n} / ${all}`,
    consonant: '声母', vowel: '元音', bottom: '收音', none: '无',
  },
  how: {
    title: '韩文字母的原理',
    intro: '韩文字母创制于1440年代，目的就是让人容易学会。几条规则就能解释几乎所有字母。这一页的字母都不用背。',
    vowels: '元音：天、地、人', vowelsText: '最初的元音只有三个形象：圆点是天，横线是地，竖线是人。点放在人的左右、地的上下，就得到不同的元音。后来圆点写成了短线。短线变成两条，前面就多一个很短的 i。',
    blocks: '字母拼成方块', blocksText: '一个方块就是一个音节：先写声母，再写元音，有时下面还有一个收音。这很像用偏旁拼成汉字，但部件表示的是声音，不是意思。试着拼一拼。',
    mouth: '辅音：发音时的口型', mouthText: '五个基本形状画的是嘴、舌头和喉咙。图中的脸朝左。', mouthLabel: (j) => `发${j}时嘴部的侧面图`,
    strokes: '多一笔，声音更强', strokesText: '其他辅音都从这五个来。加一笔，声音更强，多数会送气；写两遍，喉咙绷紧，不送气。点任何一个字母都可以听。',
    linking: '收音会搬进空位', linkingText: '方块开头的ㅇ不发音，是一个空位。如果前一块有收音，它就搬到这个空位上。음악（音乐）读作으막。普通话里“西安”不会读成“先”，韩语正好相反。',
    linkingTry: '听一听，试一试',
    changes: '相邻的音会互相改变', changesText: '有些辅音挨在一起，读音会互相影响。국민（国民）读成궁민，북한（北韩）读成부칸。학교（学校）读成학꾜。写法不变，所以总能看出它原来是哪个字。',
    guess: '只用规则，猜猜看', yes: '对了。', no: '不对。',
    start: '开始第1课', practice: '去练习',
  },

  // ---------- 字母表 ----------
  letters: {
    abc: '拼音和韩文对照表', chart: '一页看完40个字母（可打印）', compare: '对比听容易混淆的音',
    compareTitle: '容易混淆的音', compareTeaser: '两个单词只差一个字母，由同一个人朗读。想听几遍都行，听好了再测测耳朵。',
    sheets: '书写练习纸（可打印）',
    title: '全部字母', intro: '点一个字母，看笔顺和发音，听真实的单词。',
    more: (n) => `还有${n}个`, hear: (word, means) => `听${word}（${means}）`, practise: (id) => `在第${id}课练习`,
    name: '名称：', names: '字母的名称',
    namesText: [
      '别人口头告诉你怎么拼写时，会用到字母的名称。辅音的名称由字母本身构成：先加ㅣ，再放到으的下面。所以ㄴ叫니은，ㅁ叫미음。只有三个的第二块不一样：기역（不是기윽）、디귿、시옷。双写的字母前面加쌍（双）。',
      '元音的名称就是它的读音：ㅏ叫아。名称目前还没有录音，不过你已经能读出来了，大声念一念吧。结尾的ㅅㅈㅊㅌㅎ读音都一样：舌尖抵住，突然停下。',
    ],
    same: '不用分辨的区别', sameText: '有些字母写法不同，但在日常韩语里听起来一样。听不出区别很正常，多数韩国人也不区分。写法跟着单词记就好，练习里不会让你用耳朵分辨它们。',
    double: '两个收音写在一起', doubleText: '方块下面可以并排写两个字母，这样的组合有十一种。平时只读其中一个，后面接元音时两个都能听到。还有ㄳ和ㄽ，但很少见到。', doubleTry: '练习一下',
    different: '值得花力气分辨的区别', differentText: '刚开始可能觉得一样，但对韩国人来说是不同的音，弄混了会变成另一个词。',
    shared: '从拼音和汉字找线索',
    sharedText: [
      '韩语里有大量汉字词。知道一个字的拼音，常常能猜到它的韩语读音，特别是收音。规则有例外，拿不准的时候当作线索就好。',
      '外来语也有固定的写法。不过这只是写法，说韩语时请发韩语的音：ㅍ是双唇音，不是 f。',
    ],
  },

  // ---------- 开口说 ----------
  speak: {
    title: '开口说一说', link: '录下自己的声音', after: '开口说这些单词',
    teaser: '录一个单词，然后连着听韩国人的声音和你自己的声音。',
    tabs: ['单词', '低起还是高起'],
    intros: ['先听，再录。录完后会先放韩国人的声音，再放你的声音。哪里不一样？',
      '把两个单词都录下来。第一个从低处开始，第二个从高处开始。我们会测出你的声音从多高开始。'],
    record: '录音', again: '重新录', stop: '停止', now: '请说。', silent: '没有听到声音。请离麦克风近一点，再试一次。',
    mine: '我的声音', both: '连着听', korean: '韩国人', you: '你',
    next: '下一个单词', nextPair: '下一组',
    higher: (a, b) => ['对了：', b, '的起点比', a, '高，和韩国人一样。'],
    same: (a, b) => ['两个单词的起点差不多高。', a, '再低一点开始，', b, '像第一声那样从高处开始。'],
    lower: (a, b) => [a, '的起点比', b, '还高。应该反过来：', a, '低，', b, '高。'],
    unmeasured: (w) => ['没能测出', w, '的起点。请说得慢一点、大声一点。'],
    onlyStart: '这里只测每个单词从多高开始。气流够不够强、紧音够不够紧，要靠你自己的耳朵判断。',
    privacy: '录音只留在这台设备上，不会发送到任何地方，离开本页就会消失。',
    problems: {
      denied: '浏览器没有使用麦克风的权限。请在浏览器设置中允许本站使用麦克风，再试一次。',
      none: '没有找到麦克风。请接上麦克风，再试一次。',
      failed: '录音没有成功。请再试一次。',
      old: '这个浏览器不能录音。请使用最新版的 Chrome、Safari、Edge 或 Firefox。',
    },
  },

  // ---------- 读得更快 ----------
  speed: {
    title: '读得更快', link: '练习阅读速度',
    teaser: '认识字母是一回事，不停顿地读出来是另一回事。计时读十个单词试试。',
    intro: '把单词大声读出来，读完马上看下一个。看整个方块，不要一个字母一个字母地看。',
    round: (n, all) => `第${n}遍（共${all}遍）`, newWords: (n) => `学过的${n}个单词，一次出现一个。点“开始”后计时。`,
    sameWords: '还是这些单词，顺序不同。', start: '开始', next: '读完了',
    check: '对一对', checkText: '点单词听录音。读得不一样的，做个记号。', missed: '读错了', missedWord: (w) => `${w}读错了`, checked: '对完了',
    rate: (n) => `每分钟${n}个音节`,
    first: '把同样的单词再读一遍，应该会更顺。', faster: '比第一遍快。', steady: '这次没有更快。没关系，读得顺比读得快更重要。',
    careful: '读错的有点多。先不管时间，慢慢读，直到全部读对。速度自然会跟上来。',
    again: '再读一遍', newList: '换一组单词',
    record: '读新单词的速度', recordText: '刚练过的单词总会越读越快。真正看得出进步的，是读一组新单词的速度。最下面是最近一次，读错三个以上的不计入。',
  },

  // ---------- 键盘 ----------
  keyboard: {
    title: '用韩文键盘打字', link: '练习韩文键盘', label: '韩文键盘', which: '练哪些键',
    teaser: '记住字母在键盘上的位置，就能发消息、查单词。练习时不需要韩文键盘。',
    intro: '照着单词打字，点下面的按键或用自己的键盘都可以。',
    levels: ['中间一排', '加上面一排', '加下面一排', '使用 Shift'],
    hint: '提示下一个键',
    wrong: (got, want) => ['刚才按的是', got, '。请找', want, '。'],
    done: (n, slips) => `打完了${n}个单词，${slips === 0 ? '一次都没按错' : `按错${slips}次`}`,
    next: (level) => `下一步：${level}`, again: '再来一轮',
    rules: '打字规则',
    ruleList: [
      '左边是辅音，右边是元音。',
      '按书写顺序打字母，方块会自动拼好。打나비的时候会先看到납，打出ㅣ以后，ㅂ就移到下一块。',
      '按住 Shift 打出紧音：Shift + ㄱ是ㄲ。ㅒ和ㅖ也一样。',
      '组合元音要按两个键：先ㅗ后ㅏ就是ㅘ。两个收音也一样：先ㄹ后ㄱ就是ㄺ。',
      'r、s、e、f 这四个键打出来是ㄱ、ㄴ、ㄷ、ㄹ。本站的名字就是这么来的。',
    ],
    own: '在自己的设备上使用', ownText: '在这个页面，你的键盘已经可以当韩文键盘用。要在别处打韩文，就把韩语加入键盘语言，选择“2-Set”或“标准”布局。不同设备上的菜单名称可能略有不同。',
    ownSteps: [
      ['Windows', '设置 › 时间和语言 › 语言和区域 › 添加语言 › 韩语。用 Windows 键 + 空格切换，再按右侧 Alt 键在韩文和英文字母之间切换。'],
      ['Mac', '系统设置 › 键盘 › 输入法 › 编辑 › + › 韩语 › 2-Set。用 Control + 空格或地球仪键切换。'],
      ['iPhone、iPad', '设置 › 通用 › 键盘 › 键盘 › 添加新键盘 › 韩语 › 标准。用地球仪键切换。'],
      ['Android（Gboard）', 'Gboard 设置 › 语言 › 添加键盘 › 韩语 › 2-Bulsik。用地球仪键切换，或长按空格键。'],
    ],
  },

  // ---------- 招牌 ----------
  signs: {
    title: '读真实的招牌', intro: '韩国的招牌和菜单上，有很多汉字词、外来语和你熟悉的地名。这里会用到所有课的字母，读不出来的，学完再回来看。',
    where: (means) => `哪个是“${means}”？`, says: (ok, word, means) => [ok ? '对了，' : '不对，', word, `是“${means}”。`],
    done: (n, thing) => `${n}个全部读对了。${thing}你都会读了。`, again: '再来一次',
    study: '先看着意思读出声，然后把意思藏起来。', hide: '隐藏意思',
    looks: '同一个字母，不同的字体', looksText: '招牌、书本和手写字，跟课本上的样子不完全一样。容易认错的主要是这五个字母。',
    practise: '练习阅读',
    faces: { serif: '书本', sign: '店铺招牌', road: '路牌', round: '海报', pen: '手写', brush: '毛笔' },
  },

  lines: {
    title: '读一整句', link: '读整句', teaser: '招牌上只有一个词。这里有十个完整的句子，比如短信和地铁广播。',
    intro: '不会韩语也没关系。每句里都有一读就能认出来的名字、外来语或汉字词。先读出声来，再回答。',
    at: (n, all) => `第${n}句，共${all}句`, right: '答对了。', wrong: '不对。', next: '下一句', end: '看结果',
    voices: '整句还没有录音。做成按钮的词可以听。',
    score: (n, all) => `${all}句里你读懂了${n}句`, good: '你自己读了韩文，也读出了意思。学字母就是为了这个。',
    missed: '答错的句子：', more: '把答错的句子再读一遍：慢慢来，一个字一个字地读出声。', again: '再读一遍',
  },

  voices: {
    title: '录音', intro: '每个词都由志愿者录制，发布在 Wikimedia Commons。点单词可以打开原始页面。',
    converted: '。文件转换成了 MP3，其他没有改动。',
    lettering: '字体', letteringText: '招牌页面使用的字体都是免费字体，采用 SIL Open Font License：',
  },

  feedback: {
    label: '意见反馈', ask: '课程对你有帮助吗？', about: '只有四个简短的问题，无需登录，会打开 Google 表单。',
    write: '写下你的意见', no: '不用了', footer: '有不明白的地方，或者发现了错误？',
  },

  analytics: {
    label: '访问统计', ask: '可以用 Google Analytics 统计你的访问和学习情况（答题结果、在哪里停下、哪些音容易混）吗？它会使用 Cookie，帮助我们了解哪些课需要改进。无论怎么选，课程内容都一样。',
    allow: '允许', deny: '不允许',
    on: '我们用 Google Analytics（使用 Cookie）统计访问和学习情况（答题结果、在哪里停下、哪些音容易混），不记录姓名。', off: '目前没有统计你的访问。',
    turnOff: '关闭统计', turnOn: '允许统计',
  },
};
