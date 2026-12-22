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
const F = 'Barlow,"Segoe UI",Roboto,sans-serif';

// 16 frontales de armario (512×1024 cada uno) en una sola imagen
export function atlas() {
  return lienzo(4096, 2048, (g) => {
    seed(11);
    const panel = (x, y, w, h, c, r = 8) => {
      g.fillStyle = 'rgba(40,45,50,.45)'; g.beginPath(); g.roundRect(x - 3, y - 2, w + 6, h + 8, r + 2); g.fill();
      const k = g.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, '#fff'); k.addColorStop(.04, c); k.addColorStop(.95, c); k.addColorStop(1, '#8f9290');
      g.fillStyle = k; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
    };
    const screw = (x, y) => { g.fillStyle = '#8c908f'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.strokeStyle = '#55595a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 3, y - 3); g.lineTo(x + 3, y + 3); g.stroke(); };
    const screws = (x, y, w, h) => { for (const a of [12, w - 12]) for (const b of [12, h - 12]) screw(x + a, y + b); };
    const label = (x, y, s, c = '#1d2730', z = 17) => { g.font = `600 ${z}px ${F}`; const w = g.measureText(s).width + 14; g.fillStyle = '#f7f7f2'; g.fillRect(x, y, w, z + 9); g.fillStyle = c; g.fillText(s, x + 7, y + z + 1); };
    const velcro = (x, y, w = 46, h = 22) => { g.fillStyle = R() > .5 ? '#5b6b7c' : '#c9c2ac'; g.fillRect(x, y, w, h); };
    const vent = (x, y, w, h) => { panel(x, y, w, h, '#b9bdbc'); g.fillStyle = '#23282b'; for (let i = y + 14; i < y + h - 12; i += 13) { g.beginPath(); g.roundRect(x + 16, i, w - 32, 6, 3); g.fill(); } };
    const scr = (x, y, w, h, tint = '#0d2c3f') => {
      panel(x - 10, y - 10, w + 20, h + 20, '#33393d'); g.fillStyle = tint; g.fillRect(x, y, w, h);
      g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { g.strokeStyle = ['#7fe0b0', '#8ec9ff', '#ffd27a'][k]; g.beginPath(); for (let i = 0; i <= 40; i++) g.lineTo(x + 8 + i * (w - 16) / 40, y + h * (.3 + k * .2) + Math.sin(i * (.4 + k * .3) + k) * h * .07 * R(.4, 1.3)); g.stroke(); }
      g.fillStyle = '#d8ecf5'; for (let i = 0; i < 4; i++) g.fillRect(x + 10 + i * w / 4, y + 8, w / 7, 5);
    };
    const conn = (x, y, c) => { g.fillStyle = '#6b7072'; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); g.fillStyle = '#c4c7c5'; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); };
    const cable = (x1, y1, x2, y2, c, w = 9) => { for (const [cc, ww, o] of [['rgba(30,30,30,.35)', w + 4, 5], [c, w, 0], ['rgba(255,255,255,.35)', w / 4, -2]]) { g.strokeStyle = cc; g.lineWidth = ww; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1 + o); g.bezierCurveTo(x1 + 70, y1 + 130 + o, x2 - 80, y2 - 60 + o, x2, y2 + o); g.stroke(); } };
    const bag = (x, y, w, h) => { panel(x, y, w, h, '#eceae2', 24); g.strokeStyle = 'rgba(120,115,100,.5)'; g.lineWidth = 2; g.setLineDash([7, 5]); g.strokeRect(x + 14, y + 14, w - 28, h - 28); g.setLineDash([]); g.fillStyle = '#4a5c78'; g.fillRect(x + w * .22, y - 4, 26, h + 10); g.fillRect(x + w * .7, y - 4, 26, h + 10); };
    const handle = (x, y, w) => { g.fillStyle = 'rgba(30,30,30,.4)'; g.beginPath(); g.roundRect(x, y + 7, w, 16, 8); g.fill(); g.fillStyle = '#54606b'; g.beginPath(); g.roundRect(x, y, w, 15, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 6, y + 3, w - 12, 3); };
    const D = [
      () => { for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { const x = 26 + c * 234, y = 26 + r * 196; panel(x, y, 224, 184, '#dcdcd4'); screws(x, y, 224, 184); handle(x + 62, y + 96, 100); label(x + 24, y + 28, 'A' + (r + 1) + '-' + (c + 1)); velcro(x + 150, y + 30); } },
      () => { g.fillStyle = '#5e6468'; g.fillRect(22, 22, 468, 980); for (let r = 0; r < 4; r++) { bag(34, 36 + r * 242, 216, 226); bag(262, 36 + r * 242, 216, 226); label(70, 130 + r * 242, 'Ropa ' + (r + 1)); label(300, 160 + r * 242, 'Filtros'); } },
      () => { panel(24, 24, 464, 976, '#cfd2d0'); scr(56, 60, 260, 170); scr(56, 280, 180, 130, '#10322b'); for (let i = 0; i < 8; i++) conn(360 + (i % 2) * 70, 80 + (i >> 1) * 60, ['#d2452f', '#2d6fd2', '#e0b23a', '#444'][i % 4]); vent(260, 300, 210, 130); for (let r = 0; r < 3; r++) { panel(48, 470 + r * 172, 416, 158, '#dedfd9'); screws(48, 470 + r * 172, 416, 158); handle(190, 555 + r * 172, 130); label(76, 492 + r * 172, 'Experimento ' + (r + 1)); g.fillStyle = r == 1 ? '#e0a02e' : '#36b36a'; g.beginPath(); g.arc(430, 505 + r * 172, 8, 0, 7); g.fill(); } cable(380, 200, 120, 520, '#2f6fc9'); cable(430, 260, 420, 640, '#e8e8e4'); },
      () => { panel(24, 24, 464, 976, '#d5d6d0'); vent(50, 50, 412, 210); vent(50, 290, 196, 300); panel(266, 290, 196, 300, '#c3c8c8'); g.strokeStyle = '#8c9698'; for (const x of [300, 345, 390, 430]) { g.lineWidth = 22; g.strokeStyle = '#7d8789'; g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 580); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#d6dcdc'; g.beginPath(); g.moveTo(x - 5, 300); g.lineTo(x - 5, 580); g.stroke(); } panel(50, 620, 412, 350, '#dcddd6'); screws(50, 620, 412, 350); label(80, 650, 'Aire · CO₂'); handle(180, 800, 150); },
      () => { panel(24, 24, 464, 976, '#cdd1d1'); panel(56, 90, 400, 380, '#8b9598', 26); const k = g.createLinearGradient(56, 90, 456, 470); k.addColorStop(0, '#3a5262'); k.addColorStop(.5, '#152530'); k.addColorStop(1, '#2c4250'); g.fillStyle = k; g.beginPath(); g.roundRect(80, 114, 352, 332, 18); g.fill(); label(80, 52, 'Caja de guantes'); for (const x of [165, 347]) { g.fillStyle = '#5f6a6e'; g.beginPath(); g.arc(x, 590, 76, 0, 7); g.fill(); g.fillStyle = '#1b2226'; g.beginPath(); g.arc(x, 590, 60, 0, 7); g.fill(); g.fillStyle = '#e8e6df'; g.beginPath(); g.ellipse(x, 600, 40, 46, 0, 0, 7); g.fill(); } panel(56, 710, 400, 260, '#dfe0da'); scr(86, 745, 150, 100); for (let i = 0; i < 6; i++) conn(300 + (i % 3) * 52, 770 + (i / 3 | 0) * 60, '#2d6fd2'); handle(180, 905, 150); },
      () => { panel(24, 24, 464, 976, '#e2e2da'); screws(24, 24, 464, 976); for (let i = 0; i < 9; i++) velcro(R(50, 420), R(60, 940), 50, 26); label(60, 90, 'Panel de cierre'); handle(180, 520, 150); },
      () => { panel(24, 24, 464, 976, '#c5caca'); scr(56, 60, 400, 230); scr(56, 340, 190, 150); scr(272, 340, 184, 150, '#1a2140'); panel(50, 540, 412, 170, '#4b5358'); g.fillStyle = '#20262a'; for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { g.beginPath(); g.roundRect(70 + c * 31.5, 562 + r * 33, 26, 26, 4); g.fill(); } panel(50, 740, 412, 230, '#dcddd6'); label(80, 762, 'Control'); for (let i = 0; i < 5; i++) { g.fillStyle = ['#36b36a', '#36b36a', '#e0a02e', '#36b36a', '#8a8f90'][i]; g.beginPath(); g.arc(110 + i * 70, 850, 14, 0, 7); g.fill(); } },
      () => { panel(24, 24, 464, 976, '#d3d5cf'); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { panel(46 + c * 214, 50 + r * 200, 204, 186, r % 2 ? '#c2c8c9' : '#dfdfd8'); label(64 + c * 214, 66 + r * 200, 'Muestra ' + (r * 2 + c + 1), '#1d2730', 15); conn(90 + c * 214, 180 + r * 200, '#2d6fd2'); conn(150 + c * 214, 180 + r * 200, '#d2452f'); } vent(46, 670, 418, 120); for (let i = 0; i < 6; i++) cable(80 + i * 60, 180 + (i % 3) * 200, 440 - i * 60, 830 + i * 14, ['#2f6fc9', '#ddd', '#444', '#d8a53a', '#ddd', '#2f6fc9'][i], 8); panel(46, 830, 418, 140, '#dcddd6'); },
      () => { panel(24, 24, 464, 976, '#e9e8e0', 20); g.strokeStyle = '#9ea2a0'; g.lineWidth = 5; g.beginPath(); g.moveTo(256, 60); g.lineTo(256, 960); g.stroke(); for (const x of [215, 297]) { g.fillStyle = '#4d5963'; g.beginPath(); g.roundRect(x - 9, 460, 18, 110, 9); g.fill(); } vent(70, 70, 150, 80); label(292, 96, 'Cabina'); g.fillStyle = '#e8b7a0'; g.fillRect(300, 170, 110, 80); g.fillStyle = '#7fb3d9'; g.fillRect(308, 178, 94, 40); g.fillStyle = '#5d8f55'; g.fillRect(308, 218, 94, 24); velcro(80, 700); velcro(380, 720); },
      () => { panel(24, 24, 464, 976, '#cfd3d1'); label(60, 56, 'Huerto'); panel(56, 130, 400, 460, '#565d62', 14); g.fillStyle = '#2a1626'; g.fillRect(76, 150, 360, 420); vent(56, 640, 400, 110); panel(56, 790, 400, 180, '#dfe0da'); handle(180, 870, 150); },
      () => { for (let r = 0; r < 6; r++) { const s = ['Desayuno', 'Verduras', 'Carne y pescado', 'Bebidas', 'Fruta y frutos secos', 'Especial'][r]; panel(26, 26 + r * 163, 460, 152, ['#dfe0da', '#d6d9d6'][r % 2]); screws(26, 26 + r * 163, 460, 152); label(56, 50 + r * 163, s, '#1d2730', 24); handle(300, 100 + r * 163, 140); } },
      () => { panel(24, 24, 464, 976, '#8d979d'); g.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 26; i++) g.fillRect(40, 44 + i * 37, 432, 4); velcro(80, 200, 80, 40); velcro(330, 620, 80, 40); handle(180, 480, 150); },
      () => { panel(24, 24, 464, 976, '#dadcd6'); label(60, 56, 'Baño'); panel(50, 110, 412, 520, '#c7cccb', 16); vent(80, 660, 160, 120); for (let i = 0; i < 4; i++) conn(300 + (i % 2) * 80, 690 + (i >> 1) * 60, i % 2 ? '#e0b23a' : '#2d6fd2'); panel(50, 810, 412, 160, '#e2e2da'); handle(180, 880, 150); },
      () => { panel(24, 24, 464, 976, '#dcddd6'); for (const y of [230, 520, 810]) { g.fillStyle = '#969c9c'; g.beginPath(); g.arc(256, y, 118, 0, 7); g.fill(); g.fillStyle = '#23282b'; g.beginPath(); g.arc(256, y, 104, 0, 7); g.fill(); g.strokeStyle = '#a9afaf'; g.lineWidth = 7; for (let k = 16; k < 104; k += 17) { g.beginPath(); g.arc(256, y, k, 0, 7); g.stroke(); } } },
      () => { panel(24, 24, 464, 976, '#e5e4dc'); for (let i = 0; i < 7; i++) { const x = 50 + (i % 3) * 145 + R(-6, 6), y = 70 + (i / 3 | 0) * 170 + R(-10, 10); g.fillStyle = '#fff'; g.fillRect(x, y, 122, 92); const k = g.createLinearGradient(x, y, x, y + 80); k.addColorStop(0, ['#6fa9d8', '#e7a76c', '#88b97a', '#30425c'][i % 4]); k.addColorStop(1, ['#dce9ef', '#8c4f3a', '#3e6b41', '#c58a5a'][i % 4]); g.fillStyle = k; g.fillRect(x + 7, y + 7, 108, 78); } panel(50, 640, 412, 330, '#d2d5d2'); screws(50, 640, 412, 330); label(80, 665, 'Turnos de la semana'); g.fillStyle = '#fff'; g.fillRect(80, 710, 350, 210); g.fillStyle = '#6a7680'; for (let i = 0; i < 7; i++) g.fillRect(96, 730 + i * 27, R(150, 310), 7); },
      () => { panel(24, 24, 464, 300, '#dcdcd4'); screws(24, 24, 464, 300); panel(24, 344, 464, 300, '#d4d6d2'); screws(24, 344, 464, 300); panel(24, 664, 464, 336, '#dfdfd8'); screws(24, 664, 464, 336); handle(180, 170, 150); handle(180, 490, 150); handle(180, 830, 150); label(60, 60, 'Repuestos'); label(60, 380, 'Herramientas'); label(60, 700, 'Primeros auxilios', '#b3341f'); }
    ];
    D.forEach((d, i) => { g.save(); g.translate((i % 8) * 512, (i >> 3) * 1024); g.beginPath(); g.rect(0, 0, 512, 1024); g.clip(); g.fillStyle = '#a6aaa8'; g.fillRect(0, 0, 512, 1024); d();
      const s = g.createLinearGradient(0, 0, 0, 1024); s.addColorStop(0, 'rgba(20,25,30,.30)'); s.addColorStop(.1, 'rgba(20,25,30,0)'); s.addColorStop(.9, 'rgba(20,25,30,0)'); s.addColorStop(1, 'rgba(20,25,30,.34)'); g.fillStyle = s; g.fillRect(0, 0, 512, 1024); g.restore(); });
  });
}

