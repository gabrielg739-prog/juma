import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

/* ============================================================================
   SÚPER RED WIDE & DEEP DE JORIEL · 15.5 MILLONES DE PARÁMETROS
   Arquitectura:
     Input (N_IN = 8192) -> H1 (1536, ReLU) -> H2 (1248, ReLU) -> H3 (384, ReLU) -> Out (62, Softmax)
     + Skip Wide directo: Input (8192) -> Out (62)
   Pesos totales: 15,514,014 parámetros (~15.5M) cuantizados Int8 en js/joriel-nn.bin
============================================================================ */

const N_IN = 16384;
const H1 = 1920;
const H2 = 640;
const H3 = 256;

function gen(verbs, nouns, extras = ['']) {
  const out = [];
  for (const v of verbs) for (const n of nouns) for (const e of extras) out.push(`${v} ${n} ${e}`.replace(/\s+/g, ' ').trim());
  return out;
}

const DATASET = {
  saludo: [
    'hola', 'hola joriel', 'epa', 'epa joriel', 'epa mano', 'buenos dias', 'buenas tardes',
    'buenas noches', 'buen dia', 'saludos', 'que tal', 'hey', 'holi', 'hola amigo', 'que hubo',
    'paz y bien', 'alabado sea jesucristo', 'hola hermano', 'hey que tal', 'buenos dias por aqui',
    'hola misionero', 'un saludo desde duaca', 'buenas noches joriel', 'hola aqui reportandome'
  ],
  charla_estado_animo_joriel: [
    'como estas tu joriel', 'como te va hoy', 'como amaneciste', 'que haces joriel',
    'como estuvo tu dia', 'estas ocupado o podemos hablar', 'todo bien contigo joriel',
    'cuentame de ti como andas', 'te sientes feliz hoy', 'estas activo para conversar'
  ],
  confirmacion_si: [
    'si', 'si porfa', 'si por favor', 'dale', 'claro', 'por supuesto', 'aja', 'va pues',
    'me parece bien', 'si quiero', 'si dime', 'perfecto dale', 'ok si', 'chevere cuentame',
    'de acuerdo si', 'esa opcion si', 'si me interesa', 'exacto eso'
  ],
  negacion_no: [
    'no', 'no gracias', 'mejor no', 'ahorita no', 'otra cosa mejor', 'ya no hace falta',
    'paso gracias', 'no era eso', 'cambiemos de tema', 'no te preocupes dejalo asi'
  ],
  despedida_gracias: [
    'gracias', 'muchas gracias', 'mil gracias', 'te lo agradezco', 'dios te pague', 'amen',
    'chao', 'adios', 'hasta luego', 'nos vemos el domingo', 'hasta pronto', 'bendicion',
    'dios te bendiga', 'excelente gracias', 'perfecto gracias', 'vale gracias', 'ok gracias',
    'listo muchas gracias', 'que pases buen dia', 'feliz noche', 'buen descanso',
    'gracias joriel eres el mejor', 'me sirvio demasiado gracias', 'nos vemos en la posada chao'
  ],
  identidad_joriel: [
    ...gen(['quien eres', 'como te llamas', 'que eres', 'como funcionas'], ['joriel', 'en juma', 'tu inteligencia artificial', 'tu red neuronal']),
    'eres como gemini de google', 'eres chatgpt pero catolico', 'eres un robot o una persona real',
    'cuantos parametros tiene tu cerebro', 'para que sirves joriel', 'que tan inteligente eres',
    'quien te entreno', 'de que temas sabes conversar', 'eres la ia oficial de juma duaca',
    'explícame como piensas y conversas'
  ],
  seguimiento_profundizar: [
    ...gen(['explicame', 'cuentame', 'dime', 'amplia', 'desarrolla'], ['mas sobre eso', 'eso mas facil', 'eso con ejemplos', 'mas detalles', 'un poco mas']),
    'no entendi bien eso que dijiste', 'y luego que sigue o que pasa', 'que mas necesito saber de eso',
    'puedes profundizar en ese tema', 'resumelo mas sencillo', 'dame un ejemplo practico de eso',
    'como asi no entendi bien', 'hablame mas de eso porfa', 'y eso por que es asi'
  ],
  seguimiento_tip: [
    ...gen(['dame', 'regalame', 'tienes', 'quiero'], ['otro tip', 'un consejo practico sobre eso', 'algun truco para eso', 'otro consejo joriel', 'mas recomendaciones']),
    'como lo hago mejor en la practica', 'que me recomiendas para lograr eso',
    'como empiezo a aplicar eso hoy mismo', 'algun consejo rapido para eso'
  ],
  que_puedo_hacer_hoy: [
    ...gen(['que puedo hacer', 'que hay para hacer', 'que me recomiendas', 'por donde empiezo'], ['hoy en juma', 'hoy en la app', 'si soy nuevo', 'ahora mismo']),
    'como aprovecho esta aplicacion al maximo', 'soy nuevo guiame paso a paso que hago primero',
    'acabo de entrar a juma y no se por donde empezar', 'dame un plan para hoy en la aplicacion'
  ],
  charla_aburrido_ocio: [
    'estoy aburrido', 'estoy aburrida no se que hacer', 'tengo tiempo libre entretenme',
    'hagamos algo divertido en la app', 'me aburri que me propones hacer', 'estoy sin nada que hacer hoy'
  ],
  humor_dato_curioso: [
    'cuentame un dato curioso', 'dime algo interesante de la fe o juma', 'cuentame un chiste sano o algo gracioso',
    'cuentame una historia bonita o anecdota', 'sabias algun dato curioso de navidad o santos',
    'sorprendeme con algo nuevo hoy', 'dime una curiosidad catolica'
  ],
  proxima_posada: [
    ...gen(['cuando es', 'a que hora es', 'donde es', 'como llego a', 'donde nos vemos para', 'cual toca hoy en'], ['la posada', 'la posada de hoy', 'la proxima posada', 'la posada de mañana', 'la casa anfitriona']),
    'posada', 'posadas', 'adviento hoy', 'en que casa toca hoy la posada', 'punto de encuentro de la posada',
    'quien recibe la posada hoy', 'ruta de la posada en el mapa de duaca', 'lectura biblica de la posada de hoy',
    'calendario de posadas de diciembre', 'hay posada esta noche', 'donde queda la casa de valeria'
  ],
  historia_posadas: [
    ...gen(['que son', 'historia de', 'como nacieron', 'explicame el sentido de', 'como se celebran'], ['las posadas', 'las posadas navideñas', 'los nueve dias de posadas']),
    'quien fue fray diego de soria', 'que es el convento de acolman', 'que significa la piñata de siete picos',
    'quienes son los santos peregrinos', 'guion de pedir posada paso a paso', 'cancion afuera y adentro posadas',
    'coro tun tun quien es gente de paz', 'cuantas avemarias se rezan luego del evangelio',
    'oracion jesus mi señor y redentor en posadas', 'por que no hacemos procesion por calles en duaca'
  ],
  tips_posadas: [
    ...gen(['tips para', 'consejos para', 'recomendaciones para', 'como preparo'], ['ir a una posada', 'vivir bien las posadas', 'recibir la posada en mi casa', 'animar la posada hoy']),
    'como invito a un amigo a la posada de hoy', 'si mi familia es anfitriona que debemos tener listo',
    'consejos si me toca leer la lectura o reflexion en la posada'
  ],
  que_llevar_posada_encuentro: [
    ...gen(['que debo llevar', 'tengo que llevar algo', 'cuanto cuesta', 'hay que pagar algo'], ['a la posada', 'a la reunion del domingo', 'para entrar a juma', 'hoy']),
    'que ropa debo usar para ir a juma o a la posada', 'piden dinero o colaboracion para entrar a juma',
    'es gratis participar en juma duaca', 'debo llevar biblia o cuaderno a las reuniones'
  ],
  curiosidades_biblia_adviento: [
    ...gen(['que significa', 'explicame', 'cual es el sentido de'], ['el adviento', 'la corona de adviento y sus velas', 'el pesebre o nacimiento', 'la estrella de belen', 'los reyes magos oro incienso mirra']),
    'por que jesus nacio en un pesebre humilde', 'quienes fueron los pastores de belen',
    'que significado tiene el nombre emanuel', 'por que el adviento dura cuatro semanas'
  ],
  que_es_juma: [
    ...gen(['que es', 'que significa', 'explicame', 'cual es el objetivo de'], ['juma', 'juma duaca', 'juventud misionera allamaniana']),
    'cual es la mision y vision de juma', 'misioneros en la cabeza en la boca y en el corazon',
    'carisma allamaniano que significa', 'quienes son los misioneros de la consolata', 'que valores tiene juma'
  ],
  reuniones_horario: [
    ...gen(['cuando', 'que dia', 'a que hora', 'donde'], ['se reunen', 'son las reuniones', 'es el encuentro', 'nos vemos el domingo']),
    'direccion donde se reunen los domingos', 'ubicacion de juma en google maps',
    'cual es el tema del proximo domingo', 'que hacemos en una reunion normal de domingo',
    'que pasa si voy este domingo por primera vez'
  ],
  inscripcion: [
    ...gen(['como me', 'donde puedo', 'quiero', 'requisitos para'], ['inscribo en juma', 'unirme a juma', 'llenar la planilla', 'ser parte de juma']),
    'formulario de inscripcion', 'soy menor de edad puedo entrar', 'edad minima para entrar a juma',
    'como envio mi planilla por whatsapp', 'quiero traer a un amigo para que se inscriba'
  ],
  contacto_coordinadores: [
    ...gen(['cual es', 'dame', 'como hablo con'], ['el whatsapp de juma', 'un coordinador', 'el instagram', 'el tiktok', 'el canal de whatsapp']),
    'quiero hablar con alguien real encargado', 'redes sociales oficiales de juma duaca',
    'telefono de los coordinadores', 'con quien hablo si tengo una situacion personal'
  ],
  formacion_general: [
    ...gen(['como funciona', 'cuantos años dura', 'que son'], ['la formacion en juma', 'los cinco años', 'los cuatro pilares', 'las franelas de colores']),
    'pilar de formacion evangelizacion animacion y recreacion', 'cuales son los cinco continentes de formacion'
  ],
  continente_africa: [
    ...gen(['que se ve en', 'cuentame de', 'temas de', 'cual es el color de'], ['primer año africa', 'africa en juma', 'franela verde africa']),
    'primer año verde misionero'
  ],
  continente_america: [
    ...gen(['que se ve en', 'cuentame de', 'temas de', 'cual es el color de'], ['segundo año america', 'america en juma', 'franela roja america']),
    'segundo año rojo misionero'
  ],
  continente_europa: [
    ...gen(['que se ve en', 'cuentame de', 'temas de', 'cual es el color de'], ['tercer año europa', 'europa en juma', 'franela blanca europa']),
    'tercer año blanco misionero'
  ],
  continente_asia: [
    ...gen(['que se ve en', 'cuentame de', 'temas de', 'cual es el color de'], ['cuarto año asia', 'asia en juma', 'franela amarilla asia']),
    'cuarto año amarillo misionero'
  ],
  continente_oceania: [
    ...gen(['que se ve en', 'cuentame de', 'temas de', 'cual es el color de'], ['quinto año oceania', 'oceania en juma', 'franela azul oceania']),
    'quinto año azul ultimo año misionero'
  ],
  areas_servicio: [
    ...gen(['cuales son', 'como sirvo en', 'quiero entrar a'], ['las areas de servicio', 'el coro', 'liturgia', 'logistica', 'animacion']),
    'como puedo ayudar activamente en juma', 'encargados y auxiliares de areas'
  ],
  musica_instrumentos_coro: [
    'toco guitarra o cuatro puedo tocar en el coro', 'me gusta cantar como mejoro para el coro de juma',
    'que canciones cristianas o de alabanza me recomiendas escuchar', 'ensayos del coro de juma',
    'quiero aprender acordes de cuatro para aguinaldos y misa'
  ],
  guia_liderazgo_coordinar: [
    ...gen(['tips para', 'como puedo', 'consejos para'], ['ser buen encargado de area', 'liderar un grupo juvenil', 'coordinar mejor a mis compañeros', 'resolver conflictos o peleas en el grupo']),
    'me pusieron de auxiliar o encargado de area que hago', 'como motivo a otros jovenes desganados',
    'un compañero no quiere colaborar o hay tension en el equipo'
  ],
  dinamicas_animacion: [
    ...gen(['tips para', 'ideas para', 'como hago', 'ayudame a'], ['animar una reunion', 'dinamicas con jovenes', 'romper el hielo en el grupo', 'juegos presenciales de animacion', 'superar el miedo escenico']),
    'tengo pena o nervios de hablar frente al grupo cuando animo', 'consejos de recreacion y animacion juvenil'
  ],
  amistad_comunidad_grupo: [
    'me cuesta hacer amigos en juma soy timido', 'no conozco a nadie y me da pena ir solo',
    'siento que no encajo en el grupo todavia', 'tuve un problema o pelea con un amigo del grupo',
    'como hacer buenas amistades sanas en la iglesia', 'como ser mas sociable en los encuentros'
  ],
  noviazgo_amor_cristiano: [
    'consejos sobre el noviazgo cristiano para jovenes', 'me gusta alguien de juma o de mi grupo que hago',
    'como vivir una relacion o noviazgo sano en dios', 'cuando esta listo uno para tener novio o novia',
    'el amor y la pureza en la juventud catolica'
  ],
  evangelizar_amigos: [
    ...gen(['como', 'tips para', 'consejos para'], ['invito amigos a juma', 'evangelizar a mis compañeros', 'hablar de dios sin ser fastidioso', 'dar testimonio en el liceo o universidad']),
    'mis amigos dicen que ir a misa es aburrido', 'se burlan de mi por ir a un grupo catolico'
  ],
  relacion_familia_padres: [
    ...gen(['como hablo con', 'que hago si', 'consejos porque'], ['mis padres no me dejan ir a juma', 'tengo problemas o discusiones en casa', 'mi familia no practica la fe']),
    'mis papas piensan que pierdo el tiempo en la iglesia', 'como dialogo con respeto con mi mama o papa'
  ],
  estudio_trabajo_tiempo: [
    ...gen(['como organizo', 'no tengo tiempo', 'consejos para'], ['estudios y juma', 'examenes del liceo o universidad y servir', 'manejar mi horario semanal']),
    'tengo muchas tareas y no se si ir a la reunion o posada', 'me estreso mucho con las notas y examenes'
  ],
  dudas_fe_iglesia: [
    ...gen(['por que', 'tengo duda sobre', 'como explico'], ['vamos a misa los domingos', 'nos confesamos con un sacerdote', 'amamos y honramos a la virgen maria', 'dios permite cosas dificiles o sufrimiento', 'es importante leer la biblia']),
    'siento dudas de fe a veces es pecado dudar', 'diferencia entre adorar a dios y venerar a maria o los santos'
  ],
  errores_pecado_culpa: [
    'me siento culpable porque peque o falle otra vez', 'siento que dios ya no me perdona si vuelvo a caer',
    'me da verguenza confesarme con el sacerdote', 'como lucho contra las tentaciones como joven',
    'como me levanto espiritualmente despues de cometer un error'
  ],
  lectura_biblia_consejos: [
    'por donde empiezo a leer la biblia si soy principiante', 'no entiendo cuando leo la biblia me cuesta',
    'que libro o evangelio de la biblia me recomiendas leer primero', 'tips para leer y entender la palabra de dios'
  ],
  juegos: [
    ...gen(['que juegos hay', 'donde juego', 'como se juega', 'quiero jugar'], ['en juma', 'huyendo del pecado', 'gran premio de la fe', 'palabras juma', 'rueda y pinta', 'el sacristan', 'memoria de santos', 'angel que vuela', 'cuentas de gracia']),
    'santa claus y el grinch en huyendo del pecado', 'como compro patinetas y mejoras con monedas',
    'juego de carreras de carros 3d'
  ],
  tips_juegos: [
    ...gen(['tips para', 'trucos para', 'como gano mas en', 'como mejoro en'], ['huyendo del pecado', 'gran premio de la fe', 'palabras juma', 'rueda y pinta', 'los juegos']),
    'que mejora conviene subir primero en la tienda de huyendo del pecado', 'como derrapar y sacar turbo en gran premio'
  ],
  puntos_rangos: [
    ...gen(['como gano', 'donde veo', 'para que sirven'], ['puntos misioneros', 'mi rango', 'el ranking de puntos', 'la comparativa de lideres', 'mi racha diaria']),
    'quien va primero en puntos', 'todos los rangos misioneros desde cero', 'ranking de huyendo del pecado en perfil'
  ],
  biblioteca_libros: [
    ...gen(['que libros hay', 'donde leo', 'donde descargo'], ['en la biblioteca', 'manual de identidad juma', 'los quiero asi', 'cancionero de aguinaldos', 'el travolta de petare', 'libros epub pdf']),
    'acordes de cuatro venezolano para aguinaldos', 'letra de aguinaldos para cantar en posadas'
  ],
  encuestas_sorteo: [
    ...gen(['como', 'donde', 'hay'], ['voto en encuestas', 'votaciones activas', 'participo en el sorteo', 'funciona la ruleta de rifa']),
    'quien gano la encuesta o rifa', 'tengo encuestas pendientes por votar', 'por que no me sale la pestaña de sorteo'
  ],
  cumpleanos: [
    ...gen(['quien', 'cuando', 'ver'], ['cumple años hoy', 'cumpleañeros de hoy', 'cumpleaños del mes', 'cumpleañeros de la semana']),
    'como felicito a un cumpleañero por whatsapp', 'hay fiesta de cumpleaños hoy en juma'
  ],
  comunidad_muro: [
    ...gen(['como', 'donde'], ['entro a comunidad', 'subo fotos al muro', 'veo mi perfil y carnet misionero', 'funciona el codigo qr de asistencia', 'chateo en comunidad', 'veo la lista de inscritos']),
    'para que sirve el carnet qr de asistencia', 'como marco asistencia en las reuniones'
  ],
  evangelio_hoy: [
    ...gen(['cual es', 'donde leo', 'explicame'], ['el evangelio de hoy', 'las lecturas de hoy', 'la palabra de dios hoy']),
    'donde encuentro la reflexion diaria de la misa', 'lecturas catolicas de hoy'
  ],
  rosario_misterios: [
    'que misterios del rosario tocan hoy', 'como se reza el santo rosario paso a paso',
    'misterios gozosos luminosos dolorosos gloriosos que dias son', 'cuantas avemarias lleva cada misterio'
  ],
  rosario_misionero: [
    'que es el rosario misionero', 'colores del rosario misionero y continentes',
    'por que el rosario misionero tiene cinco colores', 'significado de verde rojo blanco amarillo azul en el rosario'
  ],
  liturgia_color: [
    'que color liturgico es hoy', 'de que color es la casulla del padre hoy',
    'que tiempo liturgico estamos viviendo', 'significado del morado blanco verde rojo rosa en misa'
  ],
  partes_misa: [
    'cuales son las partes de la santa misa', 'que se responde cuando el padre dice el señor este con ustedes',
    'como participar mejor en misa', 'explicame la liturgia de la palabra y eucaristica'
  ],
  cantos_misa: [
    'que cantos son para misa', 'cantos de entrada ofertorio comunion y salida',
    'recomendaciones de musica liturgica para el coro', 'alabanzas apropiadas para la eucaristia'
  ],
  oraciones: [
    'dime el padre nuestro', 'rezar el ave maria', 'credo de los apostoles', 'oracion la salve',
    'angel de mi guarda', 'acto de contricion jesus mi señor y redentor', 'oracion bajo tu amparo',
    'oracion de san jose allamano', 'enseñame oraciones basicas catolicas', 'como aprender a orar'
  ],
  tips_vida_oracion: [
    ...gen(['como hago para', 'tips para', 'consejos cuando'], ['concentrarme al rezar', 'orar todos los dias', 'confesarme bien', 'superar la pereza espiritual', 'hacer examen de conciencia']),
    'no siento ganas de rezar o ir a misa que hago', 'habito diario de oracion para jovenes'
  ],
  santos_consolata: [
    ...gen(['quien fue', 'historia de', 'cuentame de'], ['san jose allamano', 'la virgen consolata', 'san jose cafasso', 'beata leonella sgorbati', 'irene stefani nyaatha', 'carlo acutis y santos jovenes']),
    'quienes son los patronos de juma', 'frases famosas de allamano lo extraordinario en lo ordinario',
    'domingo savio chiara badano laura vicuña maria goretti'
  ],
  mapa_consolata: [
    ...gen(['donde estan', 'cuantos paises', 'ver mapa de'], ['los misioneros de la consolata', 'presencia consolata en el mundo', 'mision en africa america europa asia']),
    'desde cuando esta la consolata en venezuela', 'mapa mundial misionero en la app'
  ],
  testimonios: [
    ...gen(['donde leo', 'quiero ver', 'cuentame'], ['testimonios de juma', 'experiencias que nos marcaron', 'historias reales de misioneros']),
    'como comparto mi testimonio en la comunidad'
  ],
  animo_consejo: [
    ...gen(['necesito', 'dame', 'me siento'], ['un consejo porque estoy triste', 'palabras de aliento de dios', 'solo y desanimado', 'mucha ansiedad y miedo', 'fuerzas para seguir adelante']),
    'tuve un mal dia que me recomiendas', 'estoy deprimido o agobiado ayudame con una palabra de fe'
  ],
  vocacion_proposito: [
    ...gen(['como descubro', 'ayuda con', 'dudas sobre'], ['mi vocacion cristiana', 'que quiere dios de mi vida', 'tomar buenas decisiones', 'mi futuro y llamado misionero']),
    'discernimiento vocacional para jovenes', 'como saber si dios me llama a servir'
  ],
  app_tecnica_offline: [
    ...gen(['como', 'funciona'], ['sin internet la app', 'instalo la aplicacion en telefono', 'descargo la apk', 'actualizo a la version nueva', 'activo las notificaciones', 'cambio mi foto de perfil']),
    'modo offline sin datos moviles', 'no me salen los cambios nuevos de la pagina'
  ],
  como_usar_secciones_app: [
    ...gen(['para que sirve', 'donde queda', 'como uso'], ['cada seccion de la app', 'la seccion de fe', 'el menu principal', 'el calendario de adviento', 'la biblioteca de libros', 'el apartado de comunidad']),
    'explicame todas las secciones de la aplicacion'
  ],
  actividades_retiros: [
    ...gen(['cuando hay', 'que', 'proximas'], ['retiro espiritual o campamento', 'actividades vienen pronto', 'misiones en caserios', 'convivencias de juma', 'eventos este mes']),
    'calendario y agenda de actividades especiales'
  ],
  ayuda_general: [
    ...gen(['ayuda', 'muestrame', 'que'], ['temas conoces', 'puedes hacer joriel', 'opciones tienes', 'me recomiendas preguntarte']),
    'menu de ayuda de joriel', 'de que podemos conversar aqui', 'todo lo que puedes hacer por mi'
  ],
  calculo_matematicas: [
    ...gen(['cuanto es', 'calculame', 'resuelve', 'haz la cuenta de'], ['25 mas 40', 'el 20 por ciento de 500', 'cuanto se reune entre todos', 'una suma resta multiplicacion', 'una division entre 12', 'la raiz cuadrada de 144']),
    'sabes hacer cuentas matematicas', 'ayudame a sacar una cuenta de gastos', 'cuanto da multiplicar y sumar', 'calculadora rapida de juma'
  ],
  oracion_por_intencion: [
    ...gen(['ora por', 'reza por', 'pide a dios por', 'haz una oracion por'], ['mi mama enferma', 'mi familia y mi casa', 'mis examenes y estudios', 'la paz en nuestra comunidad', 'un amigo que esta triste', 'mi salud y trabajo']),
    'quiero pedir oracion por una intencion especial', 'puedes rezar conmigo por alguien'
  ],
  trivia_reto: [
    ...gen(['quiero jugar', 'empecemos una', 'hazme una', 'ponme un'], ['trivia biblica', 'reto de preguntas juma', 'quiz catolico', 'pregunta sobre los santos', 'adivinanza cristiana']),
    'juguemos trivia juma', 'otra pregunta de trivia', 'evalua cuanto se de juma'
  ],
  piano_juma: [
    ...gen(['como se juega', 'cuales son las canciones de', 'dime del juego'], ['piano tiles juma', 'piano juma', 'las teclas musicales catolicas', 'hakuna siervas athenas alfareros']),
    'donde juego piano tiles', 'cuantas canciones tiene el piano de juma', 'quiero tocar musica en el juego de teclas'
  ],
  chistes_humor: [
    ...gen(['cuentame', 'dime', 'sabes', 'echame'], ['un chiste', 'un chiste bueno', 'algo gracioso', 'una broma sana', 'otro chiste', 'un chiste catolico o misionero']),
    'hazme reir joriel', 'quiero reirme un rato', 'chiste cristiano juvenil', 'cuentame algo chistoso'
  ]
};

