import { makeCourse } from './make-course.js';
import { EXTRA_WORDS, LISTEN_WORDS } from './words.es.js';

// The course for Spanish speakers. It is not a translation of the English one: the order follows what
// Spanish speakers find easy and hard (sources in research/languages.md).
//  - Spanish has five clear vowels that carry straight over, so reading starts there.
//  - ㅓ, heard as "o" or "u", gets a lesson of its own.
//  - ㄱ/ㅋ is near chance at the start of a word but easy between vowels, so puffed letters are first
//    practised inside words (`middle`) and only later at the start.
//  - ㄲㄸㅃ come early: they are close to the Spanish c, t and p.
//  - ㅇ at the bottom is heard as n, so it is taught on its own, against ㄴ and ㅁ.
// `sets` are similar words compared side by side within the lesson.
// The same rules hold as for English: only letters already taught, and a real recording for every word.
// `loan` marks words a Spanish speaker can recognise once they are read aloud.

export const LETTERS = {
  ㅇ: 'Muda al principio del bloque, como la h de «hola». Ocupa el sitio cuando la sílaba empieza por vocal.',
  ㄴ: 'n. El dibujo es la lengua, con la punta levantada detrás de los dientes.',
  ㅁ: 'm. Una boca cerrada, dibujada como un cuadrado.',
  ㅏ: 'a, igual que en español.',
  ㅣ: 'i, igual que en español.',
  ㅗ: 'o, con los labios bien redondos.',
  ㅜ: 'u, igual que en español. El trazo corto apunta hacia abajo; en ㅗ apunta hacia arriba.',
  ㅔ: 'e, igual que en español.',
  ㅅ: 's. Delante de ㅣ se suaviza y suena como la «sh» de «show».',
  ㄹ: 'Entre vocales, la r de «caro»: un solo toque de la lengua, nunca la rr de «carro».',
  ㄱ: 'Entre vocales, la g de «un gato». Al principio de palabra se acerca a la c de «casa», con algo de aire.',
  ㄷ: 'Entre vocales, la d de «un dedo». Al principio de palabra se acerca a la t, con algo de aire. Es ㄴ con una raya encima.',
  ㅂ: 'Entre vocales, la b de «un beso». Al principio de palabra se acerca a la p, con algo de aire.',
  ㅓ: 'No existe en español. Di «o» y relaja los labios hasta que dejen de estar redondos, con la boca un poco más abierta.',
  ㅈ: 'Parecida a la ch de «chico», pero más floja. Entre vocales se acerca a la y de «inyección».',
  ㅎ: 'Un soplo suave, como al empañar un cristal. Mucho más floja que la j de «jamón».',
  ㅡ: 'No existe en español. Di «u» y estira los labios como si sonrieras, sin mover la lengua.',
  ㅋ: 'La c de «casa» con un golpe de aire. Es ㄱ con un trazo más.',
  ㅌ: 'La t de «tú» con un golpe de aire. Es ㄷ con un trazo más.',
  ㅍ: 'La p de «pan» con un golpe de aire. No es una f: los labios se cierran.',
  ㅊ: 'La ch de «chico» con un golpe de aire. Es ㅈ con un trazo más.',
  ㄲ: 'La c de «casa», tensa y sin nada de aire.',
  ㄸ: 'La t de «tú», tensa y sin nada de aire.',
  ㅃ: 'La p de «pan», tensa y sin nada de aire.',
  ㅆ: 'Una s tensa y marcada.',
  ㅉ: 'La ch de «chico», tensa y sin nada de aire.',
  ㅐ: 'e. Hoy casi todo el mundo la pronuncia igual que ㅔ.',
  ㅑ: 'ia, como en «piano». Es ㅏ con un segundo trazo corto.',
  ㅕ: 'Una i rápida y después ㅓ. Es ㅓ con un segundo trazo corto.',
  ㅛ: 'io, como en «radio». Es ㅗ con un segundo trazo corto.',
  ㅠ: 'iu, como en «ciudad». Es ㅜ con un segundo trazo corto.',
  ㅘ: 'ua, como en «cuatro». ㅗ + ㅏ, de un golpe.',
  ㅝ: 'Una u rápida y después ㅓ. ㅜ + ㅓ.',
  ㅟ: 'ui, como en «cuidado». ㅜ + ㅣ.',
  ㅚ: 'ue, como en «bueno». Suele sonar igual que ㅙ y ㅞ.',
  ㅙ: 'ue, como en «bueno». Suele sonar igual que ㅚ y ㅞ.',
  ㅞ: 'ue, como en «bueno». Suele sonar igual que ㅚ y ㅙ.',
  ㅢ: 'Empieza con ㅡ, labios estirados, y pasa rápido a ㅣ. Dentro de palabra muchas veces es solo ㅣ.',
  ㅒ: 'ie, como en «bien». Es rara y suele sonar igual que ㅖ.',
  ㅖ: 'ie, como en «bien». Después de casi todas las consonantes suena solo «e».',
};

export const BOTTOM = {
  ㄴ: 'Debajo: n, con la punta de la lengua detrás de los dientes.',
  ㅁ: 'Debajo: m. Termina con los labios cerrados.',
  ㅇ: 'Debajo: la n de «banco» o «tango», hecha con el fondo de la lengua. La boca queda abierta.',
  ㄹ: 'Debajo: l, como en «sal».',
  ㄱ: 'Debajo: una c cortada. Cierra como en «actor» y no la sueltes.',
  ㅂ: 'Debajo: una p cortada. Cierra los labios como en «apto» y no los abras.',
  ㅅ: 'Debajo: una t cortada, que no se suelta. No es una s.',
  ㅊ: 'Debajo: la misma t cortada que ㅅ. Solo cambia la escritura.',
  ㄷ: 'Debajo: una t cortada, que no se suelta.',
  ㅆ: 'Debajo: la misma t cortada que ㅅ. No es una s.',
  ㅈ: 'Debajo: la misma t cortada que ㅅ. Solo cambia la escritura.',
  ㅌ: 'Debajo: la misma t cortada que ㅅ. Solo cambia la escritura.',
  ㄲ: 'Debajo: la misma c cortada que ㄱ.',
  ㅋ: 'Debajo: la misma c cortada que ㄱ.',
  ㅍ: 'Debajo: la misma p cortada que ㅂ.',
  ㅎ: 'Debajo: no tiene sonido propio. Da aire a la consonante siguiente, o desaparece delante de una vocal.',
};

