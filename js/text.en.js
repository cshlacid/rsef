// Interface text for the English edition. Arguments named `word` or `letter` are page elements
// (Korean text marked as such), so functions that take them return lists of pieces.
// Every text.xx.js must have exactly the same keys (a test checks this).
export const T = {
  menu: { lessons: 'Lessons', how: 'How it works', letters: 'Letters', practice: 'Practice', signs: 'Signs' },
  home: 'rsef, home',
  progress: 'Progress',
  languages: 'Languages',
  stop: '.',
  continue: 'Continue',

  title: {
    home: 'rsef – Learn to read Hangul', step: (name) => `${name} – Hangul`,
    lesson: (name, title) => `${name}: ${title} – Hangul`,
    how: 'How Hangul works: blocks, consonants and vowels', letters: 'Korean letters and their sounds – Hangul',
    practice: 'Hangul practice: read, listen and spell', signs: 'Read real Korean signs – Hangul', voices: 'Voices – Hangul',
    keyboard: 'Practise typing on the Korean keyboard – Hangul',
    speak: 'Say Korean words aloud and compare – Hangul',
    speed: 'Read Hangul faster',
    lines: 'Read whole Korean lines – Hangul',
    carry: 'Your progress – Hangul',
  },

  audio: {
    listen: 'Listen', slower: 'Slower', blocked: 'Tap Listen to hear it.',
    failed: 'The recording didn’t load. Check your connection and tap Listen again.',
    failedTap: 'The recording didn’t load. Check your connection and try again.',
  },

  offline: {
    title: 'Learn without a connection', text: 'The lesson you open and the one after it are kept on this device, so you can carry on without internet. You can also save the recordings of the whole course.',
    save: (mb) => `Save all recordings (${mb} MB)`, saving: (n, all) => `Saving ${n} of ${all}. You can go on learning meanwhile.`, stop: 'Stop',
    saved: 'All recordings are on this device. The whole course works without internet.', remove: 'Remove recordings',
    failed: 'Not everything could be saved. Check your connection and the free space on your device, then carry on from here.',
  },

  name: {
    title: 'Your name in Hangul', teaser: 'See how Korean writes your name, block by block.', link: 'Write your name',
    intro: 'Korean writes names from other languages by their sound. Type yours to see its blocks and the letters inside them.',
    label: 'Your name', example: 'Emma Johnson', how: 'First name, last name or both, in English spelling.',
    also: 'You will also see: ', known: 'You have learned every letter in it. Read it aloud!',
    after: (n) => `After lesson ${n} you can read it yourself.`, go: 'Start learning the letters',
    missing: (names) => `Not on our list yet: ${names}. English spelling doesn’t say how a name sounds, so we keep a list of common ones. Try a short form or another spelling with the same sound.`,
    rules: 'The spelling that follows the official Korean rules comes first. People choose how to write their own names, so you may meet other versions.',
    copy: 'Copy', copied: 'Copied.', copyFailed: 'Copying didn’t work. Select the blocks above and copy them.',
    picture: 'Save as a picture', share: 'Share as a picture', caption: 'My name in Hangul', hand: 'Write it by hand', handText: 'These are its letters in order. Write each block from left to right, top to bottom.',
    private: 'What you type stays in this browser. It is neither saved nor sent.',
  },

  remind: {
    title: 'Don’t rely on remembering', text: (days) => `Today’s words come back tomorrow, and again some days later. Put ten minutes a day into your calendar for the next ${days} days, and it will remind you.`,
    at: 'Every day at', google: 'Google Calendar', file: 'Other calendar (file)',
    event: 'Hangul: ten minutes', details: 'Repeat the words that are due, then go on with the next lesson:', done: 'Now save the event in your calendar. You can change or delete it there at any time.',
  },

  install: {
    title: 'Put it on your home screen', text: 'It then opens like an app, without searching for the page.', textApple: 'It then opens like an app, without searching for the page, and Safari no longer deletes your progress after a week away.', add: 'Add to home screen',
    steps: ['Tap the Share button of your browser.', 'Choose “Add to Home Screen”.'], moves: 'The new icon starts without your progress. Take it along with a link: ',
  },

  carry: {
    title: 'Take your progress with you', teaser: 'Your progress is kept in this browser only. A link takes it to another device, or keeps a copy.',
    link: 'Get the link', linkNew: 'Already started on another device? Bring your progress here',
    why: 'Your progress is kept in this browser only. Safari even deletes it if you browse for seven days without coming back here.',
    nothing: 'There is nothing to take from this browser yet. Once you have finished a lesson, your link appears here.',
    how: 'Send this link to yourself and open it on the other device, in the browser you want to learn in. Or keep it in your notes as a backup. It holds your progress up to now, so take a new one after you have learned more.',
    label: 'Your link', copy: 'Copy the link', copied: 'Copied.', copyFailed: 'Copying didn’t work. The link is selected, so you can copy it yourself.',
    share: 'Share the link', shareTitle: 'My Hangul progress',
    inside: 'The link contains finished lessons, words to review, sounds you mix up and reading speeds. Your name or address isn’t in it, and it isn’t sent to us.',
    paste: 'Bring progress here', pasteHow: 'Opening the link is usually enough. If it opens in the wrong browser or app, paste it here instead.', pasteLabel: 'Link from your other device', read: 'Read the link',
    found: (lessons, words) => `This link brings ${lessons} finished ${lessons === 1 ? 'lesson' : 'lessons'} and ${words} ${words === 1 ? 'word' : 'words'} to review.`,
    both: 'You have progress in this browser too, and none of it gets lost. The better score counts for each lesson, and the latest review for each word.',
    add: 'Add it to this browser', leave: 'Don’t add it', added: 'Your progress is here',
    notKept: 'This browser doesn’t store anything, perhaps because the window is private. Your progress will be gone when you close it.',
    bad: 'This link is incomplete or damaged. Copy the whole link again on the other device.',
  },

  lessons: {
    firstTitle: 'Learn to read Hangul', title: 'Lessons',
    intro: 'Made for English speakers, with real Korean voices and no romanization to unlearn later. Start whichever way suits you. You can switch at any time from the menu.',
    seeHow: 'See how it works first', jumpIn: 'Jump into lesson 1',
    stillOpen: (name) => `${name} is still open.`,
    due: (n) => (n === 1 ? '1 word is ready to review.' : `${n} words are ready to review.`),
    startOver: 'Start it over', reviewNow: 'Review now', next: 'Next',
    scope: 'This course teaches reading and writing the alphabet, not Korean grammar. Your progress is saved in this browser only.',
    voices: (names) => `Voices: volunteers ${names}, on Wikimedia Commons. `, sources: 'Sources and licences',
  },

  lesson: {
    name: (id) => `Lesson ${id}`,
    result: (percent) => `${percent}% right first time`,
    another: 'Worth another look: ', comeBack: '. Today’s words come back for review, starting tomorrow.',
    noMistakes: 'No mistakes. Today’s words come back for review, starting tomorrow.',
    missed: (n) => (n === 1 ? 'Practise the one you missed' : `Practise the ${n} you missed`),
    shaky: 'Some of this hasn’t settled yet. Going over the questions you missed will make the rest easier.',
    last: 'That was the last lesson. Now try your reading on real signs and menus.',
    nextUp: (title) => `Next: ${title}`, again: 'Do it again', all: 'All lessons', start: 'Start',
    inside: 'All its letters and words',
  },

  review: {
    name: 'Review', result: (percent) => `${percent}% remembered`,
    missed: 'Missed words come back soon. The others wait longer.', more: 'That is enough review for today. There are more words if you feel like it.', allRight: 'These words now wait longer before they return.',
  },

  check: {
    name: 'Every letter once', start: 'Check every letter',
    text: 'About 20 short questions that between them use every letter of the course, at the bottom of a block too. Take it after the last lesson, or first of all if you can read some Hangul already: it shows which lessons you need.',
    perfect: 'Every letter right. You can read Hangul!', where: 'The missed words belong to these lessons:',
  },

  practice: {
    name: 'Practice', title: 'Practice', finished: 'Round finished',
    kinds: {
      mix: 'A mix of everything', read: 'Read it, find the matching sound', faces: 'Read signs and handwriting',
      strength: 'Similar sounds: plain, puffed or tight', vowels: 'Similar sounds: ㅓ or ㅗ, ㅡ or ㅜ', stops: 'Similar sounds: ㄱ, ㅂ or ㅅ at the bottom',
      pick: 'Hear it, pick the spelling', build: 'Hear it, build the word', write: 'Write from memory', decode: 'Read words you already know',
    },
    intro: (n) => `Jump in anywhere. A round is up to ${n} questions, and wrong answers come back once.`,
    what: 'What to do', which: 'Which words', done: 'Lessons I’ve finished', upTo: (n) => `Lessons 1 to ${n}`, all: 'All lessons',
    mixUps: 'Sounds you often mix up: ', mixUpsStart: 'Practise these',
    fixed: 'Similar sounds always use the same fixed sets, whichever words you choose.',
    none: 'There are no words like that in this range yet. Try a wider one.',
    start: 'Start a round', another: 'Another round', change: 'Change practice', lookUp: 'Look up letters',
    lab: 'Or just play with blocks', labText: 'Combine letters and hunt for the hidden words.',
  },

  // ---------- exercises ----------
  step: {
    meet: 'Listen and look at the whole shape', apart: 'Take it apart',
    which: 'Which one do you hear?',
    yesMeans: (word, means) => ['Yes. ', word, ` means “${means}”.`],
    itIs: (word) => ['It is ', word],
    withBottom: (letter) => [', with ', letter, ' at the bottom'], noBottom: (letter) => [', with no ', letter, ' at the bottom'],
    with: (letter) => [', with ', letter], not: (letter) => [', not ', letter],
    listenAgain: '. Listen again.', lookAgain: '. Look at the top one again.',

    read: 'Read it yourself', readNew: 'This word is new, but you know all its letters. Say it aloud, then find the recording that matches.',
    readKnown: 'Say it aloud. Then find the recording that matches.',
    itsTake: (name) => `It’s ${name}`, playTake: (name) => `Play ${name}`,
    readRight: (word, means, isNew) => ['Yes. ', word, ` means “${means}”.`, isNew && ' You read a word nobody taught you.'],
    readWrong: (word, means) => ['Not that one. ', word, ` means “${means}”. Play them again and compare.`],

    whichWord: 'Which word is this?', style: (label) => `Style: ${label.toLowerCase()}`,

    sideBySide: (ok, word) => [ok ? 'Yes, ' : 'It is ', word, '. Hear them side by side:'], hear: (word) => `Hear ${word}`,
    pitch: 'The line shows how high the voice is in this recording. The dot is where it starts.',

    slides: (letter, block) => [letter, ' slides over to ', block, '. '],
    hSilent: (h, first) => [h, ' goes silent and ', first, ' slides over. '],
    secondSlides: (first, second) => [first, ' stays and ', second, ' slides over. '],
    hPuffs: (first, h) => [first, ' is said, and ', h, ' adds a puff to the next letter. '],
    oneSaid: (said, silent) => [said, ' is said and ', silent, ' is not. '],
    tightens: (letter) => ['It leaves the next ', letter, ' tight. '],
    turnsBefore: (letter, next, to) => [letter, ' before ', next, ' is said ', to, '. '],
    turnsAfter: (letter, before, to) => [letter, ' after ', before, ' is said ', to, '. '],
    melts: (a, b, to) => [a, ' and ', b, ' melt into ', to, '. '],
    twoWays: 'Spelled one way, said another', itIsSaid: (said) => ['It is said ', said, '.'],
    howSaid: 'How is it said?', howSaidText: 'Read it aloud. Which spelling shows what you said?',
    linkReply: (ok, why) => [ok ? 'Yes. ' : 'Not quite. ', why, 'Listen:'],

    build: 'Build what you hear', undo: 'Undo',
    built: (means) => `Yes. It means “${means}”.`,
    sameSound: (word) => ['Right by ear: they sound the same. This word is spelled ', word, '.'],
    youBuilt: (got, word, letters) => ['You built ', got, '. The word is ', word, ': ', letters, '.'],

    clear: 'Clear', writingArea: (s) => `Writing area for ${s}`, partOf: (word) => ['This block is part of ', word, '.'],
    trace: 'Trace it', traceText: 'Follow the numbers. Tap a small letter to see its strokes drawn. Say the sound as you write.', hideGuide: 'Hide the guide',
    recall: 'Now from memory', recallText: 'Write the same block without the guide.', compare: 'Compare',
    compareText: 'Is every stroke there, on the correct side?', tryAgain: 'Try again', looksRight: 'Looks right',
    strokes: (letter, n) => `${letter}: ${n} ${n === 1 ? 'stroke' : 'strokes'}. Play the order`,

    decode: 'You already know this word', decodeText: 'Read it aloud, block by block. What is it?', hint: 'Need a hint?',
    decoded: 'You read that yourself. Here is how Koreans say it:', decodeWrong: (means) => `It says “${means}”. Here is how Koreans say it:`,
  },

  // ---------- How it works ----------
  lab: {
    tall: (vowel, onset) => [vowel, ' is tall, so it stands to the right of ', onset, '. '],
    flat: (vowel, onset) => [vowel, ' is flat, so it lies under ', onset, '. '],
    coda: (coda) => [coda, ' goes at the very bottom.'],
    realWord: (word, means) => ['That’s a real word: ', word, `, “${means}”.`],
    notWord: 'You can read this block, but it isn’t one of the hidden words.',
    found: (n, all) => `Hidden words found: ${n} of ${all}`,
    consonant: 'Consonant', vowel: 'Vowel', bottom: 'Bottom', none: 'None',
  },
  how: {
    title: 'How Hangul works',
    intro: 'Hangul was designed on purpose, in the 1440s, to be easy to learn. A few rules explain most of it. You don’t need to memorise any letters on this page.',
    blocks: 'Letters stack into blocks', blocksText: 'One block is one syllable. It starts with a consonant, then a vowel, and sometimes ends with a consonant at the bottom. Try some combinations.',
    mouth: 'Consonants are drawings of the mouth', mouthText: 'Five basic shapes show what your mouth does. The head below is facing left.', mouthLabel: (j) => `Side view of the mouth for ${j}`,
    strokes: 'Extra strokes make a stronger sound', strokesText: 'The other consonants grow out of those five. Added strokes bring a stronger sound, often with a puff of air. A doubled letter is tight, with no puff. Tap any letter to hear it.',
    vowels: 'Vowels are a line and a short stroke', vowelsText: 'Start with a tall line or a flat line. A short stroke on one side changes the vowel, and a second short stroke adds a “y” sound.',
    linking: 'Bottom letters slide into an empty seat', linkingText: 'ㅇ at the start of a block is silent: an empty seat. When the block before it ends in a consonant, that consonant slides over. 음악 (music) is said 으막. You write it one way and say it another.',
    linkingTry: 'Hear it and try it',
    changes: 'Neighbours change each other', changesText: 'Some consonants can’t sit side by side without rubbing off on each other. 국민 (the people of a country) is said 궁민, and 북한 (North Korea) is said 부칸. And 학교 (school) is said 학꾜. The spelling stays the same, so you always see where a word comes from.',
    guess: 'Now guess, using only the rules', yes: 'Yes. ', no: 'Not quite. ',
    start: 'Start lesson 1', practice: 'Go to practice',
  },

  // ---------- Letters ----------
  letters: {
    abc: 'The ABC in Hangul', chart: 'All 40 letters on one page, to print', compare: 'Hear easily confused sounds side by side',
    compareTitle: 'Sounds that are easy to confuse', compareTeaser: 'Two words, one letter apart, in the same voice. Listen as often as you like, then test your ears.',
    sheets: 'Writing practice sheets to print',
    title: 'All the letters', intro: 'Tap a letter to see how it’s written and said, and hear it in real words.',
    more: (n) => `${n} more`, hear: (word, means) => `Hear ${word}, ${means}`, practise: (id) => `Practise it in lesson ${id}`,
    name: 'Its name: ', names: 'What the letters are called',
    namesText: [
      'You need the names when someone spells a word out for you. A consonant’s name is built from the letter itself: first with ㅣ, then at the bottom of 으. So ㄴ is 니은 and ㅁ is 미음. Three have a different second block: 기역 (not 기윽), 디귿 and 시옷. Doubled letters put 쌍, “twin”, in front.',
      'A vowel’s name is just its sound: ㅏ is 아. There is no recording of the names yet, but you can already read them. Say them aloud. At the end, ㅅ ㅈ ㅊ ㅌ ㅎ all become the same caught “t”.',
    ],
    same: 'Differences you can stop listening for', sameText: 'Some letters are written differently but sound the same in everyday Korean. If you can’t hear a difference, neither can most Koreans. Learn the spelling with the word. The quizzes here never ask you to tell these apart by ear.',
    double: 'Two letters at the bottom', doubleText: 'Eleven pairs can share the bottom of a block. Only one letter of the pair is said, unless a vowel follows. ㄳ and ㄽ also exist, but you will rarely meet them.', doubleTry: 'Practise them',
    different: 'Differences worth the effort', differentText: 'These may sound alike to you at first, but Koreans hear them as different sounds. Mixing them up can change the word.',
    shared: 'English sounds that share a letter',
    sharedText: [
      'When English words and names are written in Hangul, some different English sounds land on the same letter. If a borrowed word makes no sense at first, try the other sound.',
      'This is only about spelling. When you speak Korean, use the Korean sound: ㅍ is a puffed p, never an f.',
    ],
  },

  // ---------- Speaking ----------
  speak: {
    title: 'Say it aloud', link: 'Record yourself', after: 'Say the words aloud',
    teaser: 'Record a word, then hear a Korean speaker and yourself one after the other.',
    tabs: ['Words', 'High or low start'],
    intros: ['Listen, then record. Right after, you hear the Korean speaker and yourself. What is different?',
      'Record both words. The first one starts low, the second one high. We measure how high your own voice starts.'],
    record: 'Record', again: 'Record again', stop: 'Stop', now: 'Say it now.', silent: 'We couldn’t hear a word. Move closer to the microphone and try again.',
    mine: 'My voice', both: 'Korean, then me', korean: 'Korean speaker', you: 'You',
    next: 'Next word', nextPair: 'Next pair',
    higher: (a, b) => ['Yes: you start ', b, ' higher than ', a, ', as the Korean speaker does.'],
    same: (a, b) => ['You start both about equally high. Begin ', a, ' lower, and ', b, ' as if you were calling out.'],
    lower: (a, b) => ['You start ', a, ' higher than ', b, '. It should be the other way round: ', a, ' low, ', b, ' high.'],
    unmeasured: (w) => ['We couldn’t measure how ', w, ' starts. Say it a little slower and louder.'],
    onlyStart: 'This checks only how high each word starts. Whether the puff of air or the tightness is right is for your ear to judge.',
    privacy: 'Your recordings stay on this device. They are not sent anywhere and are gone when you leave this page.',
    problems: {
      denied: 'The browser isn’t allowed to use the microphone. Allow it in the browser’s settings for this site, then try again.',
      none: 'No microphone was found. Connect one and try again.',
      failed: 'The recording didn’t work. Try again.',
      old: 'This browser can’t record. Try the latest version of Chrome, Safari, Edge or Firefox.',
    },
  },

  // ---------- Reading faster ----------
  speed: {
    title: 'Read faster', link: 'Practise reading speed',
    teaser: 'Knowing the letters is one thing, reading them without stopping is another. Read ten words against the clock.',
    intro: 'Say each word aloud and move on as soon as you have read it. Look at whole blocks, not single letters.',
    round: (n, all) => `Reading ${n} of ${all}`, newWords: (n) => `${n} words from your lessons, one at a time. The clock starts when you do.`,
    sameWords: 'The same words, in another order.', start: 'Start', next: 'I’ve read it',
    check: 'Check yourself', checkText: 'Tap a word to hear it. Mark the ones you read differently.', missed: 'Missed', missedWord: (w) => `I missed ${w}`, checked: 'Done checking',
    rate: (n) => `${n} syllables a minute`,
    first: 'Now read the same words again. They should go more smoothly.', faster: 'Faster than the first time.', steady: 'No faster this time. That’s fine: smooth matters more than quick.',
    careful: 'Quite a few slips. Forget the clock and read slowly until every word is right. Speed follows.',
    again: 'Read them again', newList: 'New words',
    record: 'Your speed with new words', recordText: 'Words you have just practised always get faster. How fast you read a new list shows how your reading itself is coming along. The latest is at the bottom, and lists with more than two slips don’t count.',
  },

  // ---------- Keyboard ----------
  keyboard: {
    title: 'Type in Korean', link: 'Practise the Korean keyboard', label: 'Korean keyboard', which: 'Which keys',
    teaser: 'Learn where the letters sit, so you can write messages and look words up. You don’t need a Korean keyboard for this.',
    intro: 'Type the word you see, with the keys below or on your own keyboard.',
    levels: ['Middle row', 'Add the top row', 'Add the bottom row', 'With Shift'],
    hint: 'Show me the next key',
    wrong: (got, want) => ['That was ', got, '. Look for ', want, '.'],
    done: (n, slips) => `${n} words typed, ${slips === 0 ? 'without a slip' : slips === 1 ? 'with 1 slip' : `with ${slips} slips`}`,
    next: (level) => `Next: ${level}`, again: 'Another round',
    rules: 'How it works',
    ruleList: [
      'Consonants are on the left, vowels on the right.',
      'Type the letters in the order you write them, and the blocks build themselves. On the way to 나비 you will see 납 for a moment, until ㅣ pulls the ㅂ into the next block.',
      'Shift gives the doubled letters: Shift + ㄱ is ㄲ. It also gives ㅒ and ㅖ.',
      'Combined vowels take two keys: ㅗ then ㅏ makes ㅘ. So do two letters at the bottom: ㄹ then ㄱ makes ㄺ.',
      'The keys r, s, e, f type ㄱ, ㄴ, ㄷ, ㄹ. That is where the name of this site comes from.',
    ],
    own: 'Set it up on your own device', ownText: 'On this page your keys already work as Korean ones. To type Korean elsewhere, add Korean as a keyboard language and choose the “2-Set” or “Standard” layout. The names of the menus may differ a little on your device.',
    ownSteps: [
      ['Windows', 'Settings › Time & language › Language & region › Add a language › Korean. Switch with Windows key + Space, then press the right Alt key to go between Korean and Latin letters.'],
      ['Mac', 'System Settings › Keyboard › Input Sources › Edit › + › Korean › 2-Set Korean. Switch with Control + Space or the globe key.'],
      ['iPhone, iPad', 'Settings › General › Keyboard › Keyboards › Add New Keyboard › Korean › Standard. Switch with the globe key.'],
      ['Android (Gboard)', 'Gboard settings › Languages › Add keyboard › Korean › 2-Bulsik. Switch with the globe key or by holding the space bar.'],
    ],
  },

  // ---------- Signs ----------
  signs: {
    title: 'Read real signs', intro: 'Many Korean signs are English words in Hangul, or names you have heard before. These use letters from all the lessons, so come back whenever a sign beats you.',
    where: (means) => `Where does it say “${means}”?`, says: (ok, word, means) => [ok ? 'Yes, ' : 'No, ', word, ` says “${means}”.`],
    done: (n, thing) => `That’s all ${n}. You can read ${thing}.`, again: 'Once more',
    study: 'These are Korean words, so you can’t guess them. Read them aloud, then hide the meanings.', hide: 'Hide the meanings',
    looks: 'The same letter in different lettering', looksText: 'Signs, books and handwriting don’t draw letters the way a textbook does. Five letters cause most of the trouble.',
    practise: 'Practise reading them',
    faces: { serif: 'Books', sign: 'Shop signs', road: 'Road signs', round: 'Posters', pen: 'Handwriting', brush: 'Brush' },
  },

  lines: {
    title: 'Read a whole line', link: 'Try whole lines', teaser: 'On a sign you read one word. Here are ten whole lines, such as a text message or a subway announcement.',
    intro: 'You don’t need to know Korean. Each line holds names or words you will recognise once you have read them. Read it aloud, then answer.',
    at: (n, all) => `Line ${n} of ${all}`, right: 'That’s right.', wrong: 'Not quite.', next: 'Next line', end: 'See how it went',
    voices: 'There are no recordings of whole lines yet. The words with a button have one.',
    score: (n, all) => `You understood ${n} of ${all} lines`, good: 'You read Korean writing, and it told you something. That is what the letters are for.',
    missed: 'Lines you missed: ', more: 'Read the lines you missed aloud once more, slowly, block by block.', again: 'Read them again',
  },

  voices: {
    title: 'Voices', intro: 'Every word was recorded by a volunteer and shared on Wikimedia Commons. Tap a word to see its original page.',
    converted: '. The files were converted to MP3, otherwise unchanged.',
    lettering: 'Lettering', letteringText: 'The typefaces on the Signs page are free under the SIL Open Font License: ',
  },

  feedback: {
    label: 'Feedback', ask: 'Is the course helping?', about: 'Four short questions, no sign-in. They open in Google Forms.',
    write: 'Tell us what you think', no: 'No thanks', footer: 'Something hard to follow, or a mistake? ',
  },

  analytics: {
    label: 'Visit statistics', ask: 'May we count your visit and how your lessons go with Google Analytics: scores, where people stop, and which sounds get mixed up? It uses cookies and shows us which lessons need work. The course is the same either way.',
    allow: 'Allow', deny: 'No thanks',
    on: 'We count visits and how lessons go (scores, where people stop, sounds that get mixed up), without names, using Google Analytics and its cookies. ', off: 'Your visits are not being counted. ',
    turnOff: 'Turn this off', turnOn: 'Allow counting',
  },
};
