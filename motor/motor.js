// Motor de Aula 360: gafas (WebXR), ratón/dedo, paneles, retos, sellos, sonido y visita guiada.
// Uso: iniciar({ id, PARADAS, ESCENAS, ... }). Se explica en GUIA.md. No cambies este archivo para un recurso concreto.
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { V, lienzo } from './piezas.js';

const $ = i => document.getElementById(i), F = 'Barlow,"Segoe UI",Roboto,sans-serif';
const rend = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
rend.toneMapping = T.ACESFilmicToneMapping; rend.setPixelRatio(Math.min(devicePixelRatio, 2)); rend.xr.enabled = true; rend.xr.setReferenceSpaceType('local');
document.body.prepend(rend.domElement); const lz = rend.domElement; lz.setAttribute('aria-label', 'Vista en 360 grados');
const esc = new T.Scene(), cam = new T.PerspectiveCamera(70, 1, .05, 20000), rig = new T.Group(); esc.background = new T.Color(0); rig.add(cam); esc.add(rig);
const pm = new T.PMREMGenerator(rend); esc.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
const velo = new T.Mesh(new T.SphereGeometry(.3, 16, 12), new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, side: T.BackSide, depthTest: false, depthWrite: false })); velo.renderOrder = 999; velo.visible = false; cam.add(velo);

let CFG, PARADAS = [], ESCENAS = {}, par = -1, S = null, marcas = [], yaw = 0, pitch = 0, meta = null, empezado = false, auto = null, tarjeta = null, voz = false, sonido = true, tr = 0;
const cache = {}, vistos = new Set(), sellos = new Set(), enVR = () => rend.xr.isPresenting;

