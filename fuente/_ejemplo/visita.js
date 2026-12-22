import * as T from 'three';
import { iniciar } from '../../motor/motor.js';
import { V, R, seed } from '../../motor/piezas.js';
import { fbm, cielo, luzDia, material, terreno, tunel, mar, rocaGeo, dispersar, motas, mezclaColor } from '../../motor/entorno.js';
import { META, PARADAS } from './contenido.js';
const ESCENAS = {
  // El visitante está en «ojo», con los ojos a esa altura, y mira hacia −Z. Medidas en metros.
  tubo() { seed(3); const G = new T.Group();
    G.add(tunel({ puntos: [V(0, 0, 7), V(0, 0, 0), V(.6, .1, -6), V(-1, .4, -13), V(-4, .6, -20)], radio: (t, a) => a < -.75 ? 1.75 : 2.5 + (Math.abs(a + .25) < .09 ? -.32 : 0), color: (x, y) => mezclaColor(0x5d3a2a, 0x8a6048, fbm(x * .8 + 9, y * 2 + 5)) }));
    const l = new T.PointLight(0xffc68a, 26, 16, 1.5); l.position.set(-1.2, -.6, -4.5); const l2 = new T.PointLight(0xffe2b8, 9, 9, 1.5); l2.position.set(.8, .8, .5); G.add(l, l2, new T.HemisphereLight(0xffd9b0, 0x3a2418, .5));
    G.add(dispersar(rocaGeo(.25, .5, 2), material(), Array.from({ length: 40 }, () => ({ p: V(R(-1.4, 1.4), -1.75, R(-12, 3)), s: R(.4, 1.3), c: 0x6b4a39 })))); const m = motas({ n: 120, caja: 8, tam: .015, color: 0xffd9a8 }); G.add(m);
    return { grupo: G, ojo: V(0, 0, 0), sonido: 'cueva', env: .05, niebla: [0x120a06, .045], puntos: [V(.3, 2.1, -4), V(-2, -.55, -3.5), V(.5, -1.6, -3.5)], puertas: { sig: V(-.8, .2, -11) }, anim: (t, dt) => m.userData.anim(t, dt) }; },
  ladera() { seed(4); const G = new T.Group(), sol = V(-.5, .55, -.4), alto = (x, z) => { const d = Math.hypot(x - 60, z + 230); return Math.max(0, 1 - d / 210) ** 1.5 * 150 * (d < 18 ? .985 : 1) + (fbm(x * .03 + 50, z * .03 + 50) - .5) * 14 * Math.min(1, Math.hypot(x, z) / 40) + (fbm(x * .4 + 9, z * .4 + 9) - .5) * .7 - Math.max(0, -x - 60) * .3; }, b = alto(0, 0);
    const c = cielo({ sol }), a = mar({ y: b - 12, tam: 3000, sol }); G.add(c, a, luzDia({ sol }), terreno({ tam: 900, seg: 190, alto, color: (x, y, z, n) => mezclaColor(mezclaColor(0x3b302b, 0x7a4a34, fbm(x * .02 + 3, z * .02 + 8) * 1.4 - .2), 0x5f6b3a, y < b + 14 ? (n - .8) * 3 * fbm(x * .1 + 30, z * .1 + 30) : 0) }));
    G.add(dispersar(rocaGeo(.5, .45, 3), material({ escala: 2 }), Array.from({ length: 170 }, () => { const x = R(-32, 32), z = R(-45, 14); return Math.hypot(x, z) < 2.5 ? null : { p: V(x, alto(x, z), z), s: R(.2, 1.6), c: 0x4b3f39 }; }).filter(Boolean)));
    return { grupo: G, ojo: V(0, b + 1.6, 0), giro: 0, incl: .05, sonido: 'viento', env: .25, fondo: 0xcfe3f2, niebla: [0xcfe3f2, .0011], puntos: [V(45, b + 70, -190), V(-3, b + .6, -7), V(-160, b - 8, -120)], puertas: { ant: V(1.5, b + 1, 6) }, anim: t => { c.userData.anim(t); a.userData.anim(t); } }; }
};
iniciar({ id: META.id, PARADAS, ESCENAS });
