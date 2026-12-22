// La Tierra vista desde la órbita: superficie, nubes, noche, reflejo del Sol y atmósfera.
import * as T from 'three';
import dia from './tierra.jpg';
import noche from './noche.jpg';
import nubes from './nubes.jpg';
import { V, ruido } from '../../motor/piezas.js';
const RT = 6371, ALT = 900, RAD = Math.PI / 180;
export function crearTierra(manager) {
  const L = new T.TextureLoader(manager), tx = (f, srgb = true) => { const t = L.load(f); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.wrapS = T.RepeatWrapping; return t; };
  const u = { dia: { value: tx(dia) }, noche: { value: tx(noche) }, nubes: { value: tx(nubes, false) }, ru: { value: ruido() }, sol: { value: V(1, 0, 0) }, cen: { value: V(0, 0, 0) } };
  const mat = new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vu; varying vec3 n, w; void main(){ vu=uv; n=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `uniform sampler2D dia,noche,nubes,ru; uniform vec3 sol; varying vec2 vu; varying vec3 n,w;
    void main(){ vec3 N=normalize(n), E=normalize(cameraPosition-w); vec2 s=vec2(2.,1.);
      float a=texture2D(ru,vu*s*14.).r, b=texture2D(ru,vu*s*53.+.3).r, c=texture2D(ru,vu*s*3.7).r;
      vec2 j=(vec2(a,b)-.48)*.0022;
      vec3 d=texture2D(dia,vu+j*.13).rgb; float agua=smoothstep(.0,.3,(d.b-max(d.r,d.g)*1.08)/(d.b+.003));
      d=mix(d*(.8+.42*b), d*1.55+vec3(.006,.026,.055), agua);
      float cl=texture2D(nubes,vu+j+vec2(.14,0.)).r; float cl2=smoothstep(.34,.95,cl+((a-.5)*.3+(b-.5)*.34+(c-.5)*.2)*min(1.,cl*4.));
      float m=dot(N,sol), luz=smoothstep(-.06,.32,m);
      vec3 H=normalize(sol+E); float br=pow(max(dot(N,H),0.),340.)*agua*(1.-cl2)*.3;
      vec3 r=mix(d*1.5,vec3(.93,.95,.98)*(.78+.3*b),cl2*.93)*luz*mix(vec3(1.,.62,.4),vec3(1.),smoothstep(.0,.35,m))+vec3(1.,.93,.8)*br*luz;
      vec3 no=texture2D(noche,vu).rgb; r+=pow(no,vec3(1.6))*vec3(1.6,1.2,.7)*(1.-smoothstep(-.12,.08,m))*(1.-cl2*.7);
      float f=pow(1.-max(dot(N,E),0.),2.6); r=mix(r,vec3(.32,.56,.95)*luz,f*.72);
      gl_FragColor=vec4(r,1.); 
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const at = new T.ShaderMaterial({ uniforms: u, side: T.BackSide, transparent: true, blending: T.AdditiveBlending, depthTest: true, depthWrite: false,
    vertexShader: `varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    fragmentShader: `uniform vec3 sol,cen; varying vec3 w; void main(){ vec3 d=normalize(w-cameraPosition), o=cen-cameraPosition; float t=dot(o,d); if(t<0.) discard; vec3 q=cameraPosition+d*t-cen; float h=length(q)-6371.; if(h<-6.) discard; float l=smoothstep(-.18,.25,dot(normalize(q),sol));
      vec3 c=vec3(.25,.55,1.)*exp(-h/34.)*1.1+vec3(.75,.9,1.)*exp(-h/9.)*.7; gl_FragColor=vec4(c*l,1.);
      #include <colorspace_fragment>
    }` });
  const g = new T.Group(), S = new T.Mesh(new T.SphereGeometry(RT, 256, 160), mat), A = new T.Mesh(new T.SphereGeometry(RT * 1.05, 96, 64), at);
  S.renderOrder = -10; A.renderOrder = -9; S.frustumCulled = A.frustumCulled = false; g.add(S, A);
  let q0 = new T.Quaternion(), eje = V(1, 0, 0), ang = 0, vel = 0; const dq = new T.Quaternion();
  return { grupo: g, sol: u.sol.value,
    poner({ ojo, abajo, avance, lat, lon, rumbo = 45, sol, grados = 6 }) {   // coloca el punto (lat, lon) justo «debajo»
      const up = abajo.clone().negate(), fw = avance.clone(), a = lat * RAD, o = lon * RAD, r = rumbo * RAD;
      const P = V(Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)), E = V(-Math.sin(o), 0, -Math.cos(o)), N = V().crossVectors(P, E), H = E.multiplyScalar(Math.sin(r)).add(N.multiplyScalar(Math.cos(r)));
      const l = new T.Matrix4().makeBasis(P, H, V().crossVectors(P, H)), w = new T.Matrix4().makeBasis(up, fw, V().crossVectors(up, fw));
      q0.setFromRotationMatrix(w.multiply(l.transpose())); eje.crossVectors(fw, up).normalize(); ang = 0; vel = grados * RAD / 60;
      g.position.copy(ojo).addScaledVector(abajo, RT + ALT); u.cen.value.copy(g.position); u.sol.value.copy(sol).normalize(); this.mover(0);
    },
    mover(dt) { ang += vel * dt; S.quaternion.copy(q0).premultiply(dq.setFromAxisAngle(eje, ang)); } };
}
export function estrellas() {
  const n = 2600, p = new Float32Array(n * 3), c = new Float32Array(n * 3), k = new T.Color();
  for (let i = 0; i < n; i++) { const v = V().randomDirection().multiplyScalar(9000); p.set([v.x, v.y, v.z], i * 3); const b = Math.pow(Math.random(), 3) * .85 + .15; k.setHSL(Math.random() > .5 ? .6 : .09, .3, .8).multiplyScalar(b); c.set([k.r, k.g, k.b], i * 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3));
  const s = new T.Points(g, new T.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, depthTest: false, depthWrite: false, toneMapped: false })); s.renderOrder = -20; s.frustumCulled = false; return s;
}