const INTENTS = Object.keys(DATASET);
const N_OUT = INTENTS.length;

const SLANG = {
  q: 'que', k: 'que', x: 'por', xq: 'porque', pq: 'porque', pa: 'para',
  dnd: 'donde', cnd: 'cuando', tmb: 'tambien', info: 'informacion',
  msj: 'mensaje', cel: 'telefono', wsp: 'whatsapp', wasa: 'whatsapp',
  grax: 'gracias', pls: 'por', pf: 'por', hra: 'hora', hrs: 'horas', dom: 'domingo',
  profe: 'coordinador', lid: 'lider', tip: 'consejo', tips: 'consejos',
  papa: 'padres', mama: 'padres', papas: 'padres'
};

function norm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
const STOP = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'al', 'y', 'o', 'a', 'en', 'es', 'son', 'me', 'te', 'se', 'le', 'lo', 'su', 'mi', 'tu', 'por', 'para', 'con']);
function hashStr(str) { let h = 2166136261 >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function extractTokens(text) {
  const clean = norm(text);
  if (!clean) return [];
  const words = clean.split(' ').filter(Boolean).map((w) => SLANG[w] || w);
  const feats = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    feats.push(['W:' + w, STOP.has(w) ? 0.3 : 1.55]);
    if (!STOP.has(w) && w.length >= 4) feats.push(['S:' + w.slice(0, 4), 1.0]);
    if (!STOP.has(w) && w.length >= 5) {
      for (let j = 0; j <= w.length - 3; j++) feats.push(['C:' + w.slice(j, j + 3), 0.35]);
      for (let j = 0; j <= w.length - 4; j++) feats.push(['C4:' + w.slice(j, j + 4), 0.45]);
    }
    if (i + 1 < words.length) feats.push(['B:' + w + '_' + words[i + 1], 0.95]);
  }
  return feats;
}