// ---------- marcadores ----------
const geoM = new T.PlaneGeometry(5, 1); geoM.translate(2, 0, 0);
function texMarca(txt, tipo, visto) {
  return lienzo(640, 128, (g) => {
    g.font = `700 46px ${F}`; const w = g.measureText(txt).width; const c = tipo == 'ir' ? '#ffffff' : visto ? '#1a7d49' : '#1c5bd0', i = tipo == 'ir' ? '#14202b' : '#fff';
    g.fillStyle = tipo == 'ir' ? 'rgba(20,32,43,.9)' : 'rgba(251,251,248,.95)'; g.beginPath(); g.roundRect(64, 26, w + 90, 76, 38); g.fill(); g.fillStyle = tipo == 'ir' ? '#fff' : '#14202b'; g.fillText(txt, 128, 80);
    g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(64, 64, 45, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = i; g.fillStyle = i; g.lineWidth = 10; g.lineCap = g.lineJoin = 'round'; g.beginPath();
    if (tipo == 'ir') { g.moveTo(42, 64); g.lineTo(84, 64); g.moveTo(66, 44); g.lineTo(86, 64); g.lineTo(66, 84); g.stroke(); } else if (visto) { g.moveTo(43, 66); g.lineTo(58, 81); g.lineTo(86, 48); g.stroke(); } else { g.moveTo(64, 60); g.lineTo(64, 86); g.stroke(); g.beginPath(); g.arc(64, 41, 7, 0, 7); g.fill(); }
  });
}
function marca(p, txt, tipo, fn, k) {
  const m = new T.Mesh(geoM, new T.MeshBasicMaterial({ map: texMarca(txt, tipo, vistos.has(k)), transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); m.renderOrder = 50; m.userData = { p, fn, txt, k, tipo, e: 1 }; esc.add(m); marcas.push(m);
}
function limpiaMarcas() { for (const m of marcas) { esc.remove(m); m.material.map.dispose(); m.material.dispose(); } marcas = []; }

// ---------- cambio de parada ----------
const espera = ms => new Promise(r => setTimeout(r, ms));
async function fundido(a, b, ms = 320) { velo.visible = true; const t0 = performance.now(); for (;;) { const k = Math.min(1, (performance.now() - t0) / ms); velo.material.opacity = a + (b - a) * k; if (k >= 1) break; await espera(12); } if (!b) velo.visible = false; }
async function ir(i, silencio) {
  if (tr) return; tr = 1; const n = ++idViaje; if (par >= 0) await fundido(0, 1); meta = null; cerrar(); limpiaMarcas();
  if (S) { S.grupo.visible = false; if (S.extra) S.extra.visible = false; }
  const P = PARADAS[i]; if (!cache[P.id]) { S = cache[P.id] = ESCENAS[P.id](); if (!S.grupo.parent) esc.add(S.grupo); if (S.extra) esc.add(S.extra); } S = cache[P.id]; par = i;
  S.grupo.visible = true; if (S.extra) S.extra.visible = true; S.entrar?.();
  rig.position.copy(S.ojo); rig.rotation.y = S.giro || 0; yaw = 0; pitch = S.incl || 0; esc.environmentIntensity = S.env ?? .4; rend.toneMappingExposure = S.exposicion ?? 1; esc.background.set(S.fondo ?? 0x000000); esc.fog = S.niebla ? new T.FogExp2(S.niebla[0], S.niebla[1]) : null;
  CFG.entrar?.(S);
  S.anim?.(performance.now() / 1000); if (!silencio) ponMarcas(); barra(); zumbido(); seguir = null;
  await espera(30); await fundido(1, 0, 420); tr = 0; if (!silencio) presentar(); return n;
}
let idViaje = 0;
function ponMarcas() { const P = PARADAS[par]; P.puntos.forEach((q, j) => marca(S.puntos[j], q.t, 'info', () => punto(j), P.id + j));
  if (S.puertas?.sig && par < PARADAS.length - 1) marca(S.puertas.sig, 'Ir a ' + PARADAS[par + 1].nombre, 'ir', () => { paraAuto(); ir(par + 1); }); if (S.puertas?.ant && par > 0) marca(S.puertas.ant, 'Volver a ' + PARADAS[par - 1].nombre, 'ir', () => { paraAuto(); ir(par - 1); }); }
const guiar = () => { if (!auto) return []; return [{ t: 'Seguir por mi cuenta', f: paraAuto }]; };
function presentar() { const P = PARADAS[par]; abrir({ s: `Parada ${par + 1} de ${PARADAS.length} · ${P.lugar}`, t: P.nombre, x: P.intro, b: auto ? guiar() : [{ t: 'Explorar', f: cerrar, c: 'main' }] }); }
function punto(j) { const P = PARADAS[par], q = P.puntos[j], k = P.id + j, m = marcas.find(m => m.userData.k == k); if (!vistos.has(k)) { vistos.add(k); if (m) { m.material.map.dispose(); m.material.map = texMarca(q.t, 'info', true); } barra(); }
  const h = P.puntos.filter((_, i) => vistos.has(P.id + i)).length, b = guiar(); if (!auto) { if (h == 3 && !sellos.has(P.id)) b.push({ t: 'Hacer el reto', f: reto, c: 'main' }); b.push({ t: 'Cerrar', f: cerrar }); } abrir({ s: P.nombre, t: q.t, x: q.x, b, p: S.puntos[j] }); }
function reto() { paraAuto(true); const P = PARADAS[par], r = P.reto, b = r.o.map((o, i) => ({ t: o, f: () => { const ok = i == r.ok; tono(ok ? 880 : 220); if (ok) { sellos.add(P.id); barra(); } b.forEach((x, j) => { x.c = j == i ? (ok ? 'ok' : 'bad') : ''; });
  const fin = sellos.size == PARADAS.length; abrir({ s: 'Reto · ' + P.nombre, t: ok ? '¡Correcto! Has ganado el sello' : 'Todavía no', x: ok ? r.e : 'Esa no es la respuesta. Mira otra vez los puntos de información y vuelve a intentarlo.', b: ok ? [fin ? { t: 'Ver mis sellos', f: pasaporte, c: 'main' } : par < PARADAS.length - 1 ? { t: 'Ir a ' + PARADAS[par + 1].nombre, f: () => ir(par + 1), c: 'main' } : { t: 'Ver mis sellos', f: pasaporte, c: 'main' }, { t: 'Quedarme aquí', f: cerrar }] : [{ t: 'Volver a intentarlo', f: reto, c: 'main' }, { t: 'Seguir mirando', f: cerrar }] }); } })); abrir({ s: 'Reto · ' + P.nombre, t: r.p, x: '', b }); }
function mapa() { paraAuto(true); abrir({ s: `${sellos.size} de ${PARADAS.length} sellos`, t: '¿Adónde quieres ir?', x: '', dos: 1, b: PARADAS.map((p, i) => ({ t: (sellos.has(p.id) ? '✓ ' : '') + p.nombre, f: () => i == par ? cerrar() : ir(i), c: i == par ? 'main' : '' })).concat({ t: 'Cerrar', f: cerrar }) }); }
const autoeval = () => { const u = `../../autoevaluacion/?r=${CFG.id}`, s = rend.xr.getSession?.(); s ? s.end().finally(() => location.href = u) : location.href = u; };
function pasaporte() { const n = sellos.size, T9 = PARADAS.length; abrir({ s: 'Tus sellos', t: n == T9 ? '¡Misión cumplida!' : `Tienes ${n} de ${T9} sellos`, x: n == T9 ? 'Has hecho todo el recorrido y has superado todos los retos.' : 'Te faltan: ' + PARADAS.filter(p => !sellos.has(p.id)).map(p => p.nombre).join(', ') + '.', b: [{ t: 'Hacer la autoevaluación', f: autoeval, c: n == T9 ? 'main' : '' }, { t: 'Elegir parada', f: mapa, c: n == T9 ? '' : 'main' }, { t: 'Empezar de nuevo (otra persona)', f: () => { sellos.clear(); vistos.clear(); ir(0); } }] }); }

// ---------- visita guiada ----------
function paraAuto(callado) { if (!auto) return; auto = null; barra(); if (callado !== true && tarjeta) cerrar(); }
async function guiada(desde = 0) {
  const yo = auto = {}; const vivo = () => auto === yo; if (par != desde || !marcas.length) { while (tr) await espera(60); await ir(desde); } else { barra(); presentar(); }
  const lee = async x => { const t0 = performance.now(), ms = 3500 + x.length * 62; while (vivo() && (performance.now() - t0 < ms || (voz && speechSynthesis.speaking && performance.now() - t0 < 45000))) await espera(120); };
  for (let i = desde; i < PARADAS.length && vivo(); i++) { if (i != desde) await ir(i); await lee(PARADAS[i].intro); for (let j = 0; j < 3 && vivo(); j++) { mirar(S.puntos[j]); punto(j); await lee(PARADAS[i].puntos[j].x); } }
  if (vivo()) { auto = null; barra(); pasaporte(); }
}
function mirar(p) { if (enVR()) return; const d = rig.worldToLocal(p.clone()), a = Math.atan2(-d.x, -d.z), an = innerWidth > 700; let y = a - (an ? .22 : 0), dy = y - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); meta = { y: yaw + dy, p: Math.max(-1.3, Math.min(1.3, Math.atan2(d.y, Math.hypot(d.x, d.z)) - (an ? 0 : .3))) }; }

// ---------- tarjeta y barra: en la página o flotando dentro de las gafas ----------
function abrir(t) { tarjeta = t; di(t); $('cs').textContent = t.s; $('ct').textContent = t.t; $('cx').textContent = t.x; $('cx').hidden = !t.x; $('cb').className = t.dos ? 'two' : ''; $('cb').replaceChildren(...t.b.map(b => boton(b))); if (!t.x) $('cb').style.marginTop = '14px'; else $('cb').style.marginTop = 0; $('card').hidden = enVR(); pT.pinta(t); if (enVR()) colocaTarjeta(t); }
function cerrar() { tarjeta = null; $('card').hidden = true; pT.m.visible = false; calla(); }
function boton(b) { const e = document.createElement('button'); e.textContent = b.t; if (b.c) e.className = b.c; e.disabled = !!b.no; e.onclick = b.f; return e; }
function botonesBarra() { const l = []; if (par > 0) l.push({ t: 'Anterior', f: () => { paraAuto(true); ir(par - 1); } }); l.push({ t: 'Mapa', f: mapa }, { t: sellos.has(PARADAS[par]?.id) ? 'Reto superado' : 'Reto', f: reto }, auto ? { t: 'Parar la guía', f: paraAuto } : { t: 'Guía', f: () => guiada(par) }); if (hayVoz) l.push({ t: voz ? 'Voz: sí' : 'Voz: no', f: () => { voz = !voz; voz && tarjeta ? di(tarjeta) : calla(); barra(); } }); l.push({ t: sonido ? 'Sonido: sí' : 'Sonido: no', f: () => { sonido = !sonido; zumbido(); barra(); } }); if (par < PARADAS.length - 1) l.push({ t: 'Siguiente', c: 'main', f: () => { paraAuto(true); ir(par + 1); } }); return l; }
function barra() { if (!empezado || par < 0) return; const l = botonesBarra(), b = document.createElement('b'); b.textContent = `${par + 1}. ${PARADAS[par].nombre} · ${sellos.size} ${sellos.size == 1 ? 'sello' : 'sellos'}`; $('bar').replaceChildren(b, ...l.map(x => boton(x))); if (xrOK) $('bar').append(boton({ t: 'Gafas', f: entrarVR })); $('bar').hidden = enVR(); pB.pintaBarra(l); }

class Panel {                                // tarjeta dibujada para las gafas
  constructor(w, h, ancho) { this.c = document.createElement('canvas'); this.c.width = w; this.c.height = h; this.t = new T.CanvasTexture(this.c); this.t.colorSpace = T.SRGBColorSpace; this.t.anisotropy = 8; this.m = new T.Mesh(new T.PlaneGeometry(ancho, ancho * h / w), new T.MeshBasicMaterial({ map: this.t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); this.m.renderOrder = 80; this.m.visible = false; this.m.userData.panel = this; this.z = []; this.sobre = null; esc.add(this.m); }
  btn(g, b, x, y, w, h) { const z = { b, x, y, w, h }; this.z.push(z); g.fillStyle = b.c == 'main' ? '#1c5bd0' : b.c == 'ok' ? '#1a7d49' : b.c == 'bad' ? '#b3341f' : '#dfe5ea'; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); if (this.sobre === b) { g.lineWidth = 7; g.strokeStyle = '#ffb84d'; g.stroke(); } g.fillStyle = b.c ? '#fff' : '#14202b'; let s = 38; do g.font = `600 ${s}px ${F}`; while (g.measureText(b.t).width > w - 30 && --s > 22); g.textAlign = 'center'; g.fillText(b.t, x + w / 2, y + h / 2 + s * .34); g.textAlign = 'left'; }
  pinta(t) {
    this.ult = () => this.pinta(t); const g = this.c.getContext('2d'), W = this.c.width, H = this.c.height, A = 56; this.z = []; g.clearRect(0, 0, W, H);
    const parte = (x, f) => { g.font = f; const o = []; let l = ''; for (const p of x.split(' ')) { const q = l ? l + ' ' + p : p; if (g.measureText(q).width > W - A * 2) { o.push(l); l = p; } else l = q; } if (l) o.push(l); return o; };
    const ti = parte(t.t, `700 58px ${F}`), tx = parte(t.x, `500 40px ${F}`), n = t.b.length, col = t.dos ? 2 : 1, fb = Math.ceil(n / col), alto = 78 + ti.length * 62 + 16 + tx.length * 54 + 24 + fb * 96 + 30, y0 = (H - alto) / 2;
    g.fillStyle = '#fbfbf8'; g.beginPath(); g.roundRect(4, y0, W - 8, alto, 34); g.fill(); let y = y0 + 62; g.fillStyle = '#4b5a68'; g.font = `600 32px ${F}`; g.fillText(t.s, A, y); y += 10; g.fillStyle = '#14202b'; g.font = `700 58px ${F}`; for (const l of ti) { y += 62; g.fillText(l, A, y); } y += 16; g.font = `500 40px ${F}`; for (const l of tx) { y += 54; g.fillText(l, A, y); } y += 30;
    const bw = (W - A * 2 - (col - 1) * 20) / col; t.b.forEach((b, i) => this.btn(g, b, A + (i % col) * (bw + 20), y + (i / col | 0) * 96, bw, 80)); this.t.needsUpdate = true;
  }
  pintaBarra(l) { this.ult = () => this.pintaBarra(l); const g = this.c.getContext('2d'), W = this.c.width, H = this.c.height; this.z = []; g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(20,32,43,.92)'; g.beginPath(); g.roundRect(4, 4, W - 8, H - 8, 30); g.fill(); g.fillStyle = '#fff'; g.font = `700 42px ${F}`; g.fillText(`${par + 1}. ${PARADAS[par].nombre}`, 40, 66); PARADAS.forEach((p, i) => { g.beginPath(); g.arc(W - 60 - (PARADAS.length - 1 - i) * 44, 52, 15, 0, 7); g.fillStyle = sellos.has(p.id) ? '#3ecb83' : '#5b6b79'; g.fill(); if (i == par) { g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke(); } });
    const q = [...l, { t: 'Salir de las gafas', f: () => rend.xr.getSession()?.end() }], c = 4, w = (W - 80 - (c - 1) * 16) / c; q.forEach((b, i) => this.btn(g, b, 40 + (i % c) * (w + 16), 100 + (i / c | 0) * 92, w, 78)); this.t.needsUpdate = true; }
  en(uv) { const x = uv.x * this.c.width, y = (1 - uv.y) * this.c.height; return this.z.find(z => x > z.x - 6 && x < z.x + z.w + 6 && y > z.y - 6 && y < z.y + z.h + 6)?.b || null; }
  marca(b) { if (this.sobre !== b) { this.sobre = b; this.ult?.(); return true; } }
}
const pT = new Panel(1024, 1024, 1.12), pB = new Panel(1100, 304, .86);
let seguir = null; const cp = V(), cd = V();
function cabeza() { cam.getWorldPosition(cp); cam.getWorldDirection(cd); return Math.atan2(-cd.x, -cd.z); }
function colocaTarjeta(t) { let a = cabeza(); if (t.p) { const d = t.p.clone().sub(cp), b = Math.atan2(-d.x, -d.z), k = Math.atan2(Math.sin(b - a), Math.cos(b - a)); a = b + (k < -.02 ? .5 : -.58); } const r = 1.55; pT.m.position.set(cp.x - Math.sin(a) * r, cp.y + .02, cp.z - Math.cos(a) * r); pT.m.rotation.set(0, a, 0); pT.m.visible = true; }
function colocaBarra(dt) { const a = cabeza(); if (seguir === null) seguir = a; let d = a - seguir; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > .75) pB.gira = 1; if (pB.gira) { seguir += d * Math.min(1, dt * 4); if (Math.abs(d) < .06) pB.gira = 0; } pB.m.position.set(cp.x - Math.sin(seguir) * .95, cp.y - .62, cp.z - Math.cos(seguir) * .95); pB.m.rotation.set(-.6, seguir, 0, 'YXZ'); pB.m.visible = !tr; }

// ---------- señalar ----------
const ray = new T.Raycaster(); let foco = null;
function apunta(vr) { const o = []; if (vr) { for (const p of [pT, pB]) if (p.m.visible) o.push(p.m); const h = ray.intersectObjects(o, false).filter(h => h.object.userData.panel.en(h.uv) || h.object === pT.m)[0]; if (h) return { b: h.object.userData.panel.en(h.uv), panel: h.object.userData.panel, d: h.distance }; }
  const h = ray.intersectObjects(marcas, false).filter(h => h.uv.x * 640 < 64 + h.object.userData.an)[0]; return h ? { m: h.object, d: h.distance } : null; }
function pulsa(a) { if (!a || tr) return; tono(620); if (a.m) { if (a.m.userData.tipo == 'info') paraAuto(true); a.m.userData.fn(); } else a.b?.f(); }
let pd = null, mov = 0; const nd = new T.Vector2(), desde = e => { nd.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(nd, cam); };
lz.addEventListener('pointerdown', e => { pd = [e.clientX, e.clientY]; mov = 0; try { lz.setPointerCapture(e.pointerId); } catch { } });
lz.addEventListener('pointermove', e => { if (pd) { const dx = e.clientX - pd[0], dy = e.clientY - pd[1]; mov += Math.abs(dx) + Math.abs(dy); pd = [e.clientX, e.clientY]; const k = cam.fov / innerHeight * Math.PI / 180 * 1.15; yaw += dx * k; pitch = Math.max(-1.5, Math.min(1.5, pitch + dy * k)); meta = null; } else { desde(e); foco = apunta(); lz.className = foco ? 'on' : ''; } });
lz.addEventListener('pointerup', e => { pd = null; if (mov < 8 && empezado) { desde(e); pulsa(apunta()); } }); lz.addEventListener('pointercancel', () => { pd = null; });
lz.addEventListener('wheel', e => { e.preventDefault(); zoom = Math.max(.45, Math.min(1.15, zoom * (1 + Math.sign(e.deltaY) * .07))); talla(); }, { passive: false }); let zoom = 1;
const teclas = {}; addEventListener('keydown', e => { teclas[e.key] = 1; if (e.key == 'Escape' && tarjeta) { paraAuto(true); cerrar(); } }); addEventListener('keyup', e => { delete teclas[e.key]; });
function talla() { if (enVR()) return; rend.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = (cam.aspect < 1 ? 82 : 68) * zoom; cam.updateProjectionMatrix(); } addEventListener('resize', talla);

const mandos = [0, 1].map(i => { const c = rend.xr.getController(i), r = new T.Mesh(new T.CylinderGeometry(.0018, .0035, 1, 8).translate(0, .5, 0).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, depthTest: false })), p = new T.Mesh(new T.SphereGeometry(1, 14, 10), new T.MeshBasicMaterial({ color: 0xffb84d, depthTest: false, toneMapped: false })), cu = new T.Mesh(new T.CapsuleGeometry(.018, .1, 6, 14).rotateX(Math.PI / 2 - .3), new T.MeshStandardMaterial({ color: 0xe8eaec, roughness: .5 })); cu.position.set(0, -.012, .055); r.renderOrder = 90; p.renderOrder = 91; c.add(r, cu); esc.add(p); p.visible = c.visible = false; rig.add(c);
  const o = { c, r, p, cu, src: null, a: null, giro: 0 }; c.addEventListener('connected', e => { o.src = e.data; cu.visible = !e.data.hand; }); c.addEventListener('disconnected', () => { o.src = null; o.a = null; p.visible = false; }); c.addEventListener('select', () => pulsa(o.a)); return o; });
