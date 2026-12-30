// Aerogenerador de 2 MW por fuera: palas de 44 m, rotor de 90 m, buje a 78 m. El rotor mira a −Z y gira alrededor de Z.
import { T, V, at, Lote, M, P2, TAU, loft, marco, brida, tornillos, aviso, R } from './comun.js';
/** Sección de pala a distancia s (m) del encastre: de círculo a perfil de ala. Eje de la pala = +Y; el perfil está en XZ */
export function seccion(s, n = 28, esc = 1, L = 44) {
  const t = s / L, k = Math.min(1, Math.max(0, (s - 1.2) / 7.5)), kk = k * k * (3 - 2 * k), cu = s < 9 ? .94 + (3.35 - .94 * 1) * 0 : 0;
  const c = s < 9 ? 1.9 + (3.4 - 1.9) * kk : Math.max(.16, 3.4 - (3.4 - .75) * Math.pow((s - 9) / (L - 9), .82) - Math.pow(Math.max(0, (t - .965) / .035), 2) * .55), gr = (s < 9 ? 1 + (.36 - 1) * kk : .36 - .2 * Math.min(1, (s - 9) / 22)), tw = (1 - Math.min(1, t * 1.25)) ** 2 * .3 * kk, o = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, x0 = Math.cos(a) * .5, y0 = Math.sin(a) * .5, u = .5 + Math.cos(a) * .5, sg = Math.sin(a) >= 0 ? 1 : -1, th = 5 * (.2969 * Math.sqrt(u) - .126 * u - .3516 * u * u + .2843 * u ** 3 - .1036 * u ** 4) * gr, camb = .035 * Math.sin(u * Math.PI); const x1 = u - .33 - .17 * (1 - kk), y1 = sg * th + camb; const x = (x0 * (1 - kk) + x1 * kk) * c * esc, z = (y0 * (1 - kk) + y1 * kk) * c * esc; o.push(V(x * Math.cos(tw) - z * Math.sin(tw), s, x * Math.sin(tw) + z * Math.cos(tw))); }
  return o;
}
export function palaGeo(n = 28, seg = 30, dentro = false, hasta = 44, esc = 1) { const an = []; for (let i = 0; i <= seg; i++) an.push(seccion((i / seg) ** 1.25 * hasta, n, esc)); if (hasta === 44 && !dentro) an.push(an[seg].map(() => V(.02, 44.05, 0))); return loft(an, { dentro: !dentro }); }
export const ALTO = 78, BUJE_Z = -4.6;
/** rotor completo con centro en el origen; giro: ángulo inicial; canto: palas en bandera */
export function rotor({ lod = 0, canto = false } = {}) {
  const G = new T.Group(), L = new Lote(), g = palaGeo(lod ? 12 : 30, lod ? 12 : 34), W = 0xf1f2f0;
  for (let k = 0; k < 3; k++) { const b = new T.Matrix4().makeRotationZ(k * TAU / 3).multiply(at(0, 1.25, 0, 0, canto ? P2 * .97 : .06, 0)); L.add(M.blanco, g, b, W); if (!lod) { L.add(M.pint, new T.CylinderGeometry(1.02, 1.06, .5, 36), new T.Matrix4().makeRotationZ(k * TAU / 3).multiply(at(0, 1.35, 0)), 0xd9dcdb); L.add(M.goma, new T.TorusGeometry(1.0, .035, 6, 40), new T.Matrix4().makeRotationZ(k * TAU / 3).multiply(at(0, 1.62, 0, P2)), 0x4a5053); } }
  const pr = [[0, -2.35], [.5, -2.27], [.95, -2.05], [1.32, -1.65], [1.56, -1.1], [1.66, -.4], [1.68, .4], [1.64, 1.15]].map(p => new T.Vector2(...p)); L.add(M.blanco, new T.LatheGeometry(pr, lod ? 14 : 44), at(0, 0, 0, P2), W); L.fin(G); return G;
}
/** Góndola por fuera (origen: centro del rotor llevado al eje de la torre; techo a +2.05) */
export function gondolaFuera(L, lod = 0, W = 0xeef0ee) {
  const z = [[-3.25, 2.9, 3.0, 1.3, 0], [-2.9, 3.35, 3.5, 1, .02], [-1.5, 3.6, 3.9, .75, .05], [3.5, 3.6, 3.9, .7, .05], [6.2, 3.45, 3.6, .7, .15], [6.75, 3.1, 3.2, .7, .2], [6.8, .5, .5, .2, .2]];
  L.add(M.blanco, loft(z.map(q => marco(q[1], q[2], q[3], q[0], 0, q[4], lod ? 2 : 6)), { dentro: false }), null, W);
  if (lod) return; for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) L.rbox(M.goma, .03, .07, 1.5, .012, at(s * 1.72, -.3 - i * .14, 5, 0, 0), 0x4c5356); L.box(M.goma, .012, .03, 9, at(s * 1.803, .3, 1.7), 0xaeb4b4); } for (const q of [-1.4, 1, 3.4]) L.add(M.goma, loft([marco(3.625, 3.925, .74, q - .012, 0, .05), marco(3.625, 3.925, .74, q + .012, 0, .05)]), null, 0xb4b9b9);
}
export function torre(L, lod = 0, W = 0xeceeec) { const n = lod ? 14 : 56, h = ALTO - 1.95; L.add(M.pint, new T.CylinderGeometry(1.25, 2.05, h, n, 1, true), at(0, h / 2, 0), W); if (lod) return; for (const y of [18, 37, 56.5]) L.add(M.pint, new T.CylinderGeometry(2.06 - .8 * y / h, 2.065 - .8 * y / h, .09, n), at(0, y, 0), 0xcfd3d2); L.add(M.pint, new T.CylinderGeometry(1.5, 1.35, .5, n), at(0, h - .05, 0), 0xd5d9d8);
  L.add(M.horm, new T.CylinderGeometry(3.3, 3.5, .5, 48), at(0, .05, 0), 0xb3aea4); L.add(M.acero, new T.CylinderGeometry(2.32, 2.32, .1, 56), at(0, .35, 0), 0xa9afb0); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; L.add(M.acero, new T.CylinderGeometry(.028, .028, .14, 6), at(Math.cos(a) * 2.2, .46, Math.sin(a) * 2.2), 0x8c9294); }
}
/** Puerta, escalera de acceso y transformador, hacia +Z */
export function acceso(L, G) {
  const y = 2.1, z = 2.03, q = (x, h, w) => V(x, h, w);
  L.add(M.pint, brida(1, .82, .09, 40), new T.Matrix4().multiplyMatrices(at(0, y + 1.1, z - .08), new T.Matrix4().makeScale(.62, 1.18, 1)), 0xc7cccb); L.add(M.pint, new T.CylinderGeometry(1, 1, .05, 40), new T.Matrix4().multiplyMatrices(at(0, y + 1.1, z - .02), new T.Matrix4().makeScale(.52, 1, 1)).multiply(at(0, 0, 0, P2)).multiply(new T.Matrix4().makeScale(1, 1, .98)), 0x5f7f8c);
  for (let i = 0; i < 5; i++) L.box(M.goma, .42, .018, .02, at(0, y + .5 + i * .06, z + .03), 0x2f3b40); L.bar(M.acero, q(.3, y + .95, z + .07), q(.3, y + 1.2, z + .07), .018, 0xd0d4d5, 10, true);
  L.box(M.reja, 1.5, .05, 1.2, at(0, y - .02, z + .75), 0xffffff); const G1 = 0xaab0b2; for (const s of [-1, 1]) { L.bar(M.gris, q(s * .75, y, z + .2), q(s * .75, y + 1.05, z + .2), .024, G1); L.bar(M.gris, q(s * .75, y, z + 1.3), q(s * .75, y + 1.05, z + 1.3), .024, G1); L.bar(M.gris, q(s * .75, y + 1.05, z + .2), q(s * .75, y + 1.05, z + 1.3), .024, 0xe2b23a); L.bar(M.gris, q(s * .75, y + .55, z + .2), q(s * .75, y + .55, z + 1.3), .018, G1); L.bar(M.gris, q(s * .75, y + 1.05, z + 1.3), q(s * .75, 1.1, z + 3.9), .024, 0xe2b23a); L.bar(M.gris, q(s * .75, y + .55, z + 1.3), q(s * .75, .6, z + 3.9), .018, G1); L.bar(M.gris, q(s * .75, 0, z + 3.9), q(s * .75, 1.1, z + 3.9), .024, G1); L.box(M.gris, .05, .22, 3.35, at(s * .75, y / 2, z + 2.6, .68), G1); L.bar(M.gris, q(s * .7, 0, z + 1.2), q(s * .7, y, z + 1.2), .035, G1); }
  for (let i = 0; i < 9; i++) L.box(M.reja, 1.45, .035, .28, at(0, y - .22 - i * .22, z + 1.45 + i * .285), 0xffffff); const a = aviso(.34); a.position.set(-.95, y + 1.3, z - .12); a.rotation.y = -.46; G.add(a);
  // caseta del transformador
  L.rbox(M.horm, 3, 2.3, 2.4, .05, at(6.2, 1.25, 2.4), 0xd8d2c4); L.rbox(M.horm, 3.3, .16, 2.7, .04, at(6.2, 2.46, 2.4), 0x9d988c); for (const s of [-.62, .62]) { L.rbox(M.pint, 1.15, 1.95, .06, .015, at(6.2 + s, 1.15, 3.62), 0x6f8b74); for (let i = 0; i < 7; i++) L.box(M.pint, .8, .02, .03, at(6.2 + s, .5 + i * .07, 3.66), 0x4d6452); } const b = aviso(.4); b.position.set(5.58, 1.65, 3.66); G.add(b);
}
/** Aerogenerador lejano o completo. Devuelve { g, rot } */
export function aerogenerador({ lod = 1, giro = 0 } = {}) { const g = new T.Group(), L = new Lote(); torre(L, lod); L.base = at(0, ALTO, 0); gondolaFuera(L, lod); L.base = null; L.fin(g); if (!lod) { const h = new T.Group(), l = new Lote(); acceso(l, h); l.fin(h); h.rotation.y = Math.PI; g.add(h); } const rot = rotor({ lod }); rot.position.set(0, ALTO, BUJE_Z); rot.rotation.z = giro; g.add(rot); return { g, rot }; }
