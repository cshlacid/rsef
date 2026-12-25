// Interface text for the edition in traditional characters, written for Taiwan. Same keys as text.en.js; see the notes there.
export const T = {
  menu: { lessons: '課程', how: '原理', letters: '字母', practice: '練習', signs: '招牌' },
  home: 'rsef，首頁',
  progress: '進度',
  languages: '語言',
  continue: '繼續',
  stop: '。',

  title: {
    home: 'rsef – 學會讀韓文字母（40音）', step: (name) => `${name} – 韓文字母`,
    lesson: (name, title) => `${name}：${title} – 韓文字母`,
    how: '韓文字母的原理：方塊、子音和母音', letters: '韓文40音：字母表和發音',
    practice: '韓文字母練習：讀、聽、寫', signs: '讀懂韓國的招牌 – 韓文字母', voices: '錄音 – 韓文字母',
    keyboard: '韓文鍵盤打字練習 – 韓文字母',
    speak: '開口說韓語單字 – 韓文字母',
    speed: '練習快速讀韓文 – 韓文字母',
    lines: '讀整句韓文 – 韓文字母',
    carry: '學習進度 – 韓文字母',
  },

  audio: {
    listen: '聽', slower: '慢一點', blocked: '點「聽」播放錄音。',
    failed: '錄音沒有載入出來。請檢查網路，再點一次「聽」。',
    failedTap: '錄音沒有載入出來。請檢查網路後再試一次。',
  },

  offline: {
    title: '沒有網路也能學', text: '你打開的課和下一課會儲存在這台裝置上，沒有網路也能接著學。也可以把全部課程的錄音一次存好。',
    save: (mb) => `儲存全部錄音（${mb} MB）`, saving: (n, all) => `正在儲存：${n} / ${all}。你可以繼續學習。`, stop: '停止',
    saved: '全部錄音都已存在這台裝置上。沒有網路也能學完整個課程。', remove: '刪除錄音',
    failed: '無法全部儲存。請檢查網路和裝置的剩餘空間，然後從這裡繼續。',
  },

  name: {
    title: '用韓文寫你的名字', teaser: '看看你的名字用韓文怎麼寫，一個方塊一個方塊地拆開看。', link: '寫我的名字',
    intro: '韓語按照國語的讀音來寫台灣人的名字。輸入你的名字，就能看到每個方塊和裡面的字母。',
    label: '你的名字', example: '陳家豪', how: '輸入漢字就可以。結果上方的漢語拼音是我們採用的讀音，如果有破音字念錯了，請直接輸入漢語拼音。',
    also: '也有人這樣寫：', known: '裡面的字母你都學過了。大聲讀出來吧！',
    after: (n) => `學完第 ${n} 課，你就能自己讀出來。`, go: '開始學字母',
    missing: (names) => `無法讀出：${names}。請輸入漢字，或者用漢語拼音，例如 chen jiahao。`,
    rules: '這裡按照韓國的官方規則（外來語標記法）書寫。韓國人有時也用韓語的漢字音來念台灣人的名字，寫法會完全不同。',
    copy: '複製', copied: '已複製。', copyFailed: '無法複製。請選取上面的方塊自己複製。',
    picture: '儲存成圖片', share: '分享圖片', caption: '我的韓文名字', hand: '動手寫寫看', handText: '按順序列出了用到的字母。每個方塊都從左到右、從上到下寫。',
    private: '你輸入的名字只留在這個瀏覽器裡，不會儲存，也不會傳送。',
  },

  remind: {
    title: '讓行事曆提醒你', text: (days) => `今天的詞明天會再出現，過幾天還會再來一次。在行事曆裡為接下來的${days}天每天留十分鐘，時間到了它就會提醒你。`,
    at: '每天的時間', google: 'Google 日曆', file: '其他行事曆（檔案）',
    event: '韓文字母：十分鐘', details: '先複習到期的詞，再學下一課：', done: '請在行事曆裡儲存這個活動。之後隨時可以在那裡修改或刪除。',
  },

  install: {
    title: '加入主畫面', text: '以後可以像 App 一樣直接打開，不用再找網頁。', textApple: '以後可以像 App 一樣直接打開，不用再找網頁；即使一週沒來，Safari 也不會刪除你的學習進度。', add: '加入主畫面',
    steps: ['點瀏覽器的分享按鈕。', '選擇「加入主畫面」。'], moves: '新圖示裡沒有你現在的進度，請用連結帶過去：',
  },

  carry: {
    title: '帶走學習進度', teaser: '學習進度只儲存在這個瀏覽器裡。用一個連結，就能把它帶到另一台裝置，或者留一份備份。',
    link: '取得連結', linkNew: '已經在別的裝置上開始學了？把進度帶過來',
    why: '學習進度只儲存在這個瀏覽器裡。如果用 Safari 上網七天都沒有回到這裡，Safari 還會把進度刪掉。',
    nothing: '這個瀏覽器裡還沒有可以帶走的進度。學完一課後，這裡會出現你的連結。',
    how: '把這個連結傳給自己，在另一台裝置上用你想用來學習的瀏覽器打開。也可以存在備忘錄裡作為備份。連結裡是到目前為止的進度，之後學了新內容，請重新取得。',
    label: '你的連結', copy: '複製連結', copied: '已複製。', copyFailed: '無法複製。連結已經選取，請自己複製。',
    share: '分享連結', shareTitle: '我的韓文字母學習進度',
    inside: '連結裡有學完的課、要複習的單字、容易混淆的音和閱讀速度。沒有你的名字或電子郵件，也不會傳送給我們。',
    paste: '把進度帶到這裡', pasteHow: '一般打開連結就行。如果連結在別的瀏覽器或 App 裡打開，請把它貼上到這裡。', pasteLabel: '另一台裝置上的連結', read: '讀取連結',
    found: (lessons, words) => `這個連結裡有學完的 ${lessons} 課和要複習的 ${words} 個單字。`,
    both: '這個瀏覽器裡也有進度，不會不見。每一課保留較高的分數，每個單字保留最近一次複習的紀錄。',
    add: '加到這個瀏覽器', leave: '不加', added: '進度已經帶過來了',
    notKept: '這個瀏覽器不儲存任何內容，可能是因為開著無痕視窗。關閉視窗後進度會消失。',
    bad: '連結不完整或已損壞。請在另一台裝置上重新複製整個連結。',
  },

  lessons: {
    firstTitle: '學會讀韓文字母', title: '課程',
    intro: '從造字原理開始，透過注音、台語和漢字，學會讀寫韓文字母（한글）。所有錄音都來自韓語母語者。從哪裡開始都可以，隨時能從選單切換。',
    seeHow: '先看原理', jumpIn: '直接上第1課',
    stillOpen: (name) => `「${name}」還沒有學完。`,
    due: (n) => `有${n}個詞該複習了。`,
    startOver: '從頭開始', reviewNow: '現在複習', next: '下一課',
    scope: '這裡只教字母的讀寫，不教韓語文法。學習進度只儲存在這個瀏覽器裡。',
    voices: (names) => `錄音：${names}，由志工錄製，發布在 Wikimedia Commons。`, sources: '來源和授權',
  },

  lesson: {
    name: (id) => `第${id}課`,
    result: (percent) => `一次答對 ${percent}%`,
    another: '值得再看一遍的詞：', comeBack: '。今天的詞從明天起會再出現，供你複習。',
    noMistakes: '全部答對。今天的詞從明天起會再出現，供你複習。',
    missed: (n) => `練習答錯的${n}題`,
    shaky: '有些內容還不太熟。先把答錯的題再練一遍，後面會更輕鬆。',
    last: '這是最後一課。接下來試著讀讀真實的招牌和菜單吧。',
    nextUp: (title) => `下一課：${title}`, again: '再來一遍', all: '全部課程', start: '開始',
    inside: '這一課的字母和單字',
  },

  review: {
    name: '複習', result: (percent) => `你記住了 ${percent}%`,
    missed: '答錯的詞很快會再出現，其他的詞會隔得更久。', more: '今天的複習到這裡就夠了。想多練一會兒的話，還有別的詞。', allRight: '這些詞下次會隔得更久再出現。',
  },

  check: {
    name: '所有字母各考一次', start: '檢查所有字母',
    text: '大約20道短題，合起來用到這門課的所有字母，包括收尾音。可以在學完最後一課後做；如果你已經認識一些韓文字母，也可以先做，看看需要學哪幾課。',
    perfect: '所有字母都答對了。你已經會讀韓文字母了！', where: '答錯的單字出自這幾課：',
  },

  practice: {
    name: '練習', title: '練習', finished: '這一輪完成了',
    kinds: {
      mix: '混合練習', strength: '相近的音：平音、激音、硬音（聽高低）', vowels: '相近的音：ㅗ、ㅜ、ㅓ、ㅡ', finals: '相近的音：收尾音ㄴ、ㅁ、ㅇ', stops: '相近的音：收尾音ㄱ、ㅂ、ㅅ',
      read: '讀出來，選對應的錄音', faces: '讀招牌和手寫字',
      pick: '聽錄音，選寫法', build: '聽錄音，拼出單字', write: '憑記憶書寫', decode: '讀你已經認識的詞',
    },
    intro: (n) => `從哪裡開始都可以。一輪最多${n}題，答錯的會再出現一次。`,
    what: '練什麼', which: '用哪些詞', done: '我學完的課', upTo: (n) => `第1至${n}課`, all: '全部課程',
    mixUps: '你常混淆的音：', mixUpsStart: '練習這些音',
    fixed: '「相近的音」總是用固定的幾組詞，不受所選範圍影響。每天聽一下子，比一次聽很久更好。',
    none: '這個範圍裡還沒有合適的詞，換一個更大的範圍試試。',
    start: '開始一輪', another: '再來一輪', change: '換個練習', lookUp: '查字母',
    lab: '或者隨便拼拼看', labText: '組合字母，找出藏起來的單字。',
  },

  // ---------- 題目 ----------
  step: {
    meet: '邊聽邊看整體的形狀', apart: '拆開來看',
    which: '你聽到的是哪一個？',
    yesMeans: (word, means) => ['對了。', word, `的意思是「${means}」。`],
    itIs: (word) => ['答案是', word, '。'],
    withBottom: (letter) => ['下面有', letter, '。'], noBottom: (letter) => ['下面沒有', letter, '。'],
    with: (letter) => ['是', letter], not: (letter) => ['，不是', letter, '。'],
    listenAgain: '再聽一遍。', lookAgain: '再看看上面的字。',

    read: '自己讀', readNew: '這個詞你沒學過，但每個字母都認識。先讀出聲，再選出對應的錄音。',
    readKnown: '先讀出聲，再選出對應的錄音。',
    itsTake: (name) => `選${name}`, playTake: (name) => `播放${name}`,
    readRight: (word, means, isNew) => ['對了。', word, `的意思是「${means}」。`, isNew && '沒人教過你這個詞，你自己讀出來了。'],
    readWrong: (word, means) => ['不是這個。', word, `的意思是「${means}」。再聽一遍，比較一下。`],

    whichWord: '這是哪個詞？', style: (label) => `字體：${label}`,

    sideBySide: (ok, word) => [ok ? '對了，是' : '答案是', word, '。放在一起聽聽看：'], hear: (word) => `聽${word}`,
    pitch: '線表示這段錄音裡聲音的高低，圓點是起點。',

    slides: (letter, block) => [letter, '搬到', block, '的空位上。'],
    hSilent: (h, first) => [h, '消失，', first, '搬到下一塊。'],
    secondSlides: (first, second) => [first, '留下，', second, '搬到下一塊。'],
    hPuffs: (first, h) => ['讀', first, '，', h, '讓後面的字母送氣。'],
    oneSaid: (said, silent) => ['讀', said, '，不讀', silent, '。'],
    tightens: (letter) => ['後面的', letter, '變成硬音。'],
    turnsBefore: (letter, next, to) => [letter, '在', next, '前面念成', to, '。'],
    turnsAfter: (letter, before, to) => [letter, '在', before, '後面念成', to, '。'],
    melts: (a, b, to) => [a, '和', b, '合成', to, '。'],
    twoWays: '寫法和讀法不一樣', itIsSaid: (said) => ['念作', said, '。'],
    howSaid: '怎麼讀？', howSaidText: '先讀出聲。哪一個寫出了你的讀音？',
    linkReply: (ok, why) => [ok ? '對了。' : '不對。', why, '聽一聽：'],

    build: '聽到什麼，就拼什麼', undo: '復原',
    built: (means) => `對了，意思是「${means}」。`,
    sameSound: (word) => ['讀音對了，兩個聽起來一樣。不過這個詞寫作', word, '。'],
    youBuilt: (got, word, letters) => ['你拼的是', got, '，答案是', word, '（', letters, '）。'],

    clear: '清除', writingArea: (s) => `書寫${s}的區域`, partOf: (word) => ['這一塊是', word, '的一部分。'],
    trace: '描一遍', traceText: '按數字的順序寫。點小字母可以看筆順。一邊寫一邊讀出聲。', hideGuide: '隱藏範字',
    recall: '現在憑記憶寫', recallText: '不看範字，寫出同一塊。', compare: '對照',
    compareText: '每一筆都有嗎？都在正確的一邊嗎？', tryAgain: '再寫一次', looksRight: '寫對了',
    strokes: (letter, n) => `${letter}：${n}畫。看筆順`,

    decode: '這個詞你已經認識', decodeText: '一塊一塊讀出聲。這是什麼？', hint: '需要提示嗎？',
    decoded: '你自己讀出來了。韓國人是這樣說的：', decodeWrong: (means) => `寫的是「${means}」。韓國人是這樣說的：`,
  },

  // ---------- 原理 ----------
  lab: {
    tall: (vowel, onset) => [vowel, '是豎的，寫在', onset, '的右邊。'],
    flat: (vowel, onset) => [vowel, '是橫的，寫在', onset, '的下面。'],
    coda: (coda) => [coda, '寫在最下面。'],
    realWord: (word, means) => ['這是一個真實的詞：', word, `，「${means}」。`],
    notWord: '這一塊你會讀，不過它不是藏起來的單字。',
    found: (n, all) => `找到的單字：${n} / ${all}`,
    consonant: '子音', vowel: '母音', bottom: '收尾音', none: '無',
  },
  how: {
    title: '韓文字母的原理',
    intro: '韓文字母創製於1440年代，目的就是讓人容易學會。幾條規則就能解釋幾乎所有字母。這一頁的字母都不用背。',
    vowels: '母音：天、地、人', vowelsText: '最初的母音只有三個形象：圓點是天，橫線是地，豎線是人。點放在人的左右、地的上下，就得到不同的母音。後來圓點寫成了短線。短線變成兩條，前面就多一個很短的ㄧ。',
    blocks: '字母拼成方塊', blocksText: '一個方塊就是一個音節：先寫子音，再寫母音，有時下面還有一個收尾音。這很像用偏旁拼成漢字，但部件表示的是聲音，不是意思。試著拼一拼。',
    mouth: '子音：發音時的嘴型', mouthText: '五個基本形狀畫的是嘴、舌頭和喉嚨。圖中的臉朝左。', mouthLabel: (j) => `發${j}時嘴部的側面圖`,
    strokes: '多一筆，聲音更強', strokesText: '其他子音都從這五個來。加一筆，聲音更強，多數會送氣；寫兩遍，喉嚨繃緊，不送氣。點任何一個字母都可以聽。',
    linking: '收尾音會搬進空位', linkingText: '方塊開頭的ㅇ不發音，是一個空位。如果前一塊有收尾音，它就搬到這個空位上。음악（音樂）念作으막。國語裡「西安」不會讀成「先」，韓語正好相反。',
    linkingTry: '聽一聽，試一試',
    changes: '相鄰的音會互相改變', changesText: '有些子音相鄰時，讀音會互相影響。국민（國民）念成궁민，북한（北韓）念成부칸。학교（學校）念成학꾜。寫法不變，所以總能看出它原來是哪個字。',
    guess: '只用規則，猜猜看', yes: '對了。', no: '不對。',
    start: '開始第1課', practice: '去練習',
  },

  // ---------- 字母表 ----------
  letters: {
    abc: '注音和韓文對照表', chart: '一頁看完40個字母（可列印）', compare: '比較容易搞混的音',
    compareTitle: '容易搞混的音', compareTeaser: '兩個單字只差一個字母，由同一個人念。想聽幾遍都行，聽好了再考考耳朵。',
    sheets: '書寫練習紙（可列印）',
    title: '全部字母', intro: '點一個字母，看筆順和發音，聽真實的單字。',
    more: (n) => `還有${n}個`, hear: (word, means) => `聽${word}（${means}）`, practise: (id) => `在第${id}課練習`,
    name: '名稱：', names: '字母的名稱',
    namesText: [
      '別人口頭告訴你怎麼拼時，會用到字母的名稱。子音的名稱由字母本身構成：先加ㅣ，再放到으的下面。所以ㄴ叫니은，ㅁ叫미음。只有三個的第二塊不一樣：기역（不是기윽）、디귿、시옷。雙寫的字母前面加쌍（雙）。',
      '母音的名稱就是它的讀音：ㅏ叫아。名稱目前還沒有錄音，不過你已經能讀出來了，大聲念一念吧。結尾的ㅅㅈㅊㅌㅎ讀音都一樣：舌尖抵住，突然停下。',
    ],
    same: '不用分辨的區別', sameText: '有些字母寫法不同，但在日常韓語裡聽起來一樣。聽不出區別很正常，多數韓國人也不區分。寫法跟著單字記就好，練習裡不會讓你用耳朵分辨它們。',
    double: '兩個收尾音寫在一起', doubleText: '方塊下面可以並排寫兩個字母，這樣的組合有十一種。平時只讀其中一個，後面接母音時兩個都能聽到。還有ㄳ和ㄽ，但很少見到。', doubleTry: '練習一下',
    different: '值得花力氣分辨的區別', differentText: '剛開始可能覺得一樣，但對韓國人來說是不同的音，弄混了會變成另一個詞。',
    shared: '從注音、台語和漢字找線索',
    sharedText: [
      '韓語裡有大量漢字詞。知道一個字在國語和台語裡怎麼念，常常能猜到它的韓語讀音，特別是收尾音。規則有例外，不確定的時候當作線索就好。',
      '外來語也有固定的寫法。不過這只是寫法，說韓語時請發韓語的音：ㅍ是雙唇音，不是 f。',
    ],
  },

  // ---------- 開口說 ----------
  speak: {
    title: '開口說一說', link: '錄下自己的聲音', after: '開口說這些單字',
    teaser: '錄一個單字，然後連著聽韓國人的聲音和你自己的聲音。',
    tabs: ['單字', '低起還是高起'],
    intros: ['先聽，再錄。錄完後會先放韓國人的聲音，再放你的聲音。哪裡不一樣？',
      '把兩個單字都錄下來。第一個從低處開始，第二個從高處開始。我們會測出你的聲音從多高開始。'],
    record: '錄音', again: '重新錄', stop: '停止', now: '請說。', silent: '沒有聽到聲音。請離麥克風近一點，再試一次。',
    mine: '我的聲音', both: '連著聽', korean: '韓國人', you: '你',
    next: '下一個單字', nextPair: '下一組',
    higher: (a, b) => ['對了：', b, '的起點比', a, '高，和韓國人一樣。'],
    same: (a, b) => ['兩個單字的起點差不多高。', a, '再低一點開始，', b, '像第一聲那樣從高處開始。'],
    lower: (a, b) => [a, '的起點比', b, '還高。應該反過來：', a, '低，', b, '高。'],
    unmeasured: (w) => ['無法測出', w, '的起點。請說得慢一點、大聲一點。'],
    onlyStart: '這裡只測每個單字從多高開始。氣流夠不夠強、硬音夠不夠緊，要靠你自己的耳朵判斷。',
    privacy: '錄音只留在這台裝置上，不會傳送到任何地方，離開本頁就會消失。',
    problems: {
      denied: '瀏覽器沒有使用麥克風的權限。請在瀏覽器設定中允許本站使用麥克風，再試一次。',
      none: '沒有找到麥克風。請接上麥克風，再試一次。',
      failed: '錄音沒有成功。請再試一次。',
      old: '這個瀏覽器不能錄音。請使用最新版的 Chrome、Safari、Edge 或 Firefox。',
    },
  },

  // ---------- 讀得更快 ----------
  speed: {
    title: '讀得更快', link: '練習閱讀速度',
    teaser: '認識字母是一回事，不停頓地讀出來是另一回事。計時讀十個單字試試。',
    intro: '把單字大聲讀出來，讀完馬上看下一個。看整個方塊，不要一個字母一個字母地看。',
    round: (n, all) => `第${n}遍（共${all}遍）`, newWords: (n) => `學過的${n}個單字，一次出現一個。點「開始」後計時。`,
    sameWords: '還是這些單字，順序不同。', start: '開始', next: '讀完了',
    check: '對一對', checkText: '點單字聽錄音。讀得不一樣的，做個記號。', missed: '讀錯了', missedWord: (w) => `${w}讀錯了`, checked: '對完了',
    rate: (n) => `每分鐘${n}個音節`,
    first: '把同樣的單字再讀一遍，應該會更順。', faster: '比第一遍快。', steady: '這次沒有更快。沒關係，讀得順比讀得快更重要。',
    careful: '讀錯的有點多。先不管時間，慢慢讀，直到全部讀對。速度自然會跟上來。',
    again: '再讀一遍', newList: '換一組單字',
    record: '讀新單字的速度', recordText: '剛練過的單字總會越讀越快。真正看得出進步的，是讀一組新單字的速度。最下面是最近一次，讀錯三個以上的不計入。',
  },

  // ---------- 鍵盤 ----------
  keyboard: {
    title: '用韓文鍵盤打字', link: '練習韓文鍵盤', label: '韓文鍵盤', which: '練哪些鍵',
    teaser: '記住字母在鍵盤上的位置，就能傳訊息、查單字。練習時不需要韓文鍵盤。',
    intro: '照著單字打字，點下面的按鍵或用自己的鍵盤都可以。',
    levels: ['中間一排', '加上面一排', '加下面一排', '使用 Shift'],
    hint: '提示下一個鍵',
    wrong: (got, want) => ['剛才按的是', got, '。請找', want, '。'],
    done: (n, slips) => `打完了${n}個單字，${slips === 0 ? '一次都沒按錯' : `按錯${slips}次`}`,
    next: (level) => `下一步：${level}`, again: '再來一輪',
    rules: '打字規則',
    ruleList: [
      '左邊是子音，右邊是母音。',
      '按書寫順序打字母，方塊會自動拼好。打나비的時候會先看到납，打出ㅣ以後，ㅂ就移到下一塊。',
      '按住 Shift 打出硬音：Shift + ㄱ是ㄲ。ㅒ和ㅖ也一樣。',
      '組合母音要按兩個鍵：先ㅗ後ㅏ就是ㅘ。兩個收尾音也一樣：先ㄹ後ㄱ就是ㄺ。',
      'r、s、e、f 這四個鍵打出來是ㄱ、ㄴ、ㄷ、ㄹ。本站的名字就是這麼來的。',
    ],
    own: '在自己的裝置上使用', ownText: '在這個頁面，你的鍵盤已經可以當韓文鍵盤用。要在別處打韓文，就把韓語加入鍵盤語言，選擇「2-Set」或「標準」配置。不同裝置上的選單名稱可能略有不同。',
    ownSteps: [
      ['Windows', '設定 › 時間與語言 › 語言與地區 › 新增語言 › 韓文。用 Windows 鍵 + 空白鍵切換，再按右側 Alt 鍵在韓文和英文字母之間切換。'],
      ['Mac', '系統設定 › 鍵盤 › 輸入方式 › 編輯 › + › 韓文 › 2-Set。用 Control + 空白鍵或地球儀鍵切換。'],
      ['iPhone、iPad', '設定 › 一般 › 鍵盤 › 鍵盤 › 新增鍵盤 › 韓文 › 標準。用地球儀鍵切換。'],
      ['Android（Gboard）', 'Gboard 設定 › 語言 › 新增鍵盤 › 韓文 › 2-Bulsik。用地球儀鍵切換，或長按空白鍵。'],
    ],
  },

  // ---------- 招牌 ----------
  signs: {
    title: '讀真實的招牌', intro: '韓國的招牌和菜單上，有很多漢字詞、外來語和你熟悉的地名。這裡會用到所有課的字母，讀不出來的，學完再回來看。',
    where: (means) => `哪個是「${means}」？`, says: (ok, word, means) => [ok ? '對了，' : '不對，', word, `是「${means}」。`],
    done: (n, thing) => `${n}個全部讀對了。${thing}你都會讀了。`, again: '再來一次',
    study: '先看著意思讀出聲，然後把意思藏起來。', hide: '隱藏意思',
    looks: '同一個字母，不同的字體', looksText: '招牌、書本和手寫字，跟課本上的樣子不完全一樣。容易認錯的主要是這五個字母。',
    practise: '練習閱讀',
    faces: { serif: '書本', sign: '商店招牌', road: '路標', round: '海報', pen: '手寫', brush: '毛筆' },
  },

  lines: {
    title: '讀一整句', link: '讀整句', teaser: '招牌上只有一個詞。這裡有十個完整的句子，比如簡訊和地鐵廣播。',
    intro: '不會韓語也沒關係。每句裡都有一讀就能認出來的名字、外來語或漢字詞。先讀出聲來，再回答。',
    at: (n, all) => `第${n}句，共${all}句`, right: '答對了。', wrong: '不對。', next: '下一句', end: '看結果',
    voices: '整句還沒有錄音。做成按鈕的詞可以聽。',
    score: (n, all) => `${all}句裡你讀懂了${n}句`, good: '你自己讀了韓文，也讀出了意思。學字母就是為了這個。',
    missed: '答錯的句子：', more: '把答錯的句子再讀一遍：慢慢來，一個字一個字地讀出聲。', again: '再讀一遍',
  },

  voices: {
    title: '錄音', intro: '每個詞都由志工錄製，發布在 Wikimedia Commons。點單字可以打開原始頁面。',
    converted: '。檔案轉換成了 MP3，其他沒有改動。',
    lettering: '字體', letteringText: '招牌頁面使用的字體都是免費字體，採用 SIL Open Font License：',
  },

  feedback: {
    label: '意見回饋', ask: '課程對你有幫助嗎？', about: '只有四個簡短的問題，無需登入，會打開 Google 表單。',
    write: '寫下你的意見', no: '不用了', footer: '有不明白的地方，或者發現了錯誤？',
  },

  analytics: {
    label: '造訪統計', ask: '可以用 Google Analytics 統計你的造訪和學習情況（答題結果、在哪裡停下、哪些音容易混）嗎？它會使用 Cookie，幫助我們了解哪些課需要改進。無論怎麼選，課程內容都一樣。',
    allow: '允許', deny: '不允許',
    on: '我們用 Google Analytics（使用 Cookie）統計造訪和學習情況（答題結果、在哪裡停下、哪些音容易混），不記錄姓名。', off: '目前沒有統計你的造訪。',
    turnOff: '關閉統計', turnOn: '允許統計',
  },
};