export const casco = () => lienzo(1024, 1024, (g, w) => {   // recubrimiento exterior de los módulos
  seed(5); g.fillStyle = '#d9d8d2'; g.fillRect(0, 0, w, w);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const s = 128, v = 205 + R(0, 32) | 0; g.fillStyle = `rgb(${v},${v},${v - 5})`; g.fillRect(x * s + 3, y * s + 3, s - 6, s - 6); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x * s + 3, y * s + 3, s - 6, 3); g.fillStyle = 'rgba(60,60,60,.55)'; for (const a of [12, s - 12]) for (const b of [12, s - 12]) g.fillRect(x * s + a - 2, y * s + b - 2, 4, 4); if (R() > .8) { g.fillStyle = '#8f9290'; g.fillRect(x * s + 30, y * s + 40, 66, 44); } if (R() > .86) { g.fillStyle = '#b99a5a'; g.fillRect(x * s + 14, y * s + 84, 100, 12); } }
});
export const celdas = () => lienzo(512, 2048, (g, w, h) => {  // ala solar
  seed(9); g.fillStyle = '#a8763c'; g.fillRect(0, 0, w, h); const n = 16, m = 64;
  for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { const v = R(0, 14); g.fillStyle = `rgb(${24 + v},${27 + v},${58 + v * 2})`; const c = w / n, r = h / m; g.beginPath(); g.roundRect(x * c + 1.5, y * r + 1.5, c - 3, r - 3, 5); g.fill(); g.fillStyle = 'rgba(190,200,230,.25)'; g.fillRect(x * c + c / 2 - .7, y * r + 2, 1.4, r - 4); }
  g.fillStyle = '#c79a5c'; for (let y = 0; y < m; y += 8) g.fillRect(0, y * h / m - 3, w, 6);
});
export function ruido() {                    // ruido repetible para dar detalle a nubes y tierra
  const N = 256, a = new Uint8Array(N * N * 4), L = [8, 16, 32, 64, 128].map(n => ({ n, v: Array.from({ length: n * n }, () => Math.random()) })), s = t => t * t * (3 - 2 * t);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let o = 0, k = .5; for (const { n, v } of L) { const u = x / N * n, w = y / N * n, i = u | 0, j = w | 0, f = s(u - i), g = s(w - j), i1 = (i + 1) % n, j1 = (j + 1) % n; o += k * ((v[j * n + i] * (1 - f) + v[j * n + i1] * f) * (1 - g) + (v[j1 * n + i] * (1 - f) + v[j1 * n + i1] * f) * g); k *= .5; } a.set([o * 255, o * 255, o * 255, 255], (y * N + x) * 4); }
  const t = new T.DataTexture(a, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