const mq = new T.Quaternion();
function gafas(dt) {
  colocaBarra(dt); let sb = new Map([[pT, null], [pB, null]]); foco = null;
  for (const o of mandos) { if (!o.src) continue; ray.ray.origin.setFromMatrixPosition(o.c.matrixWorld); ray.ray.direction.set(0, 0, -1).applyQuaternion(o.c.getWorldQuaternion(mq)); const a = apunta(true), ob = a?.b || a?.m; if (ob && ob !== o.ob) o.src.gamepad?.hapticActuators?.[0]?.pulse?.(.25, 25); o.ob = ob; o.a = a; o.r.scale.set(1, 1, a ? Math.min(a.d, 30) : 1.4); o.p.visible = !!a; if (a) { o.p.position.copy(ray.ray.origin).addScaledVector(ray.ray.direction, a.d); o.p.scale.setScalar(a.d * .0065); } if (a?.b) sb.set(a.panel, a.b); if (a?.m) foco = a;
    const x = o.src.gamepad?.axes?.[2] || 0; if (Math.abs(x) > .7 && !o.giro) { o.giro = 1; const k = -Math.sign(x) * Math.PI / 6; cam.getWorldPosition(cp); rig.position.sub(cp).applyAxisAngle(V(0, 1, 0), k).add(cp); rig.rotation.y += k; } else if (Math.abs(x) < .3) o.giro = 0; }
  for (const [p, b] of sb) if (p.m.visible) p.marca(b);
}

