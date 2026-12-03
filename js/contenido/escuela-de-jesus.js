/* Escuela de Jesús · Etapa inicial kerigmática (paso 1 del camino)
   Temario oficial: Escuela Parroquial de Formación en Discipulado Misionero,
   Delegación Diocesana de Ministerios Laicales, Diócesis de Socorro y San Gil.
   Los textos de cada sesión son nuevos; siguen el orden y los temas del temario diocesano. */
(function () {
  const L = (titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion) =>
    ({ titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion });

  SEM.escuelas.push({
    id: 'kerigma',
    nombre: 'Etapa inicial: Encuentro con Jesús',
    grupo: 'Escuela de Jesús',
    paso: 1,
    color: 'barro',
    participante: 'Aspirante',
    duracion: '5 meses · una sesión por semana',
    objetivo: 'Que vivas un encuentro personal con Jesucristo, creas en Él, te conviertas y te adhieras a su proyecto.',
    texto: 'El primer anuncio en 18 sesiones: Dios te ama, Cristo te salva, el Espíritu te da vida nueva.',
    descripcion: 'Primera etapa de la Escuela Parroquial de Formación en Discipulado Misionero. Una sesión por semana, un compromiso escrito en tu cuaderno y un encuentro al mes en tu parroquia o tu vereda. Abierta a todos, también a quien se siente lejos de la Iglesia.',
    para: 'todos, sin requisitos',
    requisito: 'Basta con pedir libre y sinceramente entrar a la Escuela e inscribirse en la parroquia.',
    fuentes: [
      'Delegación de Ministerios Laicales, Escuela Parroquial de Formación en Discipulado Misionero (Diócesis de Socorro y San Gil)',
      'Evangelii Gaudium, 164-165 (el primer anuncio)',
      'Directorio para la Catequesis (2020), sobre el kerigma'
    ],
    acreditacion: {
      texto: 'Al terminar la etapa escribe un resumen de mínimo dos páginas sobre tu encuentro personal con Jesús. Escribe desde lo que viviste, no lo que se espera que digas. Tu párroco y el subcomité de formación lo leen y lo presentan a la Delegación de Ministerios Laicales.',
      preguntas: [
        '¿Cómo experimento hoy en mi vida que Dios me ama?',
        '¿Cómo demuestro que he decidido rechazar el pecado y creerle a Dios?',
        '¿Cómo experimento que Cristo es mi Salvador?',
        '¿Cómo muestro que he aceptado los criterios de Cristo?',
        '¿Siento necesidad de la presencia del Espíritu Santo en mi vida? ¿Por qué?',
        '¿Quiero que Jesús sea el Señor de mi vida? ¿Por qué?'
      ]
    },
    ritoFinal: 'Entrega del signo de la Cruz',
    modulos: [
      {
        titulo: 'Dios me ama y me salva',
        descripcion: 'Introducción y sesiones 1 a 7: el amor de Dios, el pecado, la conversión, la fe y Cristo Salvador.',
        lecciones: [
          L('Introducción: empieza el camino', 'Mc 1, 14-20',
            'Recuerda la primera vez que fuiste a sembrar o que viste sembrar a tus papás. Nadie siembra esperando cosechar al otro día: se siembra con paciencia y con fe. Así empieza esta Escuela.',
            'Jesús recorre Galilea anunciando que el Reino de Dios está cerca y que hay que convertirse y creer en el Evangelio. Pasa junto al lago, ve a unos pescadores trabajando y los llama: «Vengan conmigo». Ellos dejan las redes y lo siguen.',
            [
              'La Escuela de Jesús no es un curso para saber más cosas de Dios: es un camino para conocerlo a Él y dejarse transformar. Por eso se llama escuela «de discipulado misionero»: aprendemos a ser discípulos para luego ser enviados.',
              'Funciona así: cada semana estudias una sesión, sola o en familia; escribes en tu cuaderno el compromiso que te propone y cómo te fue; y una vez al mes te reúnes con tu grupo, el párroco y el subcomité de formación para compartir, orar y resolver dudas.',
              'Esta primera etapa dura unos cinco meses y te prepara para recibir el signo de la Cruz. No importa de dónde vengas ni cuánto sepas. Lo único que se pide es un corazón dispuesto, como el de aquellos pescadores.'
            ],
            'Consigue un cuaderno solo para la Escuela. En la primera página escribe tu nombre, la fecha y una frase: «¿Qué espero de este camino?». Respóndela con sinceridad.',
            '¿Qué te movió a empezar la Escuela de Jesús?',
            'Señor Jesús, como a los pescadores de Galilea, hoy me llamas por mi nombre. Dame un corazón sencillo para escucharte y valor para seguirte. Amén.'),

          L('Sesión 1: Dios me ama', 'Jr 31, 3; Jn 3, 16',
            'Piensa en alguien que te quiso sin pedirte nada a cambio: una mamá, un abuelo, un padrino. Ese cariño que no se gana sino que se recibe es apenas una sombra del amor de Dios por ti.',
            'Por medio del profeta, Dios dice a su pueblo que lo ha amado con un amor eterno y que por eso lo sigue atrayendo con cariño. Jesús le explica a Nicodemo que Dios amó tanto al mundo que entregó a su Hijo, para que quien crea en él tenga vida eterna.',
            [
              'Lo primero que la Iglesia anuncia no es una norma ni una obligación: es una noticia. Dios te conoce por tu nombre y te ama. No te ama porque seas bueno ni porque hayas cumplido: te ama porque eres su hijo.',
              'Muchos crecimos con la imagen de un Dios que vigila y castiga. Jesús nos muestra otro rostro: el de un Padre que sale a buscar, que espera y que se alegra cuando volvemos. Ese amor no cambia cuando fallamos.',
              'En el campo sabemos que la semilla no hace nada para que llueva: la lluvia cae sobre toda la tierra. Así es el amor de Dios. Lo que nos toca es abrirnos para recibirlo.'
            ],
            'Cada noche de esta semana, antes de dormir, di despacio: «Señor, gracias porque me amas tal como soy». Anota en tu cuaderno un momento de cada día en que sentiste ese amor.',
            '¿Qué imagen de Dios te enseñaron de niño? ¿Se parece al Dios que Jesús nos muestra?',
            'Padre bueno, gracias porque me amaste primero. Quita de mi corazón el miedo y enséñame a descansar en tu amor. Amén.'),

          L('Sesión 2: El pecado, rechazo al amor de Dios', 'Gn 3, 1-13; Rm 3, 23',
            '¿Alguna vez dejaste de hablarle a alguien que querías por un orgullo pequeño? La distancia empieza con poco y luego cuesta volver.',
            'El relato del Génesis cuenta cómo el hombre y la mujer desconfían de Dios, quieren decidir solos lo que es bueno y malo, y comen del fruto prohibido. Entonces sienten vergüenza, se esconden y se culpan uno al otro. San Pablo dirá que todos hemos pecado y estamos privados de la gloria de Dios.',
            [
              'El pecado no es solo romper una regla: es darle la espalda a un amor. Empieza cuando desconfiamos de Dios y pensamos que somos más felices sin Él.',
              'El pecado siempre deja heridas: nos aleja de Dios, nos divide por dentro y daña a los demás. Lo vemos en la familia que no se habla, en el chisme que destruye, en el trago que acaba con la plata del mercado, en la injusticia con el trabajador.',
              'Reconocer el pecado no es para hundirnos en la culpa, sino para dejarnos encontrar. Adán y Eva se escondieron, pero Dios los buscó y les preguntó: «¿Dónde estás?». Esa pregunta todavía nos la hace.'
            ],
            'Haz un examen sencillo cada noche: ¿dónde le di hoy la espalda al amor de Dios o de los demás? No te castigues: pídele perdón al Señor y escribe en tu cuaderno una cosa que quieres cambiar.',
            '¿Qué pecados hacen más daño hoy en nuestras familias y veredas?',
            'Señor, muchas veces me he escondido de ti. Búscame, encuéntrame y no permitas que el pecado me aleje de tu amor. Amén.'),

          L('Sesión 3: Conversión: dejar de pecar y creerle a Dios', 'Lc 15, 11-24; Mc 1, 15',
            'Cuando el camino de herradura se pierde en el monte, lo más sabio no es seguir adelante: es devolverse hasta donde uno se desvió.',
            'Un hijo pide su herencia, se va lejos y la malgasta. Cuando lo pierde todo, recapacita y decide volver a la casa de su padre. El padre, que lo esperaba, lo ve de lejos, corre a abrazarlo y hace fiesta porque su hijo estaba perdido y lo ha encontrado.',
            [
              'Convertirse es dar media vuelta: dejar el camino que nos aleja de Dios y volver a la casa del Padre. Jesús empieza su predicación con esa invitación: «Conviértanse y crean en el Evangelio».',
              'La conversión tiene dos movimientos: dejar el pecado y creerle a Dios. No basta con dejar lo malo; hay que confiar en que Dios tiene algo mejor para nosotros.',
              'No es un momento único sino un camino de toda la vida. Hay una primera conversión, cuando decidimos seguir a Jesús, y muchas pequeñas conversiones de cada día. El sacramento de la Reconciliación es el abrazo del Padre que nos espera en ese camino.'
            ],
            'Escoge un hábito concreto que te aleja de Dios y da un paso esta semana para dejarlo. Si hace tiempo no te confiesas, busca a tu párroco y celebra el sacramento de la Reconciliación.',
            '¿Qué nos cuesta más: dejar el pecado o creer que Dios nos perdona?',
            'Padre de misericordia, quiero volver a tu casa. Recibe mi vida como está y hazme nuevo con tu abrazo. Amén.'),

          L('Sesión 4: La fe, la llave para entrar en el Reino', 'Mc 5, 25-34; Hb 11, 1',
            'Cuando siembras, no ves el fruto: confías en la tierra, en la lluvia y en que la semilla está viva. Eso ya es una forma de fe.',
            'Una mujer enferma desde hacía doce años, que había gastado todo en médicos, se acerca a Jesús entre la multitud pensando: «Con solo tocar su manto quedaré sana». Lo toca y queda curada. Jesús le dice: «Hija, tu fe te ha salvado; vete en paz».',
            [
              'La fe no es solo creer que Dios existe: es confiarle la vida. Es la respuesta de una persona al amor de Dios que se le acerca. La carta a los Hebreos dice que la fe es estar seguros de lo que se espera y convencidos de lo que no se ve.',
              'La mujer del evangelio no sabía mucho de religión, pero se acercó a Jesús con todo lo que tenía. Así empieza la fe: con un paso, aunque sea pequeño y entre la multitud.',
              'La fe es un regalo de Dios, pero también una decisión nuestra. Crece cuando se ora, cuando se escucha la Palabra y cuando se vive en comunidad. Se debilita cuando se deja de alimentar, como una mata que no se riega.'
            ],
            'Escribe en tu cuaderno una situación de tu vida que hoy pones en manos de Dios. Cada mañana de esta semana di: «Jesús, en ti confío».',
            '¿En qué momentos de tu vida tu fe te sostuvo?',
            'Señor Jesús, como aquella mujer quiero tocar tu manto. Aumenta mi fe y enséñame a confiar en ti en todo. Amén.'),

          L('Sesión 5: Cristo Salvador', 'Lc 19, 1-10; Hch 4, 12',
            '¿Has visto a alguien que la gente daba por perdido y cuya vida cambió por completo? A veces basta que alguien crea en nosotros para empezar de nuevo.',
            'Zaqueo, jefe de cobradores de impuestos y rico, quiere ver a Jesús y, como es bajito, se sube a un árbol. Jesús lo mira y le dice que baje, porque hoy debe quedarse en su casa. Zaqueo lo recibe con alegría y promete dar la mitad de sus bienes a los pobres y devolver lo que robó. Jesús dice: «Hoy ha llegado la salvación a esta casa».',
            [
              'El nombre de Jesús significa «Dios salva». Él no vino a juzgar al mundo sino a salvarlo: a buscar y salvar lo que estaba perdido. Los apóstoles anunciaban que no hay otro nombre bajo el cielo en el que podamos ser salvados.',
              'Jesús nos salva con su vida, su muerte en la cruz y su resurrección. En la cruz carga nuestro pecado; en la resurrección vence la muerte y nos abre la vida nueva.',
              'La salvación no es solo para después de la muerte: empieza hoy, como en casa de Zaqueo. Cuando Jesús entra en una vida, cambia la forma de tratar a la familia, de manejar la plata y de mirar a los pobres.'
            ],
            'Como Zaqueo, haz un gesto concreto de reparación esta semana: devolver algo, pagar una deuda, pedir perdón o compartir con alguien necesitado. Escribe en tu cuaderno qué hiciste y cómo te sentiste.',
            '¿Qué cambiaría en nuestra vereda si Jesús «se quedara en la casa» de cada familia?',
            'Jesús, Salvador mío, entra hoy en mi casa. Cambia lo que deba cambiar y dame un corazón generoso como el de Zaqueo. Amén.'),

          L('Sesión 6: Hemos encontrado al Mesías', 'Jn 1, 35-42; Lc 4, 16-21',
            'Cuando alguien encuentra algo muy bueno (un buen médico, una tierra fértil, un trabajo justo), no se lo guarda: corre a contárselo a los suyos.',
            'Dos discípulos de Juan el Bautista siguen a Jesús y se quedan con él toda la tarde. Uno de ellos, Andrés, va enseguida donde su hermano Simón y le dice: «Hemos encontrado al Mesías», y lo lleva a Jesús. En la sinagoga de Nazaret, Jesús lee al profeta Isaías: el Espíritu lo ha enviado a llevar la buena noticia a los pobres, la libertad a los cautivos y la vista a los ciegos.',
            [
              'Mesías quiere decir «ungido», el enviado de Dios que el pueblo esperaba. Muchos esperaban un rey poderoso que expulsara a los romanos. Jesús es el Mesías, pero de otra manera: viene a servir, a sanar y a dar la vida.',
              'Nosotros también esperamos cosas de Dios: que nos resuelva los problemas, que nos dé cosecha, salud y plata. Jesús escucha esas necesidades, pero quiere darnos algo más grande: a sí mismo y una vida nueva.',
              'Quien se encuentra con Jesús se vuelve como Andrés: no puede callarse y lleva a otros hacia él. El encuentro siempre se vuelve anuncio.'
            ],
            'Escribe en tu cuaderno con sinceridad qué esperas de Jesús. Luego, como Andrés, cuéntale a una persona de tu familia o tu vereda algo de lo que estás viviendo en la Escuela.',
            '¿Qué esperamos de Jesús? ¿Se parece a lo que él vino a traer?',
            'Jesús, Mesías y Señor, quiero quedarme contigo como aquellos discípulos. Purifica lo que espero de ti y hazme mensajero de tu buena noticia. Amén.'),

          L('Sesión 7: Jesús, mi Salvador: sus criterios y los del mundo', 'Mt 5, 38-48; Rm 12, 2',
            'En la tienda, en la radio y en el celular se oyen frases como «el vivo vive del bobo», «ojo por ojo» o «primero yo». ¿Cuántas de ellas repetimos sin pensar?',
            'Jesús enseña que no hay que responder al mal con el mal, que hay que amar a los enemigos y rezar por quienes nos persiguen, porque el Padre hace salir el sol sobre buenos y malos. San Pablo pide no acomodarse a este mundo, sino transformarse por la renovación de la mente para descubrir la voluntad de Dios.',
            [
              'Aceptar a Jesús como Salvador implica aceptar también su manera de pensar. Él tiene criterios distintos a los del mundo: el perdón en lugar de la venganza, el servicio en lugar del poder, compartir en lugar de acumular, la verdad en lugar de la apariencia.',
              'Los criterios del mundo nos llegan por todos lados: en lo que se dice, en las redes sociales, en las costumbres que «siempre han sido así». Ser cristiano es aprender a distinguir y a escoger.',
              'No se trata de ser perfectos de un día para otro, sino de dejar que Jesús vaya cambiando nuestra forma de mirar y de decidir. Es una conversión de la mente y del corazón.'
            ],
            'Escoge un criterio del mundo que se te ha pegado (la venganza, el chisme, el «primero yo») y vive esta semana el criterio contrario de Jesús. Anota en tu cuaderno las ocasiones en que lo lograste.',
            '¿Qué criterios del mundo son más fuertes en nuestra comunidad y cómo podemos vivir los de Jesús?',
            'Señor Jesús, renueva mi manera de pensar. Que tus criterios sean los míos y tu Evangelio, la regla de mi vida. Amén.')
        ]
      },
      {
        titulo: 'La promesa del Espíritu',
        descripcion: 'Sesiones 8 a 13: la promesa del Padre y de Jesús, la Ascensión y Pentecostés.',
        lecciones: [
          L('Sesión 8: «Les daré mi Espíritu»: la promesa', 'Ez 36, 26-27; Jn 14, 15-18',
            'Cuando un papá se va a trabajar lejos, les promete a sus hijos que no los dejará solos. La promesa los sostiene mientras esperan.',
            'Por medio del profeta Ezequiel, Dios promete quitar el corazón de piedra y dar un corazón de carne, y poner su propio Espíritu dentro de su pueblo. En la última cena, Jesús promete a sus discípulos que pedirá al Padre otro Defensor, el Espíritu de la verdad, y que no los dejará huérfanos.',
            [
              'El Espíritu Santo es la gran promesa del Padre y de Jesús. Ya en el Antiguo Testamento, Dios anunciaba que un día derramaría su Espíritu sobre su pueblo para cambiarle el corazón.',
              'Jesús, antes de su pasión, renueva la promesa: el Espíritu será Defensor, Consolador y Maestro que recordará todo lo que Él enseñó. No nos deja solos ni huérfanos.',
              'Dios cumple lo que promete. Esa es la base de nuestra esperanza: si prometió su Espíritu, lo dará a quien se lo pida con fe.'
            ],
            'Cada día de esta semana reza despacio: «Ven, Espíritu Santo». Escribe en tu cuaderno qué parte de tu corazón sientes «de piedra» y necesita ser transformada.',
            '¿Qué promesas de Dios te han sostenido en momentos difíciles?',
            'Padre fiel, tú prometiste darnos tu Espíritu. Quita de mí el corazón de piedra y dame un corazón nuevo. Amén.'),

          L('Sesión 9: ¿Para qué el Espíritu Santo?', 'Jn 16, 7-15; Rm 8, 14-16',
            'Una casa puede tener todas las instalaciones, pero sin la energía nada funciona. A muchos cristianos les pasa eso: tienen la fe «instalada», pero les falta la fuerza.',
            'Jesús dice a sus discípulos que les conviene que él se vaya, porque así vendrá el Defensor, que los guiará hasta la verdad completa. San Pablo enseña que los que se dejan guiar por el Espíritu son hijos de Dios, y que el Espíritu nos hace llamar a Dios «¡Abbá, Padre!».',
            [
              'El Espíritu Santo no es una fuerza cualquiera: es Dios mismo, la tercera persona de la Santísima Trinidad, el amor entre el Padre y el Hijo.',
              'Sin el Espíritu, la fe se vuelve costumbre y la religión, cumplimiento. Con Él, la oración se vuelve conversación con el Padre, la Palabra se entiende y se tiene valor para dar testimonio.',
              'El Espíritu nos enseña, nos recuerda las palabras de Jesús, nos consuela en el dolor, nos da fuerza para el servicio y nos hace sentir hijos amados de Dios.'
            ],
            'Antes de leer la Biblia o rezar esta semana, pide en una frase la luz del Espíritu. Anota en tu cuaderno si notas alguna diferencia.',
            '¿Por qué crees que muchos católicos conocen poco al Espíritu Santo?',
            'Espíritu Santo, ven a mi vida. Enséñame a orar, a entender la Palabra y a sentirme hijo amado del Padre. Amén.'),

          L('Sesión 10: El cumplimiento de la promesa', 'Lc 24, 44-49; Hch 1, 4-8',
            'Antes de una gran cosecha, el campesino prepara la tierra, espera la lluvia y alista las herramientas. Hay un tiempo de esperar que también es trabajo.',
            'Jesús resucitado explica a los discípulos las Escrituras y les dice que serán sus testigos, pero que antes deben quedarse en la ciudad hasta ser revestidos de la fuerza de lo alto. Antes de subir al cielo les repite que esperen la promesa del Padre y que, con la fuerza del Espíritu, serán sus testigos hasta los confines de la tierra.',
            [
              'Jesús no manda a sus discípulos a predicar enseguida: les pide esperar. La misión no se hace con fuerzas propias sino con el poder del Espíritu.',
              'Esa espera no es pasiva. Los discípulos permanecen juntos, en oración, con María, la madre de Jesús. Así se preparan para recibir lo prometido.',
              'Dios cumple su promesa en su tiempo. Nosotros también vivimos tiempos de espera: por un hijo, por la salud, por una cosecha. El Espíritu nos enseña a esperar orando y unidos.'
            ],
            'Esta semana busca un rato de oración junto a otros: con tu familia, tu grupo o en la capilla. Reza un misterio del Rosario pidiendo el Espíritu Santo.',
            '¿Cómo vivimos los tiempos de espera en nuestra vida y en nuestra fe?',
            'Señor Jesús, enséñame a esperar la promesa del Padre en oración, unido a tu Iglesia y con María. Amén.'),

          L('Sesión 11: La Ascensión', 'Hch 1, 9-11; Mt 28, 16-20',
            'Cuando un hijo se va del pueblo a estudiar o a trabajar, la familia se queda con un vacío. Pero si se va bien, se queda también con una tarea y una esperanza.',
            'Después de hablarles, Jesús es elevado al cielo y una nube lo oculta. Mientras los discípulos miran hacia arriba, dos hombres vestidos de blanco les preguntan por qué siguen mirando al cielo, si Jesús volverá. En Galilea, Jesús los envía a hacer discípulos a todos los pueblos y les promete: «Yo estoy con ustedes todos los días hasta el fin del mundo».',
            [
              'La Ascensión no es una despedida triste. Jesús sube al Padre con nuestra humanidad: donde está Él, la Cabeza, esperamos llegar nosotros, su cuerpo.',
              'Los ángeles corrigen a los discípulos: no se trata de quedarse mirando al cielo, sino de ponerse a trabajar. La Ascensión es el comienzo de la misión de la Iglesia.',
              'Jesús no se va del todo: sigue presente de otro modo, por su Espíritu, en la Eucaristía, en la Palabra, en la comunidad y en los pobres.'
            ],
            'Haz esta semana un servicio concreto en tu parroquia o vereda: ayudar en la capilla, visitar a un enfermo o colaborar en un convite. Escribe en tu cuaderno qué hiciste.',
            '¿En qué cosas nos quedamos «mirando al cielo» en lugar de ponernos a trabajar por el Reino?',
            'Señor Jesús, que subiste al Padre, no dejes que me quede mirando al cielo. Envíame a servir sabiendo que estás conmigo siempre. Amén.'),

          L('Sesión 12: Pentecostés', 'Hch 2, 1-13. 37-41',
            '¿Has visto una candela que prende cuando todo estaba oscuro? Basta una llama para que todo el cuarto cambie.',
            'Estando los discípulos reunidos el día de Pentecostés, se oye un ruido como de viento fuerte y aparecen lenguas como de fuego sobre cada uno. Todos quedan llenos del Espíritu Santo y comienzan a hablar, y la gente de muchas naciones los entiende en su propia lengua. Pedro anuncia a Jesús con valentía, y muchos piden el bautismo.',
            [
              'En Pentecostés se cumple la promesa. El Espíritu llega como viento que renueva y como fuego que purifica y calienta. Los discípulos encerrados por miedo salen a anunciar con valentía.',
              'Pentecostés es el nacimiento de la Iglesia misionera. Gente de lenguas y culturas distintas entiende el mismo mensaje: el Espíritu une sin borrar las diferencias.',
              'Pedro, el mismo que había negado a Jesús por miedo, ahora predica ante una multitud. Eso hace el Espíritu: transforma a personas débiles en testigos.'
            ],
            'Reza cada día la oración «Ven, Espíritu Santo, llena los corazones de tus fieles…». Pide al Espíritu el valor para dar testimonio en una situación concreta en la que antes te daba pena hablar de Dios.',
            '¿Qué miedos nos encierran hoy como comunidad, como les pasaba a los discípulos?',
            'Ven, Espíritu Santo, llena mi corazón y enciende en él el fuego de tu amor. Hazme testigo valiente de Jesús. Amén.'),

          L('Sesión 13: Pentecostés de los gentiles', 'Hch 10, 34-48',
            'A veces en la parroquia hay grupos que se sienten «de adentro» y miran raro al que llega nuevo. ¿Para quién es la Iglesia?',
            'Pedro va a casa de Cornelio, un oficial romano que no era judío, y descubre que Dios no hace distinción de personas. Mientras Pedro anuncia a Jesús, el Espíritu Santo baja sobre todos los que escuchan, y los creyentes judíos se asombran de que también los paganos reciban el don. Pedro manda bautizarlos.',
            [
              'Los primeros cristianos eran judíos y pensaban que el Evangelio era solo para ellos. En casa de Cornelio, Dios les muestra que el Espíritu es para todos los pueblos.',
              'A esto se le llama el «Pentecostés de los gentiles»: el mismo Espíritu de Jerusalén se derrama sobre los que estaban lejos. Dios rompe las fronteras que nosotros ponemos.',
              'Hoy también hay personas que se sienten lejos: el que no va a misa, el que vive en una situación difícil, el forastero, el que piensa distinto. El Espíritu nos empuja a salir a su encuentro sin excluir a nadie.'
            ],
            'Acércate esta semana a una persona que está alejada de la Iglesia o que es nueva en tu vereda. Salúdala, escúchala y, si se presta, invítala a la Escuela o a la misa.',
            '¿A quiénes dejamos por fuera, a veces sin darnos cuenta, en nuestra comunidad?',
            'Espíritu Santo, rompe las barreras de mi corazón. Que vea en cada persona a un hermano por quien Cristo dio la vida. Amén.')
        ]
      },
      {
        titulo: 'La vida en el Espíritu',
        descripcion: 'Sesiones 14 a 18: dones, carismas y frutos del Espíritu, y la decisión de que Jesús sea el Señor.',
        lecciones: [
          L('Sesión 14: Los dones del Espíritu Santo', 'Is 11, 1-3; 1 Co 2, 9-12',
            'Un buen machete, bien afilado, hace rendir el trabajo. Los dones del Espíritu son como herramientas que Dios pone en nuestras manos para vivir como hijos suyos.',
            'El profeta Isaías anuncia un retoño del tronco de Jesé sobre quien reposará el Espíritu del Señor: espíritu de sabiduría e inteligencia, de consejo y fortaleza, de ciencia y de temor del Señor. San Pablo explica que hemos recibido el Espíritu que viene de Dios para conocer los dones que Dios nos ha dado.',
            [
              'La Iglesia enseña que el Espíritu nos da siete dones: sabiduría, entendimiento, consejo, fortaleza, ciencia, piedad y temor de Dios. Los recibimos en el Bautismo y se fortalecen en la Confirmación.',
              'Sabiduría para ver la vida con los ojos de Dios; entendimiento para comprender la fe; consejo para decidir bien; fortaleza para no rendirse; ciencia para reconocer a Dios en lo creado; piedad para tratarlo como Padre; y temor de Dios, que no es miedo sino respeto amoroso.',
              'Los dones son para nuestra santificación: nos hacen dóciles a la voz de Dios. Como toda herramienta, si no se usan se oxidan.'
            ],
            'Escoge el don que más necesitas en este momento y pídelo cada día. Escribe en tu cuaderno una situación concreta en la que lo necesitas.',
            '¿Qué don del Espíritu necesita más hoy nuestra comunidad?',
            'Espíritu Santo, derrama en mí tus siete dones. Hazme dócil a tu voz y fuerte para vivir como hijo de Dios. Amén.'),

          L('Sesión 15: Los carismas del Espíritu Santo', '1 Co 12, 4-11. 27',
            'En un convite cada uno aporta algo: uno pone la herramienta, otro la comida, otro la fuerza, otro la alegría. Si todos hicieran lo mismo, el trabajo no saldría.',
            'San Pablo enseña que hay diversidad de carismas, pero un mismo Espíritu; diversidad de servicios, pero un mismo Señor. A cada uno se le da la manifestación del Espíritu para el bien común. Y concluye que todos juntos somos el cuerpo de Cristo, y cada uno es un miembro.',
            [
              'Los carismas son regalos del Espíritu que no son tanto para uno mismo como para servir a la comunidad. Unos tienen el carisma de enseñar, otros de animar, de cantar, de sanar, de consolar, de organizar o de acoger.',
              'Nadie tiene todos los carismas y todos tenemos alguno. Por eso nos necesitamos: la parroquia es como un cuerpo donde cada miembro tiene su función.',
              'Un carisma se reconoce porque edifica a la comunidad, porque se vive con humildad y porque está en comunión con la Iglesia y sus pastores. La Escuela de Jesús te ayuda a descubrir el tuyo para que un día lo pongas al servicio como ministro.'
            ],
            'Pregúntale a dos personas que te conozcan bien qué ven en ti que pueda servir a la comunidad. Escribe sus respuestas en tu cuaderno y llévalas al encuentro.',
            '¿Qué carismas hay en nuestra comunidad que todavía no se están aprovechando?',
            'Espíritu Santo, gracias por los dones que has puesto en mi vida. Ayúdame a descubrirlos y a ponerlos al servicio de mis hermanos. Amén.'),

          L('Sesión 16: Los frutos del Espíritu Santo', 'Ga 5, 16-25; Mt 7, 16-20',
            'Al árbol se le conoce por los frutos. No importa cuán bonito se vea: si el café no carga, algo le falta.',
            'San Pablo contrapone las obras de la carne, como la enemistad, la discordia, los celos, la ira y las borracheras, a los frutos del Espíritu: amor, alegría, paz, paciencia, amabilidad, bondad, fidelidad, mansedumbre y dominio de sí. Jesús enseña que por sus frutos se conoce el árbol.',
            [
              'Los frutos del Espíritu son las señales de que Dios está obrando en una persona. No se fabrican a la fuerza: crecen cuando dejamos que el Espíritu trabaje en nosotros.',
              'Se notan en lo de todos los días: en la paciencia con los hijos, en la amabilidad con el vecino, en la fidelidad al cónyuge, en el dominio de sí ante la rabia o el trago.',
              'Una vida en el Espíritu no se mide por cuántas oraciones se rezan, sino por cómo cambia el trato con los demás. Los frutos son el testimonio más fuerte del Evangelio.'
            ],
            'Escoge un fruto del Espíritu que te falta y pídelo cada día. Al final de la semana, pregúntale a alguien de tu casa si notó algún cambio y anótalo en tu cuaderno.',
            '¿Qué frutos del Espíritu vemos en nuestra comunidad y cuáles hacen falta?',
            'Espíritu Santo, que mi vida dé frutos de amor, alegría y paz. Arranca de mí lo que estorba y hazme un buen árbol en tu huerta. Amén.'),

          L('Sesión 17: La promesa es para ti', 'Hch 2, 38-39; Lc 11, 9-13',
            'Muchas veces pensamos que las cosas grandes de Dios son para los santos, los curas o las monjas. ¿Y si la promesa también fuera para ti?',
            'Pedro, el día de Pentecostés, dice a la gente que se convierta y se bautice, y que recibirá el don del Espíritu Santo, porque la promesa es para ellos, para sus hijos y para todos los que están lejos. Jesús enseña que si los padres, siendo malos, saben dar cosas buenas a sus hijos, cuánto más el Padre del cielo dará el Espíritu Santo a quienes se lo pidan.',
            [
              'La promesa del Espíritu no es solo para los apóstoles: es para ti, para tu familia y para los que están lejos. Dios no tiene preferidos; tiene hijos.',
              'Ya recibiste el Espíritu en el Bautismo y la Confirmación. Pero hay que pedirlo de nuevo, avivar el fuego que quizá se ha ido apagando, como se sopla la brasa del fogón.',
              'Jesús asegura que el Padre da el Espíritu a quien se lo pide. Solo hace falta pedirlo con fe, con humildad y con el deseo sincero de cambiar.'
            ],
            'Prepara con tu grupo y tu párroco un momento de oración para pedir juntos una nueva efusión del Espíritu Santo. Escribe en tu cuaderno qué le pides al Espíritu para tu vida.',
            '¿Por qué a veces pensamos que las promesas de Dios no son para nosotros?',
            'Padre del cielo, tú das el Espíritu a quien te lo pide. Hoy te lo pido para mí y para mi familia: aviva en nosotros el fuego de tu amor. Amén.'),

          L('Sesión 18: Jesús es el Señor', 'Flp 2, 5-11; Rm 10, 9',
            'En una finca hay un dueño que decide. ¿Quién es el dueño de tu vida: el trabajo, la plata, el qué dirán, tú mismo… o Jesús?',
            'San Pablo canta que Cristo, siendo de condición divina, se despojó de su rango, se hizo servidor y obedeció hasta la muerte en cruz; por eso Dios lo exaltó y le dio el nombre sobre todo nombre, para que toda lengua proclame que Jesucristo es el Señor. Y enseña que quien confiesa con su boca que Jesús es el Señor y cree que Dios lo resucitó, se salvará.',
            [
              'Decir «Jesús es el Señor» es la primera y más sencilla profesión de fe de los cristianos. No es una frase bonita: significa entregarle a Él el mando de la vida.',
              'Jesús es un Señor distinto: no se impone por la fuerza, sino que se hizo servidor. Su señorío nos libera de otros amos que esclavizan: el miedo, los vicios, el dinero, el rencor.',
              'Esta sesión cierra la etapa inicial. Todo lo vivido (el amor de Dios, la conversión, la fe, la salvación y el Espíritu) desemboca en una decisión personal: que Jesús sea el Señor de tu vida. Esa decisión la celebras con la entrega del signo de la Cruz.'
            ],
            'Escribe en tu cuaderno, con tus palabras, una oración de entrega en la que le pides a Jesús que sea el Señor de cada parte de tu vida: tu familia, tu trabajo, tu plata, tu tiempo y tus heridas. Luego empieza el resumen de acreditación de la etapa.',
            '¿Qué significa en lo concreto que Jesús sea el Señor de mi familia y de mi vereda?',
            'Señor Jesús, hoy te reconozco como el Señor de mi vida. Te entrego todo lo que soy y lo que tengo. Hazme tu discípulo y tu misionero. Amén.')
        ]
      }
    ],
    proximos: ['Retiro kerigmático de fin de semana (presencial, por zonas)']
  });
})();
