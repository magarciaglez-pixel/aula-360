/* CATÁLOGO DE EXPERIENCIAS
   Para añadir una: 1) crea la carpeta experiencias/<id>/ con su index.html y su portada.jpg (960×600);
   2) copia un bloque de EXPERIENCIAS, cambia los datos y ponlo el primero de la lista. */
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
