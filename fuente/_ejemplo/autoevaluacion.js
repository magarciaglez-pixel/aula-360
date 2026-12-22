const AUTOEVALUACION = { actividades: [
  { t: 'opcion', p: 'Pregunta', o: ['A', 'B', 'C', 'D'], ok: 0, e: 'Por qué es correcta.', parada: 'Nombre de la parada' },
  { t: 'vf', p: 'Afirmación', ok: true, e: 'Explicación.', parada: '…' },
  { t: 'ordenar', p: 'Ordena…', pasos: ['En', 'el', 'orden correcto'], e: 'Explicación.', parada: '…' },
  { t: 'parejas', p: 'Une…', pares: [['A', '1'], ['B', '2'], ['C', '3']], e: 'Explicación.', parada: '…' },
  { t: 'clasificar', p: 'Clasifica…', grupos: ['Uno', 'Otro'], items: [['Va en Uno', 0], ['Va en Otro', 1]], e: 'Explicación.', parada: '…' }
] };
