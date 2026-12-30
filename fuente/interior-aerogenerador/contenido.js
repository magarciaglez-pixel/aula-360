// Textos de la visita. Fuentes de cada dato en FUENTES.md
export const META = { id: 'interior-aerogenerador', titulo: 'Dentro de un aerogenerador', entrada: 'Entra en la torre, sube a 78 metros y sigue el camino de la energía: del viento a los engranajes, a los imanes y al enchufe. Termina en El Hierro.' };
export const PARADAS = [
  { id: 'parque', nombre: 'El parque eólico', lugar: 'Junto a la costa, en Canarias',
    intro: 'Estás ante un aerogenerador de 2 megavatios. El parque es inventado, pero las medidas son las de un modelo real: el buje está a 78 metros y el rotor mide 90 metros de lado a lado. Escucha el viento.',
    puntos: [
      { t: 'Palas que se elevan', x: 'La pala funciona como el ala de un avión. El aire pasa distinto por cada cara y la presión cambia. Esa diferencia crea una fuerza, la sustentación, que hace girar el rotor. No es un ventilador: no mueve el aire, el aire lo mueve.' },
      { t: 'Un círculo enorme', x: 'Las tres palas barren un círculo de 6.362 metros cuadrados, casi como un campo de fútbol. Cuanto más grande es el círculo, más viento atraviesa el rotor y más energía se puede captar.' },
      { t: 'Por qué tan alta', x: 'Cerca del suelo, los árboles, las casas y el relieve frenan el aire. Más arriba sopla con más fuerza. Y cuenta mucho: si el viento va al doble de velocidad, lleva ocho veces más energía cada segundo.' } ],
    reto: { p: '¿Qué hace girar las palas?', o: ['Un motor que está dentro de la torre', 'La diferencia de presión entre sus dos caras', 'El peso de la pala que baja'], ok: 1, e: 'Esa diferencia crea la sustentación, la misma fuerza que sostiene un avión.' } },
  { id: 'torre', nombre: 'La torre', lugar: 'Dentro del tubo de acero',
    intro: 'Has cruzado la puerta. La torre es un tubo de acero hueco, y si miras arriba verás casi hasta el final. El personal sube en un elevador pequeño o por la escalera, siempre con arnés.',
    puntos: [
      { t: 'Anillos con tornillos', x: 'Una torre de 78 metros no cabe en un camión. Llega en cuatro tramos y se monta aquí. Cada tramo acaba en un anillo grueso, y los anillos se unen con muchos tornillos que reparten el esfuerzo por todo el borde.' },
      { t: 'Los cables', x: 'Bajan la electricidad desde lo alto. Cuando la góndola gira para buscar el viento, los cables que cuelgan se retuercen con ella. Un sistema vigila cuántas vueltas llevan para que no se dañen.' },
      { t: 'Subir la tensión', x: 'El generador produce a 690 voltios. Un transformador sube la tensión hasta unos 20.000. Así, la misma energía viaja con menos corriente, los cables se calientan menos y se pierde menos por el camino.' } ],
    reto: { p: '¿Para qué se sube la tensión antes de enviar la electricidad?', o: ['Para perder menos energía en los cables', 'Para que las palas giren más deprisa', 'Para que la torre pese menos'], ok: 0, e: 'Con más tensión hace falta menos corriente, y los cables se calientan menos.' } },
  { id: 'gondola', nombre: 'La góndola', lugar: 'A 78 metros de altura',
    intro: 'La góndola es la sala de máquinas. Para que puedas verla en marcha, giramos el eje despacio. En la realidad nadie entra con todo en movimiento: antes se para y se bloquea el rotor.',
    puntos: [
      { t: 'El eje lento', x: 'Este eje viene directo de las palas. Gira despacio, entre 9 y 19 vueltas por minuto, pero con muchísima fuerza de giro. Por eso es tan grueso: tiene que aguantarla sin romperse.' },
      { t: 'La multiplicadora', x: 'Es una caja de engranajes. Por un lado entra el eje lento y por el otro sale uno fino que gira unas 100 veces más deprisa. Hace falta porque este tipo de generador necesita mucha velocidad.' },
      { t: 'El generador', x: 'Recibe el giro del eje rápido, a unas 1.680 vueltas por minuto, y lo convierte en electricidad. Se calienta al trabajar, así que lleva ventilación.' } ],
    reto: { p: '¿Cómo cambia el giro al pasar por la multiplicadora?', o: ['Sale igual de rápido, pero en sentido contrario', 'Sale más lento y con más fuerza de giro', 'Sale más rápido y con menos fuerza de giro'], ok: 2, e: 'La multiplicadora no crea energía: gana velocidad a cambio de fuerza de giro.' } },
  { id: 'engranajes', nombre: 'Los engranajes', lugar: 'Dentro de la multiplicadora',
    intro: 'Has encogido y estás dentro de la caja de engranajes, que hemos abierto y pintado de colores para que se entienda. Gira a cámara lenta. Sigue el giro: de los planetas al eje central y de ahí a las otras ruedas.',
    puntos: [
      { t: 'Planetas y un sol', x: 'Tres ruedas azules, los planetas, ruedan por dentro de un anillo fijo. Las arrastra el eje lento. Entre las tres empujan a la rueda dorada del centro, el sol. Al ser tres, se reparten el esfuerzo.' },
      { t: 'Grande mueve a pequeña', x: 'La rueda verde tiene 84 dientes y la naranja, 20. Los dientes pasan de uno en uno, así que por cada vuelta de la verde la naranja da 84 : 20 = 4,2 vueltas. Eso es la relación de transmisión.' },
      { t: 'Tres pasos hasta 100', x: 'En cada etapa la velocidad se multiplica: 5,7 en los planetas, 4,2 en la segunda y 4,2 en la tercera. 5,7 × 4,2 × 4,2 da unas 100 vueltas de salida por cada vuelta del rotor.' } ],
    reto: { p: 'Una rueda de 60 dientes mueve a otra de 20. ¿Cuántas vueltas da la pequeña por cada una de la grande?', o: ['Tres', 'Un tercio', 'Cuarenta'], ok: 0, e: '60 : 20 = 3. La pequeña tiene menos dientes y tiene que dar más vueltas.' } },
  { id: 'generador', nombre: 'El generador', lugar: 'Entre el rotor y las bobinas',
    intro: 'Sigues siendo diminuto. Estás en el hueco entre la parte que gira y la que está quieta. En la realidad es muy estrecho; lo hemos ensanchado para que quepas. Los colores de los polos son añadidos.',
    puntos: [
      { t: 'Un imán que gira', x: 'Este cilindro es un electroimán: por sus bobinas pasa corriente y crea un campo magnético. Tiene cuatro polos, dos norte y dos sur, alternados. Aquí los ves en rojo y en azul.' },
      { t: 'Bobinas de cobre', x: 'A tu alrededor, metidas en ranuras de acero, están las bobinas fijas. No se mueven ni tocan el rotor. Cada una se ilumina cuando pasa un polo por delante: eso representa la tensión que aparece en ella.' },
      { t: 'Inducción', x: 'Cuando cambia el campo magnético que atraviesa una bobina, en ella aparece una tensión eléctrica. No se «fabrican» electrones: ya estaban en el cobre. Lo que hace el generador es empujarlos.' } ],
    reto: { p: 'El rotor magnético se para del todo delante de las bobinas. ¿Qué pasa?', o: ['Sigue saliendo la misma electricidad', 'Sale más, porque el imán está quieto', 'Deja de aparecer tensión en las bobinas'], ok: 2, e: 'Hace falta que el campo cambie. Un imán quieto ante una bobina no genera tensión.' } },
  { id: 'buje', nombre: 'El buje y la pala', lugar: 'En el centro del rotor',
    intro: 'Has vuelto a tu tamaño y estás dentro del buje, la pieza que une las tres palas. El rotor está bloqueado. Delante se abre una pala de 44 metros: mira qué hueca es.',
    puntos: [
      { t: 'Una pala hueca', x: 'Por fuera es una cáscara de fibra de vidrio y carbono pegada con resina. Por dentro, unos tabiques la recorren a lo largo e impiden que se aplaste. Así es ligera y rígida a la vez.' },
      { t: 'La corona dentada', x: 'Cada pala se une al buje con un rodamiento gigante. Un motor pequeño mueve la corona y gira la pala entera sobre sí misma. En algunos modelos lo hace un cilindro hidráulico.' },
      { t: 'Frenar sin frenos', x: 'Con demasiado viento, las palas se ponen de canto. El aire resbala, casi no empuja y el rotor se detiene. Ese es el freno principal. El de disco sirve de apoyo en emergencias y para mantenerlo parado.' } ],
    reto: { p: 'Llega un temporal. ¿Cómo se detiene el rotor?', o: ['Girando las palas para ponerlas de canto', 'Apretando solo el freno de disco', 'Plegando las palas contra la torre'], ok: 0, e: 'De canto, el viento casi no las empuja. El freno de disco es solo un apoyo.' } },
  { id: 'techo', nombre: 'El techo', lugar: 'Sobre la góndola, a unos 80 metros',
    intro: 'Has salido por la trampilla. Aquí solo sube personal formado, con arnés enganchado y el rotor parado. Mira las palas de cerca, el mar y el resto del parque funcionando.',
    puntos: [
      { t: 'Medir el viento', x: 'Las cazoletas giran más o menos deprisa según la velocidad del viento y la veleta señala de dónde viene. Con esos datos, un ordenador decide si la máquina arranca, se orienta o se detiene.' },
      { t: 'Ni poco ni demasiado', x: 'Este tipo de máquina arranca con unos 3 o 4 metros por segundo. Entre 21 y 25, según el modelo, se detiene para no dañarse. Por eso a veces ves un aerogenerador quieto en un día de mucho viento.' },
      { t: 'El límite de Betz', x: 'Ningún rotor puede quedarse con toda la energía del viento. Si lo hiciera, el aire se pararía detrás y no dejaría pasar al siguiente. El máximo posible es un 59 %, y las máquinas reales captan algo menos.' } ],
    reto: { p: 'Hay un temporal y los aerogeneradores están parados. ¿Por qué?', o: ['Porque el viento fuerte ya no tiene energía', 'Para protegerse, porque superan su límite', 'Porque ese día nadie usa electricidad'], ok: 1, e: 'Cada modelo tiene una velocidad máxima. Si el viento la supera, la máquina se detiene.' } },
  { id: 'hierro', nombre: 'El Hierro', lugar: 'Central de Gorona del Viento',
    intro: '¿Y cuando no hay viento? Estás en una recreación del depósito superior de Gorona del Viento, en un cráter volcánico de El Hierro. Funciona como una batería, pero de agua.',
    puntos: [
      { t: 'Una batería de agua', x: 'Caben unos 380.000 metros cúbicos. Cuando sobra viento, unas bombas suben agua hasta aquí. Cuando falta, el agua baja más de 650 metros por una tubería y mueve unas turbinas que generan electricidad.' },
      { t: 'Cinco sin engranajes', x: 'Son cinco aerogeneradores de 2,3 megavatios. Este modelo no lleva multiplicadora: el rotor mueve directamente un generador muy ancho, con muchos polos, que trabaja a poca velocidad.' },
      { t: '18 días seguidos', x: 'En 2018, El Hierro cubrió toda su demanda eléctrica con renovables durante 18 días seguidos. No es así todo el año: si faltan viento y agua, arranca la central de gasoil.' } ],
    reto: { p: 'Es de noche, sopla mucho viento y casi nadie gasta luz. ¿Qué conviene hacer?', o: ['Encender la central de gasoil', 'Vaciar el depósito de arriba', 'Subir agua al depósito de arriba'], ok: 2, e: 'La energía que sobra se guarda como agua en alto y se recupera cuando hace falta.' } }
];
