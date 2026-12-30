// Paradas de exterior: el parque eólico visto desde el suelo y desde el techo de la góndola. Paisaje inventado, propio del sureste de las islas.
import { T, V, at, R, seed, Lote, M, P2, TAU, F, foco, sombras, cartel, aviso, brida, tornillos, marco, loft, punto } from './comun.js';
import { cielo, terreno, mar, rocaGeo, dispersar, fbm, mezclaColor, motas } from '../../motor/entorno.js';
import { aerogenerador, gondolaFuera, rotor, torre, acceso, ALTO, BUJE_Z } from './turbina.js';
import foto from './gondola-real.jpg';

export const SOL = V(.78, .62, -.16), VEL = 1.35;
const caminoX = z => Math.sin(z * .02) * 5 * Math.min(1, Math.max(0, (z - 14) / 40));
// El camino llega por delante (−Z), de cara al viento. (x, z) del camino: girados media vuelta respecto al mundo
const liso = (mx, mz) => { const x = -mx, z = -mz, d = Math.hypot(x, z), a = Math.min(1, Math.max(0, (d - 14) / 22)), c = Math.min(1, Math.max(0, (Math.abs(x - caminoX(z)) - 3) / 6)); return z > 0 && z < 180 ? Math.min(a, c) : a; };
export const alto = (x, z) => { const mon = Math.max(0, -x - 260), h = mon > 0 ? Math.pow(Math.min(1, mon / 1500), 1.35) * 620 * (.55 + .75 * fbm(x * .0016 + 7, z * .0016 + 3)) + (fbm(x * .006 + 20, z * .006 + 4) - .5) * Math.min(1, mon / 300) * 150 : 0; const k = liso(x, z); const costa = 340 + 60 * Math.sin(z * .006) + 34 * Math.sin(z * .021 + 1), m = Math.max(0, Math.min(1, (x - costa) / 26)); return (h + (fbm(x * .02 + 50, z * .02 + 50) - .5) * (9 - 7.4 * Math.min(1, Math.max(0, (x + 7) / 9))) * k + (fbm(x * .35 + 9, z * .35 + 9) - .5) * .42 * k) * (1 - m) - m * 24 - Math.max(0, x - 8) * .034 * (1 - m); };
const POS = [[-20, -300, .8], [35, -620, 2.1], [-40, -960, .2], [20, -1330, 1.4], [40, 330, 2.7], [-10, 660, .5], [30, 1010, 1.9], [-360, -160, 1.2], [-400, -520, .1], [-380, 230, 2.2]];
let memo;
function paisaje() {
  if (memo) return memo; seed(11); const G = new T.Group(), c = cielo({ sol: SOL, cenit: 0x2a6bbd, horizonte: 0xd3e2ec, nubes: .42 }), a = mar({ y: -16, tam: 16000, sol: SOL, hondo: 0x0a3d63, claro: 0x2f8fb0, escala: 2.4 });
  const t = terreno({ tam: 5200, seg: 230, alto, mat: M.suelo, color: (x, y, z, n) => { const pista = Math.min(1, liso(x, z) * 2.2); let k = mezclaColor(0x9a7a55, 0x6f543c, fbm(x * .03 + 3, z * .03 + 8) * 1.5 - .25); k = mezclaColor(k, 0x7d8050, (fbm(x * .06 + 30, z * .06 + 30) - .42) * 2.4 * Math.max(0, n - .55) * 1.8); if (x < -300) k = mezclaColor(k, 0x6b5a4c, .5); if (n < .8) k = mezclaColor(k, 0x57453a, (.8 - n) * 3); return mezclaColor(0xb7a283, k, pista); } });
  G.add(c, a, t); const otras = POS.map(([x, z, g]) => { const o = aerogenerador({ lod: 1, giro: g }); o.g.position.set(x, alto(x, z) - .3, z); G.add(o.g); return o.rot; });
  G.add(new T.HemisphereLight(0xc4dcf2, 0x8a7455, 1.25));
  // rocas
  G.add(dispersar(rocaGeo(.5, .5, 1), M.piedra, Array.from({ length: 420 }, () => { const r = 8 + R() ** 1.7 * 170, b = R(0, TAU), x = Math.cos(b) * r, z = -74 + Math.sin(b) * r; return liso(x, z) < .6 ? null : { p: V(x, alto(x, z) - .05, z), s: R(.15, 1) * (R() > .94 ? 2.4 : 1), c: [0x6e5949, 0x7d6652, 0x584a40][R(0, 3) | 0] }; }).filter(Boolean)));
  // matorral bajo repartido por la llanura
  G.add(dispersar(rocaGeo(.9, .8, 0), M.suelo, Array.from({ length: 3400 }, () => { const x = R(-430, 330), z = R(-1, 1), w = Math.sign(z) * Math.abs(z) ** 1.5 * 640; return liso(x, w) < .9 || Math.hypot(x + 6, w + 68) < 20 || fbm(x * .02 + 9, w * .02 + 2) < .43 ? null : { p: V(x, alto(x, w), w), s: V(R(.5, 2), R(.35, .9), R(.5, 2)), c: [0x5d663c, 0x737547, 0x4e5a36, 0x837c50][R(0, 4) | 0] }; }).filter(Boolean)));
  // pista de tierra que une los aerogeneradores, con una explanada en cada uno
  { const L = new Lote(), fila = [[-20, -300], [35, -620], [-40, -960]].map(p => [p[0] + 11, p[1]]), fs = [[12, 14], [40 + 11, 330], [-10 + 11, 660]], tira = q => { const c = new T.CatmullRomCurve3(q.map(p => V(p[0], 0, p[1]))), n = Math.round(c.getLength() / 5), an = []; for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n); an.push([-3, -1, 1, 3].map(k => { const x = p.x - t.z * k, z = p.z + t.x * k; return V(x, alto(x, z) + (Math.abs(k) > 2 ? .1 : .3), z); })); } L.add(M.blancoTierra, loft(an, { cerrado: false }), null, 0xb09a7a); }; tira([[-caminoX(150), -170], [-8, -230], ...fila]); tira(fs);
    for (const [x, z] of POS) { const an = [0, 5, 10, 14, 17].map(r => Array.from({ length: 28 }, (_, j) => { const b = j / 28 * TAU, X = x + Math.cos(b) * r, Z = z + Math.sin(b) * r; return V(X, Math.max(alto(X, Z), r < 11 ? alto(x, z) : -99) + (r > 16 ? -.2 : .35), Z); })); L.add(M.blancoTierra, loft(an), null, 0xb09a7a); } L.fin(G); }
  return memo = { G, anim(t, dt = 0) { c.userData.anim(t); a.userData.anim(t); otras.forEach((o, i) => { o.rotation.z -= dt * VEL * (.92 + i % 4 * .05); }); } };
}
// ---------- plantas propias de la costa seca ----------
function cardonGeo() { const L = new Lote(), g = []; seed(5); for (let i = 0; i < 26; i++) { const a = R(0, TAU), r = R(.05, .75), h = R(.7, 1.7) * (1 - r * .35); const b = V(Math.cos(a) * r * .55, 0, Math.sin(a) * r * .55), c = V(Math.cos(a) * r, h * .22, Math.sin(a) * r), d = V(Math.cos(a) * r * 1.12, h, Math.sin(a) * r * 1.12); g.push([b, c], [c, d]); }
  for (const [p, q] of g) { L.bar(M.mate, p, q, .062, 0xffffff, 5); } for (const [, q] of g.filter((_, i) => i % 2)) L.add(M.mate, new T.ConeGeometry(.062, .07, 5), at(q.x, q.y + .035, q.z), 0xd8b48c); const t = new T.Group(); L.fin(t); return t.children[0].geometry; }