const lessons = [
  {
    title: 'Tres vocales que ya tienes', fresh: 'ㅇㄴㅁㅏㅣㅗ',
    tip: 'El coreano se escribe en bloques cuadrados, uno por sílaba. Las vocales altas (ㅣ ㅏ) van a la derecha; las planas (ㅗ) van debajo. Suenan como tu a, tu i y tu o. Y si una sílaba empieza por vocal, ㅇ ocupa el primer sitio sin sonar, como la h de «hola».',
    words: [['나', 'yo'], ['오', 'cinco'], ['이', 'dos; diente'], ['오이', 'pepino'], ['이마', 'frente'], ['아이', 'niño, niña']],
  },
  {
    title: 'Las otras dos, y ya son cinco', fresh: 'ㅜㅔㅅㄹ',
    tip: 'Con ㅜ (u) y ㅔ (e) tienes tus cinco vocales. Cada una suena siempre igual, como en español. ㄹ entre vocales es la r de «caro», nunca la de «carro».',
    words: [['네', 'sí'], ['소', 'vaca'], ['우리', 'nosotros'], ['나라', 'país'], ['나무', 'árbol'], ['누나', 'hermana mayor (de un hombre)'], ['오리', 'pato'], ['아시아', 'Asia', true], ['시리아', 'Siria', true], ['루마니아', 'Rumanía', true]],
  },
  {
    title: 'Suaves en medio de palabra', fresh: 'ㄱㄷㅂ',
    tip: 'Entre vocales, ㄱ ㄷ ㅂ suenan como en «un gato», «un dedo», «un beso»: cierra del todo, sin aflojarlas como en «lago» o «lobo». Al principio de palabra suenan más duras, cerca de c, t, p. La letra es la misma.',
    words: [['아기', 'bebé'], ['고기', 'carne'], ['바다', 'mar'], ['나비', 'mariposa'], ['다리', 'pierna; puente'], ['비누', 'jabón'], ['누구', 'quién'], ['모기', 'mosquito'], ['바나나', 'banana, plátano', true], ['리비아', 'Libia', true], ['나미비아', 'Namibia', true]],
  },
  {
    title: 'ㅓ, la sexta vocal', fresh: 'ㅓ',
    tip: 'Esta no la tienes, y tu oído querrá convertirla en «o» o en «u». La diferencia está en los labios: en ㅗ y ㅜ están redondos; en ㅓ están sueltos. Es ㅏ mirada en un espejo: el trazo apunta a la izquierda.',
    words: [['너', 'tú'], ['거리', 'calle'], ['머리', 'cabeza; pelo'], ['거기', 'ahí'], ['거미', 'araña'], ['어디', 'dónde'], ['어머니', 'madre'], ['버리다', 'tirar (a la basura)'], ['서다', 'ponerse de pie'], ['러시아', 'Rusia', true]],
    sets: [['거기', '고기'], ['거리', '구리'], ['너', '나'], ['서다', '사다']],
  },
  {
    title: 'Una ch floja y un soplo', fresh: 'ㅈㅎ',
    tip: 'ㅈ se parece a tu ch, pero sin fuerza. ㅎ no es la j: es solo aire, como al empañar un cristal. Entre vocales casi desaparece, así que búscala con atención.',
    words: [['하나', 'uno'], ['하루', 'un día'], ['모자', 'sombrero, gorro'], ['바지', 'pantalones'], ['지구', 'la Tierra'], ['우주', 'el espacio'], ['어제', 'ayer'], ['하마', 'hipopótamo'], ['제비', 'golondrina'], ['아버지', 'padre']],
  },
  {
    title: 'ㅡ, la vocal de relleno', fresh: 'ㅡ',
    tip: 'Di «u» y sonríe. Esta vocal también sirve de relleno: al español le cuesta empezar por s + consonante y añade una e («estrés»); el coreano separa las consonantes juntas con ㅡ. Así, Grecia es 그리스: tres sílabas, con ㅡ después de la g y de la s.',
    words: [['그', 'ese; él'], ['그리고', 'y (entre frases)'], ['그러나', 'pero'], ['누르다', 'pulsar'], ['부르다', 'llamar'], ['자르다', 'cortar'], ['그리스', 'Grecia', true], ['라오스', 'Laos', true], ['세르비아', 'Serbia', true], ['브루나이', 'Brunéi', true]],
    sets: [['그', '구'], ['이르다', '이루다']],
  },
  {
    title: 'Con aire, en medio de palabra', fresh: 'ㅋㅌㅍㅊ', middle: true,
    tip: 'Un trazo más significa un golpe de aire. En español ninguna consonante lo lleva, así que exagéralo: pon la mano delante de la boca y nota el soplo. Entre vocales se distingue muy bien: ㄱ suena g y ㅋ suena c con aire. Empezamos por ahí.',
    words: [['코', 'nariz'], ['기차', 'tren'], ['고추', 'chile, ají, guindilla'], ['포도', 'uvas'], ['고치다', 'arreglar'], ['다치다', 'hacerse daño'], ['지키다', 'proteger'], ['커피', 'café (la bebida)', true], ['토마토', 'tomate', true], ['피아노', 'piano', true], ['페루', 'Perú', true], ['쿠바', 'Cuba', true], ['아프리카', 'África', true], ['코스타리카', 'Costa Rica', true]],
    sets: [['가지', '가치']],
  },
  {
    title: 'Tus p, t y c de siempre', fresh: 'ㄲㄸㅃㅆㅉ',
    tip: 'Las letras dobles son tensas y no llevan aire, como la p de «pan», la t de «tú» y la c de «casa». Son casi las tuyas: dilas con un poco más de fuerza. ㅉ es tu ch.',
    words: [['또', 'otra vez'], ['씨', 'semilla'], ['아빠', 'papá'], ['오빠', 'hermano mayor (de una mujer)'], ['꼬리', 'cola'], ['뿌리', 'raíz'], ['토끼', 'conejo'], ['짜다', 'ser salado'], ['쓰다', 'escribir; ser amargo'], ['싸우다', 'pelear'], ['코끼리', 'elefante']],
  },
  {
    title: 'Al principio de palabra, escucha el tono', fresh: '', sample: '바다 파다',
    tip: 'Al principio de palabra ㄱ ㄷ ㅂ ㅈ también llevan algo de aire, y por eso se confunden con ㅋ ㅌ ㅍ ㅊ. Los coreanos se fijan en el tono: después de ㄱ ㄷ ㅂ ㅈ la voz empieza baja; después de ㅋ ㅌ ㅍ ㅊ empieza alta. Las dobles no llevan aire. Cuesta al principio, y se aprende comparando.',
    words: [['파다', 'cavar'], ['파리', 'mosca; París'], ['타다', 'montar; arder'], ['초', 'vela; segundo'], ['피부', 'piel'], ['치다', 'golpear'], ['따르다', 'seguir; servir (una bebida)'], ['터키', 'Turquía', true], ['피자', 'pizza', true]],
    sets: [['바다', '파다'], ['비우다', '피우다'], ['가다', '까다'], ['자다', '짜다'], ['다르다', '따르다']],
  },
  {
    title: 'Otra e, y una i rápida', fresh: 'ㅐㅑㅕㅛㅠ',
    tip: 'ㅐ se escribe distinto de ㅔ, pero hoy suena igual: para ti las dos son «e», y no hay más que oír. La otra regla te da cuatro vocales: un segundo trazo corto pone una i rápida delante, como en «piano» o «radio».',
    words: [['새', 'pájaro'], ['배', 'pera; barco; barriga'], ['해', 'sol'], ['노래', 'canción'], ['고래', 'ballena'], ['혀', 'lengua'], ['여우', 'zorro'], ['야구', 'béisbol'], ['우유', 'leche'], ['유리', 'vidrio'], ['여기', 'aquí'], ['여자', 'mujer'], ['아니요', 'no'], ['캐나다', 'Canadá', true], ['요구르트', 'yogur', true]],
    sets: [['깨다', '캐다']],
  },
  {
    title: 'Una letra debajo: n, m, l', fresh: '', bottom: 'ㄴㅁㄹ',
    tip: 'Una consonante puede cerrar el bloque por abajo. ㄹ es ahí la l de «sal», y dos seguidas (ㄹㄹ) son la l de «palo». Cuidado con ㅁ: en español casi nada termina en m, y «álbum» acaba sonando con n. En coreano ㅁ y ㄴ forman palabras distintas: con ㅁ, cierra los labios.',
    words: [['산', 'montaña'], ['손', 'mano'], ['눈', 'ojo; nieve'], ['돈', 'dinero'], ['문', 'puerta'], ['밤', 'noche; castaña'], ['곰', 'oso'], ['봄', 'primavera'], ['물', 'agua'], ['별', 'estrella'], ['발', 'pie'], ['사람', 'persona'], ['레몬', 'limón', true], ['칠레', 'Chile', true], ['볼리비아', 'Bolivia', true], ['콜롬비아', 'Colombia', true], ['텔레비전', 'televisión', true]],
    sets: [['감', '간'], ['점', '전'], ['검', '건']],
  },
  {
    title: 'ㅇ debajo: la n de «banco»', fresh: '', bottom: 'ㅇ',
    tip: 'Arriba es muda; debajo suena. Di «banco» muy despacio y quédate en la n: la lengua no toca los dientes. Eso es ㅇ. En el Caribe, en Andalucía o en Galicia mucha gente dice así la n de «pan». Si es tu caso, el reto es el otro: con ㄴ, lleva la punta de la lengua a los dientes.',
    words: [['강', 'río'], ['공', 'pelota'], ['방', 'habitación'], ['형', 'hermano mayor (de un hombre)'], ['양', 'oveja'], ['안녕', 'hola; adiós'], ['사랑', 'amor'], ['종이', 'papel'], ['영어', 'inglés (idioma)'], ['창문', 'ventana'], ['공항', 'aeropuerto'], ['고양이', 'gato'], ['호랑이', 'tigre'], ['앙골라', 'Angola', true], ['몽골', 'Mongolia', true], ['홍콩', 'Hong Kong', true], ['캥거루', 'canguro', true], ['싱가포르', 'Singapur', true]],
    sets: [['감', '간', '강'], ['간', '강'], ['사람', '사랑']],
  },
  {
    title: 'Cortar sin soltar', fresh: '', bottom: 'ㄱㅂㅅㅊ',
    tip: 'Debajo, ㄱ ㅂ ㅅ se cierran y no se sueltan. Di «apto» y párate en la p, con los labios cerrados: eso es ㅂ. No añadas ninguna vocal después. ㅅ y ㅊ debajo no son s ni ch: son una t cortada.',
    words: [['목', 'cuello'], ['책', 'libro'], ['북', 'tambor; norte'], ['입', 'boca'], ['집', 'casa'], ['밥', 'arroz; comida'], ['옷', 'ropa'], ['빛', 'luz'], ['꽃', 'flor'], ['수박', 'sandía'], ['가족', 'familia'], ['서울', 'Seúl', true], ['초콜릿', 'chocolate', true], ['인터넷', 'internet', true], ['멕시코', 'México', true]],
    sets: [['각', '갑'], ['박', '방'], ['몸', '못'], ['덜다', '털다', '떨다'], ['빨다', '팔다'], ['풀', '뿔']],
  },
  {
    title: 'Dos vocales de un golpe', fresh: 'ㅘㅝㅟㅢ',
    tip: 'Tú ya juntas vocales: «cuatro», «cuidado». El coreano hace lo mismo y dibuja las dos letras juntas: ㅗ + ㅏ es ㅘ, «ua», y ㅜ + ㅣ es ㅟ, «ui». ㅢ es distinta: los labios siguen estirados mientras pasas de ㅡ a ㅣ.',
    words: [['귀', 'oreja'], ['쥐', 'ratón'], ['월', 'mes'], ['사과', 'manzana; disculpa'], ['과일', 'fruta'], ['가위', 'tijeras'], ['의사', 'médico'], ['의자', 'silla'], ['영화', 'película'], ['병원', 'hospital'], ['화산', 'volcán'], ['스위스', 'Suiza', true]],
    sets: [['뛰다', '튀다'], ['거리', '구리']],
  },
  {
    title: 'Tres letras, un solo sonido', fresh: 'ㅚㅙㅞㅖ',
    tip: 'ㅚ, ㅙ y ㅞ suenan casi siempre igual: «ue», como en «bueno». Los propios coreanos no las distinguen de oído, así que hay que aprender cómo se escribe cada palabra, igual que tú con la b y la v. ㅖ es ㅔ con una raya corta más: «ie», como en «bien». (Falta una, ㅒ, también «ie», tan rara que basta con aprenderla cuando aparezca.)',
    words: [['뇌', 'cerebro'], ['왜', 'por qué'], ['예', 'sí (formal)'], ['돼지', 'cerdo'], ['시계', 'reloj'], ['외우다', 'memorizar'], ['계란', 'huevo'], ['계절', 'estación del año'], ['쿠웨이트', 'Kuwait', true], ['노르웨이', 'Noruega', true]],
    sets: [['깨다', '캐다'], ['모르다', '무르다']],
  },
  {
    title: 'Letras que cambian de bloque', fresh: '', linking: true, sample: '음악 → 으막',
    tip: 'ㅇ al principio de un bloque es un asiento vacío. Si el bloque anterior termina en consonante, esa consonante se cambia y ocupa el asiento. En español ya lo haces: «los otros» suena «lo-so-tros». La escritura no cambia, solo la forma de decirlo.',
    words: [['음악', 'música'], ['얼음', 'hielo'], ['언어', 'lengua, idioma'], ['발음', 'pronunciación'], ['일요일', 'domingo'], ['월요일', 'lunes'], ['목요일', 'jueves'], ['한국어', 'coreano (idioma)'], ['일본어', 'japonés (idioma)'], ['중국어', 'chino (idioma)'], ['어린이', 'niño (formal)'], ['할아버지', 'abuelo']],
  },
  {
    // 읽다 and 넓다 are left out on purpose: Koreans themselves say them in two ways.
    title: 'Dos letras debajo', fresh: '', clusters: true, sample: '닭 → 닥',
    tip: 'Algunos bloques llevan dos letras debajo. Solo hay sitio para decir una, casi siempre la primera. Si después viene una vocal, la segunda se cambia de bloque y se oyen las dos. ㅎ es especial: nunca se oye, pero da aire a la letra siguiente.',
    words: [
      ['닭', 'gallina, pollo', false, '닥', ['달', '다']], ['삶', 'vida', false, '삼', ['살', '사']], ['여덟', 'ocho', false, '여덜', ['여덥', '여더']],
      ['없다', 'no haber', false, '업따', ['얻따', '어따']], ['앉다', 'sentarse', false, '안따', ['앋따', '아따']],
      ['많다', 'haber mucho', false, '만타', ['만다', '마타']], ['끊다', 'cortar, dejar', false, '끈타', ['끈다', '끄타']],
      ['잃다', 'perder', false, '일타', ['일다', '이타']], ['끓다', 'hervir', false, '끌타', ['끌다', '끄타']],
      ['많이', 'mucho', false, '마니', ['만히', '마히']], ['없이', 'sin', false, '업씨', ['어비', '어시']],
      ['싫어하다', 'no gustar', false, '시러하다', ['실허하다', '시허하다']],
    ],
  },
  {
    title: 'Se dice por la nariz', fresh: '', changes: true, sample: '국민 → 궁민',
    tip: 'ㄴ y ㅁ se dicen por la nariz y arrastran a la letra que tienen delante. La ㄱ cortada pasa a ㅇ (ng), la ㅂ cortada a ㅁ y la «t» cortada a ㄴ. Di 국민 deprisa y te saldrá 궁민. En español pasa algo parecido: «un beso» suena «um beso». Como no se ve en la escritura, es fácil pasarlo por alto. En un estudio, principiantes chinos lo hicieron el 7 % de las veces; los coreanos, siempre.',
    words: [['국민', 'el pueblo, los ciudadanos'], ['학년', 'curso escolar'], ['식물', 'planta'], ['낱말', 'palabra'], ['업무', 'trabajo, tareas'], ['한국말', 'coreano (la lengua hablada)'], ['박물관', 'museo'], ['끝나다', 'terminar'], ['감사합니다', 'gracias']],
  },
  {
    title: 'ㄹ y ㅎ cambian a sus vecinas', fresh: '', changes: true, sample: '북한 → 부칸',
    tip: 'Tres reglas más. ㄴ junto a ㄹ pasa a ㄹ: 핀란드 se dice 필란드. ㄹ detrás de ㅁ o ㅇ pasa a ㄴ: 대통령 se dice 대통녕. Y ㅎ se funde con la letra cortada de delante y la vuelve aspirada: 북한 se dice 부칸. Di cada palabra deprisa y notarás por qué.',
    words: [['핀란드', 'Finlandia'], ['관리하다', 'gestionar'], ['공룡', 'dinosaurio'], ['능력', 'capacidad'], ['대통령', 'presidente (de un país)'], ['정리하다', 'ordenar'], ['북한', 'Corea del Norte'], ['특히', 'sobre todo'], ['못하다', 'no poder, no saber hacer'], ['시작하다', 'empezar'], ['축하하다', 'felicitar'], ['생각하다', 'pensar']],
  },
  {
    title: 'La letra que sigue a una cortada', fresh: '', changes: true, sample: '학교 → 학꾜',
    tip: 'Una última regla y podrás decir casi cualquier palabra que leas. Detrás de una ㄱ, ㄷ o ㅂ cortada, las letras flojas ㄱ ㄷ ㅂ ㅅ ㅈ se vuelven tensas: 학교 se dice 학꾜, y 먹방, la palabra de la que viene «mukbang», se dice 먹빵. El aire ya está cortado y no queda nada que soltar. No fuerces la letra tensa: corta del todo el aire en la letra de abajo, espera un instante y la siguiente saldrá tensa casi sola.',
    words: [['학교', 'escuela'], ['학생', 'estudiante'], ['식당', 'restaurante'], ['축구', 'fútbol'], ['맥주', 'cerveza'], ['먹방', 'vídeo de alguien comiendo («mukbang»)'], ['먹다', 'comer'], ['받다', 'recibir'], ['입술', 'labios'], ['옥수수', 'maíz']],
  },
];

