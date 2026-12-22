// Textos de la visita. Cambia aquí cualquier frase, pregunta o respuesta.
// Cada parada: nombre, lugar, intro, puntos (3), reto { p: pregunta, o: opciones, ok: índice de la correcta, e: explicación }
export const META = { id: 'estacion-espacial', titulo: 'Visita a la Estación Espacial Internacional', entrada: 'Entra en los módulos, asómate a la Cúpula y sal a dar un paseo espacial. Son nueve paradas, con un reto en cada una.' };
export const PARADAS = [
  { id: 'llegada', nombre: 'Llegada', lugar: 'Fuera de la estación',
    intro: 'Flotas frente a la Estación Espacial Internacional, a unos 400 km de altura. Viaja a 27.600 km/h. Mira a tu alrededor y debajo de ti: ahí está la Tierra.',
    puntos: [
      { t: 'Paneles solares', x: 'Ocho grandes alas giran para seguir al Sol y convierten su luz en electricidad. Cuando la estación pasa por la sombra de la Tierra, funciona con baterías.' },
      { t: 'Un puzle gigante', x: 'El primer módulo, Zarya, se lanzó en 1998. La estación se montó en órbita pieza a pieza, en más de 40 vuelos. Siempre ha habido alguien viviendo en ella desde noviembre del año 2000.' },
      { t: 'Su tamaño', x: 'Mide 109 metros de punta a punta, más o menos como un campo de fútbol, y pesa unas 420 toneladas.' } ],
    reto: { p: '¿Cuánto tarda la estación en dar una vuelta a la Tierra?', o: ['Unos 90 minutos', 'Un día entero', 'Un mes'], ok: 0, e: 'A 27.600 km/h, da la vuelta al planeta en cerca de hora y media.' } },
  { id: 'unity', nombre: 'Unity', lugar: 'El comedor',
    intro: 'Unity une varias partes de la estación, y aquí está la mesa donde come la tripulación. No hay sillas: nadie las necesita. Los pies se sujetan en barras.',
    puntos: [
      { t: 'La comida', x: 'Mucha comida llega deshidratada o en bolsas. Se añade agua, se calienta y se come directamente del envase. Todo se pega a la mesa con velcro para que no salga volando.' },
      { t: 'Agua que flota', x: 'Sin peso aparente, el agua no cae: forma bolas. La tensión superficial tira de ella por igual en todas direcciones, y la esfera es la forma que menos superficie ocupa.' },
      { t: 'Tortillas de trigo', x: 'El pan suelta migas, y las migas flotan: pueden entrar en los ojos o en los aparatos. Por eso se usan tortillas de trigo.' } ],
    reto: { p: '¿Por qué se comen tortillas de trigo en vez de pan?', o: ['Porque pesan menos', 'Porque casi no sueltan migas', 'Porque el pan se congela'], ok: 1, e: 'Las migas flotarían por toda la estación.' } },
  { id: 'destiny', nombre: 'Destiny', lugar: 'Laboratorio de Estados Unidos',
    intro: 'Estás en el laboratorio Destiny. Las cuatro paredes están llenas de armarios con experimentos: aquí el techo y el suelo también se aprovechan.',
    puntos: [
      { t: 'Llamas redondas', x: 'En la Tierra, el aire caliente sube y estira la llama. Aquí no sube, así que la llama es una bola azulada. Estudiarla ayuda a mejorar motores y a prevenir incendios.' },
      { t: '¿Por qué flotas?', x: 'No es porque falte gravedad: a esta altura es casi un 90 % de la que notas en tu casa. Flotas porque la estación y todo lo que lleva dentro caen a la vez alrededor de la Tierra, sin llegar nunca al suelo.' },
      { t: 'La caja de guantes', x: 'Es una caja cerrada con guantes incorporados. Sirve para trabajar con líquidos, llamas o muestras sin que nada escape y flote por la cabina.' } ],
    reto: { p: '¿Por qué flotan los astronautas?', o: ['Porque en el espacio no hay gravedad', 'Porque la estación tiene imanes', 'Porque caen junto con la estación alrededor de la Tierra'], ok: 2, e: 'Están en caída libre continua. La gravedad sigue ahí: es la que mantiene la estación en órbita.' } },
  { id: 'harmony', nombre: 'Harmony', lugar: 'Los dormitorios',
    intro: 'En Harmony hay cuatro cabinas del tamaño de una cabina de teléfono: una en cada pared, y también en el techo y en el suelo. Para dormir, da igual dónde esté «arriba».',
    puntos: [
      { t: 'Dormir sin cama', x: 'Se duerme dentro de un saco sujeto a la pared, para no ir chocando con las cosas. Los brazos suelen quedarse flotando hacia delante.' },
      { t: 'Aire en movimiento', x: 'Aquí el aire caliente no sube solo. Sin ventiladores, el aire que espiras se quedaría alrededor de tu cabeza. Por eso siempre se oye un zumbido.' },
      { t: '¿Qué hora es?', x: 'Con 16 amaneceres al día, el Sol no sirve de reloj. La tripulación usa la hora universal (UTC), la misma que hay en Canarias en invierno.' } ],
    reto: { p: '¿Para qué hacen falta ventiladores en los dormitorios?', o: ['Para que no se acumule el aire espirado', 'Para que no haga ruido', 'Para empujar la estación'], ok: 0, e: 'El aire espirado lleva dióxido de carbono, y hay que moverlo y limpiarlo.' } },
  { id: 'columbus', nombre: 'Columbus', lugar: 'Laboratorio de Europa',
    intro: 'Columbus es el laboratorio de la Agencia Espacial Europea, y está aquí desde 2008. España es uno de los países que participan en la agencia.',
    puntos: [
      { t: 'Un huerto espacial', x: 'Con luces LED de color rosado se cultivan verduras. En 2015, la tripulación comió por primera vez lechuga cultivada en este huerto. Las raíces no saben dónde está «abajo», así que el agua hay que guiarla.' },
      { t: 'Pedro Duque', x: 'En octubre de 2003, el astronauta español Pedro Duque pasó unos diez días en la estación con la Misión Cervantes e hizo experimentos de biología, física y observación de la Tierra.' },
      { t: 'El cuerpo cambia', x: 'Al no sostener su peso, los huesos pierden entre un 1 y un 1,5 % de densidad al mes si no se hace ejercicio. Estudiarlo ayuda también a tratar la osteoporosis en la Tierra.' } ],
    reto: { p: '¿Qué comió la tripulación en 2015, cultivado en la estación?', o: ['Fresas', 'Patatas', 'Lechuga'], ok: 2, e: 'Era lechuga romana roja.' } },
  { id: 'kibo', nombre: 'Kibo', lugar: 'Laboratorio de Japón',
    intro: 'Kibo significa «esperanza» en japonés. Con 11,2 metros de largo, es el módulo más grande de la estación. Al fondo tiene dos ventanas y una pequeña esclusa.',
    puntos: [
      { t: 'La esclusa', x: 'Es una cámara con dos puertas que nunca se abren a la vez. Permite sacar experimentos y satélites pequeños al exterior sin que se escape el aire y sin que nadie tenga que salir.' },
      { t: 'Robots voladores', x: 'Unos robots con forma de cubo, llamados Astrobee, se mueven por la estación impulsándose con ventiladores. Pueden grabar vídeo o ayudar en experimentos.' },
      { t: 'Las ventanas', x: 'Desde ellas se vigila el brazo robótico japonés, que mueve experimentos en una terraza exterior abierta al espacio.' } ],
    reto: { p: '¿Por qué la esclusa tiene dos puertas?', o: ['Para que entre más luz', 'Para que no se escape el aire', 'Por si una se atasca'], ok: 1, e: 'Primero se cierra una y se saca el aire; solo entonces se abre la otra.' } },
  { id: 'tranquility', nombre: 'Tranquility', lugar: 'Gimnasio y baño',
    intro: 'Tranquility tiene máquinas de ejercicio, un baño y los equipos que limpian el aire y el agua. Aquí se cuida la salud de la tripulación.',
    puntos: [
      { t: 'Correr atados', x: 'La cinta está en la pared. Unas correas elásticas tiran del cuerpo hacia ella para poder correr. La tripulación hace unas dos horas de ejercicio al día.' },
      { t: 'El baño', x: 'El inodoro no usa agua: funciona con una corriente de aire que aspira. Hay que sujetarse bien con los pies antes de usarlo.' },
      { t: 'Agua reciclada', x: 'Se recupera el 98 % del agua, también la del sudor, la respiración y la orina. Después de limpiarla, vuelve a ser potable.' } ],
    reto: { p: '¿Por qué hacen unas dos horas de ejercicio al día?', o: ['Para no perder músculo ni hueso', 'Para producir electricidad', 'Para entrar en calor'], ok: 0, e: 'Sin peso que sostener, el cuerpo se debilita muy rápido.' } },
  { id: 'cupola', nombre: 'Cúpula', lugar: 'El mirador',
    intro: 'Este es el lugar favorito de muchos astronautas. Estás mirando hacia la Tierra a través de la Cúpula, con sus siete ventanas. Espera un momento y verás cómo se mueve.',
    puntos: [
      { t: 'Siete ventanas', x: 'Hay seis a los lados y una redonda en el centro, de unos 80 cm. Desde aquí se dirigen el brazo robótico y la llegada de naves.' },
      { t: '¿Qué ves abajo?', x: 'Al llegar pasas cerca de Canarias, con el Sáhara a la derecha. Avanzas hacia la península ibérica. Aquí el tiempo va más rápido que en la realidad.' },
      { t: 'Contraventanas', x: 'Cada ventana tiene una tapa exterior. Se cierra para protegerla de pequeños meteoritos y de basura espacial.' } ],
    reto: { p: '¿Cuántos amaneceres ve la tripulación en 24 horas?', o: ['1', '16', '100'], ok: 1, e: 'Uno por cada vuelta a la Tierra: 16 vueltas, 16 amaneceres.' } },
  { id: 'paseo', nombre: 'Paseo espacial', lugar: 'En el exterior',
    intro: 'Has salido al vacío. Estás en la gran viga que sostiene los paneles, y a tu lado trabaja un astronauta. Aquí no se oye nada, salvo tu respiración.',
    puntos: [
      { t: 'El traje', x: 'Es como una nave para una sola persona: da oxígeno, mantiene la presión y regula la temperatura. Fuera se puede pasar de unos 120 °C al sol a unos 150 °C bajo cero a la sombra.' },
      { t: 'El brazo robótico', x: 'El Canadarm2 mide más de 17 metros y tiene siete articulaciones. Mueve piezas, atrapa naves y puede llevar a un astronauta en su extremo.' },
      { t: 'Seis horas fuera', x: 'Un paseo espacial suele durar unas seis horas y media. Se ensaya muchas veces en la Tierra, bajo el agua, en una piscina enorme.' } ],
    reto: { p: '¿Por qué van siempre atados con un cable?', o: ['Para hablar por radio', 'Para no alejarse flotando', 'Para recibir comida'], ok: 1, e: 'Si se soltaran, seguirían alejándose, porque no hay aire que los frene.' } }
];