// ---------- gafas ----------
let xrOK = false; async function mirarXR() { try { xrOK = !!await navigator.xr?.isSessionSupported('immersive-vr'); } catch { } $('bxr').hidden = !xrOK; $('xr').textContent = xrOK ? 'En las gafas, apunta con el mando y pulsa el gatillo. También puedes usar las manos.' : 'Arrastra para mirar y pulsa los círculos. ' + (self !== top ? 'Esta copia es para verla en pantalla: en las gafas, abre la versión subida a una web.' : 'Para verla en inmersión, ábrela en el navegador de unas gafas de realidad virtual.'); }
async function entrarVR() { try { const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['hand-tracking'] }); await rend.xr.setSession(s); if (!empezado) empezar(); } catch (e) { $('xr').textContent = 'Las gafas no han dado permiso para entrar en realidad virtual. Vuelve a intentarlo.'; } }
rend.xr.addEventListener('sessionstart', () => { rend.xr.setFoveation(.5); $('bar').hidden = $('card').hidden = true; seguir = null; cam.rotation.set(0, 0, 0); mandos.forEach(o => { o.c.visible = true; }); setTimeout(() => { if (tarjeta) colocaTarjeta(tarjeta); }, 500); });
rend.xr.addEventListener('sessionend', () => { pT.m.visible = pB.m.visible = false; mandos.forEach(o => { o.p.visible = o.c.visible = false; }); cam.position.set(0, 0, 0); talla(); if (S) { rig.position.copy(S.ojo); rig.rotation.y = S.giro || 0; } yaw = pitch = 0; $('card').hidden = !tarjeta; barra(); });

