// Piano de cola de concierto en metros reales. x: graves (−) a agudas (+); z: 0 es el borde del teclado y −2,74 la cola; y = 0 es el suelo.
import * as T from 'three';
import { V, at, R, seed, Lote, lienzo, F } from '../../motor/piezas.js';
import { dispersar } from '../../motor/entorno.js';
import { M } from './materiales.js';
const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** Perfil [[o, y]…] barrido a lo largo de puntos [x, z]. o positivo: a la izquierda del avance */
export function barrido(pts, perfil, { cerrado = false } = {}) {
  const n = pts.length, P = [], N = [], I = [], cx = perfil.reduce((s, p) => s + p[0], 0) / perfil.length, cy = perfil.reduce((s, p) => s + p[1], 0) / perfil.length;
  const marco = i => { const a = pts[cerrado ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[cerrado ? (i + 1) % n : Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
  const k = cerrado ? n + 1 : n;
  for (let e = 0; e < perfil.length; e++) { const a = perfil[e], b = perfil[(e + 1) % perfil.length]; let no = b[1] - a[1], ny = -(b[0] - a[0]); const l = Math.hypot(no, ny) || 1; no /= l; ny /= l; if (no * ((a[0] + b[0]) / 2 - cx) + ny * ((a[1] + b[1]) / 2 - cy) < 0) { no = -no; ny = -ny; }
    const b0 = P.length / 3; for (let i = 0; i < k; i++) { const p = pts[i % n], m = marco(i % n); for (const q of [a, b]) { P.push(p[0] + m[0] * q[0], q[1], p[1] + m[1] * q[0]); N.push(m[0] * no, ny, m[1] * no); } }
    for (let i = 0; i < k - 1; i++) { const q = b0 + i * 2; for (const t of [[q, q + 1, q + 2], [q + 1, q + 3, q + 2]]) { const g = j => V(P[j * 3], P[j * 3 + 1], P[j * 3 + 2]), A = g(t[0]), c = g(t[1]).sub(A).cross(g(t[2]).sub(A)); if (c.x * N[t[0] * 3] + c.y * N[t[0] * 3 + 1] + c.z * N[t[0] * 3 + 2] < 0) t.reverse(); I.push(...t); } } }
  if (!cerrado) for (const [i, s] of [[0, -1], [n - 1, 1]]) { const p = pts[i], m = marco(i), b0 = P.length / 3, d = [-m[1] * s, m[0] * s]; for (const q of perfil) { P.push(p[0] + m[0] * q[0], q[1], p[1] + m[1] * q[0]); N.push(d[0], 0, d[1]); } for (let j = 1; j < perfil.length - 1; j++) { I.push(b0, b0 + j, b0 + j + 1, b0, b0 + j + 1, b0 + j); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
export const rect = (a, p, q, y0, y1) => { const o0 = Math.min(p, q), o1 = Math.max(p, q); return [[o0 + a, y0], [o1 - a, y0], [o1, y0 + a], [o1, y1 - a], [o1 - a, y1], [o0 + a, y1], [o0, y1 - a], [o0, y0 + a]]; };

// ---------- medidas ----------
const curva = new T.CatmullRomCurve3([[-.785, -1.9], [-.785, -2.2], [-.775, -2.45], [-.68, -2.64], [-.5, -2.73], [-.3, -2.72], [-.13, -2.6], [-.02, -2.38], [.07, -2.1], [.2, -1.78], [.4, -1.47], [.6, -1.24], [.735, -1.02], [.785, -.8], [.785, -.6]].map(p => V(p[0], 0, p[1])));
/** Contorno del mueble, de la esquina delantera izquierda a la derecha. z0: dónde empieza */
export function contorno(z0 = 0, d = 0, n = 90) { const p = [[-.785, z0], ...curva.getPoints(n).map(v => [v.x, v.z]), [.785, z0]]; if (!d) return p; return p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] - (b[1] - a[1]) / l * d, q[1] + (b[0] - a[0]) / l * d]; }); }
const forma = pts => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], -p[1]) : s.moveTo(p[0], -p[1])); return s; };
const losa = (pts, y, g, hueco) => { const s = forma(pts); if (hueco) s.holes.push(new T.Path(hueco.map(p => new T.Vector2(p[0], -p[1])))); const e = new T.ExtrudeGeometry(s, { depth: g, bevelEnabled: false }); e.rotateX(-Math.PI / 2); e.translate(0, y, 0); return e; };
export const xc = n => -.6 + (n - 1) * .01275 + ((n > 20) + (n > 46) + (n > 65)) * .03, ZA = -.42, YC = .92, YB = .946;
export const porNota = n => n <= 10 ? 1 : n <= 20 ? 2 : 3;
export function cuerda(n) {                     // agrafe → puente → enganche, en el plano xz
  if (n <= 20) { const t = (n - 1) / 19, a = [xc(n), ZA], b = [lerp(-.24, .04, t), lerp(-2.38, -1.8, t)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { a, b, c: [b[0] + d[0] * .1, b[1] + d[1] * .1], d, l, y: YB }; }
  const l = Math.min(1.8, .052 * 2 ** ((88 - n) / 12 * .93)), s = -.17 * cl((50 - n) / 29), d = [s, -Math.sqrt(1 - s * s)], a = [xc(n), ZA], b = [a[0] + d[0] * l, a[1] + d[1] * l], e = .035 + .085 * l / 1.8; return { a, b, c: [b[0] + d[0] * e, b[1] + d[1] * e], d, l, y: YC };
}
export const radio = n => n <= 20 ? lerp(.0030, .0014, (n - 1) / 19) : lerp(.00060, .00040, (n - 21) / 67);
const puntosPuente = (a, b, k = 1) => { const r = []; for (let n = a; n <= b; n += k) r.push(cuerda(n)[ 'b' ]); return r; };
const alisa = p => new T.CatmullRomCurve3(p.map(q => V(q[0], 0, q[1]))).getPoints(p.length * 2).map(v => [v.x, v.z]);
const alarga = (p, d) => { const e = (a, b) => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return [a[0] + (a[0] - b[0]) / l * d, a[1] + (a[1] - b[1]) / l * d]; }; return [e(p[0], p[1]), ...p, e(p.at(-1), p.at(-2))]; };

