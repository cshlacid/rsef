// Extra words for the letter cards and for practice rounds in the Spanish edition. They are not part of any lesson.
// Only words that are spelled the way they sound belong here (the tests check the common cases):
// a learner should never be marked wrong for hearing correctly.
// Format: [Korean, Spanish, true if a Spanish speaker can recognise it by reading it aloud]
export const EXTRA_WORDS = [
  // personas y cuerpo
  ['형제', 'hermanos'], ['할머니', 'abuela'], ['남자', 'hombre'], ['남편', 'marido'], ['소년', 'chico'], ['선생', 'profesor'],
  ['언니', 'hermana mayor (de una mujer)'], ['엄마', 'mamá'], ['아내', 'esposa'], ['친구', 'amigo'], ['여성', 'mujer (formal)'], ['몸', 'cuerpo'],
  ['얼굴', 'cara'], ['눈썹', 'ceja'], ['손톱', 'uña'], ['팔꿈치', 'codo'], ['털', 'pelo (de animal)'], ['뼈', 'hueso'],
  // animales
  ['개', 'perro'], ['개미', 'hormiga'], ['개구리', 'rana'], ['거위', 'ganso'], ['벌', 'abeja'], ['벌레', 'bicho'], ['뱀', 'serpiente'], ['사자', 'león'],
  ['원숭이', 'mono'], ['다람쥐', 'ardilla'], ['돌고래', 'delfín'], ['상어', 'tiburón'], ['참새', 'gorrión'], ['표범', 'leopardo'], ['황소', 'toro'],
  ['잠자리', 'libélula'], ['코뿔소', 'rinoceronte'], ['염소', 'cabra'], ['고릴라', 'gorila', true],
  // comida
  ['감자', 'patata, papa'], ['당근', 'zanahoria'], ['양파', 'cebolla'], ['마늘', 'ajo'], ['호박', 'calabaza'], ['콩', 'legumbre; soja'], ['딸기', 'fresa'],
  ['계란', 'huevo'], ['과자', 'galleta, aperitivo'], ['꿀', 'miel'], ['설탕', 'azúcar'], ['소금', 'sal'], ['기름', 'aceite'], ['보리', 'cebada'], ['음식', 'comida'],
  ['포도주', 'vino'], ['살구', 'albaricoque'], ['오렌지', 'naranja'], ['치즈', 'queso'], ['버터', 'mantequilla'], ['코코넛', 'coco'], ['아이스크림', 'helado'],
  // naturaleza y tiempo
  ['여름', 'verano'], ['가을', 'otoño'], ['겨울', 'invierno'], ['계절', 'estación del año'], ['날씨', 'tiempo (clima)'], ['바람', 'viento'], ['구름', 'nube'],
  ['하늘', 'cielo'], ['무지개', 'arcoíris'], ['태양', 'el Sol'], ['섬', 'isla'], ['호수', 'lago'], ['모래', 'arena'], ['풀', 'hierba'], ['장미', 'rosa'],
  ['화산', 'volcán'], ['행성', 'planeta'], ['금', 'oro'], ['은', 'plata'], ['철', 'hierro'], ['불', 'fuego'],
  ['내일', 'mañana (el día siguiente)'], ['매일', 'cada día'], ['오늘', 'hoy'], ['지금', 'ahora'], ['시간', 'hora; tiempo'], ['아침', 'mañana (parte del día)'], ['저녁', 'tarde-noche'], ['생일', 'cumpleaños'], ['언제', 'cuándo'],
  ['그때', 'entonces'], ['항상', 'siempre'], ['사월', 'abril'], ['오월', 'mayo'], ['구월', 'septiembre'], ['토요일', 'sábado'],
  // cosas y lugares
  ['의자', 'silla'], ['의미', 'significado'], ['왜', 'por qué'], ['가방', 'bolso, mochila'], ['가위', 'tijeras'], ['거울', 'espejo'], ['공책', 'cuaderno'], ['연필', 'lápiz'],
  ['편지', 'carta'], ['우산', 'paraguas'], ['양말', 'calcetines'], ['바퀴', 'rueda'], ['침대', 'cama'], ['칼', 'cuchillo'], ['자동차', 'coche, carro'], ['비행기', 'avión'],
  ['도서관', 'biblioteca'], ['마을', 'pueblo'], ['남쪽', 'sur'], ['저기', 'allí'], ['포크', 'tenedor'], ['거실', 'sala de estar'],
  ['기타', 'guitarra', true], ['바이올린', 'violín', true], ['컴퓨터', 'computadora, ordenador', true], ['프로그램', 'programa', true], ['라디오', 'radio', true],
  // estas también sirven para comparar sonidos (CONTRASTS en lessons.es.js)
  ['가다', 'ir'], ['까다', 'pelar'], ['자다', 'dormir'], ['덜다', 'quitar una parte'], ['털다', 'sacudir'], ['떨다', 'temblar'], ['돌다', 'girar'], ['갈다', 'moler'], ['깔다', 'extender'],
  ['팔다', 'vender'], ['빨다', 'lavar (ropa)'], ['깨다', 'despertarse; romper'], ['캐다', 'desenterrar'], ['비우다', 'vaciar'], ['피우다', 'fumar; encender'], ['다르다', 'ser diferente'],
  ['뛰다', 'correr; saltar'], ['튀다', 'rebotar'], ['뿔', 'cuerno'], ['구리', 'cobre'], ['사다', 'comprar'], ['걸다', 'colgar'], ['얼다', 'congelarse'], ['울다', 'llorar'], ['알다', 'saber, conocer'],
  ['몰다', 'conducir (un animal, un coche)'], ['물다', 'morder'], ['골', 'gol'], ['점', 'punto'], ['각', 'ángulo; cada'], ['갑', 'cajita, cajetilla'], ['곡', 'canción, melodía'], ['박', 'calabaza (de cáscara dura)'], ['못', 'clavo'], ['일', 'trabajo; uno; día'], ['좀', 'un poco; por favor'], ['도시', 'ciudad'], ['차', 'té; coche, carro'], ['구', 'nueve'], ['비', 'lluvia'], ['피', 'sangre'], ['가지', 'berenjena'], ['가치', 'valor'],
  ['간', 'hígado'], ['감', 'caqui'], ['광', 'brillo'], ['관', 'tubo; ataúd'], ['전', 'antes'], ['검', 'espada'], ['건', 'asunto, caso'], ['천', 'mil; tela'], ['모르다', 'no saber'], ['무르다', 'ser blando'],
  ['이르다', 'ser temprano; llegar a'], ['이루다', 'lograr'],
  // ideas
  ['꿈', 'sueño'], ['춤', 'baile'], ['글씨', 'letra (caligrafía)'], ['냄새', 'olor'], ['과학', 'ciencia'], ['화학', 'química'], ['교육', 'educación'], ['평화', 'paz'],
  ['이름', 'nombre'], ['농구', 'baloncesto'], ['배구', 'voleibol'], ['둘', 'dos'], ['셋', 'tres'], ['다섯', 'cinco'], ['여섯', 'seis'], ['일곱', 'siete'], ['아홉', 'nueve'], ['열', 'diez'],
  // verbos y adjetivos, en la forma del diccionario
  ['하다', 'hacer'], ['오다', 'venir'], ['보다', 'ver, mirar'], ['주다', 'dar'], ['크다', 'ser grande'], ['쉬다', 'descansar'], ['살다', 'vivir'], ['놀다', 'jugar, divertirse'],
  ['그리다', 'dibujar'], ['마시다', 'beber'], ['기다리다', 'esperar'], ['다니다', 'ir con frecuencia'], ['지나다', 'pasar'], ['배우다', 'aprender'], ['가르치다', 'enseñar'],
  ['도와주다', 'ayudar'], ['외우다', 'memorizar'], ['노래하다', 'cantar'], ['사랑하다', 'amar'], ['청소하다', 'limpiar'], ['열다', 'abrir'], ['달리다', 'correr'],
  // países
  ['미국', 'Estados Unidos'], ['영국', 'Reino Unido'], ['중국', 'China'], ['일본', 'Japón'], ['호주', 'Australia'], ['노르웨이', 'Noruega', true], ['스페인', 'España'],
  ['칠레', 'Chile', true], ['아르헨티나', 'Argentina', true], ['온두라스', 'Honduras', true], ['에스파냐', 'España (como se dice en español)', true], ['프랑스', 'Francia', true],
  ['이탈리아', 'Italia', true], ['브라질', 'Brasil', true], ['포르투갈', 'Portugal', true], ['필리핀', 'Filipinas', true], ['베트남', 'Vietnam', true], ['알제리', 'Argelia', true],
  ['오스트리아', 'Austria', true], ['우크라이나', 'Ucrania', true], ['아르메니아', 'Armenia', true], ['니제르', 'Níger', true], ['인도네시아', 'Indonesia', true], ['에스토니아', 'Estonia', true],
  ['불가리아', 'Bulgaria', true], ['폴란드', 'Polonia', true], ['네팔', 'Nepal', true], ['파키스탄', 'Pakistán', true], ['캄보디아', 'Camboya', true], ['안도라', 'Andorra', true], ['바레인', 'Baréin', true],
];

