/* Preparación al Bautismo · para padres y padrinos (preparación sacramental, fuera de las etapas)
   Fundamentos: Catecismo de la Iglesia Católica 1213-1284; Ritual del Bautismo de los Niños (Observaciones previas);
   Código de Derecho Canónico cc. 848-878; Instrucción Pastoralis actio (1980);
   Francisco, catequesis sobre el Bautismo (audiencias generales de abril y mayo de 2018);
   Benedicto XVI, homilías en la fiesta del Bautismo del Señor (2006-2012).
   Los textos son nuevos; no copian las cartillas consultadas. */
(function () {
  const L = (titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion, recursos) =>
    ({ titulo, cita, ambientacion, palabra, contenido, practica, pregunta, oracion, recursos: recursos || [] });
  const FR = (fecha, tema) => ({ titulo: 'Papa Francisco, catequesis sobre el Bautismo: ' + tema, url: 'https://www.vatican.va/content/francesco/es/audiences/2018/documents/papa-francesco_' + fecha + '_udienza-generale.html' });
  const CEC = { titulo: 'Catecismo de la Iglesia Católica, el sacramento del Bautismo (1213-1284)', url: 'https://www.vatican.va/archive/catechism_sp/p2s2c1a1_sp.html' };

  SEM.escuelas.push({
    id: 'bautismo',
    nombre: 'Preparación al Bautismo',
    grupo: 'Sacramentos',
    paso: 0,
    color: 'cielo',
    participante: 'Papás, mamás, padrinos y madrinas',
    duracion: '5 sesiones · antes del bautizo',
    objetivo: 'Que los papás y los padrinos entiendan lo que piden para el niño, lo pidan con fe y asuman con alegría la tarea de acompañarlo en la vida cristiana.',
    texto: 'Para papás, mamás, padrinos y madrinas: lo que Dios hace en el Bautismo y lo que les toca a ustedes.',
    descripcion: 'Cinco sesiones cortas para leer o escuchar en la casa, antes del encuentro con el párroco o el catequista. Explican qué es el Bautismo, qué significa cada signo de la celebración, qué pide la Iglesia a los padrinos y cómo seguir cuidando la fe del niño después de la fiesta.',
    para: 'papás, mamás, padrinos y madrinas',
    requisito: 'Pidan la fecha en su parroquia. La Iglesia pide que los papás y los padrinos se preparen antes de la celebración (Código de Derecho Canónico, c. 851).',
    ritoFinal: 'Celebración del Bautismo, ojalá un domingo y con la comunidad',
    fuentes: [
      'Catecismo de la Iglesia Católica, 1213-1284',
      'Ritual del Bautismo de los Niños, Observaciones previas',
      'Código de Derecho Canónico, cc. 848-878',
      'Congregación para la Doctrina de la Fe, Pastoralis actio (1980)',
      'Francisco, catequesis sobre el Bautismo (abril-mayo de 2018)',
      'Benedicto XVI, homilías en la fiesta del Bautismo del Señor (2006-2012)'
    ],
    modulos: [
      {
        titulo: 'Preparándonos en familia',
        descripcion: 'Cinco sesiones: por qué bautizar, qué hace Dios, la tarea de papás y padrinos, los signos de la celebración y lo que viene después.',
        lecciones: [
          L('Sesión 1: ¿Por qué bautizar a nuestro hijo?', 'Mc 10, 13-16; Mt 28, 18-20',
            'Cuando nace un niño, lo primero que se hace es darle un nombre y registrarlo: así queda reconocido como hijo de una familia y ciudadano de un país. En el Bautismo pasa algo parecido, pero mucho más grande: Dios lo reconoce como hijo suyo y la Iglesia lo recibe como de la familia.',
            'Unas personas le llevan niños a Jesús para que los toque, y los discípulos los regañan. Jesús se molesta y dice: «Dejen que los niños vengan a mí; no se lo impidan, porque el Reino de Dios es de los que son como ellos». Y los abraza y los bendice. Después de resucitar, Jesús envía a sus discípulos a hacer discípulos de todos los pueblos, bautizándolos en el nombre del Padre, del Hijo y del Espíritu Santo.',
            [
              'Hay muchas razones por las que la gente bautiza: porque es la costumbre, porque los abuelos insisten, porque da miedo que el niño se enferme, porque así se hace la fiesta. Algunas de esas razones tienen algo de verdad, pero la razón de fondo es otra: queremos para nuestro hijo la vida de Dios. En un bautizo, Benedicto XVI les preguntó a los papás qué esperaban del Bautismo, y él mismo recogió su respuesta: la vida eterna, la vida con Dios que empieza desde ya.',
              'El Catecismo enseña que el Bautismo es el fundamento de toda la vida cristiana y la puerta de los demás sacramentos (CEC 1213). Por él el niño queda libre del pecado original, nace como hijo de Dios, se vuelve miembro de Cristo y de la Iglesia y participa de su misión.',
              '¿Y no sería mejor esperar a que el niño decida? La Iglesia bautiza niños desde los primeros siglos (CEC 1252), porque la gracia de Dios es un regalo que no se gana: se recibe. Los papás no esperan a que el hijo decida si quiere comer, aprender a hablar o ir a la escuela; le dan lo mejor que tienen. El Bautismo es darle lo mejor. Pero es un regalo que hay que cuidar: por eso el Bautismo de un niño compromete a los papás y a los padrinos a educarlo en la fe.'
            ],
            'Escriban, cada uno por su lado, por qué quieren bautizar al niño. Luego compártanlo entre los papás y los padrinos. Pregunten también en la familia la fecha en que cada uno fue bautizado.',
            '¿Por qué bautizan los papás de nuestra vereda a sus hijos? ¿Cuál de esas razones es la más importante?',
            'Señor Jesús, que abrazaste y bendijiste a los niños, recibe a este hijo que te presentamos. Danos un corazón agradecido para pedir para él tu vida, y fuerzas para cuidarla. Amén.',
            [FR('20180411', 'el fundamento de la vida cristiana'), CEC]),

          L('Sesión 2: Nacer de nuevo: lo que Dios hace en el Bautismo', 'Jn 3, 1-8; Rm 6, 3-4',
            'El agua es vida: sin agua no hay cosecha, ni animales, ni familia. Pero el agua también puede ser muerte, como cuando una creciente se lleva la carretera. En el Bautismo el agua significa las dos cosas: morir a lo viejo y nacer a lo nuevo.',
            'Nicodemo, un maestro de la Ley, va de noche a hablar con Jesús. Jesús le dice que el que no nazca de nuevo no puede ver el Reino de Dios, y que hay que nacer del agua y del Espíritu. San Pablo explica que los bautizados fuimos sumergidos en la muerte de Cristo para que, como Él resucitó, también nosotros vivamos una vida nueva.',
            [
              '«Bautizar» quiere decir sumergir. En el Bautismo el niño queda unido a la muerte y a la resurrección de Jesús: muere al pecado y nace a la vida de Dios (CEC 1214, 1227). Por eso la Iglesia lo llama también «baño de nuevo nacimiento» (Tt 3, 5).',
              'Lo que Dios hace en ese momento no se ve, pero es real: perdona el pecado original (y todos los pecados, en el caso de un adulto); hace al niño hijo de Dios, miembro de Cristo y templo del Espíritu Santo; lo incorpora a la Iglesia y le da la fe, la esperanza y la caridad como una semilla (CEC 1263-1266). El Papa Francisco decía que hay un antes y un después del Bautismo.',
              'Además, el Bautismo deja un sello que nunca se borra: el bautizado pertenece a Cristo para siempre (CEC 1272). Por eso nadie se bautiza dos veces. Aunque una persona se aleje mucho de Dios, el sello no se pierde, y Dios nunca deja de esperarla. Pero la semilla puede secarse si no se cuida: la fe recibida en el Bautismo necesita crecer (CEC 1254).'
            ],
            'Esta semana, cada vez que usen el agua (para bañar al niño, para regar, para cocinar), den gracias a Dios por el agua del Bautismo. Si tienen agua bendita en la casa, hagan la señal de la cruz con ella en la frente del niño.',
            '¿Qué cambia en la vida de una persona que sabe que es hija de Dios y que tiene un sello que nadie le quita?',
            'Padre de bondad, que por el agua y el Espíritu nos haces nacer de nuevo, prepara el corazón de este niño y el nuestro para recibir tu vida. Amén.',
            [FR('20180509', 'sumergidos en la Pascua de Cristo'), FR('20180502', 'fuente de vida')]),

          L('Sesión 3: Papás y padrinos, los primeros testigos de la fe', 'Dt 6, 4-9; 2 Tm 1, 5',
            'Piensen en quién les enseñó a rezar, a persignarse antes de salir, a dar gracias por la comida. Casi siempre fue una mamá, una abuela, un papá o un padrino. La fe se aprende en la casa antes que en el templo.',
            'Moisés le pide al pueblo amar al Señor con todo el corazón y repetir sus palabras a los hijos, en la casa y en el camino, al acostarse y al levantarse. San Pablo le recuerda a Timoteo la fe sincera que vivió primero en su abuela Loida y en su madre Eunice.',
            [
              'Los papás son los primeros educadores de la fe de sus hijos. En la celebración, el sacerdote les pregunta si saben que se comprometen a educar al niño en la fe, y la bendición final los llama los primeros testigos de la fe para sus hijos. Benedicto XVI recordaba que el niño no es propiedad de los papás: Dios se lo confía a su cuidado.',
              'El padrino o la madrina no es un invitado de honor ni quien paga la fiesta. Su tarea es ayudar a los papás a educar al niño en la fe y acompañarlo para que viva como cristiano (c. 872). Por eso la Iglesia pide que el padrino sea católico, tenga al menos 16 años, esté confirmado, haya hecho la primera comunión y lleve una vida de acuerdo con la fe (c. 874). Basta con un padrino o una madrina; si son dos, uno y una (c. 873). El papá o la mamá no pueden ser padrinos de su propio hijo.',
              'Escoger padrinos es una decisión de fe, no de conveniencia. Elegir a alguien para quedar bien, para asegurar un favor o porque tiene plata es quedarse corto. La pregunta es otra: ¿quién puede ayudarnos a que este niño conozca a Jesús? Los compadres se vuelven familia, y eso es una bendición cuando se vive en la fe.'
            ],
            'Lean juntos la historia de Pedro y Marta: los vecinos les pidieron ser padrinos; a Pedro le daba pereza por los gastos y a Marta le gustó porque así los vecinos les quedarían debiendo favores. Hablen: ¿qué les dirían? Luego escriba cada uno un compromiso concreto con el niño (rezar por él cada noche, enseñarle a persignarse, llevarlo a misa).',
            '¿Qué recuerdan de sus propios padrinos? ¿Qué clase de padrinos queremos ser nosotros?',
            'Señor, gracias por quienes nos enseñaron a creer. Haznos testigos de tu amor para este niño, con la palabra y sobre todo con el ejemplo. Amén.'),

          L('Sesión 4: Los signos de la celebración, paso a paso', 'Ga 3, 26-28; Jn 8, 12',
            '¿Han ido a un bautizo y no entendieron por qué se hacía cada cosa? La celebración está llena de signos que hablan. Cuando se entienden, se vive de otra manera.',
            'San Pablo dice a los gálatas que todos los que han sido bautizados en Cristo se han revestido de Cristo, y que ya no hay diferencias que dividan, porque todos son uno en Él. Jesús dice: «Yo soy la luz del mundo; el que me sigue no camina en tinieblas, sino que tendrá la luz de la vida».',
            [
              'La celebración tiene cuatro momentos. Primero, la acogida: el sacerdote pregunta el nombre del niño y qué piden a la Iglesia; papás y padrinos responden y hacen la señal de la cruz en su frente. El Papa Francisco explicaba que Dios llama a cada uno por su nombre y que la cruz es el distintivo que dice a quién pertenecemos. Segundo, la Palabra: se lee el Evangelio, se ora por el niño, se invoca a los santos, se reza para que sea libre del mal y se le unge el pecho con el óleo de los catecúmenos, que da fortaleza.',
              'Tercero, el sacramento: se bendice el agua; papás y padrinos renuncian al pecado y profesan la fe de la Iglesia (por eso hay que saber el Credo), y el sacerdote derrama tres veces el agua sobre la cabeza del niño diciendo: «Yo te bautizo en el nombre del Padre, y del Hijo, y del Espíritu Santo». Ese es el centro de todo.',
              'Luego vienen los signos que explican lo que pasó: la unción con el santo crisma en la cabeza (el niño queda consagrado como Cristo, sacerdote, profeta y rey); la vestidura blanca (se ha revestido de Cristo); la vela encendida en el cirio pascual («Reciban la luz de Cristo»), que se entrega a los papás y padrinos para que la cuiden; y a veces el Effetá, cuando el sacerdote toca los oídos y la boca del niño para que pronto escuche la Palabra y proclame la fe. Cuarto, la conclusión: todos rezan el Padre nuestro y reciben la bendición.'
            ],
            'Repasen juntos el Credo y las respuestas de la renuncia y la profesión de fe para decirlas con fuerza el día del bautizo. Consigan una vela que puedan guardar y una prenda blanca para el niño.',
            '¿Cuál de los signos les dice más? ¿Por qué creen que la Iglesia los entrega a los papás y padrinos y no solo al niño?',
            'Jesús, luz del mundo, que este niño quede revestido de ti y que nosotros sepamos mantener encendida la luz que hoy le das. Amén.',
            [FR('20180418', 'el rito de acogida'), FR('20180425', 'la Palabra y la unción'), FR('20180516', 'la vestidura blanca y la vela')]),

          L('Sesión 5: Después del Bautismo: cuidar la luz', 'Mt 5, 14-16; Lc 2, 51-52',
            'Una vela encendida se apaga con un ventarrón si nadie la protege con la mano. La fe de un niño es así: necesita quien la cuide.',
            'Jesús dice a sus discípulos que son la luz del mundo y que no se enciende una lámpara para taparla, sino para que alumbre a todos los de la casa. San Lucas cuenta que Jesús, en Nazaret, crecía en sabiduría, en estatura y en gracia ante Dios y ante los hombres, en la casa de María y José.',
            [
              'El Bautismo no termina con la fiesta: empieza un camino. El Catecismo enseña que la fe debe crecer después del Bautismo y que en eso ayudan los papás, los padrinos y toda la comunidad (CEC 1254-1255). El Papa Francisco terminó sus catequesis invitando a dejar que la gracia del Bautismo dé fruto en un camino de santidad.',
              'Hay gestos sencillos que mantienen viva la luz: rezar con el niño antes de dormir y bendecirlo con la señal de la cruz; llevarlo a misa los domingos aunque todavía no entienda; tener en la casa una imagen de la Virgen y una Biblia; guardar la vela del Bautismo y encenderla cada año en la fecha del bautizo, como un segundo cumpleaños, tal como pedía el Papa Francisco.',
              'Más adelante vendrán la catequesis de primera comunión y la confirmación, que completan lo que empezó en el Bautismo (c. 842). Los padrinos siguen siendo padrinos toda la vida: una llamada, una visita, una oración por el ahijado valen más que un regalo caro.'
            ],
            'Escriban en el cuaderno la fecha del bautizo y pónganla en el calendario de la casa para celebrarla cada año. Decidan qué oración van a rezar con el niño cada noche.',
            '¿Qué podemos hacer en la parroquia y en la vereda para acompañar a las familias que bautizan a sus hijos?',
            'Señor, que la luz que encendiste en el Bautismo de este niño no se apague nunca. Danos constancia para cuidarla en la casa, con la oración y el ejemplo de cada día. Amén.',
            [FR('20180516', 'una vida de santidad')])
        ]
      },
      {
        titulo: 'Para tener a mano',
        descripcion: 'Lo práctico: cuándo, dónde, documentos, padrinos, qué hacer en caso de peligro de muerte.',
        lecciones: [
          L('Lo práctico: fecha, documentos, padrinos y casos especiales', 'Hch 8, 35-38',
            'Muchas dudas llegan al despacho parroquial a última hora. Aquí está lo que conviene saber con tiempo, según lo que pide la Iglesia.',
            'Felipe le anuncia a Jesús a un funcionario etíope que iba de camino. Al llegar a un lugar con agua, el etíope pregunta: «¿Qué impide que yo sea bautizado?». Bajan los dos al agua y Felipe lo bautiza, y el hombre sigue su camino lleno de alegría.',
            [
              'Cuándo y dónde. La Iglesia pide bautizar a los niños en las primeras semanas después de nacer, y acercarse al párroco incluso antes del parto para prepararse (c. 867). Se recomienda celebrarlo en domingo, el día de la Resurrección (c. 856), en la parroquia donde vive la familia (c. 857); si quieren hacerlo en otra parroquia, pidan permiso a la propia. Lleven el registro civil del niño y los datos de los padrinos, y asistan a la preparación (c. 851). Muchas parroquias piden también el certificado de confirmación del padrino. El nombre que se escoja no debe ser contrario al sentido cristiano (c. 855).',
              'Padrinos. Uno o dos (si son dos, un hombre y una mujer). Deben tener al menos 16 años, ser católicos, estar confirmados, haber recibido la Eucaristía y llevar una vida de acuerdo con la fe; no pueden ser el papá ni la mamá del niño (cc. 873-874). Un cristiano bautizado de otra Iglesia puede estar como testigo, junto a un padrino católico (c. 874 §2). Si tienen dudas sobre quién puede ser padrino, hablen con el párroco antes de invitarlo.',
              'Casos especiales. Que los papás no estén casados por la Iglesia no impide bautizar al niño: lo que la Iglesia pide es una esperanza fundada de que será educado en la fe católica (c. 868). Nadie se queda sin bautizar por falta de plata: la ofrenda la fija la diócesis y los pobres no deben quedar privados de los sacramentos (c. 848). Y si un niño está en peligro de muerte y no alcanza a llegar el sacerdote, cualquier persona puede bautizarlo: se derrama agua natural sobre la cabeza mientras se dice «Yo te bautizo en el nombre del Padre, y del Hijo, y del Espíritu Santo» (c. 861 §2; CEC 1256). Después se avisa a la parroquia para que quede anotado y, si el niño se recupera, se completan los ritos en el templo (c. 878).'
            ],
            'Hagan una lista con lo que les falta (documentos, padrinos, fecha) y llévenla al despacho parroquial. Aprendan de memoria la fórmula del Bautismo por si algún día se necesita en un caso de urgencia.',
            '¿Qué dudas tenemos todavía? Llévenlas al encuentro con el párroco o el catequista.',
            'Señor, que nada nos impida llevar a este niño a la fuente de la vida. Danos claridad para preparar todo con tiempo y sin angustias. Amén.',
            [{ titulo: 'Código de Derecho Canónico, el bautismo (cc. 850-860)', url: 'https://www.vatican.va/archive/cod-iuris-canonici/esp/documents/cic_libro4_cann850-860_sp.html' }, { titulo: 'Código de Derecho Canónico, quiénes pueden ser bautizados (cc. 864-871)', url: 'https://www.vatican.va/archive/cod-iuris-canonici/esp/documents/cic_libro4_cann864-871_sp.html' }])
        ]
      }
    ]
  });
})();
