// Herramientas de modelado: une muchas piezas en pocas mallas para que las gafas vayan fluidas.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const V = (x, y, z) => new T.Vector3(x, y, z);
let sd = 7; export const seed = n => { sd = n; };
export const R = (a = 0, b = 1) => { sd = (sd * 16807) % 2147483647; return a + (b - a) * (sd / 2147483647); };
export const at = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1));
const col = new T.Color();

export class Lote {                       // piezas con color por vértice, agrupadas por material
  constructor() { this.g = new Map(); this.base = null; }
  add(mat, geo, m, color = 0xffffff, keepUV = false) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (m) g.applyMatrix4(m); if (this.base) g.applyMatrix4(this.base);
    const n = g.attributes.position.count, c = new Float32Array(n * 3); col.set(color);
    for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
    g.setAttribute('color', new T.BufferAttribute(c, 3));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(n * 2), 2));
    if (!this.g.has(mat)) this.g.set(mat, []); this.g.get(mat).push(g); return this;
  }
  box(mat, w, h, d, m, c) { return this.add(mat, new T.BoxGeometry(w, h, d), m, c); }
  rbox(mat, w, h, d, r, m, c) { return this.add(mat, new RoundedBoxGeometry(w, h, d, 2, r), m, c); }
  bar(mat, a, b, r, c, seg = 8, cap = false) {
    const d = b.clone().sub(a), l = d.length(), g = cap ? new T.CapsuleGeometry(r, l, 4, seg) : new T.CylinderGeometry(r, r, l, seg);
    const m = new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1));
    return this.add(mat, g, m, c);
  }
  tube(mat, pts, r, c, seg = 24) { return this.add(mat, new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, r, 6), null, c); }
  fin(parent) { for (const [mat, gs] of this.g) parent.add(new T.Mesh(mergeGeometries(gs), mat)); return parent; }
}

export function lienzo(w, h, f, aniso = 8) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t;
}
export const F = 'Barlow,"Segoe UI",Roboto,sans-serif';

export function ruido() {                    // ruido repetible para dar detalle a nubes y tierra
  const N = 256, a = new Uint8Array(N * N * 4), L = [8, 16, 32, 64, 128].map(n => ({ n, v: Array.from({ length: n * n }, () => Math.random()) })), s = t => t * t * (3 - 2 * t);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let o = 0, k = .5; for (const { n, v } of L) { const u = x / N * n, w = y / N * n, i = u | 0, j = w | 0, f = s(u - i), g = s(w - j), i1 = (i + 1) % n, j1 = (j + 1) % n; o += k * ((v[j * n + i] * (1 - f) + v[j * n + i1] * f) * (1 - g) + (v[j1 * n + i] * (1 - f) + v[j1 * n + i1] * f) * g); k *= .5; } a.set([o * 255, o * 255, o * 255, 255], (y * N + x) * 4); }
  const t = new T.DataTexture(a, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
// ---------- imágenes reales (impórtalas: import foto from './foto.jpg') ----------
/** Textura de una foto incluida en el recurso */
export function textura(src, alCargar) { const t = new T.TextureLoader().load(src, alCargar); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
/** Obra colgada, con medidas reales en metros y mirando hacia +Z. marco: color o null. La imagen no se recorta ni se deforma: ancho/alto deben ser los de la obra */
export function cuadro({ img, ancho, alto, marco = 0x6b4a22, grueso = .07 }) {
  const g = new T.Group(), o = new T.Mesh(new T.PlaneGeometry(ancho, alto), new T.MeshStandardMaterial({ map: textura(img), roughness: .75 })); o.position.z = .03; g.add(o);
  if (marco !== null) { const m = new T.MeshStandardMaterial({ color: marco, roughness: .45, metalness: .25 }), p = (w, h, x, y) => { const b = new T.Mesh(new T.BoxGeometry(w, h, .06), m); b.position.set(x, y, .03); g.add(b); }; p(ancho + grueso * 2, grueso, 0, alto / 2 + grueso / 2); p(ancho + grueso * 2, grueso, 0, -alto / 2 - grueso / 2); p(grueso, alto, ancho / 2 + grueso / 2, 0); p(grueso, alto, -ancho / 2 - grueso / 2, 0); }
  return g;
}
/** Foto esférica real de 360° (equirrectangular 2:1) como escenario completo. giro en radianes */
export function panorama(img, giro = 0) { const m = new T.Mesh(new T.SphereGeometry(500, 64, 40).scale(-1, 1, 1), new T.MeshBasicMaterial({ map: textura(img), depthWrite: false, depthTest: false, fog: false, toneMapped: false })); m.rotation.y = giro; m.renderOrder = -20; m.frustumCulled = false; return m; }