export const { LESSONS, WORDS, wordsWith, knownAt, bottomsAt } = makeCourse(lessons, EXTRA_WORDS, LISTEN_WORDS);

/** Practice ranges: "lessons 1 to n". */
export const RANGES = [6, 10];

// ---------- Cómo funciona ----------
export const LAB = { onsets: 'ㄱㄴㅁㅅ', vowels: 'ㅏㅓㅣㅗㅜㅡ', codas: 'ㄱㄴㅁㅇ' };

export const MOUTH = [
  { letter: 'ㄱ', text: 'El fondo de la lengua sube (g, c).' },
  { letter: 'ㄴ', text: 'La punta de la lengua toca detrás de los dientes (n).' },
  { letter: 'ㅁ', text: 'Los labios se cierran (m).' },
  { letter: 'ㅅ', text: 'Un diente: el aire silba al pasar (s).' },
  { letter: 'ㅇ', text: 'La garganta abierta (muda, o la n de «banco» debajo).' },
];

export const FAMILIES = [
  { name: 'Fondo de la lengua', letters: 'ㄱㅋㄲ' },
  { name: 'Punta de la lengua', letters: 'ㄴㄷㅌㄸㄹ' },
  { name: 'Labios', letters: 'ㅁㅂㅍㅃ' },
  { name: 'Dientes', letters: 'ㅅㅈㅊㅆㅉ' },
  { name: 'Garganta', letters: 'ㅇㅎ' },
];