// ---------- sonido y voz ----------
// S.sonido: 'sala' (por defecto), 'viento', 'agua', 'cueva', 'corazon', 'respiracion' o 'silencio'
const AMB = { sala: ['lowpass', 420, .16], viento: ['bandpass', 480, .3, .23, .6], agua: ['lowpass', 900, .16, .35, .7], cueva: ['lowpass', 240, .2, .1, .3], respiracion: ['bandpass', 900, .1, 1.5, 1] };
let ac, filtro, vol; function audio() { if (ac) return; try { ac = new AudioContext(); const n = ac.sampleRate * 3, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * .985 + (Math.random() * 2 - 1) * .015; d[i] = l * 5; } for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[n - 4000 + i] * (1 - i / 4000); const s = ac.createBufferSource(); filtro = ac.createBiquadFilter(); vol = ac.createGain(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / ac.sampleRate; filtro.Q.value = .6; vol.gain.value = 0; s.connect(filtro).connect(vol).connect(ac.destination); s.start(); } catch { ac = null; } }
let amb = null; function zumbido() { if (!ac) return; amb = AMB[S?.sonido || 'sala'] || null; if (amb) { filtro.type = amb[0]; filtro.frequency.value = amb[1]; } vol.gain.setTargetAtTime(sonido && empezado && amb ? amb[2] : 0, ac.currentTime, .3); }
let ul = 0; function ambiente() { if (!ac || !sonido || !empezado) return; if (amb?.[3]) vol.gain.setTargetAtTime(amb[2] * (1 - amb[4] + amb[4] * Math.max(0, .5 + .5 * Math.sin(t * amb[3] * (amb[3] > 1 ? 1 : 1 + .3 * Math.sin(t * .13))))), ac.currentTime, .15); if (S?.sonido == 'corazon' && t - ul > .95) { ul = t; for (const [f, r] of [[52, 0], [70, .3]]) { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + r; o.frequency.value = f; g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(.35, n + .02); g.gain.exponentialRampToValueAtTime(.0005, n + .17); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .2); } } }
function tono(f) { if (!ac || !sonido) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.value = f; g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.0005, t + .18); o.connect(g).connect(ac.destination); o.start(); o.stop(t + .2); }
let hayVoz = false, vz = null; function buscaVoz() { try { const v = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); vz = v.find(x => /es[-_]ES/i.test(x.lang)) || v[0]; if (!!vz != hayVoz) { hayVoz = !!vz; barra(); } } catch { } } buscaVoz(); try { speechSynthesis.addEventListener('voiceschanged', buscaVoz); } catch { }
function calla() { try { speechSynthesis.cancel(); } catch { } } function di(t) { calla(); if (!voz || !vz) return; const u = new SpeechSynthesisUtterance(t.t + '. ' + t.x); u.voice = vz; u.lang = vz.lang; u.rate = .97; speechSynthesis.speak(u); }

