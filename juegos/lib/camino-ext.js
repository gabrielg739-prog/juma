/* =========================================================================
   Camino del misionero · Expansión de 4 rutas nuevas, 32 encuentros complejos
   y apariencias 3D. Cargado por juegos/camino-del-misionero.html.
   ========================================================================= */
(function(){
const o=(tipo,t,fb)=>({tipo,t,fb});

/* ================= RUTA 5 · LA MONTAÑA Y EL PÁRAMO ================= */
const CAPS_MONTE=[
 {n:'Capítulo 1 · Subir la cuesta',lema:'«Con Dios al lado, ni la cumbre más fría se camina solo»'},
 {n:'Capítulo 2 · Fe en la prueba',lema:'«Cuando soy débil, entonces soy fuerte» (2 Co 12,10)'},
 {n:'Capítulo 3 · Cuidar al pequeño',lema:'«Tuve hambre y me diste de comer» (Mt 25,35)'},
 {n:'Capítulo 4 · Luz en lo alto',lema:'«No se enciende una lámpara para esconderla» (Mt 5,15)'}
];
const ENC_MONTE=[
 {id:'mateo_m',cap:0,nombre:'Mateo',rol:'Arriero del páramo',emoji:'🥾',s:34,lado:1,amb:'monte',
  intro:'En la subida fría, Mateo ajusta las correas de su mula bajo la neblina.',
  reac:{mejor:'(Se detiene, sonríe y te ofrece un poco de aguapanela)',bien:'(Asiente despacio mientras descarga un fardo)',regular:'(Mira el cielo nublado sin mucho ánimo)',mal:'(Frunce el ceño y sigue amarrando fuerte)',peor:'(Suelta la cuerda molesto)'},
  pasos:[
   {n:'Aquí arriba casi nunca viene nadie de la ciudad. Dicen que nos olvidaron hasta los curas. ¿Qué buscas tú en este frío?',k:'Reconocer la periferia con humildad',o:[
     o('mejor','Tienes razón en sentirte olvidado; a veces nos quedamos cómodos abajo. Hoy vengo primero a aprender de cómo resisten aquí y a caminar contigo este tramo.','Reconocer el abandono antes de predicar sana heridas reales. La misión nace en las periferias existenciales y geográficas.'),
     o('bien','Vine a ayudar en lo que necesiten esta semana y a rezar juntos.','Buena disposición al servicio, aunque conviene escuchar primero su queja justa.'),
     o('regular','Vengo a traer folletos y anunciar una misa para el domingo.','Anunciar sin escuchar antes a quien se siente olvidado suena distante.'),
     o('peor','La culpa es de ustedes por no bajar al pueblo los domingos.','Culpar a quienes viven lejos y trabajan duro rompe cualquier puente.')]},
   {n:'Hace dos años se cayó parte del puente del barranco y perdimos cosechas. Recé mucho y no pasó nada. A veces creo que Dios no mira tan alto.',k:'No dar respuestas fáciles al abandono',o:[
     o('mejor','Qué impotencia pasar por eso después de tanto rezar. Yo tampoco entiendo por qué tarda tanto la ayuda, pero Dios no se quedó indiferente: ¿qué te parece si organizamos con otros vecinos cómo pedir apoyo y arreglar el paso?','Unir compasión real con organización comunitaria refleja el Evangelio vivo.'),
     o('bien','Entiendo tu desánimo. A mí también me cuesta entender los silencios de Dios, pero sigo aquí contigo.','Validar el dolor con sinceridad ya acompaña; sumar acción concreta lo completa.'),
     o('regular','Dios siempre tiene un plan perfecto, ya verás por qué pasó.','Las frases hechas frente a pérdidas reales suenan insensibles.'),
     o('peor','Seguramente no rezaste con suficiente fe ni hiciste penitencia.','Culpar la fe del que sufrió una tragedia contradice al Dios compasivo.')]},
   {n:'¿De verdad te quedarías a echar mano hoy aunque te manches las botas de barro?',k:'Coherencia entre palabra y obra',o:[
     o('mejor','Claro que sí: préstame una cuerda y dime por dónde cargamos primero. Las manos sucias también alaban a Dios.','San José Allamano enseñaba: primero santos en lo ordinario, sirviendo sin ruido.'),
     o('bien','Sí, ayudo un rato antes de seguir mi camino a la otra aldea.','Cumplir con alegría es buen testimonio; ofrece tiempo sincero sin apuro.'),
     o('mal','Mejor te doy mi bendición y sigo, que tengo que hablar con otros seis.','Dejar a alguien necesitando ayuda por cumplir "agenda" vacía el mensaje.')]}
  ],
  ok:'Muchacho, contigo sí provoca conversar. Sigue subiendo con cuidado, ¡ahí arriba te esperan!',no:'Palabras bonitas en papel no tapan el frío. Sigue no más.',
  leccion:'Ir a las periferias con hechos',cita:'«El Señor escucha el clamor del pobre» (Sal 34,7)',
  txt:'En lugares olvidados no se empieza regañando ni prometiendo fácil: se escucha el dolor, se valora la lucha y se mete el hombro.'},

 {id:'elena_m',cap:0,nombre:'Elena',rol:'Enfermera rural',emoji:'🩺',s:80,lado:-1,amb:'hosp_monte',
  intro:'Elena limpia el botiquín afuera del pequeño dispensario de montaña. Parece agotada.',
  reac:{mejor:'(Suspira aliviada y se sienta un momento)',bien:'(Esboza una sonrisa cansada)',regular:'(Sigue ordenando cajas en silencio)',mal:'(Responde cortante sin mirarte)',peor:'(Cierra el botiquín de golpe)'},
  pasos:[
   {n:'Llevo tres guardias seguidas sola porque no mandan relevo. Muchos jóvenes hablan bonito de "amar al prójimo", pero nadie aguanta un mes aquí.',k:'Valorar al servidor silencioso',o:[
     o('mejor','Lo que haces salvando vidas aquí es sagrado, Elena. No vengo a darte lecciones: vengo a agradecerte y preguntarte qué necesitas hoy que alguien haga por ti.','Reconocer la santidad oculta en quienes sirven sin aplausos renueva su esperanza.'),
     o('bien','Debe ser agotador estar sola tantos días. ¿Cómo aguantas el ritmo?','Interesarse por su cansancio ya alivia la carga emocional.'),
     o('regular','Ofrece tu cansancio por las almas del purgatorio y sigue adelante.','Espiritualizar el abuso o abandono laboral sin escuchar cansa más.'),
     o('peor','Bueno, es tu deber como profesional; todos tenemos cruces.','Frialdad que invalida su sacrificio real.')]},
   {n:'Ayer murió un abuelito antes de poder bajarlo al hospital. Siento culpa, rabia y hasta ganas de dejar mi vocación.',k:'Sanar la culpa injusta del cuidador',o:[
     o('mejor','Hiciste todo lo humanamente posible con lo poco que tenías, Elena. No cargues sola una culpa que no es tuya. ¿Quieres que oremos un momento por ese abuelito y por tu paz?','Distinguir responsabilidad real de culpa falsa y acompañar el duelo cuida al cuidador.'),
     o('bien','No es culpa tuya que la carretera falle; entregaste tus manos hasta el final.','Afirmar la verdad la libera de condenarse sin razón.'),
     o('mal','No te desesperes, el que duda de su vocación mira hacia atrás.','Juzgar a alguien herido por el cansancio agrava su agotamiento.')]},
   {n:'¿Y si la comunidad se organizara por turnos para acompañarte en las guardias difíciles?',k:'Corresponsabilidad comunitaria',o:[
     o('mejor','¡Esa es la Iglesia que sueña Jesús! Un cuerpo donde nadie se quema solo. Yo mismo ayudo a convocar a los vecinos hoy.','El misionero no lo hace todo solo ni deja solo al que sirve: teje comunidad.'),
     o('regular','Buena idea, ojalá los de abajo manden otro médico pronto.','Esperar pasivamente no resuelve lo que la comunidad puede apoyar hoy.')]}
  ],
  ok:'Gracias, de verdad. Hacía meses que nadie me preguntaba cómo estaba yo.',no:'Quizá otro día tenga tiempo para charlas.',
  leccion:'Cuidar a quienes cuidan',cita:'«Ayúdense a llevar las cargas los unos a los otros» (Gál 6,2)',
  txt:'Quienes sirven en primera línea también necesitan escucha, alivio de culpas injustas y apoyo comunitario.'},

 {id:'lucas_m',cap:1,nombre:'Lucas',rol:'Joven andinista con ansiedad',emoji:'🧗',s:120,lado:-1,puente:true,amb:'monte',
  intro:'Un puente colgante bloquea el paso sobre el cañón frío. Lucas está sentado al borde, mirando su teléfono apagado.',
  reac:{mejor:'(Levanta la vista con honestidad)',bien:'(Suelta el aire despacio)',regular:'(Vuelve a mirar sus zapatos)',mal:'(Aprieta los puños)',peor:'(Se aparta hacia la baranda)'},
  pasos:[
   {n:'En redes todos muestran vidas perfectas, viajes y fe sin problemas. Yo sufro ataques de ansiedad y siento que Dios me castiga por débil.',k:'Desmontar mitos sobre salud mental y fe',o:[
     o('mejor','La ansiedad no es pecado ni falta de fe, Lucas: es una herida o sobrecarga real, igual que quebrarse un hueso. Dios no te juzga por sufrir; camina contigo y también puso psicólogos y médicos para ayudarte.','Integrar fe y salud mental sin estigmas salva vidas jóvenes.'),
     o('bien','Nadie tiene una vida perfecta, aunque lo parezca en Instagram. Aquí todos cargamos batallas invisibles.','Romper la ilusión de las redes alivia la comparación tóxica.'),
     o('regular','Deja el teléfono, sal a caminar y se te quita rápido.','Minimizar un trastorno de ansiedad con un consejo simple no ayuda.'),
     o('peor','Si tuvieras verdadera confianza en Dios, nunca sentirías ansiedad.','Culpar de pecado a quien padece ansiedad causa daño grave y aleja de Dios.')]},
   {n:'¿De verdad crees que pedir ayuda médica no significa desconfiar de Dios?',k:'Fe y medicina no compiten',o:[
     o('mejor','Totalmente. Rezar y buscar un profesional no compiten: cuando tienes fiebre vas al doctor y rezas igual. ¿Tienes algún adulto o especialista de confianza con quien hablar esta semana?','Promover ayuda profesional concreta y red de apoyo es amor verdadero.'),
     o('bien','Dios actúa también a través de la ciencia y de quienes saben escuchar.','Respuesta cierta y respetuosa.'),
     o('mal','Primero intenta solo con novenas; si no funciona, ve al médico.','Retrasar atención médica por escrúpulos religiosos es irresponsable.')]},
   {n:'Hoy me dio miedo cruzar este puente... siento el pecho apretado.',k:'Presencia paciente ante el pánico',o:[
     o('mejor','No hay prisa, Lucas. Respira conmigo despacio: 4 segundos inhalando, 4 soltando. Cuando estés listo lo bajamos juntos paso a paso.','Acompañar en tiempo real al ritmo del otro vence el miedo sin presionarlo.'),
     o('regular','Ánimo, sé valiente y bájalo rápido antes de que anochezca.','Apurar en medio de una crisis aumenta el bloqueo.')]}
  ],
  ok:'Gracias por no hacerme sentir roto ni culpable. Ya respiro mejor... ¡bajo el puente contigo!',no:'Todavía no me siento listo para cruzar ni abrir el paso.',
  leccion:'La fe abraza la salud mental',cita:'«No temas, que yo estoy contigo» (Is 41,10)',
  txt:'La ansiedad y la depresión no son falta de fe: el misionero acompaña con ternura y anima a buscar ayuda profesional.'},

 {id:'sofia_m',cap:1,nombre:'Sofía',rol:'Maestra de escuela alta',emoji:'📚',s:166,lado:1,amb:'escuela',
  intro:'Sofía revisa cuadernos mojados por la gotera del techo de la escuelita de montaña.',
  reac:{mejor:'(Sonríe emocionada mirando el pizarrón)',bien:'(Deja el cuaderno sobre el pupitre)',regular:'(Suspira mirando las goteras)',mal:'(Cruza los brazos seria)',peor:'(Cierra el cuaderno de golpe)'},
  pasos:[
   {n:'Unos padres no quieren que sus hijos lean ciencias porque dicen que "daña la fe". ¿Qué hago si la Biblia no es libro de biología?',k:'Distinguir lenguaje bíblico y científico',o:[
     o('mejor','Explícales con cariño que la Biblia enseña quién creó el mundo y por qué nos ama, y la ciencia estudia cómo funciona esa creación. La verdad nunca contradice a la verdad.','San Agustín y el Catecismo enseñan que ciencia y fe se iluminan mutuamente.'),
     o('bien','Diles que Dios nos dio inteligencia para investigar la naturaleza y maravillarnos más.','Buen enfoque respetuoso.'),
     o('peor','Diles que la ciencia moderna está llena de errores y mejor solo lean el catecismo.','Fomentar ignorancia en nombre de Dios desprestigia el Evangelio.')]},
   {n:'Además, varios niños vienen sin desayunar y se duermen en clase.',k:'Evangelio encarnado en la educación',o:[
     o('mejor','Ningún niño aprende o reza bien con el estómago vacío. ¿Cómo está el grupo de familias aquí? Podemos armar una olla solidaria sencilla entre todos esta semana.','La misión Consolata une siempre promoción humana y anuncio.'),
     o('bien','Qué duro. Traigamos merienda de parte del grupo juvenil este sábado.','Gesto concreto generoso; involucrar a las familias lo hace sostenible.'),
     o('mal','Lo importante es que alimenten el alma; el cuerpo ya resolverá.','Despreciar el hambre real contradice Santiago 2,16.')]},
   {n:'¿Te animas a contarles a los niños una historia antes de seguir?',k:'Educar con alegría',o:[
     o('mejor','¡Encantado! Les cuento cómo Carlo Acutis o José Allamano veían a Dios en cada detalle de la escuela y los amigos.','Conectar santos jóvenes con su vida escolar despierta vocaciones.'),
     o('regular','Rápido, que tengo que continuar mi ruta antes del atardecer.','La prisa impide disfrutar el encuentro.')]}
  ],
  ok:'Los niños quedaron felices y los padres más tranquilos. ¡Adelante, misionero!',no:'Prefiero resolver esto con las familias sin crear más choques.',
  leccion:'Fe, ciencia y pan compartido',cita:'«Los cielos proclaman la gloria de Dios» (Sal 19,2)',
  txt:'La educación y la fe caminan juntas: la ciencia descubre la obra de Dios y la caridad atiende primero el hambre concreta.'},

 {id:'diego_m',cap:2,nombre:'Gabriel',rol:'Joven con dudas profundas',emoji:'🎧',s:212,lado:-1,amb:'monte',
  intro:'Gabriel mira el valle desde una roca con su suéter puesto.',
  reac:{mejor:'(Se quita los audífonos para escucharte bien)',bien:'(Te hace campo en la piedra)',regular:'(Asiente distraído)',mal:'(Se pone los audífonos de nuevo)',peor:'(Se levanta para irse)'},
  pasos:[
   {n:'Yo antes era monaguillo y rezaba diario. Ahora leo filosofía y siento que todo era costumbre familiar. ¿Es pecado dudar?',k:'Dudar con honestidad busca la verdad',o:[
     o('mejor','Para nada es pecado: es señal de que estás dejando una fe prestada para buscar convicciones propias. Dios no le tiene miedo a tus preguntas. ¿Qué duda pesa más hoy?','El paso de la fe infantil a la fe adulta siempre atraviesa preguntas reales.'),
     o('bien','Todos dudamos alguna vez; incluso santo Tomás pidió ver las heridas de Jesús.','Recordar a los apóstoles da paz y normalidad.'),
     o('peor','Si dudas ya estás pecando contra la fe; arrodíllate y pide perdón por pensar tanto.','Reprimir la inteligencia produce ateísmo o fe superficial.')]},
   {n:'Si todo es tan misterioso, ¿por qué seguir en una comunidad donde a veces critican a quien pregunta?',k:'Comunidad que acoge preguntas',o:[
     o('mejor','Tienes razón: a veces en las parroquias somos torpes con quien pregunta. Pero la comunidad no es para gente perfecta ni para callar dudas, sino para buscar juntos la verdad con respeto.','Reconocer errores eclesiales con honestidad mantiene la puerta abierta.'),
     o('regular','No hagas caso a la gente; tú ve a misa y ya está.','Vivir la fe aislado debilita al creyente.')]},
   {n:'¿Me recomiendas por dónde empezar a buscar respuestas sin discursos baratos?',k:'Diálogo maduro',o:[
     o('mejor','Empieza leyendo un Evangelio corto como Marcos con mente abierta y hablando con alguien que no tema tus preguntas. Si quieres, te paso mi contacto para seguir debatiendo sin tabúes.','Acompañar procesos intelectuales requiere paciencia y apertura.'),
     o('mal','Solo repite el rosario sin pensar en nada más hasta que vuelvas a sentir bonito.','Reducir la fe a emociones pasajeras no resiste dudas reales.')]}
  ],
  ok:'Primera vez que un creyente no me juzga por pensar. ¡Seguimos hablando!',no:'Sigo pensando que la fe y la razón no se llevan.',
  leccion:'Preguntar hace madurar la fe',cita:'«Examínenlo todo y quédense con lo bueno» (1 Ts 5,21)',
  txt:'Dudar honestamente no es pecado: es la puerta de una fe adulta y libre.'},

 {id:'clarita',cap:2,nombre:'Clarita',rol:'Abuela guardiana de tradiciones',emoji:'👵',s:258,lado:1,amb:'monte',
  intro:'Clarita prepara velas y flores frente a una pequeña gruta de piedra en la montaña.',
  reac:{mejor:'(Te toma las manos con ternura)',bien:'(Sonríe mostrando las flores)',regular:'(Sigue limpiando la gruta)',mal:'(Aprieta las velas con recelo)',peor:'(Te pide que no toques nada)'},
  pasos:[
   {n:'Los jóvenes modernos se ríen de nuestras novenas y procesiones; dicen que somos ignorantes. ¿Tú también vienes a quitar nuestras costumbres?',k:'Valorar la piedad popular',o:[
     o('mejor','¡Jamás, señora Clarita! La fe sencilla de las abuelas sostuvo a nuestros pueblos cuando no había ni libros. Lo que hacen con amor es un tesoro; solo queremos caminar juntos jóvenes y mayores.','El Papa Francisco recuerda en Evangelii Gaudium 122 que la piedad popular es fuerza evangelizadora.'),
     o('bien','Qué hermosas flores. Me encantaría aprender cómo rezan la novena aquí arriba.','Mostrar interés sincero honra a los mayores.'),
     o('peor','Es verdad que algunas costumbres son superstición vieja y hay que modernizar todo.','Despreciar la piedad popular hiere el corazón del pueblo creyente.')]},
   {n:'A veces algunos vecinos usan las fiestas solo para tomar licor y pelear. ¿Cómo salvamos la fiesta?',k:'Purificar sin destruir',o:[
     o('mejor','Sin regañar ni cancelar la fiesta: rescatando la misa, la música bonita y compartiendo en familia, invitando a los jóvenes a organizar juegos y aguinaldos sanos.','Transformar desde adentro con alegría da fruto duradero.'),
     o('mal','Si hay problemas, mejor prohíban las fiestas patronales por completo.','Castigar a toda la comunidad por errores de unos pocos apaga la alegría.')]},
   {n:'¿Me ayudas a encender esta vela por las familias rotas de la zona?',k:'Oración encarnada',o:[
     o('mejor','Con todo el corazón, abuela. Que esta luz recuerde a cada familia que Dios no las suelta.','Orar juntos une generaciones.')]}
  ],
  ok:'Dios te bendiga, hijo. Cuando quieras, esta gruta y mi cocina son tuyas.',no:'Sigue tu camino; aquí cuidaremos lo nuestro como siempre.',
  leccion:'Honrar las raíces de fe',cita:'«Acuérdate de tus mayores y aprende de su fe» (cf. Heb 13,7)',
  txt:'La piedad popular es tesoro del pueblo de Dios: se valora, se acompaña y se purifica con alegría.'},

 {id:'esteban_m',cap:3,nombre:'Esteban',rol:'Exlíder desilusionado',emoji:'🪵',s:304,lado:-1,amb:'monte',
  intro:'Esteban corta leña solo, apartado de la capilla. Hace años coordinaba los grupos.',
  reac:{mejor:'(Clava el hacha despacio y se sienta)',bien:'(Escucha apoyado en el tronco)',regular:'(Mira hacia otro lado)',mal:'(Sigue cortando sin mirarte)',peor:'(Se aleja con la leña)'},
  pasos:[
   {n:'Yo di 10 años de mi vida a la parroquia, pero cuando tuve una crisis y me equivoqué, los mismos "santos" me señalaron y nadie me tendió la mano.',k:'Sanar heridas comunitarias con misericordia',o:[
     o('mejor','Me duele muchísimo que nuestra propia comunidad te haya herido cuando más apoyo necesitabas. Te pido perdón en nombre de quienes fallamos y quiero que sepas que tu valor ante Dios no desapareció.','El perdón comunitario y la acogida sin condenas sanan corazones heridos por la Iglesia.'),
     o('bien','A veces en los grupos fallamos feo en vivir la misericordia que predicamos. Lamento tu herida.','Validar sin defensividad abre diálogo.'),
     o('peor','El servicio se hace por Dios, no por la gente; si te fuiste es porque buscabas aplausos.','Responder con frialdad legalista ante una herida real aleja aún más.')]},
   {n:'¿Cómo vuelves a confiar cuando te lastimaron dentro de la iglesia?',k:'Reconstruir confianza gradualmente',o:[
     o('mejor','Nadie tiene que volver a correr el mismo ritmo de golpe ni a los mismos cargos. Puedes empezar simplemente tomando un café, reencontrándote con Jesús sin presiones y con personas sanas.','Respetar el proceso de sanación evita nuevas quemaduras.'),
     o('regular','Perdona rápido y vuelve a coordinar el grupo este mes.','Apurar responsabilidades antes de sanar vuelve a herir.')]},
   {n:'Gracias por no darme un sermón ni obligarme a volver hoy mismo.',k:'Libertad del Evangelio',o:[
     o('mejor','Jesús nunca obliga a nadie; camina al paso del herido. Aquí tienes un amigo primero que nada.','Amistad gratuita antes que metas.')]}
  ],
  ok:'Por primera vez siento paz al hablar de esto. Pasa hacia la cumbre, Dios va contigo.',no:'Todavía necesito distancia de todo lo religioso.',
  leccion:'Misericordia antes que juicio',cita:'«No quiebra la caña cascada ni apaga la mecha que humea» (Mt 12,20)',
  txt:'Cuando alguien fue herido por hermanos de fe, se pide perdón con humildad y se acompaña su regreso sin presiones.'},

 {id:'paola_m',cap:3,nombre:'Paola',rol:'Catequista de la cumbre',emoji:'🕯️',s:352,lado:1,amb:'iglesia',
  intro:'Frente a la pequeña capilla de piedra, Paola ordena sillas para los niños del páramo.',
  reac:{mejor:'(Aplaude alegre y te pasa una Biblia)',bien:'(Sonríe con entusiasmo)',regular:'(Mira el reloj nerviosa)',mal:'(Se queda seria)',peor:'(Entra sola a la capilla)'},
  pasos:[
   {n:'Solo vienen 5 niños cuando hace tanto frío, y a veces siento que mi esfuerzo tan pequeño no cambia el mundo.',k:'Lo pequeño hecho con amor es enorme',o:[
     o('mejor','Recuerda lo que decía San José Allamano: «Lo extraordinario en lo ordinario». Jesús cambió la historia invirtiendo años en 12 amigos sencillos. Esos 5 niños valen toda la misión.','El valor del apostolado no se mide en números masivos sino en amor fiel.'),
     o('bien','Uno solo que encuentre a Jesús ya hace fiesta en el cielo (Lc 15,7). ¡No te desanimes!','Cita evangélica precisa y animadora.'),
     o('regular','Haz rifas grandes para que vengan 50 niños la otra semana.','El atractivo sin sustancia no forma discípulos.')]},
   {n:'¿Qué les digo hoy que resuma toda tu caminata hasta aquí arriba?',k:'El núcleo del kerygma',o:[
     o('mejor','Diles que Dios no espera a que sean perfectos ni a que bajen del frío: Él subió primero hasta su casa para decirles «Eres amado, nunca estás solo y tienes una misión».','Anuncio vivo del amor incondicional de Dios.'),
     o('bien','Que Jesús es su mejor amigo en cada cuesta y prueba de la vida.','Buen anuncio cercano.')]},
   {n:'¡La capilla de la cumbre está abierta! ¿Entramos a dar gracias?',k:'Gratitud misionera',o:[
     o('mejor','¡Vamos! Gracias por mostrar que la fe florece hasta en lo más alto.','Cierre festivo de fe y comunidad.')]}
  ],
  ok:'¡Gloria a Dios! Entra a la capilla del páramo, ¡misión cumplida en las alturas!',no:'Seguimos preparando el encuentro; vuelve pronto.',
  leccion:'Fidelidad en lo pequeño',cita:'«No basta hacer el bien, hay que hacerlo bien» (San José Allamano)',
  txt:'La santidad misionera brilla en la constancia escondida: cuidar con amor a los pocos que Dios nos confía.'}
];

/* ================= RUTA 6 · LA COSTA Y PUERTO ================= */
const CAPS_COSTA=[
 {n:'Capítulo 1 · Rema mar adentro',lema:'«Rema mar adentro y echen las redes» (Lc 5,4)'},
 {n:'Capítulo 2 · Faros en la tormenta',lema:'«Yo soy la luz del mundo» (Jn 8,12)'},
 {n:'Capítulo 3 · Todos en la barca',lema:'«En una barca cabemos todos»'},
 {n:'Capítulo 4 · Puerto de esperanza',lema:'«Yo hago nuevas todas las cosas» (Ap 21,5)'}
];
const ENC_COSTA=[
 {id:'omar',cap:0,nombre:'Omar',rol:'Pescador veterano',emoji:'⚓',s:34,lado:1,amb:'costa',
  intro:'Junto a una canoa varada en la arena, Omar remienda redes bajo el sol brillante.',
  reac:{mejor:'(Deja la aguja de red y te invita a sentarte)',bien:'(Sonríe mirando el horizonte)',regular:'(Sigue tejiendo en silencio)',mal:'(Sacude la red molesto)',peor:'(Se voltea hacia el mar)'},
  pasos:[
   {n:'Llevamos semanas sacando redes casi vacías; el mar cambia y la vida está dura. ¿Para qué rezar si igual hay que remar?',k:'Orar y remar juntos',o:[
     o('mejor','San Pedro pasó exactamente noches enteras sin pescar nada. Orar no reemplaza el trabajo ni el esfuerzo, Omar: le da paz al corazón para no rendirse mientras remas. ¿Cómo está tu familia con esto?','Integrar oración, realismo laboral y escucha evita espiritualismos falsos.'),
     o('bien','Rezar da fuerzas cuando los brazos cansan. ¿Puedo ayudarte a recoger esa red?','Servicio y fe bien unidos.'),
     o('peor','Si no pescan es porque en este puerto olvidaron a Dios.','Culpar económicamente a quienes sufren es cruel y falso.')]},
   {n:'Algunos muchachos ya no quieren pescar sino ganar dinero fácil en cosas turbias del muelle.',k:'Alternativas reales para jóvenes',o:[
     o('mejor','No basta decirles "eso es pecado": necesitan oportunidades reales, oficio, deporte y adultos que crean en ellos. ¿Has pensado enseñarle tu arte de pescador a algún chamo?','Ofrecer mentores y propósito concreto vence las tentaciones del dinero fácil.'),
     o('regular','Que vengan a misa el domingo para que cambien de una vez.','Invitar sin acompañar su realidad difícilmente los aleja del peligro.')]},
   {n:'¿Crees que uno a los 60 años todavía sirve para guiar a los más jóvenes?',k:'Vocación en toda edad',o:[
     o('mejor','¡Eres el pilar del puerto! Tu experiencia vale oro si la compartes con paciencia. Jesús eligió pescadores para cambiar el mundo.','Valorar al adulto mayor como transmisor de sabiduría.')]}
  ],
  ok:'Me alegraste el día, muchacho. Si ves a los chamos allá adelante, diles que en mi barca siempre hay puesto.',no:'El mar no espera palabras; nos vemos otro día.',
  leccion:'Oración y esfuerzo van de la mano',cita:'«Rema mar adentro y echen las redes» (Lc 5,4)',
  txt:'Dios camina con quien trabaja duro: la fe fortalece los brazos y despierta mentores para las nuevas generaciones.'},

 {id:'marisol',cap:0,nombre:'Marisol',rol:'Vendedora de empanadas de costa',emoji:'🥟',s:80,lado:-1,amb:'costa',
  intro:'Marisol atiende un puesto frente a la playa, pero se nota tensa mirando hacia la calle.',
  reac:{mejor:'(Respira hondo y baja la voz)',bien:'(Sonríe un poco más tranquila)',regular:'(Mira los carros pasar)',mal:'(Aprieta las pinzas de cocina)',peor:'(Cierra la tapa del caldero)'},
  pasos:[
   {n:'Llegan muchos turistas los fines de semana, dejan basura por toda la playa y ni dicen "buenos días". Me dan rabia.',k:'Responder al desprecio con dignidad',o:[
     o('mejor','Qué injusto sentirse invisible y que ensucien tu hogar. Tu trabajo sostiene familias enteras con dignidad, Marisol. ¿Qué pasa si además ponemos carteles alegres y puntos ecológicos con los jóvenes?','Cuidar la Casa Común y defender la dignidad del trabajador une justicia y alegría.'),
     o('bien','Es feo que no respeten la playa. Mereces trato amable igual que cualquiera.','Reconocer su dignidad abre el corazón.'),
     o('peor','Pon la otra mejilla y quédate callada, que de los turistas comes.','Confundir mansedumbre con servilismo deshonra a las personas.')]},
   {n:'Pero confieso que a veces mi hija me dice que hasta yo respondo feo en casa por el estrés.',k:'No contagiar el mal trato',o:[
     o('mejor','Qué honestidad reconocerlo. Todos explotamos cuando cargamos mucho. Pedirle perdón a tu hija hoy mismo le enseñará más que mil consejos.','La humildad en casa transforma generaciones.'),
     o('regular','Tranquila, las madres tienen derecho a molestarse por tanto trabajo.','Justificar descargas de rabia en casa no ayuda a sanar la relación.')]},
   {n:'¿Aceptas una empanada caliente para el camino, sin cobrarte?',k:'Gratitud y hospitalidad',o:[
     o('mejor','¡Con mucho gusto y agradecimiento! Dios multiplique siempre el pan de tu mesa.','Recibir con sencillez es tan misionero como dar.')]}
  ],
  ok:'Gracias por escucharme sin sermones. ¡Buen viento, misionero!',no:'Otro día seguimos hablando; tengo clientes.',
  leccion:'Dignidad y cuidado de la Casa Común',cita:'«El Señor tomó al hombre y lo puso en el jardín para que lo cuidara» (Gn 2,15)',
  txt:'Valorar al trabajador, cuidar la creación y cultivar la paz en familia hacen visible el Reino.'},

 {id:'axel',cap:1,nombre:'Axel',rol:'Surfista nocturno',emoji:'🏄',s:120,lado:-1,puente:true,amb:'costa',
  intro:'Junto al puente del canal costero, Axel apoya una tabla rota y mira la marea.',
  reac:{mejor:'(Se acerca curioso al mecanismo del puente)',bien:'(Deja la tabla en el muro)',regular:'(Mira el agua sin emoción)',mal:'(Hace una mueca burlona)',peor:'(Toma la tabla y da la espalda)'},
  pasos:[
   {n:'Aquí la pasamos genial entre fiestas, ron y playa hasta el amanecer. ¿Para qué quiero reglas religiosas si vivo feliz y libre?',k:'Libertad verdadera vs vacío interior',o:[
     o('mejor','Disfrutar la playa, los amigos y el mar es buenísimo: Dios creó la alegría. Solo me pregunto si cuando termina la fiesta el lunes por la mañana esa alegría sigue ahí o deja vacío. ¿Cómo te sientes tú cuando apagas la música?','Conectar con el anhelo profundo de sentido sin moralismos abre preguntas honestas.'),
     o('bien','La fe no es una lista de prohibiciones para amargarte; es descubrir para qué naciste.','Desmontar la caricatura de una religión triste.'),
     o('peor','Las fiestas y el mundo llevan directo al infierno si no te arrepientes ya.','Condenar desde afuera genera rechazo inmediato.')]},
   {n:'Bueno... la verdad el mes pasado perdí a un amigo en la carretera saliendo de una rumba y nadie de los de "la fiesta" apareció en su velorio.',k:'Amistad falsa vs amistad que permanece',o:[
     o('mejor','Qué golpe tan duro perder a un amigo así y ver quién se queda de verdad. Jesús es el amigo que no huye en el velorio ni en los errores. ¿Has podido hablar con alguien de esa tristeza?','Acompañar el duelo oculto detrás de la máscara festiva toca el alma.'),
     o('regular','Ya ves, por eso es malo salir de fiesta hasta tarde.','Decir "te lo dije" sobre una pérdida dolorosa es cruel.')]},
   {n:'¿En tu grupo aceptan a alguien lleno de errores y preguntas como yo?',k:'Puertas abiertas para todos',o:[
     o('mejor','¡El primer requisito para entrar es saber que no somos perfectos! Ven tal como eres; la comunidad camina contigo.','Iglesia de puertas abiertas (EG 47).')]}
  ],
  ok:'Sabes... por primera vez sentí que no me miraban por encima del hombro. ¡Ahí va el puente!',no:'Déjame tranquilo en la orilla; no quiero grupos.',
  leccion:'Libertad que no deja vacío',cita:'«Yo he venido para que tengan vida en abundancia» (Jn 10,10)',
  txt:'Detrás de la aparente alegría superficial suele haber heridas y soledad: el Evangelio ofrece amistad verdadera.'},

 {id:'noemi',cap:1,nombre:'Noemí',rol:'Madre migrante en espera',emoji:'🧳',s:166,lado:1,amb:'costa',
  intro:'En la banca del muelle, Noemí abraza una maleta gastada mirando llegar los botes.',
  reac:{mejor:'(Sonríe entre lágrimas al ver cercanía)',bien:'(Guarda una foto en su bolso)',regular:'(Suspira mirando al mar)',mal:'(Se tensa protegiendo su maleta)',peor:'(Se levanta rápido)'},
  pasos:[
   {n:'Mi hijo cruzó lejos buscando futuro y llevo días sin saber de él. Siento que hasta en los pueblos miran feo a los que venimos de paso.',k:'Acoger al forastero es acoger a Cristo',o:[
     o('mejor','Nadie debería sentirse extraño en tierra de hermanos. Cristo mismo fue niño migrante huyendo con José y María. ¿Me dejas sentarme contigo y ver cómo comunicarnos o ayudarte hoy?','Hospitalidad cristiana bíblica: «Fui forastero y me recibieron» (Mt 25,35).'),
     o('bien','Entiendo tu angustia por tu hijo. Aquí tienes un hermano dispuesto a ayudarte en lo que necesites.','Cercanía sincera y respeto.'),
     o('peor','La gente se pone recelosa porque a veces llegan desconocidos; mejor quédate en el albergue.','Justificar la xenofobia contradice directamente el Evangelio.')]},
   {n:'¿De verdad crees que Dios cuida a los que salen sin papeles ni seguridades?',k:'Presencia de Dios en el camino',o:[
     o('mejor','Dios camina precisamente al lado del que sale sin garantías, en cada paso difícil y en las manos solidarias que aparecen en la ruta. No soltemos la oración ni el apoyo práctico.','Fe confiada acompañada de solidaridad real.'),
     o('regular','Dios ayuda si todo sale legal y en orden.','Limitar la cercanía de Dios a trámites humanos.')]},
   {n:'Gracias por tratarme con mi nombre y no como "una desconocida más".',k:'Nombre e identidad',o:[
     o('mejor','Para Jesús nadie es un número, Noemí. Que pronto recibas noticias buenas de tu hijo.','Llamar por el nombre devuelve dignidad.')]}
  ],
  ok:'Hoy sentí que Dios me habló a través de tu cercanía. Ve con bien.',no:'Gracias igual; seguiré esperando aquí.',
  leccion:'Hospitalidad con el migrante',cita:'«Fui forastero y me recibieron en su casa» (Mt 25,35)',
  txt:'La Iglesia es hogar sin fronteras: acoger, proteger, promover e integrar a quien viene de paso.'},

 {id:'faro_hugo',cap:2,nombre:'Hugo',rol:'Cuidador del faro',emoji:'🗼',s:212,lado:-1,amb:'costa',
  intro:'Frente al alto faro del puerto, Hugo revisa las lámparas antes de que caiga la tarde.',
  reac:{mejor:'(Enciende la luz de prueba y sonríe)',bien:'(Asiente ajustando el reflector)',regular:'(Mira el vidrio empañado)',mal:'(Apaga la linterna brusco)',peor:'(Cierra la puerta del faro)'},
  pasos:[
   {n:'Mi trabajo parece aburrido: limpiar un vidrio cada día para que otros no choquen de noche. ¿Tiene sentido una vida tan pequeña?',k:'El valor invisible del servicio fiel',o:[
     o('mejor','Si tú apagas ese faro una noche, decenas de barcas pueden perderse. Lo mismo pasa en la vida cristiana: casi nadie aplaude al que limpia, ora en secreto o cuida la puerta, ¡pero sostiene a todos!','Fidelidad discreta en lo cotidiano salva vidas.'),
     o('bien','Es uno de los trabajos más importantes de toda la costa aunque casi nadie te vea.','Reconocer el aporte real anima.'),
     o('mal','Bueno, podrías buscar algo donde conozcas más gente para evangelizar.','Menospreciar vocaciones silenciosas.')]},
   {n:'A veces veo botes pasando cerca de las rocas en la oscuridad y ni siquiera saben quién les prendió la luz.',k:'Dar sin esperar aplauso',o:[
     o('mejor','Así ama Dios: hace salir el sol y enciende la luz sin pedir fama a cambio. El día que lleguemos al cielo veremos cuánta gente llegó gracias a tus noches despierto.','Amar gratuitamente como Cristo.'),
     o('regular','Qué ingrata es la gente; deberías poner un cartel con tu nombre abajo.','Buscar reconocimiento propio quita paz.')]},
   {n:'¿Subimos mentalmente la mirada hacia el horizonte antes de seguir?',k:'Mirada amplia de esperanza',o:[
     o('mejor','¡Siempre mirando alto! Que esta luz guíe también a JUMA y a todo el puerto.','Visión misionera abierta.')]}
  ],
  ok:'Me voy a limpiar ese cristal con más alegría que nunca. ¡Buen camino hacia la capilla!',no:'Sigue adelante, tengo trabajo antes de la noche.',
  leccion:'Faro silencioso en la noche',cita:'«Ustedes son la luz del mundo» (Mt 5,14)',
  txt:'Muchos servicios en la Iglesia no salen en fotos, pero guían en la oscuridad a cientos de personas.'},

 {id:'carmen_c',cap:2,nombre:'Yuliana',rol:'Chica tímida del coro',emoji:'🎶',s:258,lado:1,amb:'iglesia',
  intro:'En los bancos afuera de la capilla costera, Yuliana guarda su guitarra en el estuche apenas te ve.',
  reac:{mejor:'(Vuelve a sacar la guitarra animada)',bien:'(Se sienta derecha)',regular:'(Abraza el estuche nerviosa)',mal:'(Baja la mirada insegura)',peor:'(Se levanta con pena)'},
  pasos:[
   {n:'Me invitaron a cantar en el grupo juvenil, pero los demás tocan perfecto y se rieron cuando me equivoqué de acorde. No sirvo.',k:'Vencer el miedo escénico y la burla',o:[
     o('mejor','Nadie nace sabiendo tocar, Yuliana, y qué feo que alguien se riera en lugar de animarte. En la misión Dios no busca estrellas de concierto: busca corazones dispuestos. ¿Practicamos juntos un acorde sin presión?','Sanar la inseguridad causada por burlas requiere apoyo práctico cercano.'),
     o('bien','Todos nos equivocamos cientos de veces al aprender; lo importante es cantar con el alma.','Ánimo sincero que resta importancia al error.'),
     o('peor','Si te vas por un comentario, nunca vas a servir para nada en el grupo.','Culpar a la persona víctima de burla empeora su timidez.')]},
   {n:'¿Y si el día de la actividad me congelo frente a todos?',k:'Acompañar en el primer paso',o:[
     o('mejor','No tienes que ir sola al frente: cantamos en grupo, miras a dos personas de confianza y recuerda que la música es oración, no examen.','Consejo concreto y liberador.'),
     o('regular','Solo respira y piensa que no pasa nada.','Un consejo vago no quita el miedo real.')]},
   {n:'¿Qué canto crees que anima más en las comunidades?',k:'Música que evangeliza',o:[
     o('mejor','El que todos puedan cantar contigo con alegría, desde un niño hasta una abuela.','El canto litúrgico y juvenil une a toda la asamblea.')]}
  ],
  ok:'¡Esta noche ensayo de nuevo! Gracias por creer en mí.',no:'Mejor toco solo en mi cuarto por ahora.',
  leccion:'Cuidar a los nuevos talentos',cita:'«Canten al Señor un cántico nuevo» (Sal 96,1)',
  txt:'En los grupos cristianos nunca nos burlamos del que empieza: acompañamos sus primeros pasos con paciencia.'},

 {id:'bryan',cap:3,nombre:'Bryan',rol:'Pescador joven ambicioso',emoji:'🚤',s:304,lado:-1,amb:'costa',
  intro:'Junto a un puesto de venta, Bryan discute con su socio sobre vender pescado malo más caro a turistas.',
  reac:{mejor:'(Guarda silencio pensando en tu palabra)',bien:'(Escucha bajando el tono)',regular:'(Se encoge de hombros)',mal:'(Se ríe con cinismo)',peor:'(Te invita a no meterte)'},
  pasos:[
   {n:'Todos hacen trampa en los negocios hoy en día. Si uno es honesto en todo, se muere de hambre.',k:'Honestidad cristiana en el trabajo',o:[
     o('mejor','Parece verdad a corto plazo, Bryan, pero el que engaña pierde lo más valioso: la confianza de la gente y la paz al dormir. Un cristiano no se vende barato; ¿prefieres ganar hoy engañando o construir un negocio del que estés orgulloso?','Invitar a la integridad sin sermones sino apelando a su dignidad.'),
     o('bien','La palabra «honestidad» cuesta, pero al final quienes hacen bien las cosas duran mucho más.','Principio sano y claro.'),
     o('peor','Bueno, haz un poquito de trampa solo cuando no haya remedio; Dios entiende.','Justificar la corrupción contradice el Evangelio.')]},
   {n:'¿Tú me vas a pagar las cuentas si pierdo una venta por ser "santo"?',k:'Solidaridad frente a la honestidad',o:[
     o('mejor','No puedo pagarte todo, pero tampoco te pido hipocresía: una comunidad honesta apoya a quienes trabajan limpio, comprando y recomendando tu trabajo.','La fe honesta se respalda con economía solidaria real.'),
     o('mal','Dios provee mágico si eres bueno, no te preocupes por las cuentas.','Ingenuidad que suena vacía ante necesidades reales.')]},
   {n:'¿Vale la pena intentarlo derecho aunque cueste más?',k:'Decisión ética',o:[
     o('mejor','Siempre vale la pena mirarse al espejo con conciencia limpia, Bryan. Cuentas con nuestra palabra para apoyarte.','Impulso real hacia el bien.')]}
  ],
  ok:'Está bien, voy a separar el producto bueno y vender limpio desde hoy.',no:'Así es la calle, misionero. Cada quien ve cómo sobrevive.',
  leccion:'Ética en la vida diaria',cita:'«El que es fiel en lo poco, es fiel también en lo mucho» (Lc 16,10)',
  txt:'La fe no se queda en el templo: se juega en la honestidad del trabajo, el dinero y el trato justo.'},

 {id:'helena_p',cap:3,nombre:'Hna. Inés',rol:'Misionera del puerto',emoji:'✝️',s:352,lado:1,amb:'iglesia',
  intro:'Al pie de la capilla frente al mar, la hermana Inés recoge botellas de vidrio limpiando la orilla.',
  reac:{mejor:'(Sonríe radiante viéndote llegar)',bien:'(Te saluda levantando la mano)',regular:'(Sigue recogiendo en silencio)',mal:'(Te mira preocupada)',peor:'(Suspira moviendo la cabeza)'},
  pasos:[
   {n:'Después de recorrer todo este puerto, ¿qué descubriste entre los pescadores, madres, jóvenes y ancianos?',k:'Síntesis misionera del puerto',o:[
     o('mejor','Descubrí que Cristo ya estaba aquí antes de que yo llegara: en las redes de Omar, en la mesa de Marisol, en el faro de Hugo y en las preguntas de Axel. Nuestra tarea es encender juntos esa esperanza.','El misionero descubre las «semillas del Verbo» presentes en cada realidad.'),
     o('bien','Mucha sed de ser escuchados sin juicios y ganas de caminar juntos.','Síntesis verdadera.'),
     o('peor','Mucho pecado y gente que no sabe rezar todavía.','Mirar solo el defecto ignora la gracia que Dios ya siembra.')]},
   {n:'¿Qué le dirías a los que temen lanzar su barca mar adentro por miedo a fracasar?',k:'Audacia apostólica',o:[
     o('mejor','Que el fracaso más triste es quedarse amarrado al muelle por miedo. Aunque las redes salgan vacías a veces, si remamos con Jesús vale cada ola.','Invitar a la valentía misionera.'),
     o('regular','Que aseguren primero no equivocarse antes de intentar nada.','La perfección paraliza el envío.')]},
   {n:'La capilla del puerto resplandece con el atardecer. ¿Vamos a rezar?',k:'Envío final',o:[
     o('mejor','¡Vamos! Gracias por mostrar que la costa entera es tierra de misión.','Envío lleno de alegría.')]}
  ],
  ok:'¡Gloria a Dios! Entra a la capilla del puerto, el Señor te espera allí.',no:'Sigo limpiando la playa; entra cuando estés listo.',
  leccion:'Rema mar adentro',cita:'«No temas; desde ahora serás pescador de hombres» (Lc 5,10)',
  txt:'La misión no teme las olas: descubre la presencia de Dios en cada persona y se lanza a servir sin miedo.'}
];

/* ================= RUTA 7 · CAMPAMENTO JUVENIL ================= */
const CAPS_CAMP=[
 {n:'Capítulo 1 · Llegar al campamento',lema:'«Miren qué bueno y hermoso es convivir unidos» (Sal 133,1)'},
 {n:'Capítulo 2 · Sanar el grupo',lema:'«Sopórtense y perdónense unos a otros» (Col 3,13)'},
 {n:'Capítulo 3 · Amor y verdad en redes',lema:'«Hagan todo con amor» (1 Co 16,14)'},
 {n:'Capítulo 4 · Fuego misionero',lema:'«He aquí que estoy con ustedes todos los días» (Mt 28,20)'}
];
const ENC_CAMP=[
 {id:'chamo_t',cap:0,nombre:'Sebastián',rol:'Joven recién llegado solo',emoji:'🎒',s:34,lado:1,amb:'camp',
  intro:'En la entrada del pinar, Sebastián mira su mochila sin saber dónde armar la carpa; todos ya tienen grupito.',
  reac:{mejor:'(Su cara cambia al instante con alegría)',bien:'(Afloja los hombros aliviado)',regular:'(Sigue mirando las carpas de lejos)',mal:'(Baja la vista incómodo)',peor:'(Carga la mochila para devolverse)'},
  pasos:[
   {n:'Es mi primer campamento de JUMA. Veo a todos abrazándose con sus amigos de siempre y siento que sobro aquí.',k:'Romper la "rosca" cerrada',o:[
     o('mejor','¡Qué valentía venir sin conocer a nadie, Sebastián! Perdona si parecemos cerrados a veces. Vente conmigo ahora mismo: armamos la carpa juntos y te presento al resto del equipo.','Acoger personalmente al nuevo destruye las "roscas" exclusivas en grupos juveniles.'),
     o('bien','Al principio cuesta, pero en el primer juego de grupo vas a conocer a todos.','Ánimo positivo; acompañarlo en persona es todavía mejor.'),
     o('peor','Solo sé más extrovertido y acércate tú solo a hablar; nadie muerde.','Culpar de timidez al nuevo en vez de salir a acogerlo.')]},
   {n:'¿Y si no sé tantas oraciones ni cantos como ustedes?',k:'Cero exámenes de santidad',o:[
     o('mejor','¡Nadie viene con título ni examen! Aquí todos aprendemos juntos poco a poco. Lo único necesario son ganas de pasarla bien y abrir el corazón.','Quitar presión religiosa hace sentir en casa.'),
     o('regular','En la biblioteca de la app puedes leer todo antes de la fogata.','Demasiada teoría para el primer minuto.')]},
   {n:'¿Me ayudas entonces a elegir un sitio para la carpa?',k:'Servicio fraterno inmediato',o:[
     o('mejor','¡De una! Busquemos un terreno plano lejos de la bajada del agua y la montamos en cinco minutos.','Amistad práctica al estilo misionero.')]}
  ],
  ok:'¡Gracias, bro! Pensé en regresarme, ahora sí quiero vivir todo el campamento.',no:'Mejor pongo mi carpa aparte allá atrás.',
  leccion:'Romper círculos cerrados',cita:'«Recíbanse unos a otros como Cristo los recibió» (Rm 15,7)',
  txt:'El mayor obstáculo en un grupo juvenil es el círculo cerrado: el verdadero misionero sale siempre al encuentro del nuevo.'},

 {id:'valen_c',cap:0,nombre:'Oriana',rol:'Encargada cansada de logística',emoji:'📋',s:80,lado:-1,amb:'camp',
  intro:'Junto a las mesas del comedor del campamento, Oriana anota cajas y responde mensajes furiosa.',
  reac:{mejor:'(Suelta el cuaderno y suelta una risa cansada)',bien:'(Te mira menos tensa)',regular:'(Sigue tachando la lista)',mal:'(Aprieta el bolígrafo molesta)',peor:'(Guarda la lista sin hablarte)'},
  pasos:[
   {n:'¡Nadie ayuda en logística! Siempre terminamos haciendo todo los mismos tres mientras otros solo quieren jugar y tomarse fotos.',k:'Distribuir tareas con cariño, no con rabia',o:[
     o('mejor','Tienes toda la razón en molestarte: cargar todo cansa. Dame tres tareas concretas ahora y vamos a invitar con alegría a dos compañeros que están libres para repartir el peso sin regaños.','Resolver el desbalance organizando tareas claras y sin gritos.'),
     o('bien','Qué peso llevas tú sola. ¿Qué puedo cargar ahorita mismo para ayudarte?','Ayuda directa inmediata.'),
     o('peor','Si eres la encargada te toca aguantar sin quejarte, para eso aceptaste el puesto.','Falta de empatía con quien coordina.')]},
   {n:'Me da pena admitirlo, pero hace rato le grité feo a un muchacho porque se olvidó traer agua.',k:'Liderazgo que pide perdón',o:[
     o('mejor','Admitirlo es de grandes líderes, Oriana. El cansancio nos traiciona. Ir luego a decirle «perdona mi tono» te hará mil veces más respetada que fingir perfección.','Un coordinador humilde sana el clima del equipo.'),
     o('regular','Bueno, él también tuvo culpa por despistado; ya se le pasará.','Dejar heridas abiertas daña la unidad del equipo.')]},
   {n:'¿Crees que servir detrás de escena en cocina o logística vale igual que animar arriba?',k:'Dignidad de todo apostolado',o:[
     o('mejor','¡Vale incluso más cuando se hace por amor sin buscar reflector! Sin tu trabajo hoy no come ni duerme nadie en paz.','Valorar áreas silenciosas (logística, finanzas, protocolo).')]}
  ],
  ok:'Uf, necesitaba escuchar eso y soltar la tensión. ¡Voy a hablar con él!',no:'Tengo mil cosas pendientes; seguimos luego.',
  leccion:'Liderazgo que sirve y pide perdón',cita:'«El que quiera ser el primero, sea el servidor de todos» (Mc 10,44)',
  txt:'Coordinar no es gritar ni cargarlo todo solo: es delegar con claridad y tener humildad para pedir perdón.'},

 {id:'tomas_c',cap:1,nombre:'Tomás M.',rol:'Víctima de chismes en el grupo',emoji:'📱',s:120,lado:-1,puente:true,amb:'camp',
  intro:'En la entrada del puente de troncos del bosque, Tomás mira un grupo de WhatsApp con cara herida.',
  reac:{mejor:'(Guarda el teléfono y te mira sorprendido)',bien:'(Deja de revisar los mensajes)',regular:'(Suspira mirando la pantalla)',mal:'(Se tensa a la defensiva)',peor:'(Cierra el chat enojado)'},
  pasos:[
   {n:'Sacaron un meme burlándose de cómo hablo en un grupo de compañeros católicos. Si los mismos cristianos destruyen por WhatsApp, ¿para qué venir?',k:'Frenar el chisme y el ciberacoso',o:[
     o('mejor','Eso no tiene excusa: burlarse de alguien es violencia, aunque le pongan risa o meme. Lo siento muchísimo, Tomás. No estás solo y voy a hablar claro en el grupo para cortar esa burla de raíz.','Proteger activamente a quien sufre bullying y confrontar el chisme es deber cristiano.'),
     o('bien','No representan a Jesús cuando actúan así; tú vales muchísimo más que cualquier burla.','Afirmar su valor personal.'),
     o('peor','Ay, no seas tan sensible; entre jóvenes todo es broma para reírse un rato.','Normalizar el acoso como "broma" hiere gravemente al joven.')]},
   {n:'¿Y si al decir algo se burlan más de mí o dicen que soy chismoso?',k:'Valentía y límites sanos',o:[
     o('mejor','No tienes que enfrentarlos solo: hablamos con los coordinadores responsables y ponemos un límite respetuoso y firme. Ningún grupo sano tolera humillaciones.','Respaldar con adultos y límites claros protege a la víctima.'),
     o('regular','Bloquéalos y no les hables en todo el campamento.','Evitar puede proteger, pero deja el problema sin sanar en comunidad.')]},
   {n:'Gracias por ponerte de mi lado de verdad.',k:'Justicia comunitaria',o:[
     o('mejor','En un equipo misionero nadie queda botado atrás. Vamos juntos al puente.','Caminar juntos da fuerza.')]}
  ],
  ok:'Me quitaste un peso enorme del pecho. ¡Ahí te abro el paso!',no:'Mejor sigo por mi cuenta.',
  leccion:'Cero burlas ni chismes digitales',cita:'«Ninguna palabra dañina salga de su boca, sino la que edifica» (Ef 4,29)',
  txt:'El ciberacoso y el chisme destruyen comunidades: el misionero defiende al herido y corta la burla.'},

 {id:'sofia_c',cap:1,nombre:'Daniela',rol:'Chica con noviazgo difícil',emoji:'💔',s:166,lado:1,amb:'camp',
  intro:'Sentada junto a las cabañas, Daniela habla inquieta sobre su relación.',
  reac:{mejor:'(Asiente pensativa con calma)',bien:'(Escucha abriendo su corazón)',regular:'(Juega nerviosa con su pulsera)',mal:'(Frunce el ceño molesta)',peor:'(Se levanta rápido)'},
  pasos:[
   {n:'Mi novio me pide que me aleje de JUMA y revise mis mensajes para demostrarle que lo amo, porque dice que "todo el mundo tiene celos". ¿Eso es amor cristiano?',k:'Amor sano vs control y celos',o:[
     o('mejor','Eso NO es amor, Daniela: es control disfrazado de cariño. Quien te ama en Dios cuida tu libertad, alegra tus amigos sanos y jamás te aísla ni vigila tu teléfono. Mereces respeto y paz.','Enseñar a distinguir amor sano de relaciones de control protege vidas jóvenes.'),
     o('bien','Los celos constantes lastiman mucho. El amor de 1 Corintios 13 es paciente y confía, no encierra.','Base bíblica clara sobre el amor real.'),
     o('peor','Ten paciencia y obedece un tiempo mientras él agarra confianza en ti.','Aconsejar sumisión ante control tóxico pone en peligro al joven.')]},
   {n:'Pero me da miedo terminar sola si pongo límites...',k:'Dignidad sobre miedo a la soledad',o:[
     o('mejor','Es mucho mejor estar rodeada de buenos amigos y en paz contigo que acompañada en una relación donde caminas con miedo. Aquí tienes comunidad que te respalda.','La comunidad sana sostiene cuando toca soltar relaciones dañinas.'),
     o('regular','Tranquila, ya aparecerá alguien perfecto muy pronto.','El foco debe ser su valor propio hoy, no reemplazar rápido.')]},
   {n:'¿Puedo conversar esto con una asesora adulta de confianza?',k:'Acompañamiento sabio',o:[
     o('mejor','¡Por supuesto! Es lo más sabio. Te acompaño hasta donde está ahora mismo si quieres.','Conectar con adultos sabios consolida la ayuda.')]}
  ],
  ok:'Gracias por abrirme los ojos con tanto cariño. Me siento libre.',no:'Él cambiará con el tiempo... prefiero no hablar más de eso.',
  leccion:'El amor verdadero da libertad',cita:'«El amor no es celoso ni egoísta» (1 Co 13,4-5)',
  txt:'El amor cristiano respeta, alegra y construye comunidad; controlar, aislar o vigilar jamás es amor.'},

 {id:'mateo_c',cap:2,nombre:'Kike y Luis',rol:'Pelea por protagonismo',emoji:'🎤',s:212,lado:-1,amb:'escuela',
  intro:'Detrás de la cancha del campamento, Kike está molesto porque eligieron a otro compañero para animar la noche.',
  reac:{mejor:'(Suelta el micrófono y sonríe con sinceridad)',bien:'(Escucha bajando la guardia)',regular:'(Mira hacia el escenario)',mal:'(Cruza los brazos resentido)',peor:'(Se va echando chispas)'},
  pasos:[
   {n:'¡Yo soy el que mejor anima las dinámicas! El coordinador me dejó sentado por darle chance a un nuevo. ¡Qué injusticia!',k:'Humildad y ceder espacio a otros',o:[
     o('mejor','Entiendo que tenías ganas de animar porque amas ese don, Kike. Pero formar a otros también es nuestra misión: si los nuevos nunca toman el micrófono, ¿cómo crece JUMA? ¿Y si apoyas al nuevo desde abajo para que brille?','Alegrarse cuando otro crece demuestra madurez espiritual (Jn 3,30).'),
     o('bien','Todos tenemos talento, pero rotar roles deja crecer a todo el equipo.','Justo y equilibrado.'),
     o('peor','Tienes razón, sin ti la dinámica va a ser aburrida; reclama para que te pongan arriba.','Alimentar rivalidad destruye el espíritu de equipo.')]},
   {n:'O sea, ¿tengo que alegrarme de quedar en segundo plano?',k:'Grandeza en lo oculto',o:[
     o('mejor','Juan el Bautista decía de Jesús: «Conviene que Él crezca y yo disminuya». Ayudar a otro a brillar demuestra una seguridad gigante.','Fundamento evangélico inspirador.'),
     o('regular','Bueno, ya la próxima vez te tocará de primero sin falta.','No va a la raíz del ego.')]},
   {n:'¿Me ayudas a darle un buen tip al compañero nuevo antes de que salga?',k:'Generosidad en acción',o:[
     o('mejor','¡Esa actitud vale oro! Vamos a animarlo juntos para que rompa el hielo genial.','Transformar competencia en fraternidad.')]}
  ],
  ok:'¡Tienes toda la razón! Voy a echarle porras desde primera fila.',no:'Para el otro campamento mejor no me anoto en nada.',
  leccion:'Alegrarse del brillo ajeno',cita:'«Compitan en estimarse unos a otros» (Rm 12,10)',
  txt:'En JUMA no competimos por aplausos: celebramos cuando un hermano nuevo descubre sus dones.'},

 {id:'lucia_c',cap:2,nombre:'Lucía G.',rol:'Estudiante abrumada',emoji:'📖',s:258,lado:1,amb:'camp',
  intro:'Bajo la luz de los faroles, Lucía estudia apuntes universitarios en plena reunión por miedo a reprobar.',
  reac:{mejor:'(Cierra el cuaderno tranquila y sonríe)',bien:'(Pone el cuaderno a un lado)',regular:'(Sigue subrayando nerviosa)',mal:'(Aprieta el marcador)',peor:'(Se tapa la cara estresada)'},
  pasos:[
   {n:'Tengo tres exámenes el lunes, trabajo medio tiempo y mis papás me dicen que pierdo el tiempo en JUMA. Siento que fallo en todo.',k:'Equilibrio sano entre estudio, familia y misión',o:[
     o('mejor','Primero respira: Dios también se glorifica cuando estudias con excelencia y honras a tus padres. Servir en JUMA nunca debe ahogar tus exámenes: avisa a tu equipo cuando tengas semana fuerte y organízate en paz.','Integrar deberes diarios y fe sin culpas tóxicas da estabilidad al joven.'),
     o('bien','Tus estudios son parte de tu vocación actual. Aquí entendemos perfectamente si una semana te toca adelantar materias.','Apoyo realista y comprensivo.'),
     o('peor','Deja de estudiar hoy: pon a Dios primero que Él mágicamente te hace pasar los exámenes sin leer.','Despreciar el esfuerzo académico fomenta irresponsabilidad.')]},
   {n:'¿Cómo le explico a mis padres que JUMA no me quita el juicio sino que me hace mejor persona?',k:'Diálogo respetuoso en casa',o:[
     o('mejor','Más que con discusiones, con hechos concretos: organiza tus horarios, cumple tus tareas antes y preséntales con transparencia a tus coordinadores para que vean el ambiente sano.','El testimonio de responsabilidad convence más a los padres.'),
     o('regular','Diles que ya eres mayor y puedes decidir tu vida.','Confrontar sin diálogo aumenta la desconfianza.')]},
   {n:'¿Rezas rápido conmigo por sabiduría antes de guardar los apuntes?',k:'Oración práctica',o:[
     o('mejor','¡Claro! Que el Espíritu aclare tu mente en los exámenes y llene de paz tu casa.','Unir fe y estudio con paz.')]}
  ],
  ok:'¡Gracias! Ahora sí disfruto la fogata sin culpa ni estrés.',no:'Voy a quedarme aquí leyendo hasta que termine todo.',
  leccion:'Estudio y fe en armonía',cita:'«Todo lo que hagan, háganlo de todo corazón como para el Señor» (Col 3,23)',
  txt:'Cumplir con excelencia el estudio y el hogar también es evangelizar.'},

 {id:'alex_c',cap:3,nombre:'Simón',rol:'Buscador de sentido vocacional',emoji:'🧭',s:304,lado:-1,amb:'camp',
  intro:'Junto a la fogata central del campamento, Simón contempla las brasas pensativo.',
  reac:{mejor:'(Se endereza mirando el cielo estrellado)',bien:'(Asiente pensando profundo)',regular:'(Mueve las brasas con una rama)',mal:'(Suspira frustrado)',peor:'(Se aparta de la fogata)'},
  pasos:[
   {n:'Siento algo en el corazón hacia servir toda mi vida a Dios y los pobres, pero me da pánico equivocarme o perder dinero y futuro.',k:'Discernimiento vocacional sin miedo',o:[
     o('mejor','Sentir miedo ante decisiones grandes es completamente humano, Simón. La vocación no es una trampa para cortarte las alas, sino la forma concreta donde tu alegría encuentra la necesidad del mundo. ¿Lo estás hablando con un guía espiritual?','Acompañar la inquietud vocacional con realismo, paz y guía.'),
     o('bien','Dios nunca pierde en generosidad; da paz paso a paso, no exige saber todo hoy.','Quita ansiedad sobre el futuro.'),
     o('peor','Si dudas o piensas en dinero es porque no tienes vocación verdadera.','Juzgar las dudas vocacionales normales apaga llamados reales.')]},
   {n:'¿Y cómo sé si Dios me llama al matrimonio, a la vida misionera laica o consagrada?',k:'Caminar discerniendo en acción',o:[
     o('mejor','Nadie discierne encerrado sin moverse: sirviendo con alegría, orando cada día y mirando dónde tu corazón se siente más vivo y libre para amar.','Principio clásico ignaciano y allamaniano de discernimiento.'),
     o('regular','Espera una señal milagrosa clarísima antes de mover un dedo.','Quedarse esperando señales paraliza.')]},
   {n:'¡Aquí todos son llamados a ser misioneros desde su propia vida!',k:'Vocación bautismal común',o:[
     o('mejor','¡Exacto! Casado, soltero, sacerdote o religiosa: todo cristiano es discípulo misionero allí donde está.','Llamado universal a la santidad.')]}
  ],
  ok:'¡Por fin entiendo que Dios respeta mi libertad y camina conmigo! Nos vemos en la capilla.',no:'Todavía me asusta pensar en el futuro.',
  leccion:'Discernir sin miedo',cita:'«No tengan miedo» (Mt 28,10)',
  txt:'La vocación se descubre sirviendo con alegría y orando con libertad, sin miedo a equivocarse en manos de Dios.'},

 {id:'padre_c',cap:3,nombre:'Cami y Diego',rol:'Coordinadores del campamento',emoji:'🔥',s:352,lado:1,amb:'iglesia',
  intro:'Frente a la capilla del bosque, todo el campamento canta junto al fuego bajo las estrellas.',
  reac:{mejor:'(Levanta la antorcha celebrando con todo el grupo)',bien:'(Aplaude alegre al ritmo del canto)',regular:'(Sonríe un poco cansado)',mal:'(Se queda en silencio serio)',peor:'(Entra antes de tiempo)'},
  pasos:[
   {n:'El campamento termina mañana y los chamos vuelven a sus liceos, familias y problemas reales. ¿Cómo evitar que la emoción se apague el martes?',k:'De la emoción pasajera a la vida diaria',o:[
     o('mejor','Invitándolos a algo concreto esta semana: un grupo pequeño semanal, un compromiso sencillo de oración diaria y un servicio real en la comunidad. Sin seguimiento, el fuego se apaga.','Concretar compromisos reales sostiene el fruto de los retiros.'),
     o('bien','Recordándoles que Jesús vuelve con ellos al liceo y la casa, no se queda en el campamento.','Verdad esencial para la vida ordinaria.'),
     o('peor','Diciéndoles que guarden esta emoción sin cambiar nada hasta el campamento del otro año.','Dejar el encuentro en pura emoción efímera.')]},
   {n:'¿Y qué lema se llevan los que hoy caminaron todo el bosque?',k:'Identidad misionera de salida',o:[
     o('mejor','«Enciende tu fe donde estés, sirve con alegría y nunca dejes solo al que empieza.»','Síntesis perfecta de campamento JUMA.'),
     o('regular','«No falten el próximo mes o perderán el ritmo.»','Motivar desde la obligación apaga el entusiasmo.')]},
   {n:'¡La capilla iluminada abre sus puertas! ¿Damos gracias por toda esta aventura?',k:'Acción de gracias final',o:[
     o('mejor','¡Amén! ¡Vamos adentro a celebrar que el Señor camina con su juventud!','Cierre alegre de misión juvenil.')]}
  ],
  ok:'¡Fuego misionero encendido! Pasa a la capilla del bosque, ¡lo lograste!',no:'Aún falta alistar cosas para mañana.',
  leccion:'Llevar la luz a lo cotidiano',cita:'«Vayan e incendien el mundo» (San Ignacio / Tradición juvenil)',
  txt:'Un campamento no termina en la fogata: empieza el lunes al volver a casa, al estudio y a los amigos.'}
];

/* ================= RUTA 8 · DUACA EN NAVIDAD (ADVIENTO Y POSADAS) ================= */
const CAPS_NAVIDAD=[
 {n:'Capítulo 1 · Preparar el corazón',lema:'«Preparen el camino del Señor» (Lc 3,4)'},
 {n:'Capítulo 2 · Posada para el que sobra',lema:'«No había lugar para ellos en la posada» (Lc 2,7)'},
 {n:'Capítulo 3 · Paz en la mesa',lema:'«Gloria a Dios en el cielo y paz en la tierra» (Lc 2,14)'},
 {n:'Capítulo 4 · Nació el Salvador',lema:'«Hoy les ha nacido un Salvador, que es el Mesías» (Lc 2,11)'}
];
const ENC_NAVIDAD=[
 {id:'doña_marta_n',cap:0,nombre:'Sra. Carmen',rol:'Vecina en compras frenéticas',emoji:'🛍️',s:34,lado:1,amb:'navidad',
  intro:'Cargada de bolsas en la acera iluminada, la Sra. Carmen revisa cuentas estresada.',
  reac:{mejor:'(Suelta una bolsa al piso y respira aliviada)',bien:'(Sonríe recordando lo esencial)',regular:'(Sigue sumando precios)',mal:'(Aprieta las bolsas molesta)',peor:'(Apresura el paso sin mirarte)'},
  pasos:[
   {n:'¡Me estoy volviendo loca buscando estrenos, regalos caros y hallacas! Sin dinero suficiente siento que arruiné la Navidad de mis hijos.',k:'El centro de la Navidad frente al consumismo',o:[
     o('mejor','Tus hijos no recordarán el precio del regalo, Carmen, sino si estuviste en paz y los abrazaste sin estrés. El Niño Jesús nació pobre en un pesebre para recordarnos que el amor vale más que las vitrinas.','Liberar del consumismo con ternura y realismo.'),
     o('bien','Lo más bonito de diciembre es compartir juntos aunque sea sencillo.','Mensaje claro y consolador.'),
     o('peor','Pues pide prestado como sea; los niños no entienden de crisis en Navidad.','Empujar a deudas por aparentar destruye la paz familiar.')]},
   {n:'¿Cómo explico en casa que este año será una Navidad más austera?',k:'Paz y creatividad en familia',o:[
     o('mejor','Hablando con verdad y armando juntos el pesebre, cantando aguinaldos y celebrando el tiempo compartido. Cuando hay alegría en casa, lo sencillo brilla más que el lujo.','Involucrar a la familia en lo esencial de las Posadas.'),
     o('regular','Diles simplemente que el país está difícil y no hay nada que hacer.','La queja constante apaga la esperanza navideña.')]},
   {n:'¿Nos vemos esta noche en la Posada de la cuadra?',k:'Encuentro comunitario de Adviento',o:[
     o('mejor','¡Por supuesto! Llevamos el cancionero y cantamos Tun Tun con todo el corazón.','Vida viva de Posadas en Duaca.')]}
  ],
  ok:'¡Qué alivio escuchar esto hoy! Voy a llegar a casa a abrazar a los muchachos.',no:'Tengo que seguir buscando ofertas antes que cierren.',
  leccion:'Navidad es amor, no vitrina',cita:'«Aunque era rico, se hizo pobre por ustedes» (2 Co 8,9)',
  txt:'La Navidad auténtica libera del consumismo y pone en el centro el abrazo familiar y el pesebre sencillo.'},

 {id:'pedro_n',cap:0,nombre:'Pedro',rol:'Joven con silla vacía en Navidad',emoji:'🕯️',s:80,lado:-1,amb:'navidad',
  intro:'Afuera de una casa con luces navideñas, Pedro mira apagado una foto familiar vieja.',
  reac:{mejor:'(Guarda la foto con paz y te mira agradecido)',bien:'(Asiente respirando profundo)',regular:'(Mira las luces en silencio)',mal:'(Baja la cabeza dolido)',peor:'(Se aparta a lo oscuro)'},
  pasos:[
   {n:'Odio diciembre. Este año falta alguien muy amado en nuestra mesa y las luces felices de todo el mundo solo me hacen doler más.',k:'Acompañar la "Navidad azul" (duelo)',o:[
     o('mejor','No tienes que fingir sonrisa solo porque es diciembre, Pedro. El duelo duele más en estas fechas y es válido llorar. Jesús entra justo en esa silla vacía; ¿me dejas quedarme un rato contigo sin obligarte a festejar?','Validar el duelo navideño sin forzar alegría falsa es verdadera compasión.'),
     o('bien','Extrañar a quien amamos duele muchísimo más en estas fechas. No estás solo este diciembre.','Presencia compasiva real.'),
     o('peor','¡Ya supéralo! Es Navidad, es pecado estar triste cuando nace el Niño Dios.','Invalidar el duelo con culpa religiosa es sumamente hiriente.')]},
   {n:'¿Y qué hago con tanto recuerdo en la cena de Nochebuena?',k:'Honrar con esperanza',o:[
     o('mejor','Pueden encender una vela especial por esa persona amada, contar una anécdota bonita suya y rezar juntos dando gracias por su vida. El amor cristiano vence hasta a la muerte.','Ritual sano que integra recuerdo, fe y esperanza.'),
     o('regular','Mejor vete a dormir temprano ese día para no sentir nada.','Aislarse por completo aumenta la soledad.')]},
   {n:'¿Te importa si camino un tramo contigo en silencio hasta la siguiente posada?',k:'Acompañar el ritmo del dolor',o:[
     o('mejor','Será un honor caminar a tu lado, Pedro. Vamos al paso que tú necesites.','Emaús hecho vida en diciembre.')]}
  ],
  ok:'Gracias por dejarme estar triste sin juzgarme... ahora siento una paz distinta.',no:'Prefiero quedarme solo aquí afuera.',
  leccion:'Consuelo en la silla vacía',cita:'«Bienaventurados los que lloran, porque serán consolados» (Mt 5,4)',
  txt:'Para quien sufre duelo o nostalgia en diciembre, el mejor regalo no es forzar fiestas: es presencia silenciosa y esperanza.'},

 {id:'elena_n',cap:1,nombre:'Elena y su hermano',rol:'Familia dividida sin hablarse',emoji:'🚪',s:120,lado:-1,puente:true,amb:'navidad',
  intro:'Un puente navideño lleno de faroles está alzado. Elena duda frente a la puerta antes de la Posada.',
  reac:{mejor:'(Suspira liberada y toma valor)',bien:'(Afloja los hombros pensativa)',regular:'(Mira la puerta cerrada)',mal:'(Cruza los brazos terca)',peor:'(Da media vuelta molesta)'},
  pasos:[
   {n:'Mi hermano y yo llevamos dos años sin dirigirnos la palabra por una pelea de herencia. Hoy toca la Posada en su cuadra y todos dicen "abrázalo y ya".',k:'Reconciliación real vs apariencia',o:[
     o('mejor','Un abrazo fingido solo por la foto navideña no sana nada, Elena. Pero Dios nació justamente para romper muros. ¿Podrías dar un primer paso honesto, aunque sea corto: "No arreglamos todo hoy, pero no quiero seguir odiándote"?','Diferenciar reconciliación honesta (con límites y pasos reales) de hipocresía navideña.'),
     o('bien','El perdón es un proceso lento, pero dar el primer saludo sin orgullo abre camino a la paz.','Realismo sabio sobre el perdón.'),
     o('peor','Si no te abrazas hoy como si nada pasó, ni entres a la posada ni comulgues nunca.','Forzar reconciliaciones falsas bajo amenaza añade culpa.')]},
   {n:'¿Y si él me responde mal cuando intente acercarme?',k:'Nuestra parte y la libertad del otro',o:[
     o('mejor','Tú solo eres responsable de tu paso de humildad, no de su reacción. Si él aún cierra la puerta, tú igual habrás ganado paz en tu conciencia.','San Pablo: «En cuanto dependa de ustedes, vivan en paz con todos» (Rm 12,18).'),
     o('regular','Pues entonces deja de hablarle otros dos años para que aprenda.','Responder mal por mal cierra el corazón.')]},
   {n:'Pedir posada significa abrir la puerta primero por dentro...',k:'Sentido vivo de las Posadas',o:[
     o('mejor','¡Exacto! «Tun Tun, ¿quién es? ¡Gente de paz!». Voy a dar ese primer paso con humildad.','Conectar la canción de las Posadas con la vida real.')]}
  ],
  ok:'No será fácil, pero voy a saludarlo con verdad esta noche. ¡Bajo el puente de luz!',no:'Todavía no puedo ni verlo; otro día será.',
  leccion:'Pedir posada al perdón',cita:'«En cuanto dependa de ustedes, estén en paz con todos» (Rm 12,18)',
  txt:'La reconciliación en Navidad no es fingir sonrisas: es dar un paso humilde y verdadero hacia la paz.'},

 {id:'jose_n',cap:1,nombre:'José M.',rol:'Abuelo solitario en su puerta',emoji:'🍵',s:166,lado:1,amb:'navidad',
  intro:'Sentado en el porche con un pesebre pequeñito, don José ve pasar los grupos cantando de largo.',
  reac:{mejor:'(Sus ojos brillan felices al oírte)',bien:'(Sonríe invitándote a pasar)',regular:'(Baja la vista hacia su pesebre)',mal:'(Cierra un poco la puerta)',peor:'(Apaga el bombillo del porche)'},
  pasos:[
   {n:'Todo el mundo pasa cantando villancicos hacia las casas grandes con comida y música, pero nadie toca mi puerta aquí solito.',k:'No pasar de largo frente a la soledad',o:[
     o('mejor','¡Aquí nos detenemos nosotros, don José! De nada sirve cantar «no hay posada» si pasamos de largo frente a un abuelo solo. ¿Cantamos el Tun Tun aquí en su porche y se viene con nosotros luego?','Fidelidad real al sentido de las Posadas: acoger al olvidado.'),
     o('bien','Qué lindo su pesebre. ¿Me deja sentarme cinco minutos a conversar con usted?','Tiempo gratuito vale más que prisa.'),
     o('peor','Es que la posada de hoy ya está programada en otra casa más grande y vamos retrasados.','Poner la logística por encima de las personas mata la misión.')]},
   {n:'Tengo las piernas débiles y casi no puedo caminar hasta la plaza...',k:'Adaptar la misión al débil',o:[
     o('mejor','Entonces la posada viene hoy a su porche: le traemos el Evangelio, las 10 Avemarías y aguinaldos hasta su silla.','La Iglesia en salida va adonde está quien no puede ir.')]},
   {n:'¿Canta el coro de Tun Tun conmigo aquí mismo?',k:'Alegría compartida',o:[
     o('mejor','¡Con toda el alma! «¡Entren santos peregrinos, reciban este rincón!»','Canto que abraza de verdad.')]}
  ],
  ok:'¡Hoy sí nació Jesús en mi casa! Que Dios los bendiga muchachos.',no:'Sigan adelante no más, no pierdan tiempo conmigo.',
  leccion:'Llevar la Posada al que está solo',cita:'«Tuve visita y me acompañaron» (cf. Mt 25,36)',
  txt:'En Adviento y Navidad, la verdadera Posada se detiene en las puertas donde nadie toca.'},

 {id:'coro_n',cap:2,nombre:'Andrés',rol:'Cuatrista joven con cuerda rota',emoji:'🎸',s:212,lado:-1,amb:'navidad',
  intro:'A un lado del camino con banderines, Andrés mira frustrado su cuatro con una cuerda rota.',
  reac:{mejor:'(Vuelve a tomar su cuatro con ánimo)',bien:'(Se ríe sacudiéndose el susto)',regular:'(Sigue buscando cuerdas en el estuche)',mal:'(Guarda el instrumento molesto)',peor:'(Se sienta lejos de todos)'},
  pasos:[
   {n:'¡Se rompió la cuerda justo antes del aguinaldo del Travolta de Petare! Todo salió mal y sin cuatro perfecto mejor ni salimos hoy.',k:'Alegría imperfecta que igual alaba',o:[
     o('mejor','¡La Posada no es un espectáculo de televisión, Andrés! Con tres cuerdas, palmas y voces alegres podemos cantar igual o más hermoso que nunca. ¿Quién dijo que Dios necesita perfección técnica?','La alegría cristiana no se rinde por fallas materiales.'),
     o('bien','Tranquilo, cantamos a capela y con maracas; lo que importa es la alegría del grupo.','Resiliencia positiva.'),
     o('peor','Tienes razón, qué descuidado no traer repuesto; así vamos a pasar pena.','Regañar por un accidente quita toda alegría.')]},
   {n:'Además siempre hay alguien criticando si cantamos muy duro o si hacemos bulla.',k:'Cantar con paz y respeto',o:[
     o('mejor','Cantamos con entusiasmo bonito sin irrespetar la oración: en la liturgia el corazón atento y fuera en el compartir toda la alegría venezolana.','Equilibrio entre recogimiento litúrgico y fiesta sana.')]},
   {n:'¿Listo para animar el aguinaldo con palmas?',k:'Celebración viva',o:[
     o('mejor','¡Más que listo! «¡El Travolta de Petare llegó con alegría!»','Alegría navideña venezolana.')]}
  ],
  ok:'¡A darle con palmas y voz! ¡Nos vemos en la capilla navideña!',no:'Mejor miro desde atrás hoy.',
  leccion:'Alegría por encima de imprevistos',cita:'«Alégrense siempre en el Señor» (Flp 4,4)',
  txt:'Cuando fallan los planes o equipos en la misión, la alegría fraterna y creativa siempre encuentra cómo anunciar.'},

 {id:'migrante_n',cap:2,nombre:'Valeria y Luisito',rol:'Madre joven con su bebé',emoji:'👶',s:258,lado:1,amb:'navidad',
  intro:'Bajo la luz cálida de los faroles, Valeria abriga a su bebé Luisito en una banca.',
  reac:{mejor:'(Sonríe emocionada arropando al niño)',bien:'(Mira agradecida al pequeño)',regular:'(Mece al bebé despacio)',mal:'(Se aparta cuidando al niño)',peor:'(Cubre al niño con desconfianza)'},
  pasos:[
   {n:'Todos decoran pesebres con figuritas bonitas de José, María y el Niño, pero cuando una madre joven pide ayuda real con pañales o leche, miran para otro lado.',k:'Ver al Niño Jesús en los bebés reales',o:[
     o('mejor','Qué cachetada tan necesaria nos acabas de dar, Valeria. Adorar al Niño de cerámica mientras ignoramos a Luisito sería pura hipocresía. ¿Qué talla usa el bebé? Hoy mismo movemos al grupo para ayudarte.','Convertir la devoción navideña en caridad tangible e inmediata.'),
     o('bien','Tienes toda la razón: Jesús hoy tiene el rostro de tu bebé. Cuenta conmigo y con mi familia.','Reconocimiento honesto y apoyo.'),
     o('peor','Es que cada quien debe planificar mejor antes de tener hijos; las ayudas están difíciles.','Juzgar a una madre necesitada frente al pesebre es lo opuesto al Evangelio.')]},
   {n:'También extraño mi tierra y mi familia en estas fechas...',k:'Familia extendida en Cristo',o:[
     o('mejor','Mientras estés lejos de los tuyos, JUMA y esta comunidad quieren ser casa para ti y para Luisito. ¡No están solos!','Iglesia como familia real.')]},
   {n:'Gracias por mirarnos con tanto respeto.',k:'Caridad que dignifica',o:[
     o('mejor','Gracias a ti por recordarnos el verdadero rostro de la Navidad.','Humildad agradecida.')]}
  ],
  ok:'Que el Niño Jesús bendiga cada paso tuyo y de todo JUMA Duaca.',no:'Gracias igual por saludar.',
  leccion:'El Pesebre vivo está en el prójimo',cita:'«Lo que hicieron con uno de estos pequeños, conmigo lo hicieron» (Mt 25,40)',
  txt:'No podemos adorar al Niño del pesebre mientras olvidamos a las madres y niños necesitados de carne y hueso.'},

 {id:'lucas_n',cap:3,nombre:'Samuel',rol:'Joven apático frente a la fe',emoji:'🎆',s:304,lado:-1,amb:'navidad',
  intro:'Frente a la plaza iluminada, Samuel mira los fuegos artificiales sin interés en la novena.',
  reac:{mejor:'(Te escucha curioso dejando el muro)',bien:'(Asiente un poco intrigado)',regular:'(Mira los cohetes de lejos)',mal:'(Se encoge indiferente)',peor:'(Se mete las manos en los bolsillos)'},
  pasos:[
   {n:'Yo respeto su cuento de Belén, pero hoy todo el mundo sigue igual de egoísta que hace dos mil años. ¿De qué sirvió que naciera Jesús?',k:'¿Cambió algo el nacimiento de Jesús?',o:[
     o('mejor','Es una pregunta potentísima, Samuel. Dios no borró nuestra libertad para convertirnos en robots: vino a mostrarnos cómo amar, y cada hospital, escuela, perdón y mano tendida de hoy nacen de ahí. El cambio empieza por quienes eligen amar de verdad.','Responder con altura histórica, realismo y desafío personal.'),
     o('bien','Muchos seguimos fallando, sí, pero millones también aman y sirven en silencio gracias a Él.','Respuesta sincera y equilibrada.'),
     o('peor','Sirvió para los que creen; los que dudan como tú se quedan afuera.','Respuesta arrogante que da mala fama a los cristianos.')]},
   {n:'¿Y si yo no siento nada místico al mirar un pesebre?',k:'Fe más allá de emociones',o:[
     o('mejor','No pasa nada por no sentir escalofríos: amar y hacer el bien cuenta más que sentir emoción. Empieza haciendo algo bueno hoy por alguien cercano y verás.','Desmontar el sentimentalismo navideño.')]},
   {n:'¿Me invitas a ver la capilla del cierre aunque solo vaya a acompañar?',k:'Invitación libre',o:[
     o('mejor','¡Por supuesto! En esta casa cabe el que cree fuerte y el que apenas está buscando.','Puertas siempre abiertas.')]}
  ],
  ok:'Sabes... quizá sí valga la pena ver qué hay detrás de tanta alegría en ustedes. ¡Vamos!',no:'Sigue tú a la capilla; yo me quedo mirando las luces.',
  leccion:'Dios respeta la libertad y actúa en el amor',cita:'«La luz brilla en las tinieblas» (Jn 1,5)',
  txt:'La Navidad no es magia automática: es Dios entrando en la historia humana para invitar nuestra libertad al amor.'},

 {id:'angelica_n',cap:3,nombre:'P. Antonio y Mónica',rol:'Cierre de la Posada Final',emoji:'🌟',s:352,lado:1,amb:'iglesia',
  intro:'Bajo la estrella gigante de la capilla navideña, la comunidad entera espera con velas encendidas.',
  reac:{mejor:'(Levantan las velas cantando alegres con todo el pueblo)',bien:'(Sonríen acogiéndote en la puerta)',regular:'(Hacen seña de esperar)',mal:'(Bajan la vela preocupados)',peor:'(Cierra el portón despacio)'},
  pasos:[
   {n:'¡Llegaste al último día de las Posadas en Duaca! Si alguien te pregunta hoy qué significa la Estrella de Belén para un joven de JUMA, ¿qué respondes?',k:'La estrella que señala hacia los demás',o:[
     o('mejor','Que la estrella nunca se queda brillando para sí misma: guía por caminos largos hacia un Dios humilde en un pesebre, y luego nos manda de regreso a ser luz para nuestra familia, escuela y pueblo.','Síntesis perfecta de Adviento y envío misionero.'),
     o('bien','Es la esperanza de que Jesús siempre abre camino en medio de la noche más oscura.','Mensaje luminoso y fiel.'),
     o('peor','Que ya terminamos diciembre y descansamos hasta el año que viene.','Apagar el envío justo cuando nace Cristo.')]},
   {n:'¿Qué le ofrecemos al Niño Jesús hoy como fruto de todo este camino?',k:'Regalo del corazón',o:[
     o('mejor','No cosas caras: le ofrecemos nuestros oídos para escuchar al solo, nuestras manos para servir sin queja y nuestro corazón para perdonar en casa.','Verdadero oro, incienso y mirra del misionero.')]},
   {n:'¡Feliz Navidad y bendecida misión! ¿Entramos juntos a la capilla?',k:'¡Adentro al encuentro!',o:[
     o('mejor','¡Entremos cantando con toda la familia JUMA! ¡Gloria a Dios en las alturas y paz en Duaca!','Cierre festivo inolvidable.')]}
  ],
  ok:'¡Entren santos peregrinos! ¡Feliz Navidad misionera en JUMA Duaca!',no:'Sigue el camino un momento más antes de entrar.',
  leccion:'Ser estrella para los demás',cita:'«Vimos su estrella en el oriente y hemos venido a adorarlo» (Mt 2,2)',
  txt:'La Navidad misionera convierte cada encuentro en un pesebre abierto donde Cristo nace a través de la caridad.'}
];

/* ================= APARIENCIAS 3D DE LOS 32 NUEVOS PERSONAJES ================= */
const LOOK_EXT={
  mateo_m:{shirt:[.42,.32,.22],pants:[.22,.24,.30],hair:[.15,.10,.07],cap:[.55,.22,.16],pack:1,staff:1,skin:[.82,.60,.45]},
  elena_m:{shirt:[.92,.95,.98],sleeve:[.92,.95,.98],skirt:[.18,.48,.62],hair:[.18,.11,.08],board:1,skin:[.88,.68,.54]},
  lucas_m:{shirt:[.82,.35,.18],pants:[.18,.22,.28],hair:[.12,.09,.07],pack:1,scarf:[.95,.82,.35],skin:[.85,.64,.49]},
  sofia_m:{shirt:[.94,.86,.52],skirt:[.26,.34,.55],hair:[.22,.13,.09],glasses:1,book:1,skin:[.84,.62,.48]},
  diego_m:{shirt:[.22,.28,.38],pants:[.16,.18,.22],hair:[.10,.08,.07],scarf:[.65,.22,.22],pack:1,skin:[.80,.58,.42]},
  clarita:{shirt:[.55,.32,.48],skirt:[.28,.20,.32],hair:[.84,.84,.82],scarf:[.94,.88,.76],staff:1,sc:.92,skin:[.82,.60,.46]},
  esteban_m:{shirt:[.45,.48,.34],pants:[.28,.24,.18],hair:[.32,.28,.25],beard:[.45,.42,.38],staff:1,skin:[.78,.56,.41]},
  paola_m:{shirt:[.95,.94,.90],skirt:[.16,.30,.58],hair:[.18,.11,.08],book:1,cross:1,skin:[.85,.63,.48]},

  omar:{shirt:[.88,.84,.72],pants:[.24,.34,.52],hair:[.75,.75,.72],beard:[.82,.82,.80],cap:[.18,.38,.68],staff:1,skin:[.74,.52,.37]},
  marisol:{shirt:[.94,.46,.32],skirt:[.18,.42,.66],apron:[.96,.94,.88],hair:[.12,.08,.06],scarf:[.98,.82,.28],skin:[.76,.54,.39]},
  axel:{shirt:[.22,.78,.82],pants:[.92,.58,.20],hair:[.25,.16,.10],skin:[.82,.60,.44]},
  noemi:{shirt:[.65,.38,.62],skirt:[.24,.28,.44],hair:[.15,.10,.08],scarf:[.88,.72,.68],pack:1,skin:[.79,.57,.42]},
  faro_hugo:{shirt:[.20,.32,.52],pants:[.18,.22,.28],hair:[.55,.55,.52],cap:[.92,.72,.22],board:1,skin:[.84,.62,.47]},
  carmen_c:{shirt:[.96,.78,.36],skirt:[.24,.42,.58],hair:[.18,.11,.08],hold:1,sc:.94,skin:[.82,.60,.46]},
  bryan:{shirt:[.88,.26,.24],pants:[.18,.20,.26],hair:[.10,.08,.07],cap:[.18,.18,.20],skin:[.75,.52,.37]},
  helena_p:{shirt:[.92,.94,.98],skirt:[.18,.24,.45],hair:[.18,.12,.09],scarf:[.92,.94,.98],cross:1,book:1,sc:.94,skin:[.86,.66,.52]},

  chamo_t:{shirt:[.28,.64,.88],pants:[.22,.25,.32],hair:[.15,.10,.08],pack:1,sc:.91,skin:[.82,.60,.45]},
  valen_c:{shirt:[.92,.44,.52],pants:[.20,.26,.40],hair:[.16,.10,.07],board:1,glasses:1,skin:[.86,.64,.49]},
  tomas_c:{shirt:[.35,.55,.38],pants:[.20,.22,.26],hair:[.18,.12,.08],cap:[.20,.36,.68],sc:.93,skin:[.81,.59,.44]},
  sofia_c:{shirt:[.82,.42,.68],skirt:[.25,.28,.44],hair:[.22,.14,.10],scarf:[.95,.75,.85],skin:[.85,.63,.49]},
  mateo_c:{shirt:[.94,.62,.20],pants:[.18,.22,.30],hair:[.12,.09,.07],cap:[.85,.25,.22],skin:[.77,.55,.40]},
  lucia_c:{shirt:[.94,.92,.88],skirt:[.42,.26,.55],hair:[.20,.12,.08],glasses:1,book:1,skin:[.86,.65,.50]},
  alex_c:{shirt:[.22,.46,.76],pants:[.20,.24,.30],hair:[.14,.09,.07],cross:1,pack:1,skin:[.82,.60,.46]},
  padre_c:{shirt:[.98,.82,.35],pants:[.18,.30,.58],hair:[.16,.10,.07],cross:1,scarf:[.98,.82,.35],skin:[.80,.58,.43]},

  doña_marta_n:{shirt:[.78,.20,.22],skirt:[.20,.42,.26],hair:[.25,.15,.10],scarf:[.96,.82,.32],pack:1,skin:[.80,.58,.44]},
  pedro_n:{shirt:[.28,.34,.48],pants:[.16,.18,.24],hair:[.12,.08,.06],scarf:[.72,.20,.22],skin:[.84,.62,.47]},
  elena_n:{shirt:[.92,.84,.62],skirt:[.58,.18,.22],hair:[.16,.10,.08],scarf:[.96,.94,.90],skin:[.85,.64,.49]},
  jose_n:{shirt:[.90,.88,.82],pants:[.32,.26,.20],hair:[.86,.86,.84],beard:[.88,.88,.86],staff:1,sc:.94,skin:[.81,.60,.45]},
  coro_n:{shirt:[.18,.48,.30],pants:[.20,.24,.32],hair:[.14,.09,.07],cap:[.88,.22,.24],hold:1,skin:[.78,.56,.41]},
  migrante_n:{shirt:[.86,.32,.36],skirt:[.24,.32,.52],hair:[.14,.09,.07],scarf:[.98,.84,.42],hold:1,skin:[.80,.58,.43]},
  lucas_n:{shirt:[.22,.24,.28],pants:[.16,.18,.22],hair:[.12,.08,.06],cap:[.28,.55,.88],skin:[.83,.61,.46]},
  angelica_n:{shirt:[.96,.94,.90],skirt:[.16,.32,.62],hair:[.22,.14,.10],cross:1,book:1,scarf:[.98,.82,.34],skin:[.82,.60,.45]}
};

window.CAMINO_EXT={
  RUTAS_EXTRA:[
    {n:'La montaña y el páramo',ic:'⛰️',amb:'Cumbres, neblina, dispensario y capilla',caps:CAPS_MONTE,enc:ENC_MONTE},
    {n:'La costa y puerto',ic:'⛵',amb:'Playa, muelle, faro y barcas',caps:CAPS_COSTA,enc:ENC_COSTA},
    {n:'Campamento juvenil',ic:'🔥',amb:'Pinar, carpas, fogatas y desafíos JUMA',caps:CAPS_CAMP,enc:ENC_CAMP},
    {n:'Duaca en Navidad',ic:'⭐',amb:'Posadas, luces, perdón y pesebre vivo',caps:CAPS_NAVIDAD,enc:ENC_NAVIDAD}
  ],
  AMB_EXTRA:[
    {pasto:[[.18,.38,.24],[.34,.52,.32],[.25,.45,.28]],camino:[.48,.43,.37],relieve:1.55,arboles:540,palmas:0,pastoN:7600,flores:900,clima:'nieve'},
    {pasto:[[.76,.68,.46],[.86,.78,.54],[.36,.58,.24]],camino:[.82,.74,.52],relieve:.55,arboles:320,palmas:.75,pastoN:4200,flores:800,clima:'brisa'},
    {pasto:[[.20,.44,.18],[.36,.58,.25],[.27,.50,.21]],camino:[.56,.42,.28],relieve:.95,arboles:660,palmas:0,pastoN:8800,flores:1200,clima:'luciernagas'},
    {pasto:[[.22,.42,.20],[.34,.54,.26],[.28,.48,.22]],camino:[.52,.44,.38],relieve:.85,arboles:440,palmas:.1,pastoN:6800,flores:1400,clima:'nieve'}
  ],
  LOOK_EXT
};
})();