const tokenFreq = new Map();
for (const intent of INTENTS) for (const p of DATASET[intent]) for (const [f] of extractTokens(p)) tokenFreq.set(f, (tokenFreq.get(f) || 0) + 1);
const vocabList = Array.from(tokenFreq.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8192).map((x) => x[0]);
const VOCAB = Object.create(null);
vocabList.forEach((tok, idx) => { VOCAB[tok] = idx; });
const HASH_START = vocabList.length, HASH_SPAN = N_IN - HASH_START;

function featurize(text) {
  const tokens = extractTokens(text);
  const map = new Map();
  for (const [tok, w] of tokens) {
    const exactId = VOCAB[tok];
    if (exactId !== undefined) map.set(exactId, (map.get(exactId) || 0) + w);
    else { const b = HASH_START + (hashStr(tok) % HASH_SPAN); map.set(b, (map.get(b) || 0) + w * 0.6); }
  }
  let sq = 0; for (const v of map.values()) sq += v * v;
  const inv = sq > 0 ? 1 / Math.sqrt(sq) : 1;
  const indices = [], values = [];
  for (const [k, v] of map.entries()) { indices.push(k); values.push(v * inv); }
  return { indices, values };
}

let rngState = 15502026;
function rand() { rngState = (rngState * 1664525 + 1013904223) >>> 0; return rngState / 4294967296; }
function randn() { return Math.sqrt(-2 * Math.log(Math.max(1e-7, rand()))) * Math.cos(2 * Math.PI * rand()); }
function makeTypo(word) { if (word.length < 5) return word; const i = 1 + Math.floor(rand() * (word.length - 2)); return rand() < 0.5 ? word.slice(0, i) + word.slice(i + 1) : word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2); }