export const VOWEL_ROWS = [
  { name: 'Línea alta', letters: 'ㅣㅏㅑㅓㅕ', note: 'El trazo corto apunta a la derecha (ㅏ) o a la izquierda (ㅓ).' },
  { name: 'Línea plana', letters: 'ㅡㅗㅛㅜㅠ', note: 'El trazo corto apunta hacia arriba (ㅗ) o hacia abajo (ㅜ).' },
];

export const GUESSES = [
  { ask: 'ㅁ se hace con los labios. ¿Con qué se hace ㅍ?', options: ['Con la garganta', 'Con los labios', 'Con el fondo de la lengua'], answer: 'Con los labios', why: 'ㅁ, ㅂ y ㅍ se parecen porque las tres se hacen con los labios. ㅍ es una p con aire.' },
  { ask: 'ㄷ está entre d y t. ㅌ tiene un trazo más. ¿Qué es?', options: ['Una m', 'Una letra muda', 'Una t con un golpe de aire'], answer: 'Una t con un golpe de aire', why: 'El trazo de más hace el sonido más fuerte.' },
  { ask: 'ㅗ es «o». ¿Qué es ㅛ?', options: ['io', 'u', 'a'], answer: 'io', why: 'Un segundo trazo corto añade una i rápida.' },
  { ask: 'ㄴ es n, ㅏ es a, ㅁ es m, ㅜ es u. ¿Qué dice 나무?', options: ['mu-na', 'na-mu', 'no-ma'], answer: 'na-mu', why: 'Acabas de leer la palabra coreana para «árbol».', hear: '나무' },
];