/** Mueble: aro, patas, fondo, vigas. */
export function mueble(L, { patas = true, bajo = true } = {}) {
  L.add(M.laca, barrido(contorno(0), rect(.004, 0, -.042, .62, 1.02)), null, 0x0b0a0b);
  L.add(M.chapa, barrido(contorno(-.21, .044), [[0, .802], [-.003, .802], [-.003, 1.012], [0, 1.012]]), null, 0x9a5226);
  L.box(M.pino, 1.5, .04, .58, at(0, .64, -.3), 0xb98a55);                                              // cama del teclado
  L.rbox(M.laca, 1.49, .075, .034, .006, at(0, .698, -.022), 0x0b0a0b);                                 // listón delantero
  for (const s of [-1, 1]) { L.rbox(M.laca, .122, .1, .2, .01, at(s * .682, .71, -.115), 0x0b0a0b); L.rbox(M.laca, .122, .13, .03, .008, at(s * .682, .83, -.215), 0x0b0a0b); }
  if (bajo) { const p = contorno(-.5, .04); L.add(M.tabla, losa(p, .79, .009), null, 0xd9a866);
    seed(5); const u = V(Math.sin(.62), 0, -Math.cos(.62));                                             // costillas, cruzadas con la veta
    const dentro = (x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) != (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
    for (let k = -14; k < 12; k++) { const o = V(-.2 + u.x * 0 + Math.cos(.62) * k * .13, 0, -1.5 + Math.sin(.62) * k * .13), w = V(Math.sin(.62), 0, -Math.cos(.62)); let a = null, b = null; for (let s = -2; s <= 2; s += .02) if (dentro(o.x + w.x * s, o.z + w.z * s)) { a ??= s; b = s; } if (a === null || b - a < .2) continue; const g = new T.BoxGeometry(.022, .024, b - a - .03), m = (a + b) / 2; L.add(M.pino, g, at(o.x + w.x * m, .778, o.z + w.z * m, 0, -.62), 0xcf9f63); }
    for (const [x1, z1, x2, z2] of [[-.55, -.52, -.42, -2.6], [-.05, -.52, -.32, -2.6], [.5, -.52, -.1, -2.42], [-.76, -.56, .76, -.56]]) { const a = V(x1, .68, z1), b = V(x2, .68, z2), d = b.clone().sub(a); L.add(M.pino, new T.BoxGeometry(.075, .11, d.length()), at((x1 + x2) / 2, .68, (z1 + z2) / 2, 0, Math.atan2(d.x, d.z)), 0xa9794a); } }
  if (patas) for (const [x, z] of [[-.64, -.33], [.64, -.33], [-.36, -2.32]]) {
    L.rbox(M.laca, .16, .09, .16, .012, at(x, .585, z), 0x0b0a0b); const q = new T.CylinderGeometry(.078, .05, .4, 4, 1); q.rotateY(Math.PI / 4); q.computeVertexNormals(); L.add(M.laca, q, at(x, .345, z), 0x0b0a0b); L.rbox(M.laca, .1, .03, .1, .008, at(x, .155, z), 0x0b0a0b);
    L.add(M.laton, new T.CylinderGeometry(.03, .036, .05, 20), at(x, .118, z), 0xd9a84a); for (const s of [-1, 1]) { L.add(M.laton, new T.CylinderGeometry(.044, .044, .02, 28), at(x + s * .022, .046, z + .012, 0, 0, Math.PI / 2), 0xd9a84a); L.add(M.acero, new T.CylinderGeometry(.016, .016, .024, 16), at(x + s * .022, .046, z + .012, 0, 0, Math.PI / 2), 0x9a9a9a); L.rbox(M.laton, .006, .062, .024, .002, at(x + s * .036, .076, z + .008), 0xc2923a); L.add(M.acero, new T.CylinderGeometry(.007, .007, .004, 14), at(x + s * .04, .05, z + .012, 0, 0, Math.PI / 2), 0xb0b0b0); } }
}
const redonda = (w, l, r) => { const s = new T.Shape(); s.moveTo(-w * .32, 0); s.bezierCurveTo(-w * .32, l * .35, -w / 2, l * .5, -w / 2, l - r); s.bezierCurveTo(-w / 2, l + r * .1, w / 2, l + r * .1, w / 2, l - r); s.bezierCurveTo(w / 2, l * .5, w * .32, l * .35, w * .32, 0); return s; };
/** Lira y pedales. Devuelve los tres pedales, que se mueven */
export function lira(L, G) {
  for (const s of [-1, 1]) { const c = [[.075, .13], [.082, .25], [.06, .36], [.088, .48], [.1, .62]].map(p => V(s * p[0], p[1], -.2)); L.tube(M.laca, c, .017, 0x0b0a0b, 40); L.bar(M.laton, V(s * .035, .12, -.2), V(s * .035, .63, -.2), .0035, 0xd9a84a, 10); }
  L.bar(M.laton, V(0, .12, -.2), V(0, .63, -.2), .0035, 0xd9a84a, 10); L.rbox(M.laca, .29, .085, .13, .014, at(0, .098, -.2), 0x0b0a0b); L.rbox(M.laca, .25, .03, .1, .01, at(0, .15, -.2), 0x0b0a0b); L.rbox(M.laca, .24, .035, .1, .008, at(0, .608, -.2), 0x0b0a0b);
  for (const s of [-1, 1]) L.bar(M.laton, V(s * .09, .11, -.26), V(s * .12, .62, -.52), .006, 0xd9a84a, 10); for (const s of [-1, 0, 1]) L.rbox(M.fieltro, .034, .03, .004, .001, at(s * .072, .072, -.1345), 0x4a1216);
  return [-1, 0, 1].map(s => { const g = new T.Group(); g.position.set(s * .072, .07, -.2); const l = new Lote(), e = new T.ExtrudeGeometry(redonda(.032, .19, .014), { depth: .007, bevelEnabled: true, bevelSize: .0018, bevelThickness: .0018, bevelSegments: 3, curveSegments: 30 }); e.rotateX(Math.PI / 2); l.add(M.laton, e, at(0, .0035, 0), 0xe0b050); l.fin(g); G.add(g); return g; });
}
// ---------- teclado ----------
const NEG = new Set([1, 3, 6, 8, 10]), WB = .0235; export const clase = n => (n + 8) % 12, esNegra = n => NEG.has(clase(n));
const ib = []; { let w = 0; for (let n = 1; n <= 88; n++) ib[n] = esNegra(n) ? w : w++; }
const dn = { 1: -.0022, 3: .0022, 6: -.003, 8: 0, 10: .003 };
export const xt = n => -.611 + (esNegra(n) ? ib[n] * WB + dn[clase(n)] : (ib[n] + .5) * WB);
export const YT = .75;
export function geoTecla(n) {
  const x = xt(n); if (esNegra(n)) { const s = new T.Shape(); s.moveTo(-.0052, 0); s.lineTo(-.0043, .0125); s.lineTo(.0043, .0125); s.lineTo(.0052, 0); const e = new T.ExtrudeGeometry(s, { depth: .092, bevelEnabled: true, bevelSize: .0007, bevelThickness: .003, bevelSegments: 3 }); e.translate(x, YT - .001, -.193); return e; }
  const i = n > 1 && esNegra(n - 1) ? xt(n - 1) + .0059 - x : -.0113, d = n < 88 && esNegra(n + 1) ? xt(n + 1) - .0059 - x : .0113, h = .0108, s = new T.Shape(); s.moveTo(-h, .045); s.lineTo(h, .045); s.lineTo(h, .0955); if (d < h) s.lineTo(d - .0006, .0955); s.lineTo(d - .0006, .205); s.lineTo(i + .0006, .205); if (i > -h) s.lineTo(i + .0006, .0955); s.lineTo(-h, .0955); s.closePath();
  const e = new T.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .0005, bevelThickness: .0008, bevelSegments: 2 }); e.rotateX(-Math.PI / 2); e.translate(x, YT - .0208, 0); return e;
}
/** Teclado. sueltas: teclas que se devuelven como mallas aparte para moverlas */
export function teclado(L, G, sueltas = []) {
  const r = new Map(); for (let n = 1; n <= 88; n++) { const neg = esNegra(n), g = geoTecla(n), c = neg ? 0x121112 : 0xf3efe3; if (sueltas.includes(n)) { const l = new Lote(), gg = new T.Group(); gg.position.set(0, YT, -.26); l.add(neg ? M.ebano : M.tecla, g, at(0, -YT, .26), c); l.fin(gg); G.add(gg); r.set(n, gg); } else L.add(neg ? M.ebano : M.tecla, g, null, c); }
  L.box(M.pino, 1.24, .05, .012, at(0, .7, -.052), 0xd2b07a); L.box(M.fieltro, 1.24, .004, .16, at(0, .7255, -.13), 0x5c1418); L.rbox(M.fieltro, 1.236, .012, .008, .003, at(0, .752, -.197), 0x5c1418);
  L.rbox(M.laca2, 1.24, .095, .018, .006, at(0, .803, -.213, -.12), 0x0b0a0b); L.rbox(M.laca, 1.24, .022, .05, .009, at(0, .856, -.226), 0x0b0a0b); L.rbox(M.laca2, 1.24, .19, .02, .004, at(0, .93, -.246), 0x0b0a0b); return r;
}
export function partitura(G) { const f = lienzo(1400, 900, (g, w, h) => { g.fillStyle = '#f5efdf'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(90,60,20,.12)'; g.fillRect(w / 2 - 8, 0, 16, h); g.fillStyle = '#222'; g.textAlign = 'center'; g.font = `600 54px ${F}`; g.fillText('Escala de do mayor', w / 4, 100); g.fillText('Una octava', w * .75, 100);
    g.strokeStyle = '#333'; const nom = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'], pent = (x0, x1, y, ini, fin) => { g.lineWidth = 2.5; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x0, y + i * 20); g.lineTo(x1, y + i * 20); g.stroke(); } g.font = '118px "Noto Music","DejaVu Sans",serif'; for (let k = ini; k < fin; k++) { const x = x0 + 70 + (k - ini) * (x1 - x0 - 100) / (fin - ini), yy = y + 100 - k * 10; g.save(); g.translate(x, yy); g.rotate(-.35); g.beginPath(); g.ellipse(0, 0, 14, 9.5, 0, 0, 7); g.fill(); g.restore(); if (k < 1) { g.beginPath(); g.moveTo(x - 24, yy); g.lineTo(x + 24, yy); g.stroke(); } const s = k > 5 ? 1 : -1; g.lineWidth = 3.5; g.beginPath(); g.moveTo(x - s * 12, yy); g.lineTo(x - s * 12, yy + s * 64); g.stroke(); g.lineWidth = 2.5; g.font = `500 32px ${F}`; g.fillText(nom[k], x, y + 176); } };
    pent(60, 640, 200, 0, 4); pent(60, 640, 520, 4, 8); pent(760, 1340, 200, 0, 8); g.font = `500 40px ${F}`; g.fillText('Del do central al do siguiente', w * .75, 560); g.fillText('hay ocho teclas blancas.', w * .75, 615); });
  const m = new T.Mesh(new T.PlaneGeometry(.46, .296), new T.MeshStandardMaterial({ map: f, roughness: .85, side: T.DoubleSide })); m.position.set(0, 1.225, -.338); m.rotation.x = -.26; G.add(m); }