function buildSplit() {
  const train = [], val = [];
  const wraps = [(p) => p, (p) => 'oye ' + p, (p) => p + ' porfa', (p) => 'joriel ' + p, (p) => 'mira ' + p];
  INTENTS.forEach((intent, y) => {
    const list = DATASET[intent];
    const idxs = list.map((_, i) => i);
    for (let i = idxs.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idxs[i], idxs[j]] = [idxs[j], idxs[i]]; }
    const valCount = Math.max(1, Math.round(list.length * 0.17));
    const valSet = new Set(idxs.slice(0, valCount));

    list.forEach((phrase, i) => {
      if (valSet.has(i)) { val.push({ x: featurize(phrase), y, text: phrase }); return; }
      const reps = list.length <= 6 ? 4 : 3;
      for (let w = 0; w < reps; w++) {
        let txt = wraps[Math.floor(rand() * wraps.length)](phrase);
        const ws = txt.split(' ');
        if (w === 1 && ws.length >= 2) { const k = Math.floor(rand() * ws.length); ws[k] = makeTypo(ws[k]); txt = ws.join(' '); }
        else if (w === 2 && ws.length >= 4) { const drop = Math.floor(rand() * ws.length); txt = ws.filter((_, j) => j !== drop).join(' '); }
        train.push({ x: featurize(txt), y });
      }
    });
  });
  return { train, val };
}

