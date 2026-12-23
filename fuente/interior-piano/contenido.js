// Textos de la visita. Fuentes de cada dato en FUENTES.md
export const META = { id: 'interior-piano', titulo: 'Dentro de un piano de cola', entrada: 'Hazte pequeño y entra en el instrumento: camina por las teclas, mira cómo golpea un macillo y busca de dónde sale el sonido.' };
export const PARADAS = [
  { id: 'escenario', nombre: 'El escenario', lugar: 'Auditorio, antes del concierto',
    intro: 'Estás en el escenario de un auditorio, junto a un gran piano de cola. Míralo bien por fuera, porque en la próxima parada medirás solo 8 centímetros. El auditorio y el piano son una recreación.',
    puntos: [
      { t: 'La forma de cola', x: 'Las cuerdas de las notas graves son las más largas y las de las agudas, las más cortas. La caja sigue esa diferencia: larga por un lado y corta por el otro. Un piano de concierto llega a medir 2,74 metros.' },
      { t: 'Miles de piezas', x: 'Parece un mueble, pero es una máquina. Un gran piano de concierto se monta con unas 12.000 piezas y puede pesar 500 kilos.' },
      { t: 'Muy poca potencia', x: 'Aun tocando muy fuerte, el sonido que sale tiene una potencia de más o menos 0,1 vatios. Aun así, llena una sala entera sin micrófonos ni altavoces.' } ],
    reto: { p: '¿Por qué la caja es larga por un lado y corta por el otro?', o: ['Para que pese menos', 'Para que quepa el pianista', 'Porque sigue la longitud de las cuerdas'], ok: 2, e: 'En el lado de las graves hay cuerdas largas; en el de las agudas, cortas.' } },
  { id: 'teclado', nombre: 'El teclado', lugar: 'De pie sobre las teclas',
    intro: 'Ahora mides 8 centímetros y estás de pie sobre las teclas blancas. Algunas bajan solas: tocan la escala de do mayor. Súbele el volumen y mira a los dos lados.',
    puntos: [
      { t: '88 teclas', x: 'Hay 52 blancas y 36 negras. Las negras van en grupos de dos y de tres, y ese dibujo se repite: así se encuentra cada nota sin leer ninguna etiqueta. En total abarcan más de siete octavas.' },
      { t: 'El la de 440', x: 'El la del centro hace vibrar sus cuerdas 440 veces por segundo, es decir, a 440 hercios. El la siguiente, una octava más arriba, vibra justo el doble: 880.' },
      { t: 'Adiós al marfil', x: 'Durante mucho tiempo las teclas blancas se cubrieron con marfil, que sale de los colmillos de los elefantes. Hoy se usan materiales sintéticos.' } ],
    reto: { p: 'Si subes una octava, ¿qué le pasa a la frecuencia?', o: ['Se duplica', 'Aumenta en 8 hercios', 'Se queda igual'], ok: 0, e: 'De 440 pasa a 880 hercios. Cada octava multiplica por dos.' } },
  { id: 'mecanismo', nombre: 'El mecanismo', lugar: 'Detrás de las teclas',
    intro: 'Estás dentro del mecanismo. Hemos separado una tecla de sus vecinas para que la veas de perfil, y la movemos a cámara lenta. Sigue el movimiento de izquierda a derecha.',
    puntos: [
      { t: 'La tecla, un balancín', x: 'La tecla es una palanca: el dedo baja la punta y el otro extremo sube. Ese extremo empuja las piezas de madera que tiene encima, y ellas lanzan el macillo.' },
      { t: 'El macillo', x: 'Es un martillo de madera forrado de fieltro. En reposo está a unos 4,5 centímetros de la cuerda. Cuanto más rápido bajas la tecla, más rápido llega y más fuerte suena.' },
      { t: 'El escape', x: 'Muchos creen que la tecla aprieta el macillo contra la cuerda. No es así: entre 1 y 3 milímetros antes, la pieza que lo empuja se aparta. El macillo llega solo, golpea y cae. Si se quedara pegado, apagaría el sonido.' } ],
    reto: { p: 'Mantienes una tecla abajo. ¿Dónde está el macillo?', o: ['Apretado contra la cuerda', 'Separado de la cuerda', 'Apoyado en la tecla vecina'], ok: 1, e: 'El escape lo suelta justo antes del golpe. Por eso la cuerda sigue vibrando.' } },
  { id: 'clavijas', nombre: 'Las clavijas', lugar: 'Sobre el marco de hierro',
    intro: 'Has subido al marco dorado. Te rodea un bosque de clavijas de acero, y en una de ellas está puesta la llave de afinar. Escucha qué pasa cuando gira.',
    puntos: [
      { t: 'Unas 230 cuerdas', x: 'Cada cuerda se enrolla en una clavija. Un piano suele tener alrededor de 230, más del doble que de teclas, porque muchas notas usan dos o tres cuerdas.' },
      { t: 'Afinar', x: 'Al tensar la cuerda, la nota sube; al aflojarla, baja. Si dos cuerdas suenan casi igual, el volumen sube y baja, como si temblara. Cuando el temblor desaparece, están igualadas.' },
      { t: 'Un marco de hierro', x: 'Todas las cuerdas juntas pueden tirar en un gran piano con una fuerza parecida al peso de 30 toneladas. La madera sola no bastaba: el marco de hierro fundido de una pieza se patentó en 1825.' } ],
    reto: { p: 'Una nota suena un poco baja. ¿Qué hay que hacer?', o: ['Tensar la cuerda', 'Aflojar la cuerda', 'Cambiar la tecla'], ok: 0, e: 'Más tensión hace que la cuerda vibre más deprisa, y la nota sube.' } },
  { id: 'cuerdas', nombre: 'Las cuerdas', lugar: 'Sobre una barra del marco',
    intro: 'Estás de pie en una barra del marco, por encima de las cuerdas. Delante, las graves, de color cobre, cruzan sobre las demás. Detrás tienes la fila negra de los apagadores.',
    puntos: [
      { t: 'Una, dos o tres', x: 'La mayoría de las notas tiene tres cuerdas iguales, que un solo macillo golpea a la vez. Hacia las graves pasan a ser dos y, al final, una sola, mucho más gruesa.' },
      { t: 'Cobre en las graves', x: 'Una cuerda pesada vibra más despacio y da una nota más grave. Por eso las graves llevan un hilo de cobre enrollado: ganan peso sin tener que ser larguísimas.' },
      { t: 'Los apagadores', x: 'Son piezas con fieltro que descansan sobre las cuerdas. Al bajar una tecla, su apagador se levanta y la cuerda queda libre. Al soltarla, vuelve a caer y el sonido se corta.' } ],
    reto: { p: '¿Para qué sirve el cobre de las cuerdas graves?', o: ['Para que no se oxiden', 'Para que brillen más', 'Para que pesen más'], ok: 2, e: 'Con más peso vibran más despacio, y así dan notas graves sin ser tan largas.' } },
  { id: 'tabla', nombre: 'La tabla armónica', lugar: 'Debajo de las cuerdas',
    intro: 'Has bajado a la tabla armónica, una gran lámina de madera fina. Las cuerdas pasan justo sobre tu cabeza. A alguien se le ha caído un lápiz: te sirve para comparar tamaños.',
    puntos: [
      { t: 'El puente', x: 'Este muro curvo de madera es el puente. Las cuerdas se apoyan en él y lo hacen vibrar. Como está pegado a la tabla, le pasa toda esa vibración.' },
      { t: 'La que mueve el aire', x: 'Una cuerda es tan fina que apenas mueve aire. Los especialistas dicen que es como avivar un fuego con una aguja de tejer. La tabla es grande y, al vibrar, mueve mucho aire: por eso la oímos.' },
      { t: 'Ondas dibujadas', x: 'Los anillos de luz representan la vibración que sale del puente y recorre la madera. Los hemos dibujado nosotros: en la realidad el movimiento es tan pequeño que no se ve.' } ],
    reto: { p: '¿Qué camino sigue la vibración?', o: ['Tabla, cuerda, puente y aire', 'Cuerda, puente, tabla y aire', 'Puente, aire, cuerda y tabla'], ok: 1, e: 'La cuerda mueve el puente, el puente mueve la tabla y la tabla mueve el aire.' } },
  { id: 'pedales', nombre: 'Los pedales', lugar: 'En el suelo, bajo el piano',
    intro: 'Estás en el suelo del escenario, con el piano sobre tu cabeza como si fuera un edificio. Delante tienes los tres pedales. Fíjate en cuál baja y qué se oye.',
    puntos: [
      { t: 'Derecho: resonancia', x: 'Levanta todos los apagadores a la vez. Las cuerdas siguen sonando aunque sueltes las teclas, y unas notas se mezclan con otras.' },
      { t: 'Izquierdo: una corda', x: 'En un piano de cola desplaza un poco todo el teclado. Cada macillo golpea entonces menos cuerdas y el sonido es más suave. Su nombre en italiano significa «una cuerda».' },
      { t: 'Central: elegir', x: 'En los pianos de cola mantiene solo las notas que estabas tocando al pisarlo. Las demás se apagan de forma normal al soltar su tecla.' } ],
    reto: { p: 'Quieres que todas las notas sigan sonando al soltar las teclas. ¿Qué pedal pisas?', o: ['El izquierdo', 'El derecho', 'Ninguno'], ok: 1, e: 'El pedal derecho separa todos los apagadores de las cuerdas.' } },
  { id: 'historia', nombre: 'La historia', lugar: 'Una sala de exposición',
    intro: 'Has recuperado tu tamaño. Esta sala imaginaria reúne una foto auténtica del piano más antiguo que se conserva, un esquema de su mecanismo, dos macillos ampliados y una línea del tiempo.',
    puntos: [
      { t: 'Suave y fuerte', x: 'Hacia 1700, Bartolomeo Cristofori creó en Florencia un clave «col piano e forte», con suave y fuerte. En el clave, apretar más no cambiaba el volumen. De ese nombre viene «piano».' },
      { t: 'El piano de 1720', x: 'Solo quedan tres pianos de Cristofori, en Nueva York, Roma y Leipzig. Esta foto muestra los macillos del de 1720. Tiene 54 teclas, y uno moderno, 88.' },
      { t: 'Un pianista canario', x: 'Teobaldo Power nació en Santa Cruz de Tenerife en 1848 y fue pianista y compositor. El himno de Canarias usa la melodía del Arrorró de sus «Cantos canarios», estrenados en 1880.' } ],
    reto: { p: '¿Qué novedad traía el piano frente al clave?', o: ['Tocar suave o fuerte según la fuerza del dedo', 'Tener teclas blancas y negras', 'Usar cuerdas de metal por primera vez'], ok: 0, e: 'Por eso se llamó «piano e forte»: suave y fuerte.' } }
];
