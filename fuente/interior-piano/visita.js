import * as T from 'three';
import { iniciar } from '../../motor/motor.js';
import { V, at, R, seed, Lote, lienzo, cuadro, F } from '../../motor/piezas.js';
import { motas } from '../../motor/entorno.js';
import { META, PARADAS } from './contenido.js';
import { M, materiales } from './materiales.js';
import { mueble, lira, teclado, partitura, atril, tapa, banqueta, arpa, vibrante, cuerda, contorno, xc, xt, YT, YC, porNota } from './piano.js';
import { auditorio } from './sala.js';
import { escenaMecanismo } from './mecanismo.js';
import { sala as salaHistoria } from './historia.js';
import { nota, frec } from './sonido.js';

const K = 20, W = (x, y, z) => V(x, y, z).multiplyScalar(K);        // el visitante mide 20 veces menos: 1 m real = 20 m
export function sombras(G, sol, no = []) { G.traverse(o => { if (o.isMesh && o.material !== M.luz && !no.includes(o)) { o.castShadow = o.castShadow || !o.isInstancedMesh; o.receiveShadow = true; } }); return sol; }
/** Luz principal con sombra. e: escala de la escena; c: centro; r: radio que cubre la sombra */
export function foco({ dir, c, r, e = 1, f = 3, color = 0xffeccf, mapa = 2048 }) { const G = new T.Group(), d = new T.DirectionalLight(color, f); d.position.copy(c).addScaledVector(dir.clone().normalize(), r * 3); d.target.position.copy(c); d.castShadow = true; const s = d.shadow; s.mapSize.set(mapa, mapa); s.radius = 3; Object.assign(s.camera, { left: -r, right: r, top: r, bottom: -r, near: r * .5, far: r * 6 }); s.bias = -.0006; s.normalBias = .008 * e; G.add(d, d.target); return G; }
const escena = () => { const G = new T.Group(), P = new T.Group(); P.scale.setScalar(K); G.add(P); return { G, P, L: new Lote() }; };
const pulso = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const resto = () => { const P = auditorio(); return P; };

