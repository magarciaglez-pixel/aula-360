/* CATÁLOGO DE EXPERIENCIAS. Los recursos nuevos van los primeros de EXPERIENCIAS. Cómo se crean: GUIA.md */
const MATERIAS = [
  // id, nombre, cursos, grupo (los grupos solo ordenan la página; las materias son las del currículo de la ESO en Canarias)
  ['biologia-y-geologia', 'Biología y Geología', [1, 3, 4], 'Ciencias y tecnología'],
  ['fisica-y-quimica', 'Física y Química', [2, 3, 4], 'Ciencias y tecnología'],
  ['matematicas', 'Matemáticas', [1, 2, 3, 4], 'Ciencias y tecnología'],
  ['tecnologia-y-digitalizacion', 'Tecnología y Digitalización', [1, 2, 3], 'Ciencias y tecnología'],
  ['tecnologia', 'Tecnología', [4], 'Ciencias y tecnología'],
  ['digitalizacion', 'Digitalización', [4], 'Ciencias y tecnología'],
  ['cultura-y-ciudadania-digital', 'Cultura y Ciudadanía Digital', [3], 'Ciencias y tecnología'],
  ['geografia-e-historia', 'Geografía e Historia', [1, 2, 3, 4], 'Sociedad y pensamiento'],
  ['historia-y-geografia-de-canarias', 'Historia y Geografía de Canarias', [3], 'Sociedad y pensamiento'],
  ['educacion-en-valores', 'Educación en Valores Cívicos y Éticos', [1], 'Sociedad y pensamiento'],
  ['filosofia', 'Filosofía', [4], 'Sociedad y pensamiento'],
  ['economia-personal-y-social', 'Economía Personal y Social', [3], 'Sociedad y pensamiento'],
  ['economia-y-emprendimiento', 'Economía y Emprendimiento', [4], 'Sociedad y pensamiento'],
  ['formacion-y-orientacion', 'Formación y Orientación Personal y Profesional', [4], 'Sociedad y pensamiento'],
  ['lengua-castellana', 'Lengua Castellana y Literatura', [1, 2, 3, 4], 'Lenguas'],
  ['lengua-extranjera', 'Lengua Extranjera', [1, 2, 3, 4], 'Lenguas'],
  ['segunda-lengua-extranjera', 'Segunda Lengua Extranjera', [1, 2, 3, 4], 'Lenguas'],
  ['latin', 'Latín', [4], 'Lenguas'],
  ['cultura-clasica', 'Cultura Clásica', [3], 'Lenguas'],
  ['plastica-visual-y-audiovisual', 'Educación Plástica, Visual y Audiovisual', [1, 2, 3], 'Artes y movimiento'],
  ['expresion-artistica', 'Expresión Artística', [4], 'Artes y movimiento'],
  ['musica', 'Música', [1, 2, 3, 4], 'Artes y movimiento'],
  ['educacion-fisica', 'Educación Física', [1, 2, 3, 4], 'Artes y movimiento']
];

