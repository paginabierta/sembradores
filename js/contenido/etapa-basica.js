/* Escuela de Jesús · Etapa básica: itinerario de fe (paso 2 del camino)
   Temario oficial de la Delegación Diocesana de Ministerios Laicales (Diócesis de Socorro y San Gil).
   Texto de apoyo de la etapa: Conferencia Episcopal de Colombia, «Muéstranos al Padre II. En camino con el Maestro» (2018).
   Los textos de cada sesión son nuevos y siguen el orden y los temas del temario diocesano. */
(function () {
  const L = (titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion) =>
    ({ titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion });

  SEM.escuelas.push({
    id: 'fe',
    nombre: 'Etapa básica: Itinerario de fe',
    grupo: 'Escuela de Jesús',
    paso: 2,
    color: 'trigo',
    participante: 'Catecúmeno',
    duracion: '18 meses · seis bloques',
    objetivo: 'Que crezcas de forma armónica en todas las dimensiones de la vida cristiana (la Palabra, la liturgia, la moral y la oración) hasta que tu fe y tu vida formen una sola cosa.',
    texto: 'Seis bloques para crecer como hijo de Dios, discípulo y apóstol. Cada bloque termina con una entrega.',
    descripcion: 'Segunda etapa de la Escuela Parroquial de Formación en Discipulado Misionero. Sigue la misma forma de la etapa inicial (una sesión por semana, el cuaderno y el encuentro mensual) y la profundiza en seis bloques. Al terminar cada bloque, la comunidad celebra una entrega: los Mandamientos, la Biblia, las Bienaventuranzas, el Rosario misionero, la Oración y el Credo.',
    para: 'quienes terminaron la etapa inicial',
    requisito: 'Haber celebrado la entrega del signo de la Cruz y tener el deseo sincero de ser discípulo misionero.',
    fuentes: [
      'Delegación de Ministerios Laicales, Escuela Parroquial de Formación en Discipulado Misionero (Diócesis de Socorro y San Gil)',
      'Conferencia Episcopal de Colombia, Muéstranos al Padre II. En camino con el Maestro (2018), texto de apoyo de la etapa',
      'Catecismo de la Iglesia Católica'
    ],
    acreditacion: {
      texto: 'Al terminar la etapa escribe un resumen de mínimo dos páginas sobre la experiencia que viviste y lo que recibiste en ella. Tu párroco y el subcomité de formación lo leen y lo presentan a la Delegación de Ministerios Laicales.',
      preguntas: [
        '¿Qué significa hoy para mí ser hijo de Dios y vivir en su Alianza?',
        '¿Qué lugar ocupa la Palabra de Dios en mi vida diaria?',
        '¿En qué se nota que soy discípulo de Jesús en mi familia y en mi vereda?',
        '¿Cómo he cambiado en mi oración y en mi conciencia durante esta etapa?',
        '¿Qué servicio siento que Dios me pide en la Iglesia?'
      ]
    },
    modulos: [
      {
        titulo: 'Bloque 1: Soy hijo de Dios',
        descripcion: 'Introducción y 12 sesiones sobre las alianzas de Dios con su pueblo, hasta la Nueva y Eterna Alianza en la Pascua de Jesús.',
        rito: 'Entrega de los Mandamientos',
        lecciones: [
          L('Introducción: hijos fieles a la Alianza', 'Jr 31, 31-34',
            'Al terminar la etapa inicial recibiste el signo de la Cruz. Ahora empieza un camino más largo, como cuando la mata de café ya prendió y hay que cuidarla para que cargue.',
            'Dios anuncia por medio de Jeremías que hará una alianza nueva con su pueblo: escribirá su ley en el corazón, será su Dios y ellos serán su pueblo, y todos lo conocerán, desde el más pequeño hasta el más grande.',
            [
              'La etapa básica dura unos dieciocho meses y tiene seis bloques. En ella ya no eres aspirante: eres catecúmeno, alguien que se forma para vivir a fondo su Bautismo.',
              'El primer bloque recorre la historia de las alianzas: Dios que una y otra vez busca a su pueblo y se compromete con él, hasta la alianza definitiva en Jesús. Al final celebrarás la entrega de los Mandamientos.',
              'El método es el mismo de la etapa inicial: una sesión por semana, el compromiso escrito en tu cuaderno y el encuentro mensual con tu grupo. Lo nuevo es que cada bloque termina con una celebración en la comunidad.'
            ],
            'Abre una sección nueva en tu cuaderno con el título «Etapa básica». Escribe qué fue lo más importante que viviste en la etapa inicial y qué esperas de esta.',
            '¿Qué cambió en ti durante la etapa inicial?',
            'Señor, que escribes tu ley en nuestro corazón, acompáñame en este nuevo camino y hazme fiel a tu Alianza. Amén.'),

          L('Sesión 1: Guardar todas las cosas en el corazón', 'Lc 2, 15-19. 51',
            'Las abuelas guardan en una caja las cartas, las fotos y los recuerdos importantes. No los botan: de vez en cuando los sacan y los vuelven a mirar.',
            'Los pastores llegan a Belén, encuentran al niño con María y José, y cuentan lo que los ángeles les dijeron. Todos se admiran, pero María conserva todas estas cosas y las medita en su corazón. Años después, en Nazaret, el evangelio repite que su madre guardaba todo en su corazón.',
            [
              'María es modelo del discípulo: no entiende todo de una vez, pero guarda y medita lo que Dios hace en su vida. Así aprende a reconocer su paso.',
              'Ser hijo de Dios empieza por la memoria agradecida: recordar lo que Dios ha hecho en nuestra historia personal, familiar y comunitaria.',
              'En este bloque vamos a recorrer la historia de la salvación. No como una clase de historia, sino como María: guardando en el corazón cómo Dios ha sido fiel.'
            ],
            'Dibuja en tu cuaderno una línea de tu vida con los momentos en que sentiste más cerca a Dios (bautismo, primera comunión, una enfermedad superada, un nacimiento). Agradécele cada uno.',
            '¿Qué momentos de nuestra historia como vereda o parroquia deberíamos guardar en el corazón?',
            'Virgen María, enséñame a guardar en mi corazón las obras de Dios y a meditarlas en silencio, como tú. Amén.'),

          L('Sesión 2: Soy hijo de Dios: la Alianza', '1 Jn 3, 1-2; Ex 6, 7',
            'Un apretón de manos entre campesinos vale más que un papel: es la palabra empeñada. Eso es una alianza.',
            'San Juan se admira del amor que nos tiene el Padre al llamarnos hijos de Dios, y dice que de verdad lo somos. En el Éxodo, Dios promete a su pueblo: «Los tomaré como pueblo mío y seré su Dios».',
            [
              'Una alianza es un pacto de amor y fidelidad. En la Biblia, Dios toma siempre la iniciativa: Él se compromete con su pueblo aunque el pueblo le falle.',
              'Toda la Biblia puede leerse como la historia de una alianza que Dios ofrece una y otra vez: con Noé, con Abraham, con Moisés y, de forma definitiva, en Jesús.',
              'Por el Bautismo entramos en esa alianza como hijos. No somos empleados de Dios ni extraños: somos de la familia. Eso nos da dignidad y también responsabilidad.'
            ],
            'Busca tu partida de Bautismo o pregúntale a tu familia la fecha en que te bautizaron. Escríbela en tu cuaderno y agradece ese día como el comienzo de tu alianza con Dios.',
            '¿Qué cambia en la vida de una persona cuando se sabe hija de Dios?',
            'Padre, gracias porque me llamas hijo y lo soy de verdad. Hazme fiel a la alianza que hiciste conmigo en el Bautismo. Amén.'),

          L('Sesión 3: La Alianza con Noé', 'Gn 9, 8-17',
            'Después de un aguacero fuerte, cuando sale el sol y aparece el arco iris, los niños lo señalan felices. Algo en nosotros sabe que es un signo de paz.',
            'Después del diluvio, Dios hace una alianza con Noé, con sus descendientes y con todo ser viviente: nunca más destruirá la tierra con un diluvio. Como señal pone su arco en las nubes, para recordar su alianza.',
            [
              'La historia de Noé muestra que el pecado tiene consecuencias graves, pero que la última palabra la tiene la misericordia de Dios. Él vuelve a empezar con la humanidad.',
              'Es una alianza con toda la creación: con las personas, los animales y la tierra. Dios se compromete con la vida.',
              'Para nosotros, gente del campo, esta alianza dice mucho: la tierra, el agua y los animales son parte del pacto de Dios. Cuidar la creación es ser fiel a esa alianza.'
            ],
            'Haz esta semana un gesto de cuidado de la creación en tu finca o tu casa: no quemar, recoger basuras, proteger un nacimiento de agua o sembrar un árbol. Anota en tu cuaderno qué hiciste.',
            '¿Cómo estamos cuidando, o dañando, la creación en nuestra vereda?',
            'Dios de la vida, gracias por tu fidelidad con toda la creación. Enséñame a cuidar la tierra y el agua como regalo tuyo. Amén.'),

          L('Sesión 4: La Alianza con Abraham', 'Gn 12, 1-4; Gn 15, 5-6',
            'Algunos de nuestros abuelos dejaron su tierra para buscar una mejor vida en otra vereda o en otro municipio. Salir de lo conocido siempre cuesta.',
            'Dios le pide a Abrán que deje su tierra y la casa de su padre para ir a la tierra que le mostrará, y le promete hacer de él un gran pueblo y bendecir en él a todas las familias de la tierra. Abrán sale. Más tarde, Dios lo saca afuera y le dice que cuente las estrellas: así será su descendencia. Abrán cree, y Dios se lo toma en cuenta como justicia.',
            [
              'Abraham es llamado «padre de la fe» porque se fio de Dios sin tener todo claro. Salió sin saber a dónde iba, confiando solo en la palabra de Dios.',
              'La alianza con Abraham es una promesa de tierra, de descendencia y de bendición para todos los pueblos. Dios la cumple a su tiempo, incluso cuando parece imposible.',
              'Nuestra fe se parece a la de Abraham: también se nos pide salir de nuestras comodidades y confiar en Dios cuando no vemos claro el camino.'
            ],
            'Escribe en tu cuaderno de qué cosa concreta te está pidiendo Dios que «salgas» (un miedo, un resentimiento, una comodidad). Da un paso esta semana.',
            '¿Qué nos enseña Abraham para los momentos de incertidumbre en la familia o en el campo?',
            'Dios de Abraham, dame una fe que se ponga en camino aunque no vea todo claro. Que mi vida sea bendición para otros. Amén.'),

          L('Sesión 5: La Alianza con Moisés', 'Ex 3, 7-10; Ex 19, 3-8',
            '¿Has visto a alguien que sufre una injusticia y nadie lo escucha? Dios sí escucha el clamor de los que sufren.',
            'Desde la zarza ardiente, Dios le dice a Moisés que ha visto la opresión de su pueblo en Egipto, ha oído sus gritos y conoce sus sufrimientos, y que lo envía a liberarlo. Ya en el desierto, en el Sinaí, Dios propone a Israel una alianza: si escuchan su voz, serán su pueblo preferido, un reino de sacerdotes y una nación santa. El pueblo responde: «Haremos todo lo que el Señor ha dicho».',
            [
              'Dios primero libera y después hace alianza. No pone condiciones para salvar: salva, y luego invita a vivir como pueblo libre.',
              'La alianza del Sinaí convierte a un grupo de esclavos en un pueblo con dignidad, con una ley y con una misión: ser signo de Dios ante las naciones.',
              'Moisés nos recuerda que Dios elige personas sencillas, con miedos y limitaciones, para liberar a su pueblo. Él no se sentía capaz, pero Dios le prometió: «Yo estaré contigo».'
            ],
            'Identifica una situación de opresión o sufrimiento cerca de ti (un anciano solo, un trabajador mal pagado, una familia en crisis). Haz algo concreto para aliviarla y escríbelo en tu cuaderno.',
            '¿Cuáles son hoy los «Egipto» de los que Dios quiere liberar a nuestras familias?',
            'Señor, que escuchas el clamor de tu pueblo, hazme instrumento de tu liberación como Moisés. Amén.'),

          L('Sesión 6: Los Mandamientos', 'Ex 20, 1-17; Mt 22, 36-40',
            'Las cercas de una finca no son para encerrar, sino para proteger el cultivo y los animales. Sin ellas, el ganado se pierde y la siembra se daña.',
            'Dios se presenta como el que sacó a su pueblo de la esclavitud y le da diez palabras: no tener otros dioses, no tomar su nombre en vano, santificar el día del Señor, honrar a padre y madre, no matar, no cometer adulterio, no robar, no dar falso testimonio, no codiciar la mujer del prójimo ni sus bienes. Jesús resume todo en amar a Dios con todo el corazón y al prójimo como a uno mismo.',
            [
              'Los Mandamientos no son una lista de prohibiciones para quitarnos la alegría. Son las condiciones para vivir libres después de salir de la esclavitud: el camino de la alianza.',
              'Los tres primeros miran a Dios; los otros siete, al prójimo. No se puede amar a Dios y despreciar al hermano, ni servir al hermano olvidando a Dios.',
              'Jesús no vino a abolir los Mandamientos sino a llevarlos a plenitud: no basta con no matar, hay que reconciliarse; no basta con no robar, hay que compartir.'
            ],
            'Aprende de memoria los diez Mandamientos y enséñaselos a un niño de tu familia. Revisa en tu cuaderno cuál te cuesta más vivir y por qué.',
            '¿Qué mandamiento es el más olvidado hoy en nuestras familias y veredas?',
            'Señor, gracias por el camino de tus Mandamientos. Dame un corazón libre para amarte sobre todas las cosas y al prójimo como a mí mismo. Amén.'),

          L('Sesión 7: La Nueva y Eterna Alianza', 'Hb 8, 6-13; Lc 22, 20',
            'Las promesas humanas se rompen; las de Dios no. Pero el pueblo una y otra vez le falló. ¿Cómo se arregla una alianza que el hombre siempre rompe?',
            'La carta a los Hebreos explica que Jesús es mediador de una alianza mejor, fundada en promesas mejores, porque la primera no logró su fin por la infidelidad del pueblo. En la última cena, Jesús toma el cáliz y dice: «Esta copa es la nueva alianza en mi sangre, que se derrama por ustedes».',
            [
              'Las alianzas del Antiguo Testamento preparaban algo más grande. En Jesús, Dios mismo se hace hombre para sellar la alianza desde los dos lados: Dios fiel y hombre fiel.',
              'Es «nueva» porque ya no está escrita en piedra sino en el corazón, por el Espíritu. Es «eterna» porque no se romperá: está sellada con la sangre de Cristo.',
              'Cada vez que celebramos la Eucaristía, escuchamos las palabras de la nueva alianza. La misa no es una costumbre: es renovar el pacto de amor de Dios con nosotros.'
            ],
            'En la próxima misa, pon especial atención a las palabras de la consagración: «la sangre de la alianza nueva y eterna». Escribe en tu cuaderno lo que sentiste.',
            '¿Por qué decimos que en la misa se renueva la alianza?',
            'Señor Jesús, mediador de la alianza nueva y eterna, gracias por tu sangre derramada por mí. Hazme fiel a tu amor. Amén.'),

          L('Sesión 8: Los sacramentos de la iniciación cristiana', 'Mt 28, 19; Hch 8, 14-17; Jn 6, 53-58',
            'Una planta necesita nacer, fortalecerse y alimentarse. Así también la vida de Dios en nosotros.',
            'Jesús envía a los apóstoles a bautizar en el nombre del Padre, del Hijo y del Espíritu Santo. Los Hechos cuentan que Pedro y Juan imponen las manos a los bautizados de Samaría y estos reciben el Espíritu Santo. Jesús enseña que quien come su carne y bebe su sangre tiene vida eterna.',
            [
              'Bautismo, Confirmación y Eucaristía son los tres sacramentos de la iniciación cristiana: por ellos entramos plenamente en la nueva alianza.',
              'En el Bautismo nacemos como hijos de Dios y miembros de la Iglesia; en la Confirmación somos fortalecidos por el Espíritu para ser testigos; en la Eucaristía nos alimentamos del Cuerpo y la Sangre de Cristo.',
              'Muchos adultos recibieron estos sacramentos de niños, sin entenderlos. Esta etapa es una oportunidad para redescubrirlos y vivirlos de forma consciente. Si te falta alguno, habla con tu párroco.'
            ],
            'Revisa si has recibido los tres sacramentos de iniciación. Si te falta alguno, coméntalo con tu párroco o en el encuentro. Si los tienes todos, comulga esta semana con especial gratitud.',
            '¿Por qué muchos bautizados no viven su fe? ¿Qué podemos hacer como comunidad?',
            'Señor, gracias por el Bautismo que me hizo tu hijo, por el Espíritu que me fortalece y por la Eucaristía que me alimenta. Amén.'),

          L('Sesión 9: La Pascua de Jesús: la Cena del Señor', 'Lc 22, 14-20; Jn 13, 1-15',
            'En las familias campesinas, la mesa es el lugar del encuentro. Ahí se comparte lo que hay y se arreglan las cosas.',
            'Jesús celebra la Pascua con sus discípulos, toma el pan, da gracias, lo parte y se lo da diciendo que es su cuerpo entregado; hace lo mismo con el cáliz, la nueva alianza en su sangre, y les pide hacerlo en memoria suya. En el evangelio de Juan, Jesús se levanta de la mesa y lava los pies a sus discípulos, y les pide hacer lo mismo unos con otros.',
            [
              'En la última cena, Jesús anticipa su entrega en la cruz y la deja como sacramento: la Eucaristía. Es el corazón de la nueva alianza.',
              'El evangelio de Juan, en vez de contar la institución de la Eucaristía, cuenta el lavatorio de los pies. Así enseña que comulgar y servir van unidos.',
              'Celebrar la Eucaristía nos compromete a ser pan partido para los demás: a servir en lo humilde, sin buscar el primer puesto.'
            ],
            'Haz esta semana un servicio humilde en tu casa o comunidad, de esos que nadie quiere hacer. Escribe en tu cuaderno cómo lo viviste.',
            '¿Cómo se nota en la vida de la comunidad que celebramos la Eucaristía?',
            'Señor Jesús, que te entregaste como pan y lavaste los pies de tus discípulos, hazme servidor humilde de mis hermanos. Amén.'),

          L('Sesión 10: La Pascua de Jesús: la Pasión', 'Lc 23, 33-46; Is 53, 3-5',
            '¿Has acompañado a alguien en una enfermedad dura o en su agonía? En el dolor se descubre quién ama de verdad.',
            'Crucifican a Jesús entre dos malhechores. Él pide al Padre que perdone a quienes lo crucifican porque no saben lo que hacen, promete el paraíso al ladrón arrepentido y, dando un fuerte grito, entrega su espíritu en manos del Padre. Isaías había anunciado al siervo despreciado que cargaría nuestros dolores y por cuyas heridas seríamos sanados.',
            [
              'En la cruz se sella la nueva alianza: Jesús da la vida por amor, en obediencia al Padre y en solidaridad con los pecadores.',
              'Desde la cruz, Jesús perdona, salva y confía. No responde al mal con el mal: lo vence con el amor.',
              'La Pasión de Jesús da sentido a nuestros sufrimientos. No porque Dios quiera que suframos, sino porque Él está con nosotros en el dolor y lo transforma en camino de vida.'
            ],
            'Reza el Viacrucis esta semana, solo o en familia. Escribe en tu cuaderno a quién necesitas perdonar, como Jesús en la cruz.',
            '¿Qué cruces carga hoy la gente de nuestra vereda y cómo podemos ayudar a llevarlas?',
            'Señor Jesús crucificado, gracias por tu amor hasta el extremo. Enséñame a perdonar y a unir mis dolores a los tuyos. Amén.'),

          L('Sesión 11: La Pascua de Jesús: la Glorificación', 'Lc 24, 1-8; Hb 4, 14-16; Ap 19, 16',
            'Después del verano largo, cuando todo parece muerto, llegan las primeras lluvias y la tierra reverdece. La vida vuelve.',
            'Las mujeres van al sepulcro el primer día de la semana y lo encuentran vacío. Dos hombres con vestidos resplandecientes les preguntan por qué buscan entre los muertos al que vive. La carta a los Hebreos presenta a Jesús como sumo sacerdote que atravesó los cielos y puede compadecerse de nuestras debilidades. El Apocalipsis lo llama Rey de reyes y Señor de señores.',
            [
              'La Pascua no termina en la cruz. El Padre resucita a Jesús y lo glorifica: la muerte no tiene la última palabra. Por eso los cristianos vivimos con esperanza.',
              'Con su resurrección y ascensión, Jesús es reconocido como Señor de todo, Rey de reyes y Sumo Sacerdote eterno que intercede siempre por nosotros ante el Padre.',
              'Su señorío no es como el de los poderosos de este mundo: es el reinado del amor que sirve y da la vida. A ese Rey servimos.'
            ],
            'Este domingo vive la misa como una fiesta de resurrección. Escribe en tu cuaderno una situación de tu vida que parece muerta y que pones en manos de Jesús resucitado.',
            '¿Cómo se nota en nuestra vida que creemos en la resurrección?',
            'Jesús resucitado, Rey de reyes y Sumo Sacerdote eterno, reina en mi vida y llénala de tu esperanza. Amén.'),

          L('Sesión 12: Por Jesús, con Jesús y en Jesús, soy hijo de Dios', 'Rm 8, 14-17; Ga 4, 4-7',
            'En la misa, antes del Padre nuestro, el sacerdote levanta el pan y el vino y dice: «Por Cristo, con Él y en Él…». Y todos respondemos «Amén». ¿Qué decimos con ese amén?',
            'San Pablo enseña que los que se dejan guiar por el Espíritu son hijos de Dios, que no recibimos un espíritu de esclavos sino de hijos, y que si somos hijos también somos herederos con Cristo. A los gálatas les recuerda que Dios envió a su Hijo para que recibiéramos la condición de hijos, y ya no somos esclavos.',
            [
              'Este bloque empezó diciendo que somos hijos de Dios y termina en lo mismo, pero con más hondura: somos hijos en el Hijo. Todo lo que tenemos de Dios nos llega por Jesús, con Jesús y en Jesús.',
              'Hemos recorrido las alianzas de Noé, Abraham y Moisés, hasta la nueva y eterna alianza en la Pascua de Cristo. Siempre es Dios quien busca y quien es fiel.',
              'Al terminar el bloque, la comunidad te entrega los Mandamientos. No como una carga, sino como el camino de vida de los hijos que viven en la alianza.'
            ],
            'Escribe en tu cuaderno qué fue lo más importante de este bloque y cómo quieres vivir los Mandamientos. Prepárate con tu grupo para la celebración de la entrega.',
            '¿Qué significa para nosotros recibir los Mandamientos como hijos y no como esclavos?',
            'Padre, por Cristo, con Él y en Él quiero vivir como hijo tuyo. Que tu Espíritu me guíe por el camino de tus Mandamientos. Amén.')
        ]
      },
      {
        titulo: 'Bloque 2: La Sagrada Escritura',
        descripcion: 'Un hijo de Dios no habla por su cuenta: escucha la Palabra. Este bloque enseña a conocer, leer e interpretar la Biblia en la Iglesia.',
        rito: 'Entrega de la Biblia',
        lecciones: [],
        pendientes: ['Introducción', 'Sesión 1: La Sagrada Escritura', 'Sesión 2: Cristo, Palabra única de la Sagrada Escritura', 'Sesión 3: Inspiración y verdad de la Sagrada Escritura', 'Sesión 4: El Espíritu Santo, intérprete de la Escritura', 'Sesión 5: El canon de las Escrituras', 'Sesión 6: Las Sagradas Escrituras en la vida de la Iglesia', 'Sesión 7: Dios me habla', 'Sesión 8: Yo lo escucho']
      },
      {
        titulo: 'Bloque 3: Soy discípulo de Jesús',
        descripcion: 'El discípulo escucha la Palabra y la pone en práctica: el seguimiento, las parábolas del Reino y la Iglesia.',
        rito: 'Entrega de las Bienaventuranzas',
        lecciones: [],
        pendientes: ['Introducción', 'Sesión 1: Condiciones para seguir a Jesús', 'Sesión 2: Parábola del Buen Pastor', 'Sesión 3: Vivir las Bienaventuranzas', 'Sesión 4: Parábola del Buen Samaritano', 'Sesión 5: Parábola de la Vid Verdadera', 'Sesión 6: Soy Iglesia, el cuerpo místico de Cristo', 'Sesión 7: Iglesia al servicio del Reino', 'Sesión 8: Parábolas del Reino', 'Sesión 9: La perla preciosa', 'Sesión 10: La semilla de mostaza', 'Sesión 11: La levadura']
      },
      {
        titulo: 'Bloque 4: Soy apóstol de Cristo',
        descripcion: 'El discípulo es enviado. El temario de este bloque lo prepara la Delegación de Ministerios Laicales.',
        rito: 'Entrega del Rosario misionero',
        lecciones: [],
        pendientes: []
      },
      {
        titulo: 'Bloque 5: La oración cotidiana y la conciencia moral',
        descripcion: 'Orar cada día y formar la conciencia para decidir como hijos de Dios. Las dos primeras sesiones ya están disponibles; las demás las prepara la Delegación.',
        rito: 'Entrega de la Oración (el Padre nuestro)',
        lecciones: [
          {
            "titulo": "Oramos: el Padre nuestro",
            "cita": "Mt 6, 5-13",
            "ambientacion": "Piensa en cómo hablas con alguien de confianza: sin palabras rebuscadas, con sinceridad. Así quiere Jesús que hablemos con el Padre.",
            "palabra": "Jesús enseña a no orar para que nos vean ni con palabrería, sino en lo secreto, porque el Padre sabe lo que necesitamos. Y nos enseña a decir: Padre nuestro, santificado sea tu nombre, venga tu Reino, hágase tu voluntad, danos el pan de cada día, perdona nuestras ofensas como perdonamos, no nos dejes caer en la tentación y líbranos del mal.",
            "contenido": [
              "Orar es hablar con Dios y, sobre todo, escucharlo. No hace falta saber mucho: basta con ser sinceros. Hay muchas formas de orar: bendecir, pedir, interceder, dar gracias, alabar.",
              "El Padre nuestro es la oración que Jesús mismo nos enseñó. Tiene siete peticiones: las tres primeras miran a Dios (su nombre, su Reino, su voluntad); las cuatro siguientes miran nuestras necesidades (el pan, el perdón, la tentación, el mal).",
              "La oración de la familia, el rosario en la casa, la bendición de los alimentos: esas costumbres de nuestros abuelos son tesoros que vale la pena recuperar."
            ],
            "practica": "Separa diez minutos diarios para orar a la misma hora. Reza un Padre nuestro muy despacio, deteniéndote en cada petición. Si vives con tu familia, propón una oración juntos antes de comer.",
            "pregunta": "¿Cómo podemos ayudar a las familias de la vereda a orar juntas?",
            "oracion": "Padre nuestro, que estás en el cielo y también aquí, en mi casa y en mi trabajo: enséñame a orar como tu Hijo me enseñó. Amén."
          },
          {
            "titulo": "Vivimos: amar a Dios y al prójimo",
            "cita": "Mt 22, 34-40; Mt 5, 1-12",
            "ambientacion": "Recuerda a una persona buena de tu vereda, de esas que todos respetan. ¿Qué hace que sea así?",
            "palabra": "Un maestro de la Ley pregunta a Jesús cuál es el mandamiento principal. Jesús responde: amar a Dios con todo el corazón, el alma y la mente, y amar al prójimo como a uno mismo. De estos dos dependen toda la Ley y los profetas. En el monte, Jesús llama dichosos a los pobres de espíritu, a los mansos, a los que lloran, a los misericordiosos, a los que trabajan por la paz.",
            "contenido": [
              "La vida cristiana no es una lista de prohibiciones. Es una respuesta de amor al amor de Dios. Los diez mandamientos nos señalan el camino; las bienaventuranzas nos muestran el corazón de Jesús.",
              "Amar a Dios y amar al prójimo van juntos. No se puede decir que se ama a Dios y odiar al vecino por un lindero, o desentenderse del enfermo de la vereda.",
              "Fallamos muchas veces, pero contamos con la gracia de Dios y con el sacramento de la Reconciliación para levantarnos y seguir."
            ],
            "practica": "Escoge una bienaventuranza y vívela esta semana con una acción concreta: visitar a un enfermo, hacer las paces con alguien, compartir de lo poco que tienes.",
            "pregunta": "¿Qué bienaventuranza es más difícil de vivir en nuestro campo hoy? ¿Por qué?",
            "oracion": "Señor, dame un corazón como el tuyo: manso, misericordioso y limpio. Que mi fe se vea en mis obras. Amén."
          }
        ]
      },
      {
        titulo: 'Bloque 6: ¿En qué creo?',
        descripcion: 'La fe de la Iglesia que profesamos en el Credo y celebramos en los sacramentos. Las dos primeras sesiones ya están disponibles; las demás las prepara la Delegación.',
        rito: 'Entrega del Símbolo (el Credo)',
        lecciones: [
          {
            "titulo": "Creemos: el Credo",
            "cita": "Mt 16, 13-16",
            "ambientacion": "Si alguien te preguntara hoy en la tienda de la vereda «¿y usted por qué cree en Dios?», ¿qué le responderías?",
            "palabra": "Jesús pregunta a sus discípulos qué dice la gente sobre él y luego les pregunta directamente: «Y ustedes, ¿quién dicen que soy yo?». Pedro responde que Él es el Mesías, el Hijo de Dios vivo.",
            "contenido": [
              "El Credo es el resumen de nuestra fe. Lo rezamos cada domingo, pero a veces sin pensar lo que decimos. Tiene tres partes: creemos en Dios Padre creador, en Jesucristo su Hijo, que murió y resucitó, y en el Espíritu Santo, que da vida a la Iglesia.",
              "Creer no es solo saber cosas sobre Dios. Es confiar en Él, como se confía en la palabra de un buen amigo. Por eso decimos «creo en», no solo «creo que».",
              "La fe es personal, pero no individual. Decimos «creo» y también «creemos»: recibimos la fe de la Iglesia, que la ha guardado desde los apóstoles."
            ],
            "practica": "Reza el Credo cada día de esta semana, una frase por vez, deteniéndote en la que más te toque. Anota qué frase te cuesta más entender.",
            "pregunta": "¿Qué frase del Credo te cuesta más explicar a otros? Tráela al encuentro.",
            "oracion": "Señor, creo; pero aumenta mi fe. Que no solo te conozca, sino que confíe en ti con todo el corazón. Amén."
          },
          {
            "titulo": "Celebramos: los sacramentos",
            "cita": "Lc 22, 19-20",
            "ambientacion": "Piensa en un abrazo, una bendición de la mamá al salir de la casa, un plato compartido. Hay gestos sencillos que dicen más que muchas palabras.",
            "palabra": "En la última cena, Jesús toma el pan, da gracias, lo parte y lo da a sus discípulos diciendo que es su cuerpo entregado, y les pide que lo hagan en memoria suya. Lo mismo hace con el cáliz, la nueva alianza en su sangre.",
            "contenido": [
              "Los sacramentos son signos que Jesús nos dejó y por medio de los cuales nos da su gracia de verdad. Son siete: Bautismo, Confirmación y Eucaristía (los de la iniciación cristiana); Reconciliación y Unción de los enfermos (los de la sanación); Orden sacerdotal y Matrimonio (los del servicio).",
              "Cada sacramento usa cosas sencillas: agua, aceite, pan, vino, las manos, las palabras. Dios se sirve de lo que conocemos para llegar a nosotros.",
              "La Eucaristía es el centro de todo. Por eso la misa dominical no es una obligación más: es el encuentro de la familia de Dios alrededor de la mesa del Señor."
            ],
            "practica": "Averigua la fecha de tu Bautismo y celébrala este año. Participa en la misa del domingo fijándote en cada parte: saludo, Palabra, ofrendas, consagración, comunión, envío.",
            "pregunta": "¿Por qué crees que mucha gente de nuestras veredas se aleja de la misa dominical? ¿Qué la haría más cercana?",
            "oracion": "Señor Jesús, presente en el pan y el vino, gracias por quedarte con nosotros. Que nunca me acostumbre a tu presencia. Amén."
          }
        ]
      }
    ]
  });
})();
