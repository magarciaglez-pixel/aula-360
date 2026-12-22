# Guía para crear recursos de Aula 360

Cada recurso es una visita inmersiva en 3D (WebXR) para alumnado de la ESO, de 12 a 16 años, con su autoevaluación. Se ve en gafas Meta Quest, ordenador, tableta y móvil. Todo en español de España.

## Pasos

1. `npm install` (three, esbuild, playwright-core, iwer).
2. Elige tema: lee `catalogo.js` y `TEMAS.md`. No repitas lugar ni enfoque. Prioriza las materias con menos recursos y no repitas la materia principal de los tres últimos.
3. Documéntate con dos o más fuentes fiables (museos, universidades, agencias, organismos oficiales). Anota las fuentes en `fuente/<id>/FUENTES.md` con el dato que apoya cada una. **Dato que no confirmes, dato que no pones.**
4. Copia `fuente/_ejemplo/` en `fuente/<id>/` (id en minúsculas y guiones) y escribe `contenido.js`, `visita.js` y `autoevaluacion.js`.
5. `npm run crear <id>` une todo en `experiencias/<id>/`.
6. `npm run comprobar <id> -- --rapido` mientras trabajas; mira `capturas/<id>/hoja*.jpg` y corrige. Para un encuadre concreto: `-- --mira parada,giro,inclinación`.
7. Portada: `npm run comprobar <id> -- --portada parada,giro,inclinación`. Mírala: tiene que entenderse el lugar de un vistazo.
8. Añade la ficha al principio de `EXPERIENCIAS` en `catalogo.js` y tacha el tema en `TEMAS.md`.
9. `npm run comprobar <id>` completo. Tiene que terminar en «Todo correcto». Mira todas las hojas, `gafas*.jpg`, `auto*.png` y `web.jpg`.
10. Guarda en `main` y sube. La web se actualiza sola en uno o dos minutos.

## Calidad mínima

- **6 a 8 paradas**, cada una un lugar distinto de verdad (no el mismo escenario con otro texto), en un recorrido con sentido.
- Mira las cuatro direcciones de cada parada: nada vacío, sin huecos negros, sin objetos que flotan o se cruzan, sin caras vistas por dentro. El motivo principal queda delante y se reconoce sin leer.
- Escala real en metros. Los ojos están en `ojo` (1,6 m sobre el suelo). Nada a menos de 0,6 m.
- Detalle a tres distancias: cerca (0,6–3 m), medio y fondo. Un poco de movimiento por parada (agua, polvo, máquinas, animales), nunca de la cámara: marea.
- La luz crea ambiente: una fuente principal clara y relleno suave. Ni quemado ni plano.
- Límites por vista: 450.000 triángulos y 140 llamadas de dibujo. Une piezas con `Lote` y repite con `dispersar`. Archivo final de menos de 12 MB.
- Sin nada externo al abrir la visita: fuentes, scripts e imágenes van dentro del archivo.
- Nada de personajes, logotipos, obras con derechos de autor ni fotografías de personas reconocibles (los retratos pintados o esculpidos de dominio público sí). Las personas históricas se nombran en los textos; si hace falta una figura, que sea genérica y sencilla.

## Realismo

La visita tiene que parecerse al lugar real todo lo posible.

- **Lo que existe se muestra con imágenes reales.** En un museo, los cuadros son reproducciones reales de esas obras; lo mismo con mapas, manuscritos, mosaicos, murales, partituras, fotos de la Luna o del fondo marino. **Nunca dibujes una imitación de una obra real ni la hagas pasar por auténtica.**
- **Búscalas y bájalas** con `node herramientas/imagen.mjs buscar "…"` y `bajar <id> <nombre> "File:…" [ancho]`: guarda la imagen y sus créditos. También valen las colecciones abiertas de museos y NASA; entonces rellena `creditos.json` a mano.
- **Licencias:** solo dominio público, CC0, CC BY o CC BY-SA. Una obra es de dominio público en España si su autor murió hace más de 80 años, así que Picasso, Dalí o Miró no se pueden usar. Mira cada imagen antes de usarla y comprueba que es la obra que dices.
- **Con calma:** Wikimedia limita las descargas. Baja las imágenes de una en una, con pausas, y respeta la espera que indique un error 429. Si «buscar» falla, encuentra el nombre exacto del archivo con WebSearch y usa «bajar».
- **Fidelidad:** no recortes, deformes ni retoques las obras. Usa `cuadro({ img, ancho, alto })` con sus medidas reales y confirma en qué museo y sala están. Si reúnes obras de sitios distintos, dilo en la introducción.
- **Escenarios:** si hay una foto esférica de 360° real, libre y de calidad (4096×2048 o más), úsala con `panorama(img)`. Si no, modela el lugar a partir de fotos y planos reales: proporciones, materiales, colores y luz. Las texturas de piedra, madera o tierra, mejor de fotografías libres.
- **Detalle:** bordes redondeados, desgaste, variación de color, sombras de contacto y objetos propios del lugar. Evita superficies lisas y formas básicas sin trabajar.
- **Lo que no se puede fotografiar** (una célula, un átomo, la Roma antigua) se reconstruye con rigor, y la introducción dice que es una recreación.
- **Si la red bloquea las imágenes**, no elijas un tema que dependa de ellas (museos, arte, manuscritos): haz otro que se pueda modelar bien. Dilo en el mensaje final: «No he podido descargar imágenes reales porque la red no lo permite».