export function atril(L) { L.rbox(M.laca, .72, .235, .014, .006, at(0, 1.195, -.352, -.26), 0x0b0a0b); L.rbox(M.laca, .72, .014, .045, .005, at(0, 1.075, -.303, -.1), 0x0b0a0b); L.rbox(M.laca, 1.46, .016, .2, .005, at(0, 1.03, -.33), 0x0b0a0b); }
export function tapa(L, ang = .665) { const h = at(-.785, 1.026, 0, 0, 0, ang), m = h.clone().multiply(at(.785, 0, 0)); const p = contorno(-.46, -.006); L.add(M.laca, losa(p, 0, .018), m, 0x0b0a0b);
  L.rbox(M.laca, 1.575, .018, .4, .006, h.clone().multiply(at(.785, .03, -.665)), 0x0b0a0b); for (const z of [-.8, -1.7]) L.rbox(M.laton, .03, .012, .09, .003, at(-.79, 1.026, z), 0xd9a84a);
  const e = V(-.785 + 1.44 * Math.cos(ang), 1.026 + 1.44 * Math.sin(ang), -.86); L.bar(M.laca, V(.742, 1.0, -.86), e, .011, 0x0b0a0b, 12); }
export function banqueta(L, z = .62) { L.rbox(M.tela, .76, .075, .36, .03, at(0, .485, z), 0x17171a); L.rbox(M.laca, .74, .05, .34, .008, at(0, .43, z), 0x0b0a0b); for (const x of [-.32, .32]) for (const s of [-.12, .12]) { L.bar(M.laca, V(x, .42, z + s), V(x * 1.03, .02, z + s * 1.15), .019, 0x0b0a0b, 14); L.add(M.laton, new T.CylinderGeometry(.022, .022, .03, 14), at(x * 1.03, .015, z + s * 1.15), 0xd9a84a); } for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) L.add(M.tela, new T.SphereGeometry(.01, 8, 6), at(-.26 + i * .13, .522, z - .07 + j * .14), 0x0c0c0e); }

