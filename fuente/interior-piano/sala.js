// Auditorio inventado, en metros, en las mismas coordenadas que el piano. El público está hacia +x.
import * as T from 'three';
import { V, at, R, seed, Lote } from '../../motor/piezas.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M } from './materiales.js';
let memo;
export function auditorio() {
  if (memo) return memo.clone(); seed(31); const G = new T.Group(), L = new Lote();
  // tarima
  for (let i = 0; i < 74; i++) { const x = -6.4 + i * .14; let z = -8 + R(0, 1.2); L.box(M.roble, .1375, .03, z + 8, at(x, -.015, (z - 8) / 2), [0x8f6239, 0x825731, 0x996d40][i % 3]); while (z < 7.5) { const l = Math.min(R(1.6, 2.8), 7.5 - z); L.box(M.roble, .1375, .03, l - .003, at(x, -.015, z + l / 2), [0x8f6239, 0x855a33, 0x996d40, 0x7a502c, 0x8b5f38][Math.floor(R(0, 5))]); z += l; } }
  L.box(M.mate, 10.7, .02, 17, at(-1.4, -.045, -.7), 0x5a381f); L.box(M.panel, .06, .16, 16, at(-6.2, .08, -.7), 0x4a2a16); L.box(M.panel, .06, 1, 14.7, at(3.95, -.53, -.7), 0x6b3f22); L.rbox(M.laton, .05, .03, 14.7, .008, at(3.95, -.012, -.7), 0xb08a4a);
  // fondo del escenario: paneles acústicos de madera
  for (let i = 0; i < 30; i++) { const z = -8 + i * .5, p = .1 + .16 * Math.abs(Math.sin(i * 1.7)); L.box(M.panel, p, 6.4, .47, at(-6.5 + p / 2, 3.2, z), [0x9a5f34, 0x8a522b, 0xa86b3c][i % 3]); L.box(M.panel, .06, .05, .5, at(-6.45, 6.5, z), 0x5a3318); }
  for (const s of [-1, 1]) for (let i = 0; i < 20; i++) { const x = -6.2 + i * .52, p = .1 + .16 * Math.abs(Math.sin(i * 2.1)); L.box(M.panel, .49, 6.4, p, at(x, 3.2, -.7 + s * (7.7 - p / 2 + x * .06)), [0x9a5f34, 0x8a522b, 0xa86b3c][i % 3]); }
  L.box(M.mate, .3, 5.4, 18, at(-6.75, 9.1, -.7), 0x5a3520); for (const s of [-1, 1]) { L.box(M.mate, 11, 5.4, .3, at(-1.5, 9.1, -.7 + s * 8.05), 0x5a3520); L.box(M.panel, .5, 11.5, 1.4, at(4.15, 5.6, -.7 + s * 8.2), 0x7a4826); }
  // techo con nubes acústicas y focos
  L.box(M.mate, 34, .2, 19, at(10, 11.4, -.7), 0x17110e); for (let i = 0; i < 6; i++) { L.rbox(M.panel, 2.2, .12, 11, .04, at(-4 + i * 4.4, 9 + (i % 2) * .5, -.7, 0, 0, .12), 0xa3683a); for (let j = 0; j < 7; j++) { const x = -2.4 + i * 4.4, z = -5.7 + j * 1.7; L.add(M.mate, new T.CylinderGeometry(.13, .16, .3, 14), at(x, 8.9, z), 0x0d0d0f); L.add(M.luz, new T.CircleGeometry(.12, 16), at(x, 8.745, z, Math.PI / 2), i < 2 ? 0xffe9c4 : 0xc99a5c); } }
  // sala: suelo inclinado, paredes, palco
  L.box(M.tela, 23, .1, 18, at(15.4, -.55, -.7, 0, 0, .085), 0x3a1416);
  for (const s of [-1, 1]) { L.box(M.mate, 24, 13, .2, at(16, 5, -.7 + s * 8.9), 0x4a2c1c); for (let i = 0; i < 13; i++) { L.box(M.panel, 1.1, 5, .16, at(5 + i * 1.75, 3.6, -.7 + s * 8.75), i % 2 ? 0x8a522b : 0x9d6236); L.rbox(M.luz, .12, .5, .05, .02, at(5.9 + i * 1.75, 3.4, -.7 + s * 8.7), 0xffc987); } }
  L.box(M.mate, .3, 14, 18, at(27, 5, -.7), 0x3c2417); L.box(M.panel, 5, .3, 17.6, at(24.6, 4.6, -.7), 0x7a4826); L.rbox(M.panel, .16, 1, 17.6, .05, at(22.1, 5, -.7), 0xa3683a); for (let i = 0; i < 16; i++) L.rbox(M.luz, .03, .06, .5, .01, at(22, 4.55, -8.5 + i * 1.05), 0xffc987);
  for (const s of [-1, 1]) { L.box(M.panel, 1.4, 2.6, .12, at(25.2, 2.3, -.7 + s * 5), 0x2a170d); L.box(M.luz, .5, .16, .04, at(26.7, 3.9, -.7 + s * 5), 0x5cc27a); }
  // sillas y atriles de la orquesta
  for (const [x, z, a] of [[-2.9, 3.6, 1.2], [-1.7, 4.5, .75], [-.3, 5, .25], [1.1, 5, -.2], [-4.2, 2.6, 1.45], [-3.6, 4.9, 1.0], [-1.6, 5.9, .5]]) { const m = at(x, 0, z, 0, Math.PI - a), q = (a, b, c) => V(a, b, c).applyMatrix4(m), N = 0x17171a;
    L.rbox(M.tela, .44, .06, .42, .025, m.clone().multiply(at(0, .46, 0)), 0x24242a); L.rbox(M.tela, .42, .3, .045, .02, m.clone().multiply(at(0, .82, .23, .12)), 0x24242a); for (const s of [-.2, .2]) { L.bar(M.laca, q(s, .44, -.18), q(s, 0, -.2), .012, N); L.bar(M.laca, q(s, .97, .25), q(s, .44, .19), .012, N); L.bar(M.laca, q(s, .44, .19), q(s, 0, .24), .012, N); }
    L.rbox(M.laca, .5, .34, .012, .005, m.clone().multiply(at(0, 1.12, -.72, -.4)), N); L.rbox(M.laca, .5, .012, .05, .004, m.clone().multiply(at(0, .955, -.63, -.4)), N); L.box(M.mate, .43, .29, .004, m.clone().multiply(at(0, 1.125, -.708, -.4)), 0xefe8d8); L.bar(M.laca, q(0, 1.08, -.73), q(0, .1, -.73), .012, N); for (let k = 0; k < 3; k++) L.bar(M.laca, q(0, .16, -.73), q(Math.sin(k * 2.09) * .26, .01, -.73 + Math.cos(k * 2.09) * .26), .009, N); }
  L.fin(G);
  // butacas repetidas
  const b = new Lote(), P = []; b.add(M.tela, new RoundedBoxGeometry(.46, .13, .5, 1, .04), at(0, .42, 0), 0xffffff); b.add(M.tela, new RoundedBoxGeometry(.11, .6, .5, 1, .045), at(.27, .78, 0, 0, 0, -.16), 0xffffff); for (const s of [-1, 1]) b.box(M.mate, .4, .06, .05, at(.04, .64, s * .27), 0x553018); b.box(M.mate, .3, .36, .44, at(.05, .18, 0), 0x1a1210); const g = new T.Group(); b.fin(g);
  for (let f = 0; f < 17; f++) for (let k = 0; k < 24; k++) { if (k === 7 || k === 16) continue; const x = 5.6 + f * 1.02; P.push(at(x, -.5 + (x - 15.4) * .085 + .05, -7.3 + k * .575)); }
  for (const m of g.children) { const im = new T.InstancedMesh(m.geometry, m.material, P.length), c = new T.Color(); P.forEach((p, i) => { im.setMatrixAt(i, p); im.setColorAt(i, c.set(m.material === M.tela ? 0x8e1f28 : 0xffffff).multiplyScalar(R(.85, 1.05))); }); im.frustumCulled = false; G.add(im); }
  memo = G; return G;
}
