// Interface text for the Spanish edition. Same keys as text.en.js; see the notes there.
// Neutral Spanish that works in Spain and Latin America, addressing the learner as "tú".
export const T = {
  menu: { lessons: 'Lecciones', how: 'Reglas', letters: 'Letras', practice: 'Práctica', signs: 'Letreros' },
  home: 'rsef, inicio',
  progress: 'Progreso',
  languages: 'Idiomas',
  continue: 'Continuar',
  stop: '.',

  title: {
    home: 'rsef – Aprende a leer hangul', step: (name) => `${name} – Hangul`,
    lesson: (name, title) => `${name}: ${title} – Hangul`,
    how: 'Cómo funciona el hangul: bloques, consonantes y vocales', letters: 'Las letras coreanas y cómo suenan – Hangul',
    practice: 'Práctica de hangul: leer, escuchar y escribir', signs: 'Lee letreros coreanos de verdad – Hangul', voices: 'Voces – Hangul',
    keyboard: 'Practica con el teclado coreano – Hangul',
    speak: 'Di palabras coreanas en voz alta – Hangul',
    speed: 'Lee hangul más rápido',
    lines: 'Lee frases en coreano – Hangul',
    carry: 'Tu progreso – Hangul',
  },

  audio: {
    listen: 'Escuchar', slower: 'Más lento', blocked: 'Toca Escuchar para oírlo.',
    failed: 'La grabación no se ha cargado. Revisa tu conexión y toca Escuchar otra vez.',
    failedTap: 'La grabación no se ha cargado. Revisa tu conexión e inténtalo de nuevo.',
  },

  offline: {
    title: 'Aprender sin conexión', text: 'La lección que abres y la siguiente se guardan en este dispositivo, así que puedes seguir sin internet. También puedes guardar las grabaciones de todo el curso.',
    save: (mb) => `Guardar todas las grabaciones (${mb} MB)`, saving: (n, all) => `Guardando ${n} de ${all}. Mientras tanto, puedes seguir aprendiendo.`, stop: 'Parar',
    saved: 'Todas las grabaciones están en este dispositivo. El curso entero funciona sin internet.', remove: 'Borrar las grabaciones',
    failed: 'No se ha podido guardar todo. Revisa la conexión y el espacio libre del dispositivo, y sigue desde aquí.',
  },

  name: {
    title: 'Tu nombre en hangul', teaser: 'Mira cómo se escribe tu nombre en coreano, bloque a bloque.', link: 'Escribir mi nombre',
    intro: 'El coreano escribe los nombres extranjeros según suenan. Escribe el tuyo y verás sus bloques y las letras que hay dentro.',
    label: 'Tu nombre', example: 'Sofía García', how: 'Nombre, apellido o los dos, con tildes o sin ellas.',
    also: 'También verás: ', known: 'Ya has aprendido todas sus letras. ¡Léelo en voz alta!',
    after: (n) => `Después de la lección ${n} podrás leerlo por tu cuenta.`, go: 'Empezar a aprender las letras',
    missing: (names) => `No sabemos leer esto: ${names}. Usa solo letras del alfabeto español.`,
    rules: 'Seguimos las reglas oficiales coreanas para el español. Los nombres de otros idiomas suenan distinto y se escriben de otra manera. Además, cada persona elige cómo escribir el suyo, así que puedes encontrar otras versiones.',
    copy: 'Copiar', copied: 'Copiado.', copyFailed: 'No se ha podido copiar. Selecciona los bloques de arriba y cópialos.',
    picture: 'Guardar como imagen', share: 'Compartir como imagen', caption: 'Mi nombre en hangul', hand: 'Escríbelo a mano', handText: 'Estas son sus letras, en orden. Escribe cada bloque de izquierda a derecha y de arriba abajo.',
    private: 'Lo que escribes se queda en este navegador. No se guarda ni se envía.',
  },

  remind: {
    title: 'Que te lo recuerde tu calendario', text: (days) => `Las palabras de hoy vuelven mañana, y otra vez unos días después. Reserva diez minutos al día en tu calendario durante los próximos ${days} días y él te avisará.`,
    at: 'Todos los días a las', google: 'Google Calendar', file: 'Otro calendario (archivo)',
    event: 'Hangul: diez minutos', details: 'Repasa las palabras que toquen y sigue con la próxima lección:', done: 'Ahora guarda el evento en tu calendario. Allí puedes cambiarlo o borrarlo cuando quieras.',
  },

  install: {
    title: 'Ponlo en tu pantalla de inicio', text: 'Se abrirá como una aplicación, sin tener que buscar la página.', textApple: 'Se abrirá como una aplicación, sin tener que buscar la página, y Safari dejará de borrar tu progreso tras una semana sin entrar.', add: 'Añadir a la pantalla de inicio',
    steps: ['Toca el botón Compartir del navegador.', 'Elige «Añadir a pantalla de inicio».'], moves: 'El icono nuevo empieza sin tu progreso. Llévatelo con un enlace: ',
  },

  carry: {
    title: 'Llévate tu progreso', teaser: 'Tu progreso se guarda solo en este navegador. Con un enlace puedes llevarlo a otro dispositivo o guardar una copia.',
    link: 'Obtener el enlace', linkNew: '¿Ya empezaste en otro dispositivo? Trae aquí tu progreso',
    why: 'Tu progreso se guarda solo en este navegador. Safari incluso lo borra si navegas siete días sin volver por aquí.',
    nothing: 'En este navegador todavía no hay nada que llevar. Cuando termines una lección, aquí aparecerá tu enlace.',
    how: 'Envíate este enlace y ábrelo en el otro dispositivo, en el navegador con el que quieras aprender. O guárdalo en tus notas como copia. Contiene tu progreso hasta ahora, así que saca uno nuevo cuando hayas avanzado más.',
    label: 'Tu enlace', copy: 'Copiar el enlace', copied: 'Copiado.', copyFailed: 'No se ha podido copiar. El enlace está seleccionado para que lo copies tú.',
    share: 'Compartir el enlace', shareTitle: 'Mi progreso con el hangul',
    inside: 'El enlace contiene las lecciones terminadas, las palabras por repasar, los sonidos que confundes y tus velocidades de lectura. No incluye tu nombre ni tu correo, y no se nos envía.',
    paste: 'Traer progreso aquí', pasteHow: 'Normalmente basta con abrir el enlace. Si se abre en otro navegador o en otra aplicación, pégalo aquí.', pasteLabel: 'Enlace de tu otro dispositivo', read: 'Leer el enlace',
    found: (lessons, words) => `Este enlace trae ${lessons} ${lessons === 1 ? 'lección terminada' : 'lecciones terminadas'} y ${words} ${words === 1 ? 'palabra' : 'palabras'} por repasar.`,
    both: 'En este navegador también tienes progreso, y no se pierde nada. En cada lección cuenta la mejor nota y en cada palabra, el último repaso.',
    add: 'Añadirlo a este navegador', leave: 'No añadirlo', added: 'Tu progreso ya está aquí',
    notKept: 'Este navegador no guarda nada, quizá porque la ventana es privada. Tu progreso desaparecerá al cerrarla.',
    bad: 'Este enlace está incompleto o dañado. Vuelve a copiarlo entero en el otro dispositivo.',
  },

  lessons: {
    firstTitle: 'Aprende a leer hangul', title: 'Lecciones',
    intro: 'El alfabeto coreano, explicado desde el español y con voces coreanas reales. Ya tienes cinco de sus vocales. Empieza como prefieras: puedes cambiar en cualquier momento desde el menú.',
    seeHow: 'Ver primero cómo funciona', jumpIn: 'Ir a la lección 1',
    stillOpen: (name) => `${name}: la tienes a medias.`,
    due: (n) => (n === 1 ? 'Hay 1 palabra lista para repasar.' : `Hay ${n} palabras listas para repasar.`),
    startOver: 'Empezar de nuevo', reviewNow: 'Repasar ahora', next: 'Siguiente',
    scope: 'Este curso enseña a leer y escribir el alfabeto, no la gramática coreana. Tu progreso se guarda solo en este navegador.',
    voices: (names) => `Voces: ${names}, que las grabaron como voluntarios para Wikimedia Commons. `, sources: 'Fuentes y licencias',
  },

  lesson: {
    name: (id) => `Lección ${id}`,
    result: (percent) => `${percent} % a la primera`,
    another: 'Vale la pena repasar: ', comeBack: '. Las palabras de hoy vuelven para repasarlas a partir de mañana.',
    noMistakes: 'Sin errores. Las palabras de hoy vuelven para repasarlas a partir de mañana.',
    missed: (n) => (n === 1 ? 'Practicar la que fallaste' : `Practicar las ${n} que fallaste`),
    shaky: 'Todavía hay cosas que no están firmes. Si repasas las preguntas que fallaste, lo que viene te costará menos.',
    last: 'Era la última lección. Ahora prueba a leer letreros y menús de verdad.',
    nextUp: (title) => `Siguiente: ${title}`, again: 'Repetir', all: 'Todas las lecciones', start: 'Empezar',
    inside: 'Todas sus letras y palabras',
  },

  review: {
    name: 'Repaso', result: (percent) => `Recuerdas el ${percent} %`,
    missed: 'Las que fallaste vuelven pronto. Las demás tardarán más.', more: 'Por hoy ya basta de repaso. Si te apetece, hay más palabras.', allRight: 'Estas palabras tardarán más en volver.',
  },

  check: {
    name: 'Todas las letras una vez', start: 'Comprobar todas las letras',
    text: 'Unas 20 preguntas cortas que juntas usan todas las letras del curso, también al final de la sílaba. Hazlo después de la última lección, o antes de empezar si ya lees algo de hangul: te dirá qué lecciones necesitas.',
    perfect: 'Todas las letras bien. ¡Ya lees hangul!', where: 'Las palabras que fallaste son de estas lecciones:',
  },

  practice: {
    name: 'Práctica', title: 'Práctica', finished: 'Ronda terminada',
    kinds: {
      mix: 'Un poco de todo', read: 'Leer y buscar el sonido que corresponde', faces: 'Leer letreros y letra manuscrita',
      vowels: 'Sonidos parecidos: ㅓ, ㅗ, ㅜ, ㅡ', finals: 'Sonidos parecidos debajo: ㄴ, ㅁ, ㅇ', stops: 'Sonidos parecidos debajo: ㄱ, ㅂ, ㅅ', strength: 'Sonidos parecidos: floja, con aire o tensa',
      pick: 'Escuchar y elegir cómo se escribe', build: 'Escuchar y armar la palabra', write: 'Escribir de memoria', decode: 'Leer palabras que ya conoces',
    },
    intro: (n) => `Entra por donde quieras. Una ronda tiene hasta ${n} preguntas, y las que falles vuelven una vez.`,
    what: 'Qué practicar', which: 'Con qué palabras', done: 'Lecciones que he terminado', upTo: (n) => `Lecciones 1 a ${n}`, all: 'Todas las lecciones',
    mixUps: 'Sonidos que sueles confundir: ', mixUpsStart: 'Practicarlos',
    fixed: 'Los sonidos parecidos usan siempre los mismos grupos, elijas las palabras que elijas.',
    none: 'Todavía no hay palabras así en ese grupo. Prueba con uno más amplio.',
    start: 'Empezar una ronda', another: 'Otra ronda', change: 'Cambiar la práctica', lookUp: 'Consultar las letras',
    lab: 'O simplemente juega con los bloques', labText: 'Combina letras y busca las palabras escondidas.',
  },

  // ---------- ejercicios ----------
  step: {
    meet: 'Escucha y mira la forma entera', apart: 'Separar las letras',
    which: '¿Cuál oyes?',
    yesMeans: (word, means) => ['Sí. ', word, ` significa «${means}».`],
    itIs: (word) => ['Es ', word],
    withBottom: (letter) => [', con ', letter, ' debajo'], noBottom: (letter) => [', sin ', letter, ' debajo'],
    with: (letter) => [', con ', letter], not: (letter) => [', no ', letter],
    listenAgain: '. Escucha otra vez.', lookAgain: '. Mira otra vez la de arriba.',

    read: 'Léela tú', readNew: 'Esta palabra es nueva, pero conoces todas sus letras. Léela en voz alta y busca la grabación que coincide.',
    readKnown: 'Léela en voz alta. Después busca la grabación que coincide.',
    itsTake: (name) => `Es la ${name}`, playTake: (name) => `Oír ${name}`,
    readRight: (word, means, isNew) => ['Sí. ', word, ` significa «${means}».`, isNew && ' Has leído una palabra que nadie te había enseñado.'],
    readWrong: (word, means) => ['Esa no. ', word, ` significa «${means}». Escúchalas otra vez y compara.`],

    whichWord: '¿Qué palabra es?', style: (label) => `Estilo: ${label.toLowerCase()}`,

    sideBySide: (ok, word) => [ok ? 'Sí, es ' : 'Es ', word, '. Escúchalas una al lado de la otra:'], hear: (word) => `Oír ${word}`,
    pitch: 'La línea muestra lo alta que está la voz en esta grabación. El punto marca dónde empieza.',

    slides: (letter, block) => [letter, ' pasa a ', block, '. '],
    hSilent: (h, first) => [h, ' desaparece y ', first, ' cambia de bloque. '],
    secondSlides: (first, second) => [first, ' se queda y ', second, ' cambia de bloque. '],
    hPuffs: (first, h) => [first, ' se dice, y ', h, ' da aire a la letra siguiente. '],
    oneSaid: (said, silent) => [said, ' se dice y ', silent, ' no. '],
    tightens: (letter) => ['Deja tensa la ', letter, ' siguiente. '],
    turnsBefore: (letter, next, to) => [letter, ' delante de ', next, ' se pronuncia ', to, '. '],
    turnsAfter: (letter, before, to) => [letter, ' detrás de ', before, ' se pronuncia ', to, '. '],
    melts: (a, b, to) => [a, ' y ', b, ' se funden en ', to, '. '],
    twoWays: 'Se escribe de una forma y se dice de otra', itIsSaid: (said) => ['Se dice ', said, '.'],
    howSaid: '¿Cómo se dice?', howSaidText: 'Léela en voz alta. ¿Qué escritura muestra lo que has dicho?',
    linkReply: (ok, why) => [ok ? 'Sí. ' : 'No del todo. ', why, 'Escucha:'],

    build: 'Arma lo que oyes', undo: 'Deshacer',
    built: (means) => `Sí. Significa «${means}».`,
    sameSound: (word) => ['De oído está bien: suenan igual. Esta palabra se escribe ', word, '.'],
    youBuilt: (got, word, letters) => ['Has armado ', got, '. La palabra es ', word, ': ', letters, '.'],

    clear: 'Borrar', writingArea: (s) => `Zona para escribir ${s}`, partOf: (word) => ['Este bloque es parte de ', word, '.'],
    trace: 'Repásalo', traceText: 'Sigue los números. Toca una letra pequeña para ver cómo se traza. Di el sonido mientras escribes.', hideGuide: 'Ocultar la guía',
    recall: 'Ahora de memoria', recallText: 'Escribe el mismo bloque sin la guía.', compare: 'Comparar',
    compareText: '¿Están todos los trazos, y en el lado correcto?', tryAgain: 'Otra vez', looksRight: 'Está bien',
    strokes: (letter, n) => `${letter}: ${n} ${n === 1 ? 'trazo' : 'trazos'}. Ver el orden`,

    decode: 'Esta palabra ya la conoces', decodeText: 'Léela en voz alta, bloque a bloque. ¿Qué es?', hint: '¿Necesitas una pista?',
    decoded: 'La has leído tú. Así la dicen los coreanos:', decodeWrong: (means) => `Dice «${means}». Así la dicen los coreanos:`,
  },

  // ---------- Cómo funciona ----------
  lab: {
    tall: (vowel, onset) => [vowel, ' es alta, así que va a la derecha de ', onset, '. '],
    flat: (vowel, onset) => [vowel, ' es plana, así que va debajo de ', onset, '. '],
    coda: (coda) => [coda, ' va abajo del todo.'],
    realWord: (word, means) => ['Es una palabra de verdad: ', word, `, «${means}».`],
    notWord: 'Puedes leer este bloque, pero no es una de las palabras escondidas.',
    found: (n, all) => `Palabras escondidas encontradas: ${n} de ${all}`,
    consonant: 'Consonante', vowel: 'Vocal', bottom: 'Debajo', none: 'Nada',
  },
  how: {
    title: 'Cómo funciona el hangul',
    intro: 'El hangul se inventó a propósito, en la década de 1440, para que fuera fácil de aprender. Unas pocas reglas explican casi todo. No hace falta memorizar ninguna letra de esta página.',
    blocks: 'Las letras se agrupan en bloques', blocksText: 'Un bloque es una sílaba. Empieza con una consonante, sigue con una vocal y a veces termina con otra consonante debajo. Prueba algunas combinaciones.',
    mouth: 'Las consonantes son dibujos de la boca', mouthText: 'Cinco formas básicas muestran lo que hace la boca. La cabeza del dibujo mira hacia la izquierda.', mouthLabel: (j) => `Vista lateral de la boca al decir ${j}`,
    strokes: 'Más trazos, un sonido más fuerte', strokesText: 'Las demás consonantes salen de esas cinco. Un trazo de más refuerza el sonido, muchas veces con un golpe de aire. Una letra doble es tensa y sin aire, como tus p, t y c. Toca cualquier letra para oírla.',
    vowels: 'Las vocales son una línea y un trazo corto', vowelsText: 'Parte de una línea alta o de una plana. Un trazo corto a un lado cambia la vocal, y un segundo trazo añade una i rápida, como en «piano».',
    linking: 'Las letras de abajo ocupan los asientos vacíos', linkingText: 'ㅇ al principio de un bloque es muda: un asiento vacío. Si el bloque anterior termina en consonante, esa consonante se cambia ahí, igual que «los otros» suena «lo-so-tros». 음악 (música) se dice 으막.',
    linkingTry: 'Escúchalo y pruébalo',
    changes: 'Las letras vecinas se cambian entre sí', changesText: 'Algunas consonantes, al quedar juntas, se influyen. 국민 (el pueblo) se dice 궁민 y 북한 (Corea del Norte) se dice 부칸. Y 학교 (escuela) se dice 학꾜. La escritura no cambia, y así siempre se ve de dónde viene la palabra.',
    guess: 'Ahora adivina, solo con las reglas', yes: 'Sí. ', no: 'No del todo. ',
    start: 'Empezar la lección 1', practice: 'Ir a la práctica',
  },

  // ---------- Letras ----------
  letters: {
    abc: 'El abecedario español en hangul', chart: 'Las 40 letras en una página, para imprimir', compare: 'Oír los sonidos que se confunden, uno al lado del otro',
    compareTitle: 'Sonidos fáciles de confundir', compareTeaser: 'Dos palabras que cambian en una sola letra, en la misma voz. Escúchalas las veces que quieras y luego pon a prueba tu oído.',
    sheets: 'Hojas de escritura para imprimir',
    title: 'Todas las letras', intro: 'Toca una letra para ver cómo se escribe y cómo suena, y para oírla en palabras reales.',
    more: (n) => `${n} más`, hear: (word, means) => `Oír ${word}, ${means}`, practise: (id) => `Practícala en la lección ${id}`,
    name: 'Se llama: ', names: 'Cómo se llaman las letras',
    namesText: [
      'Los nombres hacen falta cuando alguien te deletrea una palabra. El nombre de una consonante se forma con la propia letra: primero con ㅣ y luego debajo de 으. Así, ㄴ es 니은 y ㅁ es 미음. Tres tienen distinto el segundo bloque: 기역 (no 기윽), 디귿 y 시옷. Las dobles llevan delante 쌍, «par».',
      'El nombre de una vocal es su propio sonido: ㅏ es 아. Todavía no hay grabaciones de los nombres, pero ya puedes leerlos. Dilos en voz alta. Al final, ㅅ ㅈ ㅊ ㅌ ㅎ suenan todas como la misma t cortada.',
    ],
    same: 'Diferencias que puedes dejar de buscar', sameText: 'Algunas letras se escriben distinto pero suenan igual en el coreano de cada día. Si no oyes la diferencia, la mayoría de los coreanos tampoco. Aprende la escritura con cada palabra. Los ejercicios nunca te piden distinguirlas de oído.',
    double: 'Dos letras debajo', doubleText: 'Once parejas pueden compartir la parte de abajo de un bloque. Solo se dice una de las dos, salvo que después venga una vocal. También existen ㄳ y ㄽ, pero casi no las verás.', doubleTry: 'Practicarlas',
    different: 'Diferencias que merecen el esfuerzo', differentText: 'Al principio pueden sonarte iguales, pero para los coreanos son sonidos distintos. Confundirlos puede cambiar la palabra.',
    shared: 'Cómo pasa el español al hangul',
    sharedText: [
      'Cuando un nombre o una palabra se escribe en hangul, algunos sonidos distintos acaban en la misma letra. Si un préstamo no te dice nada, prueba con el otro sonido.',
      'Esto es solo ortografía. Al hablar coreano, usa el sonido coreano: ㅍ es una p con aire, nunca una f.',
    ],
  },

  // ---------- Hablar ----------
  speak: {
    title: 'Dilo en voz alta', link: 'Grabar mi voz', after: 'Decir las palabras en voz alta',
    teaser: 'Graba una palabra y escucha seguidas la voz coreana y la tuya.',
    tabs: ['Palabras', 'Empezar grave o agudo'],
    intros: ['Escucha y luego graba. Al terminar oirás la voz coreana y después la tuya. ¿En qué se diferencian?',
      'Graba las dos palabras. La primera empieza grave y la segunda, aguda. Medimos con qué altura empieza tu voz.'],
    record: 'Grabar', again: 'Grabar otra vez', stop: 'Parar', now: 'Dilo ahora.', silent: 'No se ha oído ninguna palabra. Acércate al micrófono e inténtalo de nuevo.',
    mine: 'Mi voz', both: 'Coreano y luego yo', korean: 'Voz coreana', you: 'Tú',
    next: 'Otra palabra', nextPair: 'Otra pareja',
    higher: (a, b) => ['Bien: empiezas ', b, ' más agudo que ', a, ', como la voz coreana.'],
    same: (a, b) => ['Empiezas las dos casi a la misma altura. Empieza ', a, ' más grave, y ', b, ' como si llamaras a alguien.'],
    lower: (a, b) => ['Empiezas ', a, ' más agudo que ', b, '. Tiene que ser al revés: ', a, ' grave, ', b, ' agudo.'],
    unmeasured: (w) => ['No hemos podido medir cómo empieza ', w, '. Dilo un poco más despacio y más fuerte.'],
    onlyStart: 'Aquí solo se mide a qué altura empieza cada palabra. Si el aire o la tensión están bien, tiene que juzgarlo tu oído.',
    privacy: 'Tus grabaciones se quedan en este dispositivo. No se envían a ningún sitio y desaparecen al salir de esta página.',
    problems: {
      denied: 'El navegador no tiene permiso para usar el micrófono. Permítelo en los ajustes del navegador para este sitio e inténtalo de nuevo.',
      none: 'No se ha encontrado ningún micrófono. Conecta uno e inténtalo de nuevo.',
      failed: 'La grabación no ha funcionado. Inténtalo de nuevo.',
      old: 'Este navegador no puede grabar. Prueba con la última versión de Chrome, Safari, Edge o Firefox.',
    },
  },

  // ---------- Leer más rápido ----------
  speed: {
    title: 'Leer más rápido', link: 'Practicar la velocidad',
    teaser: 'Una cosa es conocer las letras y otra leerlas sin pararse. Lee diez palabras contra el reloj.',
    intro: 'Di cada palabra en voz alta y pasa a la siguiente en cuanto la hayas leído. Mira bloques enteros, no letras sueltas.',
    round: (n, all) => `Lectura ${n} de ${all}`, newWords: (n) => `${n} palabras de tus lecciones, de una en una. El reloj empieza cuando tú empieces.`,
    sameWords: 'Las mismas palabras, en otro orden.', start: 'Empezar', next: 'Ya la he leído',
    check: 'Compruébalo', checkText: 'Toca una palabra para oírla. Marca las que hayas leído de otra manera.', missed: 'Fallada', missedWord: (w) => `He fallado ${w}`, checked: 'Ya está comprobado',
    rate: (n) => `${n} sílabas por minuto`,
    first: 'Ahora lee otra vez las mismas palabras. Deberían salirte con más soltura.', faster: 'Más rápido que la primera vez.', steady: 'Esta vez no ha sido más rápido. No pasa nada: importa más la soltura que la prisa.',
    careful: 'Ha habido bastantes fallos. Olvida el reloj y lee despacio hasta que salgan todas bien. La velocidad vendrá después.',
    again: 'Leerlas otra vez', newList: 'Palabras nuevas',
    record: 'Tu velocidad con palabras nuevas', recordText: 'Las palabras recién practicadas siempre se leen más rápido. Lo que muestra cómo avanza tu lectura es la velocidad con una lista nueva. La más reciente está abajo, y las listas con más de dos fallos no cuentan.',
  },

  // ---------- Teclado ----------
  keyboard: {
    title: 'Escribe con el teclado coreano', link: 'Practicar con el teclado coreano', label: 'Teclado coreano', which: 'Qué teclas',
    teaser: 'Aprende dónde está cada letra para escribir mensajes y buscar palabras. No te hace falta un teclado coreano.',
    intro: 'Escribe la palabra que ves, con las teclas de abajo o con tu propio teclado.',
    levels: ['Fila central', 'Añadir la fila de arriba', 'Añadir la fila de abajo', 'Con Mayús'],
    hint: 'Mostrar la tecla siguiente',
    wrong: (got, want) => ['Esa era ', got, '. Busca ', want, '.'],
    done: (n, slips) => `${n} palabras escritas, ${slips === 0 ? 'sin ningún error' : slips === 1 ? 'con 1 error' : `con ${slips} errores`}`,
    next: (level) => `Siguiente: ${level}`, again: 'Otra ronda',
    rules: 'Cómo funciona',
    ruleList: [
      'Las consonantes están a la izquierda y las vocales a la derecha.',
      'Escribe las letras en el mismo orden que a mano y los bloques se forman solos. Camino de 나비 verás 납 por un momento, hasta que ㅣ se lleva la ㅂ al bloque siguiente.',
      'Con Mayús (Shift) salen las letras dobles: Mayús + ㄱ es ㄲ. También ㅒ y ㅖ.',
      'Las vocales combinadas llevan dos teclas: ㅗ y luego ㅏ dan ㅘ. Lo mismo pasa con dos letras debajo: ㄹ y luego ㄱ dan ㄺ.',
      'Las teclas r, s, e, f escriben ㄱ, ㄴ, ㄷ, ㄹ. De ahí viene el nombre de este sitio.',
    ],
    own: 'Ponlo en tu dispositivo', ownText: 'En esta página tus teclas ya funcionan como las coreanas. Para escribir en coreano en otros sitios, añade el coreano como idioma de teclado y elige la disposición «2-Set» o «Estándar». Los nombres de los menús pueden cambiar un poco según el dispositivo.',
    ownSteps: [
      ['Windows', 'Configuración › Hora e idioma › Idioma y región › Agregar un idioma › Coreano. Cambia con la tecla Windows + Espacio y pulsa la tecla Alt derecha para pasar de letras coreanas a latinas.'],
      ['Mac', 'Ajustes del Sistema › Teclado › Fuentes de entrada › Editar › + › Coreano › 2-Set. Cambia con Control + Espacio o con la tecla del globo.'],
      ['iPhone, iPad', 'Ajustes › General › Teclado › Teclados › Añadir nuevo teclado › Coreano › Estándar. Cambia con la tecla del globo.'],
      ['Android (Gboard)', 'Ajustes de Gboard › Idiomas › Añadir teclado › Coreano › 2-Bulsik. Cambia con la tecla del globo o manteniendo pulsada la barra espaciadora.'],
    ],
  },

  // ---------- Letreros ----------
  signs: {
    title: 'Lee letreros de verdad', intro: 'Muchos letreros coreanos son palabras internacionales escritas en hangul, o nombres que ya has oído. Usan letras de todas las lecciones, así que vuelve cuando alguno se te resista.',
    where: (means) => `¿Dónde dice «${means}»?`, says: (ok, word, means) => [ok ? 'Sí, ' : 'No, ', word, ` es «${means}».`],
    done: (n, thing) => `Ya están los ${n}. Puedes leer ${thing}.`, again: 'Otra vez',
    study: 'Son palabras coreanas, así que no puedes adivinarlas. Léelas en voz alta y después oculta los significados.', hide: 'Ocultar los significados',
    looks: 'La misma letra con otros estilos', looksText: 'Los letreros, los libros y la escritura a mano no dibujan las letras como un libro de texto. Cinco letras causan casi todos los problemas.',
    practise: 'Practicar la lectura',
    faces: { serif: 'Libros', sign: 'Letreros de tienda', road: 'Señales', round: 'Carteles', pen: 'A mano', brush: 'Pincel' },
  },

  lines: {
    title: 'Lee una frase entera', link: 'Leer frases enteras', teaser: 'En un letrero lees una palabra. Aquí tienes diez frases enteras, como un mensaje o un aviso del metro.',
    intro: 'No hace falta saber coreano. En cada frase hay nombres o palabras que reconocerás al leerlos. Léela en voz alta y responde.',
    at: (n, all) => `Frase ${n} de ${all}`, right: 'Correcto.', wrong: 'No es eso.', next: 'Siguiente frase', end: 'Ver el resultado',
    voices: 'Todavía no hay grabaciones de frases enteras. Las palabras con botón sí tienen una.',
    score: (n, all) => `Has entendido ${n} de ${all} frases`, good: 'Has leído un texto coreano y te ha dicho algo. Para eso sirven las letras.',
    missed: 'Frases que fallaste: ', more: 'Vuelve a leer en voz alta las frases que fallaste, despacio, bloque a bloque.', again: 'Leerlas otra vez',
  },

  voices: {
    title: 'Voces', intro: 'Cada palabra la grabó una persona voluntaria y la compartió en Wikimedia Commons. Toca una palabra para ver su página original.',
    converted: '. Los archivos se convirtieron a MP3; por lo demás, sin cambios.',
    lettering: 'Tipos de letra', letteringText: 'Los tipos de letra de la página Letreros son libres, con la licencia SIL Open Font License: ',
  },

  feedback: {
    label: 'Opiniones', ask: '¿Te está ayudando el curso?', about: 'Son cuatro preguntas cortas, sin iniciar sesión. Se abren en Google Forms.',
    write: 'Danos tu opinión', no: 'No, gracias', footer: '¿Algo no se entiende o hay un error? ',
  },

  analytics: {
    label: 'Estadísticas de visitas', ask: '¿Podemos contar tu visita y cómo te van las lecciones con Google Analytics: resultados, dónde se deja una lección y qué sonidos se confunden? Usa cookies y nos muestra qué lecciones hay que mejorar. El curso es el mismo en cualquier caso.',
    allow: 'Permitir', deny: 'No, gracias',
    on: 'Contamos las visitas y cómo van las lecciones (resultados, dónde se dejan, sonidos que se confunden), sin nombres, con Google Analytics y sus cookies. ', off: 'No estamos contando tus visitas. ',
    turnOff: 'Desactivar', turnOn: 'Permitir que se cuenten',
  },
};
