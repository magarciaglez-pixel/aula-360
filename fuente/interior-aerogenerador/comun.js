// Materiales y geometrías que comparten todas las paradas. Metros.
import * as T from 'three';
import { V, at, Lote, lienzo, R, F, textura, seed } from '../../motor/piezas.js';
import { material } from '../../motor/entorno.js';
export const M = {}, P2 = Math.PI / 2, TAU = Math.PI * 2;
export function materiales() {
  if (M.pint) return M; const s = o => new T.MeshStandardMaterial({ vertexColors: true, ...o });
  M.pint = s({ roughness: .42, metalness: .1 }); M.mate = s({ roughness: .85 }); M.acero = s({ roughness: .3, metalness: .88, envMapIntensity: 1.5 }); M.gris = s({ roughness: .5, metalness: .6 }); M.goma = s({ roughness: .7 });
  M.cobre = s({ roughness: .3, metalness: .85, envMapIntensity: 1.7 }); M.luz = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }); M.blanco = s({ roughness: .5, side: T.DoubleSide });
  M.fund = material({ rugosidad: .48, grano: .14, escala: 6 }); M.chapa = material({ rugosidad: .6, grano: .2, escala: 1.2, lados: T.DoubleSide }); M.fibra = material({ rugosidad: .5, grano: .13, escala: 3.5, lados: T.DoubleSide }); M.suelo = material({ rugosidad: .95, grano: .7, escala: 2 }); M.blancoTierra = material({ rugosidad: .95, grano: .5, escala: 2, lados: T.DoubleSide }); M.piedra = material({ rugosidad: .95, grano: .8, escala: 3 }); M.horm = material({ rugosidad: .9, grano: .35, escala: 2 });
  const lg = lienzo(256, 256, (g, w, h) => { g.fillStyle = '#8d9396'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${R() > .5 ? '255,255,255' : '20,25,30'},${R(.02, .08)})`; g.fillRect(R(0, w), R(0, h), R(1, 14), 1); }
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.save(); g.translate(x * 32 + 16, y * 32 + 16); g.rotate((x + y) % 2 ? .785 : -.785); g.fillStyle = 'rgba(25,30,34,.55)'; g.beginPath(); g.ellipse(1, 2, 13, 3.6, 0, 0, 7); g.fill(); g.fillStyle = '#c3c8ca'; g.beginPath(); g.ellipse(0, 0, 12.5, 2.8, 0, 0, 7); g.fill(); g.restore(); } }); lg.wrapS = lg.wrapT = T.RepeatWrapping;
  M.lagr = new T.MeshStandardMaterial({ map: lg, vertexColors: true, roughness: .45, metalness: .55 });
  const rj = lienzo(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#9aa1a4'; g.fillRect(0, 0, w, 9); g.fillRect(0, 32, w, 5); g.fillRect(0, 0, 9, h); g.fillStyle = '#c0c6c8'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }); rj.wrapS = rj.wrapT = T.RepeatWrapping;
  M.reja = new T.MeshStandardMaterial({ map: rj, alphaTest: .4, vertexColors: true, side: T.DoubleSide, roughness: .5, metalness: .6 });
  return M;
}
/** Superficie que pasa por una lista de anillos de puntos (todos con el mismo número). cerrado: el anillo se cierra */
export function loft(an, { cerrado = true, dentro = false, u = 1, v = 1 } = {}) {
  const n = an[0].length, m = n + (cerrado ? 1 : 0), p = [], uv = [], ix = []; an.forEach((a, i) => { for (let j = 0; j < m; j++) { const q = a[j % n]; p.push(q.x, q.y, q.z); uv.push(j / (m - 1) * u, i / (an.length - 1) * v); } });
  for (let i = 0; i < an.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + 1, c = a + m, d = c + 1; dentro ? ix.push(a, b, c, b, d, c) : ix.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  if (cerrado) { const N = g.attributes.normal; for (let i = 0; i < an.length; i++) { const a = i * m, b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } } return g;
}
/** Rectángulo redondeado como anillo en el plano XY */
export const marco = (w, h, r, z = 0, cx = 0, cy = 0, k = 6) => { const o = []; for (const [sx, sy, a] of [[1, 1, 0], [-1, 1, P2], [-1, -1, Math.PI], [1, -1, 3 * P2]]) for (let i = 0; i <= k; i++) { const b = a + i / k * P2; o.push(V(cx + sx * (w / 2 - r) + Math.cos(b) * r, cy + sy * (h / 2 - r) + Math.sin(b) * r, z)); } return o; };
export const uvEsc = (g, a, b) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * a, u.getY(i) * b); return g; };
/** Cilindro entre dos cotas de Z (eje Z) */
export const cilZ = (L, mat, r, z0, z1, c, x = 0, y = 0, seg = 40, r2 = r) => L.add(mat, new T.CylinderGeometry(r2, r, Math.abs(z1 - z0), seg), at(x, y, (z0 + z1) / 2, P2), c);   // r en z menor, r2 en z mayor
export const aroZ = (L, mat, r, g, z, c, x = 0, y = 0, seg = 48) => L.add(mat, new T.TorusGeometry(r, g, 10, seg), at(x, y, z), c);
/** Corona plana (brida) en el plano XY con grosor */
export function brida(re, ri, gr, seg = 64) { const s = new T.Shape(); s.absarc(0, 0, re, 0, TAU); const h = new T.Path(); h.absarc(0, 0, ri, 0, TAU, true); s.holes.push(h); return new T.ExtrudeGeometry(s, { depth: gr, bevelEnabled: true, bevelSize: gr * .08, bevelThickness: gr * .08, bevelSegments: 2, curveSegments: seg }); }
/** Tornillos hexagonales en círculo, mirando a +Z dentro de la matriz m */
export function tornillos(L, n, r, m, t = .03, c = 0xb9bec0, a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, q = m.clone().multiply(at(Math.cos(a) * r, Math.sin(a) * r, 0, P2, 0, 0)); L.add(M.acero, new T.CylinderGeometry(t, t, t * 1.2, 6), q.clone().multiply(at(0, t * .6, 0)), c); L.add(M.acero, new T.CylinderGeometry(t * .55, t * .6, t * .9, 8), q.clone().multiply(at(0, t * 1.5, 0)), 0xa7adb0); } }
/** Rueda dentada extruida en Z, centrada. m: módulo; interno: corona con dientes hacia dentro */
export function engranaje(z, m, ancho, { interno = false, borde = 0, eje = 0, hel = 0, radios = 0, arco = null } = {}) {
  const r = z * m / 2, s = new T.Shape(), pr = (re, w) => [re, w], pts = [], p = TAU / z, ra = interno ? r - m : r + m, rf = interno ? r + 1.25 * m : r - 1.25 * m;
  for (let i = arco ? arco[0] : 0; i < (arco ? arco[1] : z); i++) { const a = i * p; for (const [q, w] of [[rf, -.36], [r - (interno ? -.55 : .55) * m, -.305], [r, -.245], [r + (interno ? -.55 : .55) * m, -.175], [ra, -.105], [ra, .105], [r + (interno ? -.55 : .55) * m, .175], [r, .245], [r - (interno ? -.55 : .55) * m, .305], [rf, .36]]) pts.push([Math.cos(a + w * p) * q, Math.sin(a + w * p) * q]); }
  if (arco) { const a0 = (arco[0] - .5) * p, a1 = (arco[1] - .5) * p; s.absarc(0, 0, borde, a0, a1); pts.reverse().forEach(q => s.lineTo(...q)); s.closePath(); } else if (interno) { s.absarc(0, 0, borde || rf + m * 3, 0, TAU); const h = new T.Path(); pts.reverse().forEach((q, i) => i ? h.lineTo(...q) : h.moveTo(...q)); h.closePath(); s.holes.push(h); }
  else { pts.forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); s.closePath(); if (eje) { const h = new T.Path(); h.absarc(0, 0, eje, 0, TAU, true); s.holes.push(h); }
    if (radios) for (let i = 0; i < radios; i++) { const h = new T.Path(), a = i / radios * TAU; h.absarc(Math.cos(a) * r * .62, Math.sin(a) * r * .62, r * .16, 0, TAU, true); s.holes.push(h); } }
  const g = new T.ExtrudeGeometry(s, { depth: ancho, bevelEnabled: true, bevelSize: m * .07, bevelThickness: m * .1, bevelSegments: 1, curveSegments: interno ? 96 : 28 }); g.translate(0, 0, -ancho / 2);
  if (hel) { const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = q.getZ(i) * hel / r, x = q.getX(i), y = q.getY(i); q.setXY(i, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)); } }
  return g;
}
/** Luz principal con sombra que cubre un radio r alrededor de c */
export function foco({ dir, c, r, f = 3, color = 0xfff0da, mapa = 2048, bias = -.0005 }) { const G = new T.Group(), d = new T.DirectionalLight(color, f); d.position.copy(c).addScaledVector(dir.clone().normalize(), r * 3); d.target.position.copy(c); d.castShadow = true; const s = d.shadow; s.mapSize.set(mapa, mapa); s.radius = 2.5; Object.assign(s.camera, { left: -r, right: r, top: r, bottom: -r, near: r * .3, far: r * 7 }); s.bias = bias; s.normalBias = r * .0018; G.add(d, d.target); return G; }
export function sombras(G, no = []) { G.traverse(o => { if (o.isMesh && o.material !== M.luz && !no.includes(o) && !o.material.isShaderMaterial) { o.castShadow = !o.userData.sinSombra; o.receiveShadow = true; } }); return G; }
export const punto = (x, y, z, c, f, d, dec = 1.5) => { const l = new T.PointLight(c, f, d, dec); l.position.set(x, y, z); return l; };
/** Cartel pintado. fn dibuja en un lienzo w×h; mide ancho m */
export function cartel(w, h, ancho, fn) { const m = new T.Mesh(new T.PlaneGeometry(ancho, ancho * h / w), new T.MeshStandardMaterial({ map: lienzo(w, h, fn), roughness: .5 })); return m; }
export function aviso(ancho, tipo = 'rayo') { return cartel(256, 226, ancho, (g, w, h) => { g.fillStyle = '#f4c21c'; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.beginPath(); g.moveTo(w / 2, 14); g.lineTo(w - 12, h - 14); g.lineTo(12, h - 14); g.closePath(); g.lineWidth = 14; g.strokeStyle = '#141414'; g.stroke(); g.fillStyle = '#141414'; g.beginPath(); if (tipo === 'rayo') { [[138, 62], [96, 134], [126, 132], [110, 192], [164, 112], [132, 114], [150, 66]].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); } else { g.fillRect(118, 78, 20, 72); g.arc(128, 174, 12, 0, 7); g.fill(); } }); }
export { V, at, Lote, lienzo, R, F, T, textura, seed };