// Words to listen to on the Letters page only. Their spelling and sound differ, or they use letters
// the lessons leave out, so they never appear in a quiz. Format: [Korean, Spanish]
export const LISTEN_WORDS = [
  ['얘기', 'charla, historia'],
  ['격', 'rango, categoría'], ['겹', 'capa'], ['곧', 'pronto'], ['듣다', 'escuchar'], ['닫다', 'cerrar'], ['숟가락', 'cuchara'],
  ['빗다', 'peinarse'], ['있다', 'haber, estar; tener'], ['겠', '(terminación de futuro)'],
  ['찾다', 'buscar'], ['맞다', 'ser correcto'], ['잊다', 'olvidar'], ['쫓다', 'perseguir'],
  ['끝', 'fin'], ['밑', 'debajo'], ['붙다', 'pegarse'], ['뱉다', 'escupir'],
  ['좋다', 'ser bueno'], ['놓다', 'dejar, poner'], ['닿다', 'tocar, alcanzar'], ['어떻게', 'cómo'],
  ['넣다', 'meter'], ['접다', 'doblar'], ['좁다', 'ser estrecho'], ['굵다', 'ser grueso'], ['넓다', 'ser amplio'], ['짧다', 'ser corto'], ['읽다', 'leer'], ['핥다', 'lamer'], ['읊다', 'recitar'], ['옮기다', 'trasladar'], ['긁다', 'rascar'], ['걸', 'lo que (forma corta de 것을)'],
  ['닦다', 'limpiar, secar'], ['부엌', 'cocina'],
  ['앞', 'delante'], ['숲', 'bosque'], ['잎', 'hoja'], ['무릎', 'rodilla'],
];
