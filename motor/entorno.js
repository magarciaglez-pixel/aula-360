// Ayudas para escenarios naturales y cavidades. Todo devuelve objetos de three.js listos para añadir a un grupo.
import * as T from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { V, ruido, R } from './piezas.js';
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const n2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v; };
/** Ruido fractal de 0 a 1, para relieves: fbm(x * frecuencia, z * frecuencia) */
export const fbm = (x, y, oct = 5) => { let s = 0, k = .5, t = 0; for (let i = 0; i < oct; i++) { s += k * n2(x, y); t += k; x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; k *= .5; } return s / t; };
let _ru; const ru = () => _ru ||= ruido();
/** Cúpula de cielo con Sol. sol es un vector dirección. nubes de 0 a 1 */
export function cielo({ cenit = 0x2d6fc4, horizonte = 0xcfe3f2, suelo = 0x8a8f90, sol = V(.4, .6, -.5), colorSol = 0xfff3d6, nubes = .35 } = {}) {
  const m = new T.Mesh(new T.SphereGeometry(900, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthTest: false, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color(cenit) }, b: { value: new T.Color(horizonte) }, c: { value: new T.Color(suelo) }, s: { value: sol.clone().normalize() }, k: { value: new T.Color(colorSol) }, ru: { value: ru() }, nu: { value: nubes }, t: { value: 0 } },
    vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 a,b,c,s,k; uniform sampler2D ru; uniform float nu,t; varying vec3 d; void main(){ vec3 v=normalize(d); float h=v.y; vec3 q=h>0.?mix(b,a,pow(clamp(h,0.,1.),.55)):mix(b,c,smoothstep(0.,-.12,h));
      if(h>.02&&nu>0.){ vec2 p=v.xz/(h+.12); float n=texture2D(ru,p*.05+t*.0006).r*.65+texture2D(ru,p*.19-t*.001).r*.35; float w=smoothstep(.62-.3*nu,.86-.3*nu,n)*smoothstep(.02,.22,h); q=mix(q,mix(vec3(.72,.76,.82),vec3(1.),smoothstep(.45,.8,n)),w*.85); }
      float g=max(dot(v,s),0.); q+=k*(pow(g,900.)*2.5+pow(g,24.)*.18); gl_FragColor=vec4(q,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.renderOrder = -20; m.frustumCulled = false; m.userData.anim = t => { m.material.uniforms.t.value = t; }; return m;
}
/** Luz de exterior: Sol direccional + ambiente del cielo y del suelo */
export function luzDia({ sol = V(.4, .6, -.5), fuerza = 3.2, color = 0xfff1dc, cielo: c = 0xbfd8f0, suelo = 0x6b5f50, ambiente = 1.3 } = {}) { const g = new T.Group(), d = new T.DirectionalLight(color, fuerza); d.position.copy(sol).normalize().multiplyScalar(50); g.add(d, d.target, new T.HemisphereLight(c, suelo, ambiente)); return g; }
/** Material mate con grano y colores por vértice */
export function material({ rugosidad = .95, grano = .6, escala = 1, lados = T.FrontSide } = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: rugosidad, side: lados });
  m.onBeforeCompile = s => { s.uniforms.uRu = { value: ru() }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMu; varying vec3 vNu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMu=(modelMatrix*vec4(position,1.)).xyz; vNu=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uRu; varying vec3 vMu; varying vec3 vNu;').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 wN=pow(abs(normalize(vNu)),vec3(4.)); wN/=wN.x+wN.y+wN.z; vec3 mP=vMu*${(.35 * escala).toFixed(3)};
      float g1=texture2D(uRu,mP.zy).r*wN.x+texture2D(uRu,mP.xz).r*wN.y+texture2D(uRu,mP.xy).r*wN.z; vec3 mQ=mP*5.3; float g2=texture2D(uRu,mQ.zy).r*wN.x+texture2D(uRu,mQ.xz).r*wN.y+texture2D(uRu,mQ.xy).r*wN.z;
      diffuseColor.rgb*=1.+${grano.toFixed(2)}*((g1-.48)*1.1+(g2-.48)*1.3);`); };
  m.customProgramCacheKey = () => 'g' + grano + '_' + escala; return m;
}
const pinta = (g, f) => { const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3), k = new T.Color(); for (let i = 0; i < p.count; i++) { k.set(f(p.getX(i), p.getY(i), p.getZ(i), n.getY(i))); c.set([k.r, k.g, k.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; };
export const mezclaColor = (a, b, t) => new T.Color(a).lerp(new T.Color(b), Math.max(0, Math.min(1, t)));
/** Terreno: alto(x, z) → altura en metros; color(x, y, z, ny) → color (ny: 1 llano, 0 vertical). Más detalle cerca del centro */
export function terreno({ tam = 400, seg = 150, alto, color, mat }) {
  const g = new T.PlaneGeometry(2, 2, seg, seg).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = v => Math.sign(v) * Math.pow(Math.abs(v), 2.2) * tam / 2, x = f(p.getX(i)), z = f(p.getZ(i)); p.setXYZ(i, x, alto(x, z), z); }
  g.computeVertexNormals(); pinta(g, color); const m = new T.Mesh(g, mat || material()); m.frustumCulled = false; return m;
}
/** Galería o cueva: túnel orgánico a lo largo de puntos. radio(t, ángulo) → metros; t va de 0 a 1; ángulo: -1.57 suelo, 0 pared, 1.57 techo.
    Los extremos quedan abiertos: alárgalo hasta que la niebla los tape o cúrvalo */
export function tunel({ puntos, radio = () => 2, color = () => 0x4a3b32, seg = 160, lados = 48, mat, rugoso = .35, frec = .6 }) {
  const c = new T.CatmullRomCurve3(puntos), g = new T.TubeGeometry(c, seg, 1, lados), p = g.attributes.position, n = g.attributes.normal, w = lados + 1, o = V(), q = V(), r = V();
  for (let i = 0; i <= seg; i++) { const t = i / seg; c.getPointAt(t, o); for (let j = 0; j < w; j++) { const k = i * w + j; q.fromBufferAttribute(p, k).sub(o).normalize(); const ang = Math.asin(Math.max(-1, Math.min(1, q.y))); r.copy(o).addScaledVector(q, radio(t, ang)); const d = (fbm(r.x * frec + r.y * .7 * frec + 40, r.z * frec - r.y * .5 * frec + 40) - .5) * 2 * rugoso; r.addScaledVector(q, d); p.setXYZ(k, r.x, r.y, r.z); } }
  g.computeVertexNormals(); for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); const x = g.index.array; for (let i = 0; i < x.length; i += 3) { const a = x[i]; x[i] = x[i + 1]; x[i + 1] = a; }
  pinta(g, color); const m = new T.Mesh(g, mat || material({ escala: 1.4 })); m.frustumCulled = false; m.userData.curva = c; return m;
}
/** Agua en movimiento. Llama a userData.anim(t) en cada cuadro */
export function mar({ y = 0, tam = 800, hondo = 0x0b3a5a, claro = 0x3f9fb5, sol = V(.4, .6, -.5), cielo: ci = 0xbcd6ea, opaco = 1, escala = 1 } = {}) {
  const m = new T.Mesh(new T.PlaneGeometry(tam, tam).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: opaco < 1, side: T.DoubleSide, uniforms: { ru: { value: ru() }, t: { value: 0 }, a: { value: new T.Color(hondo) }, b: { value: new T.Color(claro) }, c: { value: new T.Color(ci) }, s: { value: sol.clone().normalize() }, o: { value: opaco } },
    vertexShader: 'varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader: `uniform sampler2D ru; uniform float t,o; uniform vec3 a,b,c,s; varying vec3 w; float h(vec2 p){ return texture2D(ru,p*.021+t*.004).r+.5*texture2D(ru,p*.083-t*.011).r+.22*texture2D(ru,p*.31+t*.03).r; }
      void main(){ vec2 p=w.xz*${(1 / escala).toFixed(3)}; float d=length(cameraPosition-w), e=.25+d*.01, q=1./(1.+d*.03); float z=h(p); vec3 n=normalize(vec3((z-h(p+vec2(e,0.)))*1.6*q/e*.5,1.,(z-h(p+vec2(0.,e)))*1.6*q/e*.5)); vec3 v=normalize(cameraPosition-w); if(v.y<0.) n=-n; float f=pow(1.-max(dot(n,v),0.),4.);
      vec3 k=mix(mix(a,b,smoothstep(.7,1.15,z)*.7),c,.06+.85*f); k+=vec3(1.,.95,.82)*pow(max(dot(reflect(-s,n),v),0.),160.)*1.4; gl_FragColor=vec4(k,o);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); m.position.y = y; m.userData.anim = t => { m.material.uniforms.t.value = t; }; return m;
}
/** Roca irregular (geometría). Úsala con Lote o con dispersar */
export function rocaGeo(r = 1, forma = .35, det = 3, s = 1) { const b = new T.IcosahedronGeometry(r, det); b.deleteAttribute('uv'); b.deleteAttribute('normal'); const g = mergeVertices(b, r * 1e-3), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + (fbm(v.x / r * 1.3 + s * 7 + v.y / r, v.z / r * 1.3 - v.y / r + s * 3, 4) - .5) * 2 * forma; p.setXYZ(i, v.x * k, v.y * k, v.z * k); } g.computeVertexNormals(); return g; }
/** Muchas copias de una geometría en una sola llamada de dibujo. lista: [{ p: V, s: escala o V, ry, rx, c: color }] */
export function dispersar(geo, mat, lista) { const m = new T.InstancedMesh(geo, mat, lista.length), M = new T.Matrix4(), q = new T.Quaternion(), e = V(), c = new T.Color(); lista.forEach((o, i) => { typeof o.s === 'object' ? e.copy(o.s) : e.setScalar(o.s ?? 1); M.compose(o.p, q.setFromEuler(new T.Euler(o.rx || 0, o.ry ?? R(0, 6.28), o.rz || 0)), e); m.setMatrixAt(i, M); m.setColorAt(i, c.set(o.c ?? 0xffffff)); }); m.frustumCulled = false; if (!geo.attributes.color) { const k = new Float32Array(geo.attributes.position.count * 3).fill(1); geo.setAttribute('color', new T.BufferAttribute(k, 3)); } return m; }
/** Partículas flotantes (polvo, plancton, ceniza, nieve). vel: V en m/s */
export function motas({ n = 300, caja = 12, tam = .02, color = 0xffffff, vel = V(0, -.05, 0), opacidad = .7 } = {}) { const p = new Float32Array(n * 3).map(() => (Math.random() - .5) * caja), g = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(p, 3)), m = new T.Points(g, new T.PointsMaterial({ size: tam, color, transparent: true, opacity: opacidad, depthWrite: false })); m.frustumCulled = false; m.userData.anim = (t, dt = .016) => { for (let i = 0; i < n * 3; i++) { p[i] += (vel.getComponent(i % 3) + Math.sin(t * .7 + i) * .02) * dt; if (Math.abs(p[i]) > caja / 2) p[i] -= Math.sign(p[i]) * caja; } g.attributes.position.needsUpdate = true; }; return m; }