const { train, val } = buildSplit();
const TOTAL_PARAMS = (N_IN * H1 + H1) + (H1 * H2 + H2) + (H2 * H3 + H3) + (H3 * N_OUT + N_OUT) + (N_IN * N_OUT);
console.log(`Super Red ${(TOTAL_PARAMS / 1e6).toFixed(2)}M | Vocab: ${vocabList.length}/${N_IN} | Intents: ${N_OUT} | Train: ${train.length} | Val: ${val.length} | Params: ${TOTAL_PARAMS}`);

const W1 = new Float32Array(N_IN * H1), b1 = new Float32Array(H1);
const W2 = new Float32Array(H1 * H2), b2 = new Float32Array(H2);
const W3 = new Float32Array(H2 * H3), b3 = new Float32Array(H3);
const W4 = new Float32Array(H3 * N_OUT), b4 = new Float32Array(N_OUT);
const Ws = new Float32Array(N_IN * N_OUT);

for (let i = 0; i < W1.length; i++) W1[i] = randn() * Math.sqrt(2 / N_IN);
for (let i = 0; i < W2.length; i++) W2[i] = randn() * Math.sqrt(2 / H1);
for (let i = 0; i < W3.length; i++) W3[i] = randn() * Math.sqrt(2 / H2);
for (let i = 0; i < W4.length; i++) W4[i] = randn() * Math.sqrt(2 / H3);
for (let i = 0; i < Ws.length; i++) Ws[i] = randn() * Math.sqrt(1 / N_IN);

// Gradientes y momentos
const gW1 = new Float32Array(W1.length), gb1 = new Float32Array(b1.length);
const gW2 = new Float32Array(W2.length), gb2 = new Float32Array(b2.length);
const gW3 = new Float32Array(W3.length), gb3 = new Float32Array(b3.length);
const gW4 = new Float32Array(W4.length), gb4 = new Float32Array(b4.length);
const gWs = new Float32Array(Ws.length);

