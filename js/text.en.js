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
    home: 'rsef – Learn to read Hangul', step: (name) => `${name} – Hangul`, how: 'How Hangul works', letters: 'Letters – Hangul',
    practice: 'Practice – Hangul', signs: 'Signs – Hangul', voices: 'Voices – Hangul',
  },

  audio: {
    listen: 'Listen', slower: 'Slower', blocked: 'Tap Listen to hear it.',
    failed: 'The recording didn’t load. Check your connection and tap Listen again.',
    failedTap: 'The recording didn’t load. Check your connection and try again.',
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
    another: 'Worth another look: ', comeBack: '. Today’s words come back for review tomorrow.',
    noMistakes: 'No mistakes. Today’s words come back for review, starting tomorrow.',
    missed: (n) => (n === 1 ? 'Practise the one you missed' : `Practise the ${n} you missed`),
    shaky: 'Some of this hasn’t settled yet. Going over the questions you missed will make the rest easier.',
    last: 'That was the last lesson. Now try your reading on real signs and menus.',
    nextUp: (title) => `Next: ${title}`, again: 'Do it again', all: 'All lessons', start: 'Start',
  },

  review: {
    name: 'Review', result: (percent) => `${percent}% remembered`,
    missed: 'Missed words come back tomorrow. The others wait longer.', allRight: 'These words now wait longer before they return.',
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
    guess: 'Now guess, using only the rules', yes: 'Yes. ', no: 'Not quite. ',
    start: 'Start lesson 1', practice: 'Go to practice',
  },

  // ---------- Letters ----------
  letters: {
    title: 'All the letters', intro: 'Tap a letter to see how it’s written and said, and hear it in real words.',
    more: (n) => `${n} more`, hear: (word, means) => `Hear ${word}, ${means}`, practise: (id) => `Practise it in lesson ${id}`,
    same: 'Differences you can stop listening for', sameText: 'Some letters are written differently but sound the same in everyday Korean. If you can’t hear a difference, neither can most Koreans. Learn the spelling with the word. The quizzes here never ask you to tell these apart by ear.',
    double: 'Two letters at the bottom', doubleText: 'Eleven pairs can share the bottom of a block. Only one letter of the pair is said, unless a vowel follows. ㄳ and ㄽ also exist, but you will rarely meet them.', doubleTry: 'Practise them',
    different: 'Differences worth the effort', differentText: 'These may sound alike to you at first, but Koreans hear them as different sounds. Mixing them up can change the word.',
    shared: 'English sounds that share a letter',
    sharedText: [
      'When English words and names are written in Hangul, some different English sounds land on the same letter. If a borrowed word makes no sense at first, try the other sound.',
      'This is only about spelling. When you speak Korean, use the Korean sound: ㅍ is a puffed p, never an f.',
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

  voices: {
    title: 'Voices', intro: 'Every word was recorded by a volunteer and shared on Wikimedia Commons. Tap a word to see its original page.',
    converted: '. Ogg files were converted to MP3, otherwise unchanged.',
    lettering: 'Lettering', letteringText: 'The typefaces on the Signs page are free under the SIL Open Font License: ',
  },

  feedback: {
    label: 'Feedback', ask: 'Is the course helping?', about: 'Four short questions, no sign-in. They open in Google Forms.',
    write: 'Tell us what you think', no: 'No thanks', footer: 'Something hard to follow, or a mistake? ',
  },

  analytics: {
    label: 'Visit statistics', ask: 'May we count your visit and lesson scores with Google Analytics? It uses cookies and shows us which lessons need work. The course is the same either way.',
    allow: 'Allow', deny: 'No thanks',
    on: 'We count visits and lesson scores, without names, using Google Analytics and its cookies. ', off: 'Your visits are not being counted. ',
    turnOff: 'Turn this off', turnOn: 'Allow counting',
  },
};