// ---------- arranque ----------
function empezar(guia) { empezado = true; audio(); ac?.resume?.(); $('ini').hidden = true; ponMarcas(); zumbido(); if (guia) guiada(0); else { barra(); presentar(); } }
$('blibre').onclick = () => empezar(); $('bauto').onclick = () => empezar(true); $('bxr').onclick = entrarVR;
let ant = performance.now(); const tmp = V(), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches; let t = 0;
function cuadro() {
  const dt = Math.min(.05, (performance.now() - ant) / 1000); ant = performance.now(); t += dt; CFG.mover?.(quieto ? 0 : dt, S); S?.anim?.(t, dt);
  if (!enVR()) { const v = dt * 1.3; if (teclas.ArrowLeft) yaw += v, meta = null; if (teclas.ArrowRight) yaw -= v, meta = null; if (teclas.ArrowUp) pitch = Math.min(1.5, pitch + v), meta = null; if (teclas.ArrowDown) pitch = Math.max(-1.5, pitch - v), meta = null; if (meta) { const k = quieto ? 1 : 1 - Math.exp(-dt * 2.2); yaw += (meta.y - yaw) * k; pitch += (meta.p - pitch) * k; } cam.rotation.set(empezado ? pitch : (CFG.inicio?.incl ?? pitch), yaw + (empezado ? 0 : (CFG.inicio?.giro ?? 0) + (quieto ? 0 : Math.sin(t * .06) * .1)), 0, 'YXZ'); }
  rig.updateMatrixWorld(true); cam.getWorldPosition(cp);
  for (const m of marcas) { const u = m.userData, d = tmp.copy(u.p).sub(cp).length(); u.e += ((foco?.m === m ? 1.2 : 1) - u.e) * .2; m.position.copy(u.p); if (enVR()) m.lookAt(cp); else cam.getWorldQuaternion(m.quaternion); m.scale.setScalar(d * (enVR() ? .075 : .068 * cam.fov / 68) * u.e * (1 + (u.tipo == 'info' && !vistos.has(u.k) ? Math.sin(t * 3) * .035 : 0))); if (!u.an) { const g = document.createElement('canvas').getContext('2d'); g.font = `700 46px ${F}`; u.an = g.measureText(u.txt).width + 90; } m.updateMatrixWorld(); }
  if (enVR()) gafas(dt); ambiente();
  rend.render(esc, cam);
}
async function arranca() {
  const mg = new T.LoadingManager(), listo = new Promise(r => { mg.onLoad = r; mg.onError = r; }); mg.itemStart('motor'); mirarXR(); talla();
  await Promise.race([Promise.allSettled([document.fonts.load(`700 40px Barlow`), document.fonts.load(`500 40px Barlow`)]), espera(2500)]); await CFG.preparar?.({ T, mg, esc, rend, rig, cam }); mg.itemEnd('motor'); await listo; await ir(0, true);
  $('blibre').disabled = $('bauto').disabled = false; $('blibre').textContent = 'Explorar en esta pantalla'; if (xrOK) $('blibre').className = ''; window.visita = { ir, punto, reto, mapa, guiada, cerrar, cuadro, rend, cam, esc, n: PARADAS.length, get S() { return S; }, mira(y, p) { yaw = y; pitch = p; meta = null; } }; rend.setAnimationLoop(cuadro);
}
/* cfg: id (carpeta), PARADAS, ESCENAS, y opcionales: preparar(ctx), entrar(S), mover(dt, S), inicio {giro, incl} */
export function iniciar(cfg) { CFG = cfg; ({ PARADAS, ESCENAS } = cfg); arranca().catch(e => { $('blibre').textContent = 'No se ha podido cargar la visita'; console.error(e); }); }