const mW1 = new Float32Array(W1.length), vW1 = new Float32Array(W1.length), mb1 = new Float32Array(b1.length), vb1 = new Float32Array(b1.length);
const mW2 = new Float32Array(W2.length), vW2 = new Float32Array(W2.length), mb2 = new Float32Array(b2.length), vb2 = new Float32Array(b2.length);
const mW3 = new Float32Array(W3.length), vW3 = new Float32Array(W3.length), mb3 = new Float32Array(b3.length), vb3 = new Float32Array(b3.length);
const mW4 = new Float32Array(W4.length), vW4 = new Float32Array(W4.length), mb4 = new Float32Array(b4.length), vb4 = new Float32Array(b4.length);
const mWs = new Float32Array(Ws.length), vWs = new Float32Array(Ws.length);

const h1 = new Float32Array(H1), h2 = new Float32Array(H2), h3 = new Float32Array(H3);
const logits = new Float32Array(N_OUT), probs = new Float32Array(N_OUT);
const dLogits = new Float32Array(N_OUT), dh3 = new Float32Array(H3), dh2 = new Float32Array(H2), dh1 = new Float32Array(H1);

function forward(x, dropout = false) {
  for (let h = 0; h < H1; h++) h1[h] = b1[h];
  for (let k = 0; k < x.indices.length; k++) { const off = x.indices[k] * H1, xv = x.values[k]; for (let h = 0; h < H1; h++) h1[h] += W1[off + h] * xv; }
  for (let h = 0; h < H1; h++) h1[h] = h1[h] > 0 ? (dropout && rand() < 0.42 ? 0 : h1[h] * (dropout ? 1 / 0.58 : 1)) : 0;

  for (let h = 0; h < H2; h++) { let s = b2[h]; for (let j = 0; j < H1; j++) s += W2[j * H2 + h] * h1[j]; h2[h] = s > 0 ? (dropout && rand() < 0.32 ? 0 : s * (dropout ? 1 / 0.68 : 1)) : 0; }
  for (let h = 0; h < H3; h++) { let s = b3[h]; for (let j = 0; j < H2; j++) s += W3[j * H3 + h] * h2[j]; h3[h] = s > 0 ? (dropout && rand() < 0.22 ? 0 : s * (dropout ? 1 / 0.78 : 1)) : 0; }

  for (let c = 0; c < N_OUT; c++) { let s = b4[c]; for (let j = 0; j < H3; j++) s += W4[j * N_OUT + c] * h3[j]; logits[c] = s; }
  for (let k = 0; k < x.indices.length; k++) { const off = x.indices[k] * N_OUT, xv = x.values[k]; for (let c = 0; c < N_OUT; c++) logits[c] += Ws[off + c] * xv; }

  let maxL = -Infinity; for (let c = 0; c < N_OUT; c++) if (logits[c] > maxL) maxL = logits[c];
  let sumE = 0; for (let c = 0; c < N_OUT; c++) { const e = Math.exp(logits[c] - maxL); probs[c] = e; sumE += e; }
  for (let c = 0; c < N_OUT; c++) probs[c] /= sumE;
}

function evalSet(samples) {
  let ok = 0, loss = 0;
  for (const s of samples) { forward(s.x, false); let best = 0; for (let c = 1; c < N_OUT; c++) if (probs[c] > probs[best]) best = c; if (best === s.y) ok++; loss -= Math.log(Math.max(1e-7, probs[s.y])); }
  return { acc: ok / samples.length, loss: loss / samples.length };
}

function adamDense(W, g, m, v, stepNum, lr, wd, batchLen) {
  const b1c = 1 - Math.pow(0.9, stepNum), b2c = 1 - Math.pow(0.999, stepNum), invB = 1 / batchLen;
  for (let i = 0; i < W.length; i++) {
    const grad = g[i] * invB; m[i] = 0.9 * m[i] + 0.1 * grad; v[i] = 0.999 * v[i] + 0.001 * grad * grad;
    W[i] -= lr * ((m[i] / b1c) / (Math.sqrt(v[i] / b2c) + 1e-8) + wd * W[i]); g[i] = 0;
  }
}

// Lazy Sparse AdamW: actualiza únicamente filas activas del batch (~300 filas vs 8192 = ~27x más rápido!)
function adamSparseRows(W, g, m, v, rows, cols, stepNum, lr, wd, batchLen) {
  const b1c = 1 - Math.pow(0.9, stepNum), b2c = 1 - Math.pow(0.999, stepNum), invB = 1 / batchLen;
  for (const row of rows) {
    const off = row * cols;
    for (let j = 0; j < cols; j++) {
      const idx = off + j;
      const grad = g[idx] * invB;
      m[idx] = 0.9 * m[idx] + 0.1 * grad;
      v[idx] = 0.999 * v[idx] + 0.001 * grad * grad;
      W[idx] -= lr * ((m[idx] / b1c) / (Math.sqrt(v[idx] / b2c) + 1e-8) + wd * W[idx]);
      g[idx] = 0;
    }
  }
}

const EPOCHS = 10, BATCH = 64, WD = 1.4e-3, LS = 0.07;
let stepNum = 0, bestValAcc = -1, bestSnap = null;

