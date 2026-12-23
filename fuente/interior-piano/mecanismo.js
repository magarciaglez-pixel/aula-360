// Mecanismo de una tecla, de perfil. Medidas en centímetros: u (x) desde la punta de la tecla; y desde la cama del teclado; z a lo ancho.
import * as T from 'three';
import { V, at, R, seed, Lote } from '../../motor/piezas.js';
import { motas } from '../../motor/entorno.js';
import { M } from './materiales.js';
import { barrido, rect } from './piano.js';
import { auditorio } from './sala.js';
const E = .2, YC = 25.7, PH = [26.8, 16.5], PW = [43, 10.2], PJ = [28.6, 10.6], CON = .362;
const ex = (pts, d, b = .05, curvo) => { const s = new T.Shape(); if (curvo) s.setFromPoints(new T.SplineCurve(pts.map(p => new T.Vector2(...p))).getPoints(40)); else pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new T.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 10 }); g.translate(0, 0, -(d - 2 * b) / 2); return g; };
const eje = (L, x, y, r = .16, l = 1.1) => { L.add(M.laton, new T.CylinderGeometry(r, r, l, 14), at(x, y, 0, Math.PI / 2), 0xd9b060); L.add(M.fieltro, new T.CylinderGeometry(r * 1.9, r * 1.9, l * .72, 16), at(x, y, 0, Math.PI / 2), 0x6e181c); };
export function cabeza(L, x, y, k = 1, cuero = false) {   // macillo: base de madera, fieltro interior y fieltro exterior
  const m = at(x, y, 0).multiply(new T.Matrix4().makeScale(k, k, k));
  L.add(M.arceV, ex([[-.55, -1.3], [.55, -1.3], [.62, .6], [.42, 2.2], [0, 3.1], [-.42, 2.2], [-.62, .6]], 1.0, .06), m, 0xb98350);
  const huevo = (w, h, b) => { const s = new T.Shape(); s.moveTo(-.5, b); s.bezierCurveTo(-w * 1.5, b + .1, -w * 1.25, h * .72, -.2, h); s.quadraticCurveTo(0, h + .16, .2, h); s.bezierCurveTo(w * 1.25, h * .72, w * 1.5, b + .1, .5, b); s.closePath(); return s; };
  const c = (s, d, mat, col) => { const g = new T.ExtrudeGeometry(s, { depth: d - .16, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 3, curveSegments: 22 }); g.translate(0, 0, -(d - .16) / 2); L.add(mat, g, m, col); };
  if (cuero) c(huevo(.72, 3.4, 1.4), .98, M.fieltro, 0xb58a5a); else { c(huevo(1.12, 4.05, .35), .96, M.fieltro, 0xf3eddd); c(huevo(.84, 3.3, .5), 1.02, M.fieltro, 0x3f7a5c); L.add(M.arceV, ex([[-.5, .3], [.5, .3], [.36, 2.0], [0, 2.75], [-.36, 2.0]], 1.09, .05), m, 0xc08a56); }
}
function piezas() {
  const G = new T.Group(), gr = (x, y) => { const g = new T.Group(); g.position.set(x, y, 0); G.add(g); return g; }, o = {};
  const lote = (g, f) => { const L = new Lote(); L.base = at(-g.position.x, -g.position.y, 0); f(L); L.fin(g); return g; };
  o.tecla = lote(gr(22, 4), L => {   // tecla con contrapesos de plomo
    L.add(M.arce, ex([[0, 4], [47, 4], [47, 6.1], [24, 6.4], [20, 6.4], [15.2, 6.0], [0, 6.0]], 1.9, .08), null, 0xb98d55); L.rbox(M.tecla, 15.3, .3, 2.2, .09, at(7.55, 6.18, 0), 0xf5f1e6); L.rbox(M.tecla, .3, 1.9, 2.2, .08, at(-.08, 5.2, 0), 0xf5f1e6);
    for (const x of [11.5, 14]) L.add(M.acero, new T.CylinderGeometry(.62, .62, 1.94, 24), at(x, 5.0, 0, Math.PI / 2), 0x8a8f96);
    L.rbox(M.arce, 3.4, .9, 1.5, .1, at(22, 6.7, 0), 0xc99a5e); L.add(M.laton, new T.CylinderGeometry(.42, .42, .5, 20), at(33, 6.45, 0), 0xd9b060); L.bar(M.laton, V(33, 6.2, 0), V(33, 7.5, 0), .2, 0xd9b060, 12); L.add(M.laton, new T.SphereGeometry(.5, 20, 12, 0, 7, 0, 1.5), at(33, 7.3, 0), 0xe6c070);
    L.tube(M.acero, [V(43.4, 6, 0), V(43.4, 9, 0), V(43.2, 11.2, 0), V(42.8, 12.8, 0)], .13, 0xd0d4d8, 20); L.add(M.arceV, ex([[42.45, 12.2], [43.4, 12.1], [43.15, 15.1], [42.5, 15.2]], 1.0, .08), null, 0xc99a5e); L.add(M.fieltro, ex([[42.1, 12.3], [42.5, 12.25], [42.55, 15.1], [42.1, 15.15]], .96, .06), null, 0xe9dfc8);
    L.add(M.fieltro, ex([[45.2, 6.05], [47, 6.05], [47, 6.5], [45.2, 6.5]], 1.2, .05), null, 0x6e181c); });
  o.wip = lote(gr(...PW), L => {     // báscula
    L.add(M.arce, ex([[27.8, 9.9], [31.2, 9.5], [31.7, 8.4], [34.4, 8.4], [35, 9.5], [42.4, 9.7], [43.5, 9.9], [43.5, 10.6], [42, 10.9], [35, 11.0], [27.9, 11.0]], .95, .07), null, 0xa87a42); L.add(M.fieltro, ex([[31.6, 8.0], [34.5, 8.0], [34.4, 8.42], [31.7, 8.42]], 1.0, .05), null, 0x6e181c); L.add(M.arceV, ex([[34.6, 10.9], [36, 10.9], [35.7, 13.7], [34.9, 13.7]], .8, .06), null, 0xc6935a); L.tube(M.laton, [V(35, 12.3, .3), V(33.2, 12.9, .3), V(31.6, 12.6, .3), V(30.2, 13.5, .3)], .06, 0xe0bb6a, 24); L.tube(M.laton, [V(35, 12.1, .3), V(32.6, 11.7, .3), V(30.6, 11.9, .3), V(29.0, 12.4, .3)], .06, 0xe0bb6a, 24); eje(L, 35.3, 13.4, .13, 1.0); });
  o.jack = new T.Group(); o.jack.position.set(PJ[0] - PW[0], PJ[1] - PW[1], 0); o.wip.add(o.jack); { const L = new Lote(); L.base = at(-PJ[0], -PJ[1], 0); L.add(M.arceV, ex([[28.0, 10.2], [29.2, 10.2], [29.15, 15.25], [28.35, 15.3], [28.15, 11.4], [26.0, 11.5], [25.3, 11.35], [25.4, 10.8], [27.4, 10.6]], .55, .05), null, 0xc98d48); L.add(M.fieltro, new T.CylinderGeometry(.33, .33, .1, 16), at(25.75, 11.52, 0), 0x3f7a5c); eje(L, PJ[0], PJ[1], .13, .8); L.fin(o.jack); }
  o.rep = new T.Group(); o.rep.position.set(35.3 - PW[0], 13.4 - PW[1], 0); o.wip.add(o.rep); { const L = new Lote(); L.base = at(-35.3, -13.4, 0); for (const s of [-1, 1]) L.add(M.arce, ex([[25.9, 14.35], [30, 14.0], [35.3, 13.0], [39.4, 12.7], [39.4, 13.3], [35.3, 13.95], [30, 14.8], [25.9, 14.95]], .22, .03), at(0, 0, s * .4), 0xb07f48); L.add(M.arce, ex([[25.7, 14.3], [27.5, 14.2], [27.5, 14.85], [25.7, 14.95]], 1.0, .04), null, 0xb07f48); L.add(M.arce, ex([[30.4, 13.95], [39.5, 12.7], [39.5, 13.3], [30.4, 14.75]], .7, .04), null, 0xb07f48); L.fin(o.rep); }
  o.mac = lote(gr(...PH), L => {     // macillo
    L.add(M.arce, ex([[26.2, 16.0], [30, 16.05], [30, 16.95], [26.2, 17.0]], .8, .08), null, 0xa87a45); L.bar(M.arce, V(29.6, 16.5, 0), V(40.2, 16.5, 0), .3, 0xc29a62, 14); L.add(M.fieltro, new T.CylinderGeometry(.56, .56, .95, 24), at(28.75, 15.92, 0, Math.PI / 2), 0xc7a676); cabeza(L, 39.8, 17.0); eje(L, ...PH, .13, 1.1); });
  o.fijo = lote(gr(0, 0), L => { L.add(M.arce, ex([[23.2, 16.0], [27.2, 16.1], [27.2, 16.9], [23.2, 17.1]], .6, .06), null, 0xb98350); L.bar(M.laton, V(25.75, 12.55, 0), V(25.75, 15.2, 0), .11, 0xd9b060, 10); L.add(M.arceV, new T.CylinderGeometry(.42, .42, .75, 20), at(25.75, 12.3, 0), 0xb98350); L.add(M.fieltro, new T.CylinderGeometry(.42, .42, .16, 20), at(25.75, 11.87, 0), 0x3f7a5c);
    L.bar(M.acero, V(22, 2, 0), V(22, 7.6, 0), .19, 0xd0d4d8, 12); L.add(M.fieltro, new T.CylinderGeometry(.8, .8, .2, 20), at(22, 3.9, 0), 0x6e181c); L.bar(M.acero, V(3.2, 1.2, 0), V(3.2, 4.6, 0), .19, 0xd0d4d8, 12); L.add(M.fieltro, new T.CylinderGeometry(.9, .9, .25, 20), at(3.2, 2.4, 0), 0x3f7a5c); L.add(M.arce, ex([[42.5, 9.3], [44.5, 9.3], [44.5, 11], [42.5, 11]], .55, .06), null, 0xb98350); });
  o.apa = lote(gr(50, 0), L => {     // apagador: palanca, alambre, cabeza y fieltro sobre la cuerda
    L.add(M.arce, ex([[45.6, 6.7], [54, 7.0], [54, 7.9], [45.6, 7.6]], .9, .06), null, 0xa87a45); L.rbox(M.arce, 1.4, 1.6, .7, .1, at(50, 8.4, 0), 0xb98350); L.bar(M.acero, V(50, 8, 0), V(50, YC + 2.6, 0), .1, 0xe2e6ea, 10); L.rbox(M.laca, 8.2, 1.9, 1.0, .18, at(50, YC + 2.2, 0), 0x0c0b0c); for (const s of [-1, 1]) L.rbox(M.fieltro, 3.5, 1.2, .95, .12, at(50 + s * 2.2, YC + .65, 0), 0xf2ecdc); });
  return { G, o };
}
export function escenaMecanismo(foco, nota, frec) {
  const G = new T.Group(), P = new T.Group(); P.scale.setScalar(E); G.add(P); seed(8);
  const { G: uno, o } = piezas(); uno.position.z = -16; P.add(uno);
  // vecinos fijos, repetidos a los dos lados
  uno.updateMatrixWorld(true); const inv = new T.Matrix4().copy(uno.matrixWorld).invert(), zs = []; for (let i = 0; i < 17; i++) zs.push(-28 - i * 2.36); for (let i = 0; i < 16; i++) zs.push(17 + i * 2.36);
  uno.traverse(m => { if (!m.isMesh) return; const im = new T.InstancedMesh(m.geometry, m.material, zs.length), b = inv.clone().multiply(m.matrixWorld), c = new T.Color(); zs.forEach((z, i) => { im.setMatrixAt(i, at(0, 0, z).multiply(b)); im.setColorAt(i, c.setScalar(.62 - Math.min(.3, Math.abs(z < 0 ? z + 28 : z - 17) * .009))); }); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = true; P.add(im); });
  const L = new Lote(), Z0 = -76, Z1 = 56, lz = Z1 - Z0, zm = (Z0 + Z1) / 2;
  { const A = new T.Group(); A.add(auditorio()); A.scale.setScalar(20); A.rotation.y = -Math.PI / 2; A.position.set(-.9, -13.2, -3.2); G.add(A); }   // el auditorio, a lo lejos, por la abertura del teclado
  // bastidor, raíles, cama, pared y marco
  L.box(M.arce, 60, 1.2, lz, at(27, .6, zm), 0xa87845); for (const [x, w, h] of [[3.2, 5, 1.0], [22, 5, 2.4], [41, 5, 1.6]]) L.rbox(M.panel, w, h, lz, .15, at(x, 1.2 + h / 2, zm), 0xc4935c); L.rbox(M.fieltro, 6, .5, lz, .1, at(43.5, 3.05, zm), 0x3f7a5c);
  for (const [p, q] of [[Z0, -14.6], [15.4, Z1]]) { const l = q - p, z = (p + q) / 2; L.rbox(M.laca2, 1.8, 13, l, .3, at(15.8, 14.7, z), 0x121011); L.rbox(M.fieltro, 1, 1, l, .3, at(15.6, 7.6, z), 0x5c1418); L.rbox(M.laton, 2.6, 1.3, l, .3, at(24.4, 17.7, z), 0xb08a4a); L.rbox(M.panel, 1.3, 1.7, l, .15, at(25.5, 15.3, z), 0x9a6a3c); L.rbox(M.laton, 2.2, 1.5, l, .3, at(45, 10.2, z), 0xb08a4a); L.rbox(M.panel, 2, 2.4, l, .2, at(50, 13.5, z), 0xb98550); }   // los raíles se cortan en el hueco para ver
  for (const [p, q] of [[Z0, -17.4], [15.4, Z1]]) { const l = q - p, z = (p + q) / 2; L.box(M.panel, 25, 3.4, l, at(23, 22.6, z), 0x8f5f34); L.rbox(M.oro, 27, 1.0, l, .3, at(24, 24.8, z), 0xc79a4b); L.rbox(M.oro, 1.8, 2.2, l, .4, at(37, 25.9, z), 0xb98a3c); }
   L.box(M.panel, 4, 14, lz, at(58.5, 9, zm), 0xb07a45); L.box(M.panel, 3, 40, lz, at(118, 24, zm), 0x5b3218); L.box(M.laca, 110, 1.6, lz, at(72, 47, zm, 0, 0, .1), 0x141214); L.box(M.tabla, 60, .9, lz, at(88, 16, zm), 0xd9a866); L.box(M.puente, 4, 9, lz, at(104, 21, zm), 0xb87f4a);
  for (const [z, k] of zs.concat([-16]).map(z => [z, z === -16])) for (let j = -1; j <= 1; j++) if (!k) L.bar(M.acero, V(37, YC, z + j * .42), V(104, YC, z + j * .42), .055, 0xe2e6ea, 5);
  for (const z of [Z0, Z1]) L.box(M.panel, 150, 60, 2, at(50, 14, z), 0x6d4424); for (let i = 0; i < 40; i++) { const z = Z0 + i * 3.4; if (z < -15.5 || z > 16.5) L.add(M.laton, new T.CylinderGeometry(.45, .45, .3, 6), at(24.4, 18.45, z), 0xd9b060); }
  L.fin(P); P.traverse(x => { if (x.isMesh) x.receiveShadow = true; }); uno.traverse(x => { if (x.isMesh) x.castShadow = false; });
  const cs = [-1, 0, 1].map(j => { const g = new T.CylinderGeometry(.075, .075, 1, 8, 70, true); g.setAttribute('color', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(.95), 3)); const u = { value: 0 }, mt = M.acero.clone(); mt.onBeforeCompile = s => { s.uniforms.uA = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uA;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.x+=uA*sin((position.y+.5)*3.14159);'); }; mt.customProgramCacheKey = () => 'cm'; const m = new T.Mesh(g, mt); m.matrixAutoUpdate = false; m.matrix.copy(at(70.5, YC, -16 + j * .42, 0, 0, Math.PI / 2)).scale(V(1, 67, 1)); m.frustumCulled = false; P.add(m); return u; });
  const c = V(6.4, 2.6, -3.2); G.add(foco({ dir: V(-.35, .55, .9), c, r: 9, e: 1, f: 2.1 }), new T.HemisphereLight(0xfff0da, 0x6a4828, .62)); const p1 = new T.PointLight(0xffd9a6, 11, 14, 1.3); p1.position.set(5, 3.4, 1.6); const p2 = new T.PointLight(0xffd2a0, 14, 16, 1.3); p2.position.set(11.5, 4.5, -1); G.add(p1, p2); const mo = motas({ n: 80, caja: 9, tam: .014, color: 0xffe2b4, opacidad: .5 }); mo.position.copy(c); G.add(mo);
  const s = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); }, H = 10, GOLPE = 3.2; let ant = 9e9;
  const anim = (t, dt) => { mo.userData.anim(t, dt); const u = t % H, q = Math.min(s(u, .6, 3.4), 1 - s(u, 7, 8.4)), sub = u < 5;      // q: recorrido de la tecla
    o.tecla.rotation.z = q * .046; o.wip.rotation.z = -q * .0512; const esc = sub ? s(u, 2.75, 3.1) : 1 - s(u, 7.3, 7.9); o.jack.rotation.z = esc * .3 + q * .0512; o.rep.rotation.z = q * .03;
    const sigue = CON * .9 * Math.min(1, q / .86), chk = CON * .55; let th = u < 2.95 ? sigue : u < GOLPE ? sigue + (CON - sigue) * ((u - 2.95) / (GOLPE - 2.95)) : u < 3.75 ? CON + (chk - CON) * (1 - (1 - (u - GOLPE) / .55) ** 2) : u < 7 ? chk : chk * (1 - s(u, 7, 8.3)); o.mac.rotation.z = Math.min(CON, th);
    o.apa.position.y = 1.0 * s(q, .3, .85); const vib = u > GOLPE && u < 7.9 ? Math.exp(-(u - GOLPE) * .5) * (1 - s(u, 7.4, 7.8)) : 0; cs.forEach((c, i) => { c.value = vib * .42 * Math.sin(t * 40 + i * .25); });
    if (u >= GOLPE && ant < GOLPE) nota(frec(44), .8, 4.4); ant = u; };
  return { grupo: G, ojo: V(5.9, 3.1, 1.25), giro: 0, incl: -.02, sonido: 'silencio', env: .5, puntos: [V(3.9, 1.35, -2.95), V(8.35, 3.95, -2.95), V(5.35, 2.35, -2.95)], puertas: { sig: V(11.4, 5.9, -3.4), ant: V(.4, 1.9, -3.4) }, anim };
}