const ESCENAS = {
  escenario() { const G = new T.Group(), L = new Lote(); G.add(auditorio()); mueble(L); lira(L, G); teclado(L, G); partitura(G); atril(L); tapa(L); banqueta(L); const a = arpa(L, G, { lejos: true }); L.fin(G); sombras(G);
    G.add(foco({ dir: V(.55, 1, .35), c: V(0, .5, -1), r: 5.5, f: 2.7 }), new T.HemisphereLight(0xffe3bf, 0x4a2c18, .75)); const p = new T.PointLight(0xffc98a, 40, 22, 1.4); p.position.set(12, 6, 0); G.add(p); const m = motas({ n: 160, caja: 9, tam: .012, color: 0xffe2b4, opacidad: .45, vel: V(0, -.01, 0) }); m.position.set(0, 3, 0); G.add(m);
    return { grupo: G, ojo: V(2.55, 1.6, 1.25), giro: .86, incl: -.1, sonido: 'sala', env: .5, exposicion: 1.05, puntos: [V(.3, 1.04, -1.75), V(.66, .82, -.4), V(-.2, 1.85, -1.3)], puertas: { sig: V(.1, .82, .02) }, anim: (t, dt) => m.userData.anim(t, dt) }; },

  teclado() { const { G, P, L } = escena(); P.add(auditorio()); mueble(L, { bajo: false }); const mel = [40, 42, 44, 45, 47, 49, 51, 52], ts = teclado(L, P, mel); partitura(P); atril(L); tapa(L); banqueta(L, .5); L.fin(P); sombras(P);
    G.add(foco({ dir: V(.5, 1, .55), c: W(0, .75, -.1), r: 15, e: K, f: 3 }), new T.HemisphereLight(0xffe9cc, 0x5a3a24, .8)); let ult = -1;
    return { grupo: G, ojo: W(xt(37), YT + .08, -.062), giro: -.86, incl: -.3, sonido: 'silencio', env: .5, puntos: [W(xt(55), YT + .022, -.16), W(xt(49), YT + .008, -.07), W(xt(44), YT + .008, -.1)], puertas: { sig: W(xt(47), .83, -.2), ant: W(xt(37) - .1, .72, .3) },
      anim: t => { const c = (t % 11) / .62, i = Math.floor(c); mel.forEach((n, k) => { const u = c - k, q = pulso(u, 0, .16) * (1 - pulso(u, .85, 1.05)); ts.get(n).rotation.x = q * .046; }); if (i !== ult) { ult = i; if (i < 8) nota(frec(mel[i]), .65, .62); } } }; },

  mecanismo: () => escenaMecanismo(foco, nota, frec),

  clavijas() { const { G, P, L } = escena(); P.add(auditorio()); mueble(L, { bajo: true, patas: false }); const cl = { x: xc(53) - .0045, z: -.281, r: .002 }; arpa(L, P, { clavija: null }); tapa(L); L.rbox(M.laca, 1.24, .17, .02, .006, at(0, .835, -.216, -.1), 0x0b0a0b);
    // diapasón apoyado en el marco
    { const m = at(.327, .9145, -.385, 0, 1.25, 0); const o = (x, y, z) => V(x, y, z).applyMatrix4(m); L.bar(M.acero, o(-.05, 0, 0), o(-.012, 0, 0), .0032, 0xdfe5ea, 16, true); L.tube(M.acero, [o(.062, 0, -.0095), o(.02, 0, -.0095), o(-.002, 0, -.009), o(-.012, 0, 0), o(-.002, 0, .009), o(.02, 0, .0095), o(.062, 0, .0095)], .003, 0xdfe5ea, 60); }
    L.fin(P); // llave de afinar
    const ll = new T.Group(), l = new Lote(); l.bar(M.acero, V(0, .034, 0), V(0, .078, 0), .0068, 0xd7dce0, 8); l.add(M.acero, new T.SphereGeometry(.0105, 24, 16), at(0, .08, 0), 0xd7dce0); l.bar(M.acero, V(0, .08, 0), V(.13, .094, 0), .0048, 0xd7dce0, 16); const mg = new T.CylinderGeometry(.0125, .010, .12, 24, 6); { const p = mg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + .22 * Math.sin((y + .06) / .12 * Math.PI); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } mg.computeVertexNormals(); } l.add(M.chapa, mg, at(.186, .1, 0, 0, 0, -Math.PI / 2 + .107), 0xb2622c); l.add(M.laton, new T.CylinderGeometry(.0112, .0112, .012, 24), at(.128, .0938, 0, 0, 0, -Math.PI / 2 + .107), 0xd9a84a); l.fin(ll); ll.position.set(cl.x, .905, cl.z); P.add(ll); sombras(P, null, []); ll.traverse(o => { o.castShadow = false; });
    G.add(foco({ dir: V(.75, 1, .1), c: W(.1, .9, -.34), r: 8, e: K, f: 2.5 }), new T.HemisphereLight(0xffe6c4, 0x6b4a28, .75)); const pl = new T.PointLight(0xffd9a0, 60, 24, 1.3); pl.position.copy(W(.1, 1.1, -.25)); G.add(pl); let ult = -1; const f0 = frec(50);
    return { grupo: G, ojo: W((xc(46) + xc(47)) / 2, .985, -.268), giro: -.42, incl: -.22, sonido: 'silencio', env: .55, puntos: [W(xc(49), .952, -.32), W(cl.x + .02, 1.0, cl.z), W(xc(43), .912, -.4)], puertas: { sig: W((xc(46) + xc(47)) / 2 + .003, 1.01, -.55), ant: W(-.02, .93, -.215) },
      anim: t => { const c = t % 16, i = Math.floor(c / 3.2), des = -[5, 3.2, 1.6, .7, 0][i]; ll.rotation.y = -.12 + .24 * (c < 13 ? pulso((c % 3.2), 2.2, 3.1) + i : 4 * (1 - pulso(c, 14.6, 15.8))) / 4 * 1.6; if (i !== ult) { ult = i; nota(f0, .8, 2.9, des || .02); } } }; },

  cuerdas() { const { G, P, L } = escena(); P.add(auditorio()); mueble(L, { patas: false }); const vn = [12, 28]; const a = arpa(L, P, { vibran: vn, bobina: false }); tapa(L); L.fin(P); sombras(P); const v = vn.map(n => vibrante(P, a.vib[n], n < 20 ? .0032 : .0012));
    G.add(foco({ dir: V(.8, 1, .15), c: W(-.15, .9, -1.35), r: 19, e: K, f: 3.6, mapa: 4096 }), new T.HemisphereLight(0xffe6c4, 0x7a5228, .7)); let ult = -1; const m = motas({ n: 90, caja: 26, tam: .035, color: 0xffe2b4, opacidad: .4 }); m.position.copy(W(-.1, 1.2, -1.3)); G.add(m);
    return { grupo: G, ojo: W(a.g2 + .012, 1.08, -.97), giro: .42, incl: -.26, sonido: 'silencio', env: .55, puntos: [W(-.33, .925, -1.12), W(-.1, .955, -1.62), W(xc(40), .965, -.6)], puertas: { sig: W(.02, .83, -1.33), ant: W(a.g2, .96, -.36) },
      anim: (t, dt) => { m.userData.anim(t, dt); const c = t % 8, i = Math.floor(c / 4); if (i !== ult) { ult = i; nota(frec(vn[i]), .8, 3.4); } v.forEach((f, k) => { const u = c - k * 4; f(u > 0 && u < 3.7 ? Math.exp(-u * .75) * (1 - pulso(u, 3.4, 3.6)) : 0, t); }); } }; },

  tabla() { const { G, P, L } = escena(); P.add(auditorio()); mueble(L, { patas: false }); arpa(L, P, { bobina: false }); tapa(L); const o = [-.3, -.92];
    { const m = at(-.2, .8045, -1.09, 0, .35), q = (x) => V(x, 0, 0).applyMatrix4(m), am = 0xe2a81e; const h = new T.CylinderGeometry(.0037, .0037, .13, 6); L.add(M.ebano, h, m.clone().multiply(at(0, 0, 0, 0, 0, Math.PI / 2)), am); L.add(M.pino, new T.CylinderGeometry(.0009, .0037, .016, 12), m.clone().multiply(at(.073, 0, 0, 0, 0, -Math.PI / 2)), 0xe6c08c); L.add(M.mate, new T.CylinderGeometry(.0002, .001, .005, 10), m.clone().multiply(at(.0815, 0, 0, 0, 0, -Math.PI / 2)), 0x222222); L.add(M.laton, new T.CylinderGeometry(.0039, .0039, .012, 16), m.clone().multiply(at(-.07, 0, 0, 0, 0, Math.PI / 2)), 0xc9a050); L.add(M.fieltro, new T.CylinderGeometry(.0037, .0037, .012, 16), m.clone().multiply(at(-.081, 0, 0, 0, 0, Math.PI / 2)), 0xd77a76); }
    seed(9); for (let k = 0; k < 9; k++) { const x = o[0] + R(-.3, .25), z = o[1] + R(-.35, .3); if (Math.hypot(x - o[0], z - o[1]) < .07) continue; for (let j = 0; j < 7; j++) { const p = []; let q = V(x, .803, z); for (let i = 0; i < 6; i++) { q = q.clone().add(V(R(-.004, .004), R(-.001, .0016), R(-.004, .004))); q.y = Math.max(.8012, q.y); p.push(q); } L.tube(M.tela, p, .00022, 0xb9b2a8, 14); } }
    L.fin(P); sombras(P); const cb = cuerda(38).b, U = { t: { value: 0 }, c: { value: new T.Vector2(cb[0], cb[1]) } };
    const an = new T.Mesh(new T.PlaneGeometry(.9, 1.1).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: 'varying vec2 q; void main(){ q=(modelMatrix*vec4(position,1.)).xz/20.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform float t; uniform vec2 c; void main(){ vec2 d=q-c; d=vec2(d.x*.81-d.y*.58,(d.x*.58+d.y*.81)*.72); float r=length(d), u=mod(t,3.6), f=u*.17; float a=0.; for(int i=0;i<4;i++){ float g=f-float(i)*.05; float w=(r-g)/.0075; if(g>0.) a+=exp(-w*w)*(1.-float(i)*.2); } a*=exp(-r*1.6)*smoothstep(3.6,2.6,u); gl_FragColor=vec4(.12,.62,1.,min(a,1.)*.8); }' })); an.position.set(-.2, .8016, -1.15); P.add(an);
    G.add(foco({ dir: V(.55, 1, .1), c: W(-.2, .85, -1.1), r: 14, e: K, f: 2.6, mapa: 4096 }), new T.HemisphereLight(0xffdcae, 0xb98046, .7)); const pl = new T.PointLight(0xffc27a, 4, 22, 1.2); pl.position.copy(W(-.42, .87, -1.25)); G.add(pl); let ult = -1; const m = motas({ n: 90, caja: 16, tam: .025, color: 0xffd9a0, opacidad: .55 }); m.position.copy(W(-.2, .9, -1.1)); G.add(m);
    return { grupo: G, ojo: W(o[0], .876, o[1]), giro: -.42, incl: -.1, sonido: 'silencio', env: .4, puntos: [W(cuerda(39).b[0], .89, cuerda(39).b[1] + .012), W(-.36, .803, -1.12), W(-.12, .803, -1.12)], puertas: { sig: W(-.42, .85, -1.5), ant: W(.02, .9, -.8) },
      anim: (t, dt) => { m.userData.anim(t, dt); U.t.value = t; const i = Math.floor(t / 3.6); if (i !== ult) { ult = i; nota(frec(40), .8, 3); } } }; },

  pedales() { const { G, P, L } = escena(); P.add(auditorio()); mueble(L); const pd = lira(L, P); teclado(L, P); tapa(L); banqueta(L, .72); L.fin(P); sombras(P); for (const p of pd) p.traverse(o => { o.castShadow = false; });
    G.add(foco({ dir: V(.62, .62, .85), c: W(0, .3, -.4), r: 26, e: K, f: 2.5 }), new T.HemisphereLight(0xffe0b8, 0xa06c3c, 1.15)); const pl = new T.PointLight(0xffcf96, 160, 50, 1.2); pl.position.copy(W(.35, .35, .3)); const p2 = pl.clone(); p2.intensity = 120; p2.position.copy(W(-.4, .25, -1.1)); G.add(pl, p2); let ult = -1;
    const ac = [28, 40, 44, 47];
    return { grupo: G, ojo: W(.03, .08, .2), giro: .1, incl: .14, sonido: 'silencio', env: .5, puntos: [W(.072, .085, .0), W(-.072, .085, .0), W(0, .085, -.01)], puertas: { sig: W(.2, .035, -.1), ant: W(-.22, .33, -.3) },
      anim: t => { const c = t % 15, i = Math.floor(c / 5), u = c - i * 5, q = pulso(u, .2, .6) * (1 - pulso(u, 4, 4.4)); [2, 0, 1].forEach((k, j) => { pd[k].rotation.x = (j === i ? q : 0) * .13; }); if (Math.floor(t / 5) !== ult) { ult = Math.floor(t / 5); if (i === 0) ac.forEach(n => nota(frec(n), .5, 4)); else if (i === 1) ac.forEach(n => nota(frec(n), .16, .7)); else ac.forEach((n, k) => nota(frec(n), .4, k === 0 ? 4 : .7)); } } }; },

  historia: () => salaHistoria(foco, sombras)
};
iniciar({ id: META.id, PARADAS, ESCENAS, preparar({ rend }) { materiales(); rend.shadowMap.enabled = true; rend.shadowMap.type = T.PCFShadowMap; rend.shadowMap.autoUpdate = false; window.__sombra = () => { rend.shadowMap.needsUpdate = true; }; }, entrar(S) { window.__sombra(); } });