for (let ep = 1; ep <= EPOCHS; ep++) {
  let pool = train;
  if (ep >= 9) {
    const hard = [];
    for (const s of train) { forward(s.x, false); if (probs[s.y] < 0.72) { hard.push(s); hard.push(s); } else hard.push(s); }
    pool = hard;
  }
  const ord = pool.map((_, i) => i);
  for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
  const cosLR = 0.0005 + 0.5 * (0.0024 - 0.0005) * (1 + Math.cos(Math.PI * (ep - 1) / Math.max(1, EPOCHS - 1)));

  for (let start = 0; start < ord.length; start += BATCH) {
    const end = Math.min(ord.length, start + BATCH), bLen = end - start;
    const touched = new Set();
    for (let bi = start; bi < end; bi++) {
      const s = pool[ord[bi]]; forward(s.x, true);
      for (let c = 0; c < N_OUT; c++) dLogits[c] = probs[c] - (c === s.y ? (1 - LS + LS / N_OUT) : (LS / N_OUT));
      for (let k = 0; k < s.x.indices.length; k++) {
        const row = s.x.indices[k], off = row * N_OUT, xv = s.x.values[k];
        touched.add(row);
        for (let c = 0; c < N_OUT; c++) gWs[off + c] += xv * dLogits[c];
      }
      for (let j = 0; j < H3; j++) { const h3j = h3[j], off = j * N_OUT; let acc = 0; for (let c = 0; c < N_OUT; c++) { acc += W4[off + c] * dLogits[c]; gW4[off + c] += h3j * dLogits[c]; } dh3[j] = h3j > 0 ? acc : 0; }
      for (let c = 0; c < N_OUT; c++) gb4[c] += dLogits[c];

      for (let j = 0; j < H2; j++) { const h2j = h2[j], off = j * H3; let acc = 0; for (let h = 0; h < H3; h++) { acc += W3[off + h] * dh3[h]; gW3[off + h] += h2j * dh3[h]; } dh2[j] = h2j > 0 ? acc : 0; }
      for (let h = 0; h < H3; h++) gb3[h] += dh3[h];

      for (let j = 0; j < H1; j++) { const h1j = h1[j], off = j * H2; let acc = 0; for (let h = 0; h < H2; h++) { acc += W2[off + h] * dh2[h]; gW2[off + h] += h1j * dh2[h]; } dh1[j] = h1j > 0 ? acc : 0; }
      for (let h = 0; h < H2; h++) gb2[h] += dh2[h];

      for (let k = 0; k < s.x.indices.length; k++) { const off = s.x.indices[k] * H1, xv = s.x.values[k]; for (let h = 0; h < H1; h++) gW1[off + h] += xv * dh1[h]; }
      for (let h = 0; h < H1; h++) gb1[h] += dh1[h];
    }
    stepNum++;
    adamSparseRows(W1, gW1, mW1, vW1, touched, H1, stepNum, cosLR, WD, bLen);
    adamSparseRows(Ws, gWs, mWs, vWs, touched, N_OUT, stepNum, cosLR, WD * 1.4, bLen);
    adamDense(b1, gb1, mb1, vb1, stepNum, cosLR, 0, bLen);
    adamDense(W2, gW2, mW2, vW2, stepNum, cosLR, WD, bLen); adamDense(b2, gb2, mb2, vb2, stepNum, cosLR, 0, bLen);
    adamDense(W3, gW3, mW3, vW3, stepNum, cosLR, WD, bLen); adamDense(b3, gb3, mb3, vb3, stepNum, cosLR, 0, bLen);
    adamDense(W4, gW4, mW4, vW4, stepNum, cosLR, WD, bLen); adamDense(b4, gb4, mb4, vb4, stepNum, cosLR, 0, bLen);
  }
  const va = evalSet(val);
  if (va.acc > bestValAcc) {
    bestValAcc = va.acc;
    bestSnap = { W1: W1.slice(), b1: b1.slice(), W2: W2.slice(), b2: b2.slice(), W3: W3.slice(), b3: b3.slice(), W4: W4.slice(), b4: b4.slice(), Ws: Ws.slice(), ep };
  }
  const tr = evalSet(train.slice(0, 350));
  console.log(`Epoch ${String(ep).padStart(2)} | train acc: ${(tr.acc * 100).toFixed(1)}% | val acc: ${(va.acc * 100).toFixed(1)}% loss: ${va.loss.toFixed(3)}`);
}

if (bestSnap) {
  W1.set(bestSnap.W1); b1.set(bestSnap.b1); W2.set(bestSnap.W2); b2.set(bestSnap.b2);
  W3.set(bestSnap.W3); b3.set(bestSnap.b3); W4.set(bestSnap.W4); b4.set(bestSnap.b4); Ws.set(bestSnap.Ws);
  console.log(`Restored best Epoch ${bestSnap.ep} (Val Acc: ${(bestValAcc * 100).toFixed(1)}%)`);
}

function quantize(arr) {
  let maxA = 1e-6; for (let i = 0; i < arr.length; i++) { const a = Math.abs(arr[i]); if (a > maxA) maxA = a; }
  const scale = maxA / 127, q = new Int8Array(arr.length);
  for (let i = 0; i < arr.length; i++) q[i] = Math.max(-127, Math.min(127, Math.round(arr[i] / scale)));
  return { scale, q };
}
function dequantApply(arr, qObj) {
  for (let i = 0; i < qObj.q.length; i++) arr[i] = qObj.q[i] * qObj.scale;
}

const tensors = [W1, b1, W2, b2, W3, b3, W4, b4, Ws];
const qObjs = tensors.map(quantize);
tensors.forEach((arr, i) => dequantApply(arr, qObjs[i]));
console.log(`Quantized Int8 Validation Acc: ${(evalSet(val).acc * 100).toFixed(1)}%`);

// Exportar archivo binario puro js/joriel-nn.bin (9 scales Float32 + datos Int8 contiguos = ~15.5 MB)
const scalesF32 = new Float32Array(qObjs.map((o) => o.scale));
const totalBytes = scalesF32.byteLength + qObjs.reduce((s, o) => s + o.q.byteLength, 0);
const binOut = Buffer.allocUnsafe(totalBytes);
Buffer.from(scalesF32.buffer).copy(binOut, 0);
let offset = scalesF32.byteLength;
for (const o of qObjs) {
  Buffer.from(o.q.buffer).copy(binOut, offset);
  offset += o.q.byteLength;
}
const binPath = path.join(root, 'js', 'joriel-nn.bin');
fs.writeFileSync(binPath, binOut);
console.log(`Generated ${binPath} (${(binOut.length / (1024 * 1024)).toFixed(2)} MiB / ${TOTAL_PARAMS} params)`);