// ---------- Tabla de letras ----------
export const CHART = [
  { name: 'Tus cinco vocales', letters: 'ㅏㅔㅣㅗㅜ' },
  { name: 'Las dos nuevas, y otra e', letters: 'ㅓㅡㅐ' },
  { name: 'Vocales con i rápida', letters: 'ㅑㅕㅛㅠㅒㅖ' },
  { name: 'Vocales combinadas', letters: 'ㅘㅙㅚㅝㅞㅟㅢ' },
  { name: 'Consonantes básicas', letters: 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅎ' },
  { name: 'Con golpe de aire', letters: 'ㅋㅌㅍㅊ' },
  { name: 'Dobles, tensas y sin aire', letters: 'ㄲㄸㅃㅆㅉ' },
];

// ---------- Letras que hoy suenan igual ----------
export const SAME_SOUND = [
  { say: 'Las dos son «e».', note: 'Los libros antiguos describen dos sonidos. Hoy casi todo el mundo, sobre todo la gente joven, las dice igual.', words: { ㅐ: ['개', '배', '새'], ㅔ: ['네', '제비', '어제'] } },
  { say: 'Las tres son «ue», como en «bueno».', note: 'Los propios coreanos las confunden al escribir.', words: { ㅙ: ['왜', '돼지'], ㅚ: ['뇌', '외우다'], ㅞ: ['쿠웨이트'] } },
  { say: 'Las dos son «ie», como en «bien».', note: 'Después de casi todas las consonantes, ㅖ es solo «e». ㅒ es rara.', words: { ㅒ: ['얘기'], ㅖ: ['예', '시계', '계절'] } },
  { say: 'ㅢ cambia según el lugar.', note: 'Al principio de palabra se dice entera. Más adelante suele ser solo ㅣ. Cuando 의 significa «de», muchas veces suena como ㅔ.', words: { ㅢ: ['의사', '의자', '의미'] } },
  { bottom: true, say: 'Debajo del bloque: una sola t cortada.', note: 'La escritura vuelve a importar si después viene una vocal: 옷 más 이 se dice 오시.', words: { ㄷ: ['곧', '듣다', '닫다', '숟가락'], ㅅ: ['옷', '셋', '다섯', '빗다'], ㅆ: ['있다', '겠'], ㅈ: ['찾다', '맞다', '잊다'], ㅊ: ['꽃', '빛', '쫓다'], ㅌ: ['끝', '밑', '붙다', '뱉다'] } },
  { bottom: true, say: 'Debajo del bloque: una sola c cortada.', words: { ㄱ: ['목', '북', '수박'], ㄲ: ['닦다'], ㅋ: ['부엌'] } },
  { bottom: true, say: 'Debajo del bloque: una sola p cortada.', words: { ㅂ: ['입', '일곱', '눈썹'], ㅍ: ['앞', '숲', '잎', '무릎'] } },
  { bottom: true, say: 'ㅎ debajo no tiene sonido propio.', note: 'Da aire a la consonante siguiente: 좋다 se dice 조타. Delante de una vocal desaparece.', words: { ㅎ: ['좋다', '놓다', '닿다', '어떻게'] } },
];

export const STILL_DIFFERENT = [
  { say: 'Labios sueltos en ㅓ, redondos en ㅗ y ㅜ.', words: { ㅓ: ['거기', '거리', '섬'], ㅗ: ['고기', '소'], ㅜ: ['구리', '누나'] } },
  { say: 'Labios estirados en ㅡ, redondos en ㅜ.', words: { ㅡ: ['그', '금', '은'], ㅜ: ['구', '눈'] } },
  { say: 'Floja, con aire y tensa.', note: 'Lo mismo vale para ㄷㅌㄸ, ㅂㅍㅃ y ㅈㅊㅉ.', words: { ㄱ: ['고기', '귀'], ㅋ: ['코', '콩'], ㄲ: ['꼬리', '꿀'] } },
  { bottom: true, say: 'Debajo, tres finales distintos.', note: 'ㄴ: punta de la lengua en los dientes. ㅁ: labios cerrados. ㅇ: fondo de la lengua.', words: { ㄴ: ['간', '산', '눈'], ㅁ: ['감', '사람', '봄'], ㅇ: ['강', '사랑', '공'] } },
];

// ---------- Cómo llega el español al hangul ----------
export const SHARED_LETTER = [
  { letter: 'ㅍ', say: 'p y f se escriben ㅍ.', note: '필리핀 (Filipinas) tiene una de cada.', words: { p: ['페루', '피아노'], f: ['프랑스', '필리핀', '아프리카'] } },
  { letter: 'ㄹ', say: 'r, rr y l se escriben ㄹ.', note: 'Una pista: entre vocales, ㄹㄹ suele ser l y una sola ㄹ suele ser r. Compara 칠레 (Chile) y 페루 (Perú). Mario es 마리오; Lola, 롤라.', words: { r: ['라디오', '코스타리카', '페루'], l: ['칠레', '콜롬비아', '볼리비아'] } },
  { letter: 'ㅂ', say: 'b y v se escriben ㅂ.', note: 'Para ti no cambia nada: en español también suenan igual.', words: { b: ['바나나', '쿠바'], v: ['볼리비아', '바이올린'] } },
  { letter: 'ㅎ', say: 'La j, y la g de «gente», se escriben ㅎ.', note: 'José es 호세 y Juan es 후안. La h, en cambio, es muda y no se escribe: Honduras es 온두라스.', words: { g: ['아르헨티나'] } },
  { letter: 'ㅑ', say: 'La ñ se escribe con ㄴ y una vocal con i rápida.', note: 'ña es 냐, ño es 뇨: «señor» es 세뇨르.', words: { ñ: ['에스파냐'] } },
  { letter: 'ㅅ', say: 's, z y la c de «cena» se escriben ㅅ.', note: 'Lucía es 루시아 y Cruz es 크루스.', words: { s: ['코스타리카', '아시아'] } },
  { letter: 'ㅡ', say: 'ㅡ suele ser solo relleno.', note: 'El coreano no junta consonantes: pone ㅡ en medio o al final. «Francia» tiene dos sílabas en español y tres bloques en coreano.', words: { ㅡ: ['프랑스', '그리스', '브라질'] } },
  { letter: '', say: 'Muchos préstamos vienen del inglés, no del español.', note: 'Si no reconoces la palabra, piensa en inglés: cheese, orange, fork, ice cream.', words: { '': ['치즈', '오렌지', '포크', '아이스크림'] } },
];

/** What to try when a borrowed word makes no sense at first. */
export const LOAN_HINTS = { ㅍ: 'puede ser p o f', ㄹ: 'puede ser r o l', ㅂ: 'puede ser b o v', ㅎ: 'puede ser j', ㅡ: 'puede ser solo relleno' };

// ---------- Sonidos parecidos, uno al lado del otro ----------
// Every word in a set must be recorded by one and the same speaker, so the voice gives nothing away.
export const CONTRASTS = {
  stops: [['각', '갑'], ['박', '방'], ['몸', '못'], ['곡', '곧'], ['일', '입'], ['격', '겹'], ['곡', '공']],
  vowels: [
    ['거기', '고기'], ['덜다', '돌다'], ['걸', '골'], ['점', '좀'], ['접다', '좁다'], ['넣다', '놓다'],
    ['거리', '구리'], ['얼다', '울다'], ['너', '나'], ['걸다', '갈다'], ['얼다', '알다'],
    ['모르다', '무르다'], ['몰다', '물다'], ['그', '구'], ['이르다', '이루다'], ['긁다', '굵다'],
  ],
  finals: [['감', '간', '강'], ['간', '강'], ['관', '광'], ['사람', '사랑'], ['점', '전'], ['검', '건'], ['철', '천']],
  strength: [
    ['가지', '가치'], ['바다', '파다'], ['비우다', '피우다'], ['덜다', '털다', '떨다'], ['뛰다', '튀다'], ['풀', '뿔'], ['빨다', '팔다'],
    ['가다', '까다'], ['갈다', '깔다'], ['깨다', '캐다'], ['자다', '짜다'], ['다르다', '따르다'],
  ],
};

/** What to listen for. */
export const CUES = {
  ...Object.fromEntries([...'ㄱㄷㅂㅈㅅ'].map((j) => [j, 'floja, y la voz empieza baja'])),
  ...Object.fromEntries([...'ㅋㅌㅍㅊ'].map((j) => [j, 'golpe de aire, y la voz empieza más alta'])),
  ...Object.fromEntries([...'ㄲㄸㅃㅉㅆ'].map((j) => [j, 'sin aire, comienzo duro y repentino'])),
  ㅏ: 'boca bien abierta', ㅓ: 'labios sueltos, sin redondear', ㅗ: 'labios redondos', ㅜ: 'labios redondos y muy cerrados', ㅡ: 'labios estirados',
  ㄴ: 'punta de la lengua en los dientes', ㅁ: 'labios cerrados', ㅇ: 'fondo de la lengua, como en «banco»', ㄹ: 'l, como en «sal»',
  // las mismas letras debajo del bloque
  _ㄱ: 'se corta en el fondo de la boca', _ㅂ: 'se corta al cerrar los labios', _ㅅ: 'se corta con la punta de la lengua', _ㄷ: 'se corta con la punta de la lengua',
};

// ---------- Letreros ----------
export const LOOKS = [
  { letter: 'ㅈ', sample: '자', note: 'tiene dos formas: una línea con dos patas, o una ㄱ con una pata más. Es la misma letra.' },
  { letter: 'ㅊ', sample: '차', note: 'es ㅈ con un trazo encima. Ese trazo puede ir tumbado, de pie o inclinado.' },
  { letter: 'ㅎ', sample: '하', note: 'tiene el mismo trazo suelto encima: tumbado, de pie o inclinado. Busca el círculo debajo de una línea.' },
  { letter: 'ㄹ', sample: '라', note: 'se escribe a menudo de un tirón, y puede parecer un 3 o una Z.' },
  { letter: 'ㅁ', sample: '마', note: 'puede perder las esquinas al escribirse a mano.' },
];

/** Whole lines to read: [where, line, question, answers (the right one first), meaning, its parts, what to know about the sound]. */
export const LINES = [
  ['En la cafetería', '카페라떼 두 잔 주세요.', '¿Qué pide el cliente?', ['Café con leche', 'Café americano', 'Limonada'], 'Dos cafés con leche, por favor.', [['카페라떼', 'café con leche (caffè latte)'], ['두 잔', 'dos tazas'], ['주세요', 'deme, por favor']]],
  ['Un mensaje', '호텔 로비에서 만나요.', '¿Dónde quedan?', ['En el vestíbulo del hotel', 'En el bar del hotel', 'En una cafetería'], 'Nos vemos en el vestíbulo del hotel.', [['호텔', 'hotel'], ['로비에서', 'en el vestíbulo (del inglés lobby)'], ['만나요', 'nos vemos']]],
  ['Plan de viaje', '마드리드에서 바르셀로나까지 버스로 가요.', '¿Qué viaje es?', ['De Madrid a Barcelona en autobús', 'De Madrid a Barcelona en taxi', 'De Málaga a Barcelona en autobús'], 'Voy de Madrid a Barcelona en autobús.', [['마드리드에서', 'desde Madrid'], ['바르셀로나까지', 'hasta Barcelona'], ['버스로', 'en autobús'], ['가요', 'voy']]],
  ['En el metro', '이번 역은 명동, 명동역입니다.', '¿Qué estación es?', ['Myeongdong', 'Hongdae', 'Gangnam'], 'Próxima estación: Myeongdong.', [['이번 역은', 'esta estación'], ['명동', 'Myeongdong'], ['명동역', 'estación de Myeongdong'], ['입니다', 'es']], 'Verás 입니다 por todas partes. Se dice 임니다: delante de ㄴ, la ㅂ se convierte en m.'],
  ['Una presentación', '카르멘은 멕시코 사람이에요.', '¿De dónde es Carmen?', ['De México', 'De Marruecos', 'De Mónaco'], 'Carmen es mexicana.', [['카르멘은', 'Carmen'], ['멕시코', 'México'], ['사람', 'persona'], ['이에요', 'es']]],
  ['En la puerta de un restaurante', '오늘의 메뉴: 토마토 파스타', '¿Qué hay hoy?', ['Pasta con tomate', 'Pizza con tomate', 'Pasta con marisco'], 'Menú de hoy: pasta con tomate', [['오늘의', 'de hoy'], ['메뉴', 'menú'], ['토마토', 'tomate'], ['파스타', 'pasta']], 'La 의 de 오늘의 significa «de». Con ese significado casi todos la dicen como 에.'],
  ['Partido de fútbol', '스페인 대 브라질, 2 대 1', '¿Quiénes juegan?', ['España y Brasil', 'España y Bolivia', 'Suecia y Brasil'], 'España contra Brasil, 2 a 1', [['스페인', 'España (del inglés Spain)'], ['대', 'contra; en el resultado, «a»'], ['브라질', 'Brasil']]],
  ['En el hostal', '와이파이 비밀번호는 카운터에 있습니다.', '¿Qué te dan en el mostrador?', ['La contraseña del wifi', 'Un billete de autobús', 'Una toalla'], 'La contraseña del wifi está en el mostrador.', [['와이파이', 'wifi (se dice como en inglés: «uaifai»)'], ['비밀번호는', 'la contraseña'], ['카운터에', 'en el mostrador (del inglés counter)'], ['있습니다', 'está, hay']], 'Una ㅆ debajo suena como una ㅅ debajo: la lengua corta el aire.'],
  ['En redes sociales', '주말에 제주에서 테니스를 쳤어요.', '¿A qué jugaron en Jeju?', ['Al tenis', 'Al golf', 'Al baloncesto'], 'El fin de semana jugué al tenis en Jeju.', [['주말에', 'el fin de semana'], ['제주에서', 'en Jeju'], ['테니스를', 'tenis'], ['쳤어요', 'jugué']]],
  ['Lista de música', '친구하고 페루 음악을 들어요.', '¿Qué música escuchan?', ['Música de Perú', 'Música de Cuba', 'Música de Panamá'], 'Escucho música peruana con un amigo.', [['친구하고', 'con un amigo'], ['페루', 'Perú'], ['음악을', 'música'], ['들어요', 'escucho']]],
];

/** items: [Korean, what it says, small print]. `study` scenes show the meanings first. */
export const SCENES = [
  { name: 'Calle', thing: 'estos letreros', face: 'sign', intro: 'Buscas unos cuantos sitios. Todos los letreros son palabras que ya conoces.',
    items: [['버스', 'bus'], ['택시', 'taxi'], ['호텔', 'hotel'], ['카페', 'café'], ['클럽', 'club'], ['피자', 'pizza']] },
  { name: 'Nombres', thing: 'estos nombres', face: 'round', intro: 'Nombres de siempre, escritos como se escriben en Corea. Si el tuyo se parece a alguno, ya sabes cómo empezar a escribirlo.',
    items: [['마리아', 'María'], ['호세', 'José'], ['루시아', 'Lucía'], ['카를로스', 'Carlos'], ['소피아', 'Sofía'], ['디에고', 'Diego'], ['카르멘', 'Carmen'], ['후안', 'Juan']] },
  { name: 'Cafetería', thing: 'esta carta', face: 'pen', intro: 'La carta de una cafetería, escrita a mano. Pide sin ayuda.',
    items: [['에스프레소', 'espresso', '4.000'], ['카푸치노', 'capuchino', '5.000'], ['아메리카노', 'americano', '4.500'], ['초콜릿', 'chocolate', '5.500'], ['요구르트', 'yogur', '4.500'], ['샌드위치', 'sándwich', '7.000'], ['크루아상', 'cruasán', '4.500'], ['추로스', 'churros', '6.000']] },
  { name: 'Restaurante', thing: 'esta carta', face: 'brush', intro: 'Platos y bebidas coreanos cuyos nombres han dado la vuelta al mundo.',
    items: [['김치', 'kimchi'], ['불고기', 'bulgogi'], ['비빔밥', 'bibimbap'], ['김밥', 'gimbap'], ['갈비', 'galbi'], ['만두', 'mandu'], ['라면', 'ramyeon'], ['소주', 'soju']] },
  { name: 'Lugares', thing: 'estos letreros', face: 'road', intro: 'Ciudades y barrios. En los letreros reales también sale el nombre en letras latinas, pero más pequeño.',
    items: [['서울', 'Seúl'], ['부산', 'Busan'], ['인천', 'Incheon'], ['제주', 'Jeju'], ['강남', 'Gangnam'], ['명동', 'Myeongdong'], ['이태원', 'Itaewon'], ['홍대', 'Hongdae']] },
  { name: 'Para el viaje', thing: 'estos letreros', face: 'serif', study: true, intro: 'Ocho letreros que conviene reconocer a la primera cuando viajas.',
    items: [['화장실', 'baños'], ['입구', 'entrada'], ['출구', 'salida'], ['지하철', 'metro'], ['공항', 'aeropuerto'], ['은행', 'banco'], ['병원', 'hospital'], ['약국', 'farmacia']] },
];

// ---------- Dos letras debajo, para la página de letras ----------
export const DOUBLE_BOTTOMS = [
  { say: 'Se dice la primera.', note: 'Es lo más común. Con ㄼ también puedes oír la ㅂ: los propios coreanos varían en palabras como 넓다.', words: { ㄵ: ['앉다'], ㄶ: ['많다', '끊다'], ㄼ: ['여덟', '넓다', '짧다'], ㄾ: ['핥다'], ㅀ: ['잃다', '끓다'], ㅄ: ['없다'] } },
  { say: 'Se dice la segunda.', note: 'En palabras como 읽다, algunos coreanos dicen la ㄹ.', words: { ㄺ: ['닭', '읽다'], ㄻ: ['삶', '옮기다'], ㄿ: ['읊다'] } },
  { say: 'Si después viene una vocal, la segunda cambia de bloque.', note: 'Menos ㅎ, que desaparece y deja pasar a la primera.', words: { ㅄ: ['없이'], ㄶ: ['많이'], ㅀ: ['싫어하다'] } },
];