// ---------- arpa: marco, clavijas, cuerdas, puentes, apagadores ----------
export function arpa(L, G, { lejos = false, vibran = [], sinCuerda = [], bobina = !lejos, clavija = null } = {}) {
  const ORO = 0xc79a4b, seg = lejos ? 4 : 7;
  L.add(M.oro, barrido(contorno(-.4, .046), rect(.006, 0, -.05, .85, .888)), null, ORO);                                      // pestaña junto al aro
  L.rbox(M.oro, 1.468, .024, .2, .008, at(0, .893, -.333), ORO); L.rbox(M.oro, 1.45, .034, .022, .008, at(0, .913, -.412), 0xb98a3c);
  const rail = alarga(alisa(Array.from({ length: 34 }, (_, i) => { const c = cuerda(21 + i * 2); return c.c; })), .03); L.add(M.oro, barrido(rail, rect(.004, -.022, .022, .872, .9)), null, ORO);
  const railB = alarga(alisa([1, 5, 9, 13, 17, 20].map(n => cuerda(n).c)), .04); L.add(M.oro, barrido(railB, rect(.004, -.03, .03, .872, .926)), null, ORO);
  const barra = (p, w = .026) => { const c = alisa(p); L.add(M.oro, barrido(c, rect(.006, -w / 2, w / 2, .955, 1.0)), null, ORO); for (const q of [p[0], p.at(-1)]) L.add(M.oro, new T.CylinderGeometry(w * .75, w * 1.0, .1, 28), at(q[0], .93, q[1]), 0xb98a3c); };
  const g1 = (xc(20) + xc(21)) / 2, g2 = (xc(46) + xc(47)) / 2, g3 = (xc(65) + xc(66)) / 2;
  barra([[-.69, -.4], [-.71, -1.2], [-.715, -2.1], [-.68, -2.42]]); barra([[g2, -.4], [g2 + .005, -.9], [.12, -1.3], [.23, -1.66]]); barra([[g3, -.4], [g3 + .015, -.75], [.44, -1.1], [.5, -1.3]]);
  for (const q of [[-.55, -2.6], [-.2, -2.58], [.33, -1.52], [.62, -1.1], [-.71, -1.6], [-.71, -.8], [.71, -.7], [-.69, -.3], [.69, -.3], [g1, -.3], [g3, -.3]]) { L.add(M.oro, new T.CylinderGeometry(.014, .016, .012, 20), at(q[0], q[1] > -.35 ? .908 : .892, q[1]), 0xb98a3c); L.add(M.acero, new T.CylinderGeometry(.009, .0095, .007, 6), at(q[0], q[1] > -.35 ? .917 : .901, q[1]), 0x8c8880); }
  // puentes
  const ba = alarga(alisa(puntosPuente(21, 88, 3).concat([cuerda(88).b])), .03), bb = alarga(alisa(puntosPuente(1, 20, 3).concat([cuerda(20).b])), .035), pie = (y1, a, b) => [[-a, .8], [a, .8], [b, y1 - .004], [b - .003, y1], [-b + .003, y1], [-b, y1 - .004]];
  L.add(M.puente, barrido(ba, pie(YC - .001, .021, .016)), null, 0xb87f4a); L.add(M.puente, barrido(bb, pie(YB - .003, .026, .018)), null, 0xb87f4a);
  // cuerdas, clavijas y pasadores
  const pin = [], pas = [], esp = [], vib = {}; seed(17);
  for (let n = 1; n <= 88; n++) { const c = cuerda(n), k = porNota(n), r = radio(n), px = -c.d[1], pz = c.d[0], sp = n <= 20 ? .0085 : .0041;
    for (let j = 0; j < k; j++) { const o = (j - (k - 1) / 2) * sp, q = (p, y) => V(p[0] + px * o, y, p[1] + pz * o), fila = n <= 20 ? j * 2 + (n % 2) : j * 2 + (n % 2), zp = -.262 - fila * .019, xp = xc(n) + (j - (k - 1) / 2) * .0045, a = q(c.a, c.y), b = q(c.b, c.y), e = q(c.c, c.y - .022), p0 = V(xp, .925, zp);
      const quita = clavija && Math.hypot(xp - clavija.x, zp - clavija.z) < clavija.r; if (!quita) { pin.push({ p: V(xp, .905, zp), s: 1, ry: R(0, 6.3), c: 0xd6dade }); }
      if (!quita) { L.bar(M.acero, V(xp + .0034, .921, zp), a, Math.max(.00042, Math.min(r, .0008)), 0xcfd3d6, seg); }
      if (sinCuerda.includes(n)) continue; const mat = n <= 20 ? M.cobre : M.acero;
      const cil = (u, v, rr, m, col) => { const d = v.clone().sub(u), l = d.length(), g = new T.CylinderGeometry(rr, rr, l, seg, 1, true); if (m === M.cobre) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * l / .0016); } return { g, m: new T.Matrix4().compose(u.clone().add(v).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)), mat: m, col }; };
      const pz2 = [cil(a, b, r, mat, n <= 20 ? 0xffffff : 0xdfe3e6)]; const w = cil(b, e, n <= 20 ? r * .5 : r, M.acero, 0xcfd3d6); L.add(w.mat, w.g, w.m, w.col);
      if (vibran.includes(n)) { (vib[n] ||= []).push({ a, b, r, cobre: n <= 20 }); } else for (const w of pz2) L.add(w.mat, w.g, w.m, w.col);
      pas.push({ p: b.clone().add(V(px * r * 2.4, 0, pz * r * 2.4)), ry: 0 }, { p: e.clone().add(V(0, -.002, 0)), ry: 0 }); }
    if (n <= 68) { const z = -.575, t = (z - ZA) / c.d[1] , x = c.a[0] + c.d[0] * t, ry = Math.atan2(-c.d[0], -c.d[1]); esp.push({ n, x, z, y: c.y, ry, w: n <= 20 ? .0105 : .0098 }); }
    if (n < 66 && !lejos) L.add(M.laton, new T.CylinderGeometry(.0035, .0045, .014, 6), at(c.a[0], c.y - .004, ZA), 0xc9a050); }
  const cg = new T.CylinderGeometry(.0034, .0036, .046, bobina ? 14 : 8, 1); cg.translate(0, .02, 0); { const s = new T.BoxGeometry(.0052, .009, .0052); s.translate(0, .046, 0); const esp1 = []; const LL = new Lote(); LL.add(M.acero, cg, null, 0x9ba1a8); LL.add(M.acero, s, null, 0xc0c5ca); if (bobina) { for (let i = 0; i < 46; i++) { const a = i / 45 * Math.PI * 6; esp1.push(V(Math.cos(a) * .0041, .0135 + i / 45 * .0048, Math.sin(a) * .0041)); } LL.add(M.acero, new T.TubeGeometry(new T.CatmullRomCurve3(esp1), 36, .0008, 3), null, 0xe8ecef); } const t = new T.Group(); LL.fin(t); const im = dispersar(t.children[0].geometry, M.acero, pin); im.castShadow = !lejos; G.add(im); }
  { const g = new T.CylinderGeometry(.0009, .0009, .016, 6); g.translate(0, .002, 0); G.add(dispersar(g, M.acero, pas.map(p => ({ ...p, c: 0xd0a860 })))); }
  // apagadores
  const ap = {}; const La = L; for (const e of esp) { const m = at(e.x, e.y, e.z, 0, e.ry); La.rbox(M.laca, e.w, .017, .088, .002, m.clone().multiply(at(0, .021, 0)), 0x0d0c0d); La.rbox(M.fieltro, e.w * .92, .012, .036, .002, m.clone().multiply(at(0, .0065, -.024)), 0xf1ebdc); La.rbox(M.fieltro, e.w * .92, .012, .036, .002, m.clone().multiply(at(0, .0065, .024)), 0xf1ebdc); L.bar(M.laton, V(e.x + .004, .8, e.z + .035), V(e.x + .004, e.y + .02, e.z + .035), .0008, 0xc9a050, 5); }
  // macillos en reposo, bajo las cuerdas
  const ma = []; for (let n = 1; n <= 88; n++) ma.push({ p: V(xc(n), .81, -.505), ry: 0, s: 1, c: 0xffffff }); const hm = new T.CylinderGeometry(.0085, .0045, .05, 10); hm.scale(.62, 1, 1.1); hm.translate(0, .03, 0); G.add(dispersar(hm, M.fieltro, ma.map(o => ({ ...o, c: 0xf0eadb })))); const vh = new T.BoxGeometry(.006, .006, .12); vh.translate(0, .004, .06); G.add(dispersar(vh, M.pino, ma.map(o => ({ ...o, c: 0xd9b078 }))));
  L.box(M.pino, 1.45, .03, .03, at(0, .815, -.4), 0xb98a55); L.box(M.tela, 1.45, .004, .3, at(0, .72, -.5), 0x34221a);
  return { vib, esp, g1, g2, g3 };
}
/** Cuerda que vibra: tubo que se deforma. k: exageración visible */
export function vibrante(G, lista, amp = .004) { const S = 60, mats = lista.map(c => { const g = new T.CylinderGeometry(c.r, c.r, 1, 8, S, true), p = g.attributes.position, d = c.b.clone().sub(c.a), l = d.length(); if (c.cobre) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * l / .0016); } const mat = (c.cobre ? M.cobre : M.acero).clone(), u = { value: 0 }; g.setAttribute('color', new T.BufferAttribute(new Float32Array(p.count * 3).fill(.92), 3)); mat.onBeforeCompile = s => { s.uniforms.uA = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uA;').replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed.x+=uA*sin((position.y+.5)*3.14159265);`); }; mat.customProgramCacheKey = () => 'vibra' + !!c.cobre; const m = new T.Mesh(g, mat); m.matrixAutoUpdate = false; m.matrix.compose(c.a.clone().add(c.b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize()), V(1, l, 1)); m.frustumCulled = false; G.add(m); return { u, amp }; }); return (e, t) => mats.forEach((m, i) => { m.u.value = e * m.amp * Math.sin(t * 38 + i * .4); }); }