## Textos

- Claros para 12 a 16 años, frases cortas, voz activa, tuteo. Explica cada término nuevo. Introducción de 260 caracteres como mucho; punto, 270; título de punto, 24.
- Cada punto explica un porqué o un cómo, no solo un nombre, y habla de algo que se ve ahí. Corrige una idea equivocada frecuente en al menos una parada.
- Cada reto se responde con lo que se ha visto en su parada. Opciones de longitud parecida y la correcta en posiciones variadas. Los errores deben ser creíbles.
- Relaciónalo con Canarias solo cuando sea cierto y natural.
- Temas delicados (guerra, esclavitud, religión, política): rigor, respeto y sin tomar partido. Nada de violencia explícita, contenido sexual, autolesiones, drogas ni instrucciones peligrosas. Si el tema puede impresionar, pon `aviso` en la ficha. Los pueblos y religiones se tratan con respeto y sin tópicos.

## Autoevaluación (`autoevaluacion.js`)

De 8 a 10 actividades, con 4 tipos o más: `opcion`, `vf`, `ordenar`, `parejas`, `clasificar` (formato en `_ejemplo`). Van de recordar a aplicar: al menos dos plantean una situación nueva. Cubren todo el recorrido, y `parada` dice dónde repasar. No copies los retos tal cual. `e` explica por qué, en una o dos frases.

## Motor

`iniciar({ id, PARADAS, ESCENAS, preparar?, entrar?, mover?, inicio? })`. `ESCENAS` tiene una función por id de parada, que se ejecuta al entrar por primera vez y devuelve:

| Campo | Qué es |
|---|---|
| `grupo` | `THREE.Group` con todo, luces incluidas |
| `ojo` | `V(x, y, z)`, posición de los ojos. Se mira hacia −Z |
| `giro`, `incl` | giro e inclinación iniciales, en radianes (giro positivo: a la izquierda) |
| `puntos` | tres `V`, uno por punto de información, en el orden de `contenido.js` |
| `puertas` | `{ sig: V, ant: V }`, los accesos a la parada siguiente y a la anterior |
| `anim(t, dt)` | animación por cuadro |
| `sonido` | `sala`, `viento`, `agua`, `cueva`, `corazon`, `respiracion` o `silencio` |
| `fondo`, `niebla`, `env`, `exposicion` | color de fondo, `[color, densidad]`, luz de ambiente (0–1) y exposición |

- `motor/piezas.js`: `V`, `at` (matriz de posición y giro), `R`/`seed` (azar repetible), `Lote` (`box`, `rbox`, `bar`, `tube`, `add`, `fin`), `lienzo` (textura dibujada). Los materiales de `Lote` necesitan `vertexColors: true`.
- `motor/entorno.js`: `cielo`, `luzDia`, `terreno`, `tunel`, `mar`, `rocaGeo`, `dispersar`, `motas`, `material`, `fbm`, `mezclaColor`. Llama a `userData.anim(t)` de cielo, mar y motas.
- `fuente/estacion-espacial/` es el ejemplo de interiores con mucho detalle; `fuente/_ejemplo/`, el de exteriores y cuevas.
- El corazón (`experiencias/corazon/`) tiene un motor anterior: no lo toques con estas herramientas.
- No cambies `motor/`, `herramientas/`, `autoevaluacion/index.html` ni `index.html` para resolver un recurso concreto. Si algo del motor falla, arréglalo solo si puedes comprobar también `estacion-espacial`.

## Si algo no sale

No publiques un recurso a medias ni con datos sin confirmar. Es mejor un día sin recurso que uno malo.
