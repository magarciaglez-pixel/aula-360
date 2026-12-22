// Textos del recurso. Copia esta carpeta como fuente/<id>/ y cámbialo todo. No se publica.
export const META = { id: '_ejemplo', titulo: 'Dentro de un volcán', entrada: 'Entra en un tubo volcánico y sal a la ladera para entender cómo se formó.' };
export const PARADAS = [
  { id: 'tubo', nombre: 'El tubo', lugar: 'Bajo tierra',
    intro: 'Estás dentro de un tubo volcánico. Por aquí corría un río de lava.',
    puntos: [ { t: 'El techo', x: 'La lava de fuera se enfrió antes y formó una costra. Por dentro, la lava siguió corriendo.' }, { t: 'Las marcas', x: 'Las repisas de la pared señalan hasta dónde llegaba la lava.' }, { t: 'El suelo', x: 'El suelo es la última lava que pasó y se quedó sólida.' } ],
    reto: { p: '¿Qué se enfrió primero?', o: ['La parte de fuera', 'La parte de dentro', 'Todo a la vez'], ok: 0, e: 'El aire enfría la superficie; dentro, la lava conserva el calor.' } },
  { id: 'ladera', nombre: 'La ladera', lugar: 'Al aire libre',
    intro: 'Has salido a la ladera. Mira la forma del volcán y el mar al fondo.',
    puntos: [ { t: 'El cono', x: 'El volcán creció con las capas de muchas erupciones.' }, { t: 'Las rocas', x: 'Son oscuras porque proceden de lava basáltica.' }, { t: 'El mar', x: 'Estas islas nacieron en el fondo del océano.' } ],
    reto: { p: '¿Dónde empezó a formarse la isla?', o: ['En el fondo del mar', 'En el cielo', 'En un río'], ok: 0, e: 'Las erupciones submarinas fueron acumulando material hasta salir a la superficie.' } }
];