const EXPERIENCIAS = [
  {
    id: 'interior-aerogenerador', titulo: 'Dentro de un aerogenerador', fecha: '2026-12-30',
    alt: 'Aerogenerador blanco de tres palas en una llanura seca junto a la costa, con montañas al fondo',
    resumen: 'El alumnado entra en la torre, sube a la góndola, se mete entre engranajes y bobinas, sale al techo y termina en el depósito de Gorona del Viento, en El Hierro.',
    datos: ['8 paradas', '24 puntos de información', '8 retos con sello', 'Con engranajes en movimiento'],
    encaje: [
      ['tecnologia', [4], 'Transformación de la energía, multiplicadora, control automático y energías renovables.'],
      ['tecnologia-y-digitalizacion', [2, 3], 'Engranajes y relación de transmisión; estructuras y materiales.'],
      ['fisica-y-quimica', [2, 3, 4], 'Energía, inducción electromagnética, tensión y corriente.'],
      ['historia-y-geografia-de-canarias', [3], 'La energía en las islas: El Hierro y su central hidroeólica.'],
      ['matematicas', [2, 3], 'Proporciones con dientes y vueltas, y potencias.']
    ],
    clase: [
      ['Antes', 'Pregunta qué hay dentro de un aerogenerador y si gira por un motor. Cada pareja dibuja su idea.'],
      ['Durante', 'Una persona lleva las gafas y describe lo que ve; el resto la sigue en pantalla y ordena el camino de la energía.'],
      ['Después', 'Contad los dientes del plato y de los piñones de una bicicleta. Calculad las vueltas de la rueda por pedalada y comparad con la multiplicadora.']
    ],
    aviso: 'Una parada está sobre la góndola, a unos 80 metros de altura. Avísalo antes a quien tenga vértigo; se puede saltar desde el mapa.'
  },
  {
    id: 'interior-piano', titulo: 'Dentro de un piano de cola', fecha: '2026-12-23',
    alt: 'Interior de un piano de cola visto desde muy cerca: cuerdas, apagadores negros y barras doradas',
    resumen: 'El alumnado encoge hasta los 8 centímetros, camina por las teclas, ve golpear un macillo a cámara lenta y descubre de dónde sale el sonido.',
    datos: ['8 paradas', '24 puntos de información', '8 retos con sello', 'Con sonido'],
    encaje: [
      ['musica', [1, 2, 3, 4], 'Cómo suena un piano, sus partes, los pedales, la dinámica y su historia.'],
      ['fisica-y-quimica', [2, 4], 'Vibración, frecuencia y transmisión del sonido.'],
      ['tecnologia-y-digitalizacion', [1, 2, 3], 'Palancas y mecanismos: de la tecla al macillo.'],
      ['historia-y-geografia-de-canarias', [3], 'Teobaldo Power, los «Cantos canarios» y el himno de Canarias.']
    ],
    clase: [
      ['Antes', 'Pregunta si el piano es un instrumento de cuerda o de percusión. Cada pareja escribe una razón.'],
      ['Durante', 'Una persona lleva las gafas y describe lo que ve; el resto la sigue en pantalla y dibuja el camino que va de la tecla al aire.'],
      ['Después', 'Estirad una goma elástica al aire y luego sobre una caja. Explicad la diferencia con las palabras «puente» y «tabla armónica».']
    ]
  },
  {
    id: 'estacion-espacial', titulo: 'Visita a la Estación Espacial Internacional', fecha: '2026-12-22',
    alt: 'Vista desde la Cúpula de la estación: el estrecho de Gibraltar y la península ibérica',
    resumen: 'El alumnado recorre los módulos por dentro, se asoma a la Cúpula mientras sobrevuela Canarias y termina con un paseo espacial.',
    datos: ['9 paradas', '27 puntos de información', '9 retos con sello', 'Visita guiada de unos 8 minutos'],
    encaje: [
      ['fisica-y-quimica', [2, 4], 'Gravedad y caída libre: por qué flotan los astronautas.'],
      ['tecnologia-y-digitalizacion', [2, 3], 'Energía solar, robots y reciclaje del agua.'],
      ['geografia-e-historia', [1], 'La Tierra vista desde el espacio y la cooperación entre países.'],
      ['biologia-y-geologia', [3], 'Qué les pasa a los huesos y los músculos sin peso que sostener.']
    ],
    clase: [
      ['Antes', 'Pregunta por qué flotan los astronautas y anota las respuestas sin corregirlas.'],
      ['Durante', 'Una persona lleva las gafas y describe lo que ve; el resto la sigue en pantalla y anota un dato por parada.'],
      ['Después', 'Vuelve a la pregunta inicial. Quien pensaba «porque no hay gravedad» explica qué ha cambiado.']
    ]
  },
  {
    id: 'corazon', titulo: 'Viaje al interior del corazón', fecha: '2026-12-21',
    alt: 'Modelo del corazón humano con sus partes señaladas',
    resumen: 'El alumnado entra en el corazón y sigue la sangre desde la aurícula derecha hasta la aorta, con las válvulas en movimiento.',
    datos: ['9 paradas', '8 preguntas', 'Latido con sonido'],
    encaje: [
      ['biologia-y-geologia', [3], 'Aparato circulatorio: recorrido de la sangre, válvulas y circulación doble.']
    ],
    clase: [
      ['Antes', 'Cada equipo ordena unas tarjetas con las partes del circuito y hace una foto del resultado.'],
      ['Durante', 'Tres estudiantes hacen el recorrido por relevos, con tres paradas cada uno. El resto sigue la visita en pantalla.'],
      ['Después', 'El equipo corrige el orden y añade condiciones: «si el ventrículo se contrae, la válvula se cierra».']
    ],
    aviso: 'Las paredes laten y los glóbulos rojos pasan cerca. Avísalo antes, porque puede impresionar a algunas personas.'
  }
];