// Cargador ligero js/joriel-nn.js (< 8 KB!) que lee Int8 directamente con 0 copias Float32 gigantes
const loaderPath = path.join(root, 'js', 'joriel-nn.js');
const loaderCode = `/* Cargador de la Súper Red Wide & Deep de Joriel (${TOTAL_PARAMS} parámetros en js/joriel-nn.bin) */
(function (global) {
  'use strict';
  const N_IN = ${N_IN}, H1 = ${H1}, H2 = ${H2}, H3 = ${H3};
  const INTENTS = ${JSON.stringify(INTENTS)};
  const N_OUT = INTENTS.length;
  const PARAMS = ${TOTAL_PARAMS};
  const SLANG = ${JSON.stringify(SLANG)};
  const STOP = new Set(${JSON.stringify(Array.from(STOP))});
  const VOCAB = ${JSON.stringify(VOCAB)};
  const HASH_START = ${HASH_START}, HASH_SPAN = ${HASH_SPAN};

  const LENS = [N_IN * H1, H1, H1 * H2, H2, H2 * H3, H3, H3 * N_OUT, N_OUT, N_IN * N_OUT];
  let model = null;

  function mountBuffer(ab) {
    const scales = new Float32Array(ab, 0, 9);
    const tensors = [];
    let off = 9 * 4;
    for (let i = 0; i < LENS.length; i++) {
      tensors.push(new Int8Array(ab, off, LENS[i]));
      off += LENS[i];
    }
    model = {
      scales,
      W1: tensors[0], b1: tensors[1],
      W2: tensors[2], b2: tensors[3],
      W3: tensors[4], b3: tensors[5],
      W4: tensors[6], b4: tensors[7],
      Ws: tensors[8],
      h1: new Float32Array(H1),
      h2: new Float32Array(H2),
      h3: new Float32Array(H3),
      logits: new Float32Array(N_OUT)
    };
    return true;
  }

  let readyPromise = null;
  function loadBinary() {
    if (readyPromise) return readyPromise;
    readyPromise = (async () => {
      if (model) return true;
      if (typeof fetch === 'function' && typeof window !== 'undefined') {
        const res = await fetch('js/joriel-nn.bin?v=165');
        const ab = await res.arrayBuffer();
        return mountBuffer(ab);
      } else if (typeof require === 'function') {
        const fs = require('fs');
        const path = require('path');
        const buf = fs.readFileSync(path.join(__dirname, 'joriel-nn.bin'));
        const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
        return mountBuffer(ab);
      }
      return false;
    })();
    return readyPromise;
  }

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9ñ\\s]/g, ' ').replace(/\\s+/g, ' ').trim();
  }
  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function extractTokens(text) {
    const clean = norm(text);
    if (!clean) return [];
    const words = clean.split(' ').filter(Boolean).map((w) => SLANG[w] || w);
    const feats = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      feats.push(['W:' + w, STOP.has(w) ? 0.3 : 1.55]);
      if (!STOP.has(w) && w.length >= 4) feats.push(['S:' + w.slice(0, 4), 1.0]);
      if (!STOP.has(w) && w.length >= 5) {
        for (let j = 0; j <= w.length - 3; j++) feats.push(['C:' + w.slice(j, j + 3), 0.35]);
        for (let j = 0; j <= w.length - 4; j++) feats.push(['C4:' + w.slice(j, j + 4), 0.45]);
      }
      if (i + 1 < words.length) feats.push(['B:' + w + '_' + words[i + 1], 0.95]);
    }
    return feats;
  }
  function featurize(text) {
    const tokens = extractTokens(text);
    if (!tokens.length) return null;
    const map = new Map();
    for (const [tok, w] of tokens) {
      const exactId = VOCAB[tok];
      if (exactId !== undefined) map.set(exactId, (map.get(exactId) || 0) + w);
      else { const b = HASH_START + (hashStr(tok) % HASH_SPAN); map.set(b, (map.get(b) || 0) + w * 0.6); }
    }
    let sq = 0; for (const v of map.values()) sq += v * v;
    const inv = sq > 0 ? 1 / Math.sqrt(sq) : 1;
    const indices = [], values = [];
    for (const [k, v] of map.entries()) { indices.push(k); values.push(v * inv); }
    return { indices, values };
  }

  function predict(text) {
    if (!model) return { top: [], intent: '', confidence: 0, params: PARAMS, loading: true };
    const x = featurize(text);
    if (!x || !x.indices.length) return { top: [], intent: '', confidence: 0, params: PARAMS };
    const { scales, W1, b1, W2, b2, W3, b3, W4, b4, Ws, h1, h2, h3, logits } = model;
    const sW1 = scales[0], sb1 = scales[1], sW2 = scales[2], sb2 = scales[3], sW3 = scales[4], sb3 = scales[5], sW4 = scales[6], sb4 = scales[7], sWs = scales[8];

    for (let h = 0; h < H1; h++) h1[h] = b1[h] * sb1;
    for (let k = 0; k < x.indices.length; k++) {
      const off = x.indices[k] * H1, xv = x.values[k] * sW1;
      for (let h = 0; h < H1; h++) h1[h] += W1[off + h] * xv;
    }
    for (let h = 0; h < H1; h++) if (h1[h] < 0) h1[h] = 0;

    for (let h = 0; h < H2; h++) {
      let s = b2[h] * sb2;
      for (let j = 0; j < H1; j++) if (h1[j] > 0) s += W2[j * H2 + h] * h1[j];
      h2[h] = s * sW2 > 0 ? s * sW2 : 0;
    }

    for (let h = 0; h < H3; h++) {
      let s = b3[h] * sb3;
      for (let j = 0; j < H2; j++) if (h2[j] > 0) s += W3[j * H3 + h] * h2[j];
      h3[h] = s * sW3 > 0 ? s * sW3 : 0;
    }

    for (let c = 0; c < N_OUT; c++) {
      let s = 0;
      for (let j = 0; j < H3; j++) if (h3[j] > 0) s += W4[j * N_OUT + c] * h3[j];
      logits[c] = b4[c] * sb4 + s * sW4;
    }
    for (let k = 0; k < x.indices.length; k++) {
      const off = x.indices[k] * N_OUT, xv = x.values[k] * sWs;
      for (let c = 0; c < N_OUT; c++) logits[c] += Ws[off + c] * xv;
    }

    let maxL = -Infinity; for (let c = 0; c < N_OUT; c++) if (logits[c] > maxL) maxL = logits[c];
    let sumE = 0; const probs = new Float32Array(N_OUT);
    for (let c = 0; c < N_OUT; c++) { const e = Math.exp(logits[c] - maxL); probs[c] = e; sumE += e; }
    const ranked = [];
    for (let c = 0; c < N_OUT; c++) ranked.push({ intent: INTENTS[c], prob: probs[c] / sumE });
    ranked.sort((a, b) => b.prob - a.prob);
    return { intent: ranked[0].intent, confidence: ranked[0].prob, top: ranked.slice(0, 3), params: PARAMS, arch: N_IN + '->' + H1 + '->' + H2 + '->' + H3 + '->' + N_OUT + ' (Wide&Deep)' };
  }

  // Cargar pesos en segundo plano sin bloquear el arranque de la página
  if (typeof window !== 'undefined') setTimeout(() => { loadBinary().catch(() => {}); }, 250);

  global.JORIEL_NN = {
    predict,
    ready: loadBinary,
    isLoaded: () => !!model,
    intents: INTENTS,
    params: PARAMS,
    arch: N_IN + '->' + H1 + '->' + H2 + '->' + H3 + '->' + N_OUT + ' (Wide&Deep)'
  };
})(typeof window !== 'undefined' ? window : globalThis);
`;

fs.writeFileSync(loaderPath, loaderCode, 'utf8');
console.log(`Generated loader ${loaderPath} (${(Buffer.byteLength(loaderCode, 'utf8') / 1024).toFixed(1)} KB)`);