function tabaibaGeo() { const L = new Lote(); seed(9); const rama = (p, d, l, r, n) => { const q = p.clone().addScaledVector(d, l); L.bar(M.mate, p, q, r, 0xc9b8a4, 5); if (!n) { for (let i = 0; i < 9; i++) { const a = R(0, TAU), e = V(Math.cos(a) * .8, R(.35, 1), Math.sin(a) * .8).normalize(); const m = new T.Matrix4().compose(q.clone().addScaledVector(e, .07), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), e), V(1, 1, .25)); L.add(M.mate, new T.ConeGeometry(.026, .17, 4), m, [0x8fa45a, 0xa3b36a, 0x7a9150][i % 3]); } return; } const k = 2 + (R() > .45 ? 1 : 0); for (let i = 0; i < k; i++) { const a = i / k * TAU + R(-.5, .5), e = d.clone().add(V(Math.cos(a) * .75, .22, Math.sin(a) * .75)).normalize(); rama(q, e, l * R(.68, .85), r * .74, n - 1); } };
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4; rama(V(0, 0, 0), V(Math.cos(a) * .6, .9, Math.sin(a) * .6).normalize(), .3, .035, 3); } const t = new T.Group(); L.fin(t); return t.children[0].geometry; }
function plantas(G) {
  const c = cardonGeo(), t = tabaibaGeo(), P = [], Q = []; seed(77); const mal = (x, z, m) => liso(-x, -z) < .75 || Math.hypot(x - OJO.x, z - OJO.z) < m;
  for (let i = 0; i < 46; i++) { const r = 6 + R() ** 1.4 * 75, b = R(0, TAU), x = OJO.x + Math.cos(b) * r, z = OJO.z + Math.sin(b) * r; if (!mal(x, z, 5)) (i % 5 < 2 && P.length < 13 ? P : Q).push({ p: V(x, al(x, z) - .05, z), s: R(.75, 1.35), c: i % 5 < 2 ? [0x7f9463, 0x71885b, 0x8d9d6b][i % 3] : 0xffffff }); }
  P.push({ p: V(OJO.x - 5.2, al(OJO.x - 5.2, OJO.z - 4.6) - .05, OJO.z - 4.6), s: 1.15, c: 0x7f9463 }); Q.push({ p: V(OJO.x - 3.7, al(OJO.x - 3.7, OJO.z - 3.6) - .05, OJO.z - 3.6), s: 1, c: 0xffffff }, { p: V(OJO.x + 6.4, al(OJO.x + 6.4, OJO.z - 6) - .05, OJO.z - 6), s: 1.2, c: 0xffffff });
  G.add(dispersar(c, M.mate, P), dispersar(t, M.mate, Q));
}
const OJO = V(5.5, 0, 68), al = (x, z) => alto(-x, -z);
function panel(G, L, x, z, ry) {
  const b = new T.Group(), y = al(x, z), l = new Lote(); b.position.set(x, y, z); b.rotation.y = ry; for (const s of [-.95, .95]) { l.rbox(M.mate, .11, 1.3, .11, .02, at(s, .55, -.08), 0x6b4a2e); } l.rbox(M.mate, 2.05, 1.22, .06, .02, at(0, 1.25, .03, -.12), 0x6b4a2e); l.fin(b);
  const c = cartel(1024, 600, 1.92, (g, w, h) => { g.fillStyle = '#f7f4ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#155a78'; g.fillRect(0, 0, w, 92); g.fillStyle = '#fff'; g.font = `700 50px ${F}`; g.fillText('Lo que hay ahí arriba', 34, 64); g.fillStyle = '#14202b'; g.font = `600 31px ${F}`; ['Buje a 78 m de altura', 'Rotor de 90 m', 'Palas de 44 m', 'Potencia: 2 MW', 'Gira de 9 a 19 veces', 'por minuto'].forEach((s, i) => g.fillText(s, 34, 156 + i * 52)); g.font = `500 24px ${F}`; g.fillStyle = '#4b5a68'; g.fillText('Foto real: una góndola en', 34, 494); g.fillText('montaje. El generador es', 34, 524); g.fillText('el bloque azul del fondo.', 34, 554); }); const nv = (x, y, d) => V(x, 1.25 + y * Math.cos(.12) + d * Math.sin(.12) * 1, .03 - y * Math.sin(.12) + d * Math.cos(.12)); c.position.copy(nv(0, 0, .036)); c.rotation.x = -.12; b.add(c);
  const f = new T.Mesh(new T.PlaneGeometry(.66, .88), new T.MeshStandardMaterial({ map: textura2(foto), roughness: .5 })); f.position.copy(nv(.55, -.085, .04)); f.rotation.x = -.12; b.add(f); G.add(b);
}
const textura2 = s => { const t = new T.TextureLoader().load(s); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export function parque() {
  const P = paisaje(), X = new T.Group(), G = new T.Group(), L = new Lote(), E = aerogenerador({ lod: 0, giro: .35 }), W = (x, y, z) => V(-x, y, -z); X.add(G); G.rotation.y = Math.PI; X.add(E.g); seed(8);
  panel(G, L, OJO.x + 2.1, OJO.z - 3.9, -.5);
  // muro de piedra seca, balizas y vallado
  const pi = [], y = (x, z) => al(x, z); for (let i = 0; i < 230; i++) { const z = OJO.z + 14 - i * .17, x = -9.5 + Math.sin(z * .09) * 1.4; for (let k = 0; k < 3; k++) pi.push({ p: V(x + R(-.12, .12), y(x, z) + .1 + k * .25, z + R(-.08, .08)), s: V(R(.24, .38), R(.13, .19), R(.18, .28)), ry: R(-.6, .6), c: [0x74604f, 0x8a735d, 0x5d4e43, 0x957c63][R(0, 4) | 0] }); } G.add(dispersar(rocaGeo(1, .35, 1), M.piedra, pi));
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const z = 24 + i * 9, x = caminoX(z) + s * 3.9; if (Math.hypot(x - OJO.x, z - OJO.z) < 4) continue; L.add(M.pint, new T.CylinderGeometry(.05, .06, 1, 10), at(x, y(x, z) + .5, z), 0xf1f1ec); L.add(M.pint, new T.CylinderGeometry(.0615, .0615, .16, 10), at(x, y(x, z) + .85, z), 0xc83b2c); }
  L.fin(G); plantas(G); const p = motas({ n: 90, caja: 22, tam: .02, color: 0xf0dfc0, vel: V(-.1, -.02, -1.3), opacidad: .4 }); p.position.set(OJO.x, 4, OJO.z - 4); G.add(p);
  sombras(X); P.G.traverse(o => { if (o.isMesh && o.material === M.suelo) o.receiveShadow = true; }); const lz = foco({ dir: SOL, c: V(-4, 40, -40), r: 85, f: 3.3, mapa: 4096 }); X.add(lz);
  return { grupo: X, extra: P.G, ojo: W(OJO.x, al(OJO.x, OJO.z) + 1.6, OJO.z), giro: Math.PI + .06, incl: .5, sonido: 'viento', env: .22, fondo: 0xd3e2ec, niebla: [0xcfdfea, .00022], exposicion: .92, puntos: [W(-20, 98, 4), W(26, 58, 4), W(.5, 34, 2)], puertas: { sig: W(1.1, 3.4, 3) }, anim: (t, dt = 0) => { E.rot.rotation.z -= dt * VEL; P.anim(t, dt); p.userData.anim(t, dt); } };
}
// ---------- el techo ----------
export function techo() {
  const P = paisaje(), G = new T.Group(), L = new Lote(), y = ALTO + 2; seed(18);
  L.base = null; torre(L, 0); L.base = at(0, ALTO, 0); gondolaFuera(L, 0); L.base = at(0, y, 0);
  const q = (x, h, z) => V(x, h, z), A = 0xe8b52a;
  // superficie antideslizante, puntos de anclaje y barandilla trasera
  L.add(M.mate, new T.PlaneGeometry(1.5, 7.6), at(0, .012, 1.9, -P2), 0xaeb4b2); for (const s of [-1, 1]) { L.bar(M.gris, q(s * 1.25, .24, -2.2), q(s * 1.25, .24, 6), .028, A, 10, true); for (let i = 0; i < 6; i++) { const z = -2.1 + i * 1.62; L.bar(M.gris, q(s * 1.25, -.12, z), q(s * 1.25, .24, z), .022, A); L.rbox(M.gris, .16, .03, .16, .008, at(s * 1.25, .0, z), 0xb0b6b8); } }
  // mástil con sensores
  const m = 5.7; for (const s of [-1, 1]) { L.bar(M.gris, q(s * .75, -.1, m), q(s * .75, 1.5, m), .032, 0xc5caca, 12); L.bar(M.gris, q(s * .75, .7, m), q(s * .45, -.05, m - .7), .018, 0xc5caca); } L.bar(M.gris, q(-1, 1.5, m), q(1, 1.5, m), .032, 0xc5caca, 12, true); L.bar(M.gris, q(-.75, .75, m), q(.75, .75, m), .02, 0xc5caca, 10); L.bar(M.gris, q(-.85, 1.5, m), q(-.85, 2.0, m), .018, 0x4b5154, 10); L.bar(M.gris, q(.85, 1.5, m), q(.85, 1.95, m), .018, 0x4b5154, 10); L.bar(M.acero, q(0, 1.5, m), q(0, 2.7, m), .012, 0xdfe3e4, 8); L.tube(M.goma, [q(-.85, 1.6, m + .03), q(-.8, 1.45, m + .05), q(-.77, .7, m + .05), q(-.77, 0, m + .06)], .009, 0x20262a); L.tube(M.goma, [q(.85, 1.6, m + .03), q(.8, 1.45, m + .05), q(.77, .7, m + .05), q(.77, 0, m + .06)], .009, 0x20262a);
  for (const s of [-1.35]) { L.rbox(M.pint, .3, .1, .3, .03, at(s, .02, 4.4), 0x505759); L.add(M.pint, new T.CylinderGeometry(.09, .1, .2, 20), at(s, .17, 4.4), 0xb8261c); }
  // refrigerador y trampilla abierta
  L.rbox(M.pint, 1.1, .32, .9, .06, at(.0, .14, 4.55), 0xdfe2e0); for (let i = 0; i < 9; i++) L.box(M.goma, .95, .012, .035, at(0, .31, 4.2 + i * .088), 0x485053);
  const hz = -.2; L.add(M.pint, loft([marco(1.06, 1.06, .12, 0), marco(1.06, 1.06, .12, .1), marco(.92, .92, .1, .1), marco(.92, .92, .1, 0)]), at(-.62, 0, hz, -P2), 0xc9cecc); L.add(M.mate, new T.PlaneGeometry(.92, .92), at(-.62, .02, hz, -P2), 0x182226); L.rbox(M.pint, .98, .05, .98, .02, at(-1.14, .5, hz, 0, 0, P2 + .16), 0xe4e6e3); L.rbox(M.gris, .02, .06, .5, .01, at(-1.06, .5, hz), 0x8d9599);
  for (const s of [-.14, .14]) L.bar(M.gris, q(-.62 + s * 1.3, -.3, hz + .3), q(-.62 + s * 1.3, .42, hz + .34), .017, A, 10, true);
  // cuerda y mosquetón enganchados
  L.tube(M.goma, [q(1.25, .26, .6), q(1.05, .04, .5), q(.7, .035, .75), q(.45, .035, .45), q(.75, .035, .15), q(1.0, .035, .3), q(.85, .035, .6)], .012, 0xd4502a, 90); L.add(M.acero, new T.TorusGeometry(.05, .009, 8, 20), at(1.25, .24, .6, 0, P2), 0xdfe3e5); L.rbox(M.mate, .42, .26, .26, .07, at(.72, .15, 1.75, 0, .4), 0x2d6a86); L.rbox(M.mate, .3, .05, .03, .012, at(.72, .3, 1.75, 0, .4), 0x18313d);
  L.base = null; L.fin(G);
  const rt = rotor({ canto: true }); rt.position.set(0, ALTO, BUJE_Z); rt.rotation.z = Math.PI; G.add(rt);
  // cazoletas y veleta
  const cz = new T.Group(), c = new Lote(); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; c.bar(M.goma, V(0, 0, 0), V(Math.cos(a) * .15, 0, Math.sin(a) * .15), .007, 0x23282b); c.add(M.blanco, new T.SphereGeometry(.052, 18, 10, 0, TAU, 0, P2), at(Math.cos(a) * .19, 0, Math.sin(a) * .19, P2, 0, a + P2 * 0).multiply(new T.Matrix4().makeRotationZ(a)), 0x2a3033); } c.add(M.goma, new T.CylinderGeometry(.03, .035, .08, 14), at(0, 0, 0), 0x23282b); c.fin(cz); cz.position.set(-.85, y + 2.06, m); G.add(cz);
  const ve = new T.Group(), v = new Lote(); v.bar(M.goma, V(0, 0, -.28), V(0, 0, .26), .011, 0x23282b, 10); v.add(M.goma, new T.ConeGeometry(.025, .09, 12), at(0, 0, -.31, -P2), 0x23282b); v.rbox(M.goma, .012, .22, .24, .005, at(0, .05, .34), 0xc93a2a); v.add(M.goma, new T.CylinderGeometry(.028, .03, .09, 14), null, 0x23282b); v.fin(ve); ve.position.set(.85, y + 2.0, m); G.add(ve);
  sombras(G); G.add(foco({ dir: SOL, c: V(0, y - 3, 0), r: 14, f: 3.3 }));
  return { grupo: G, extra: P.G, ojo: V(.35, y + 1.6, 2.6), giro: .0, incl: -.06, sonido: 'viento', env: .22, fondo: 0xd3e2ec, niebla: [0xcfdfea, .00022], exposicion: .92, puntos: [V(-.85, y + 2.3, m), V(35, 78, -620), V(-3.5, y + 6, -5)], puertas: { sig: V(420, 40, -500), ant: V(-.62, y + .3, hz) }, anim: (t, dt = 0) => { P.anim(t, dt); cz.rotation.y += dt * 9; ve.rotation.y = Math.sin(t * .7) * .12 + Math.sin(t * 1.9) * .05; } };
}
