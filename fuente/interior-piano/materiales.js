import * as T from 'three';
import { ruido, lienzo } from '../../motor/piezas.js';
import { material } from '../../motor/entorno.js';
let ru; const RU = () => ru ||= ruido();
/** Madera con veta. eje: dirección de la veta (0 x, 1 y, 2 z); esc: tamaño del dibujo por unidad de modelo */
export function madera({ eje = 2, esc = 1, rug = .55, fuerza = .5, giro = 0 } = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: rug }), a = ['x', 'y', 'z'][eje], [b, c] = ['x', 'y', 'z'].filter(k => k !== a);
  m.onBeforeCompile = s => { s.uniforms.uRu = { value: RU() }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMo;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvMo=position*${esc.toFixed(3)};${giro ? `{float cg=${Math.cos(giro).toFixed(4)},sg=${Math.sin(giro).toFixed(4)};vMo.xz=vec2(vMo.x*cg-vMo.z*sg,vMo.x*sg+vMo.z*cg);}` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uRu; varying vec3 vMo;').replace('#include <color_fragment>', `#include <color_fragment>
      vec2 vq=vec2(vMo.${a}*.05,(vMo.${b}+vMo.${c}*.7)*.9); float v1=texture2D(uRu,vq).r, v2=texture2D(uRu,vec2(vq.x*.6+.3,vq.y*4.1)).r, v3=texture2D(uRu,vec2(vq.x*2.,vq.y*11.)).r;
      float an=.5+.5*sin((vMo.${b}+vMo.${c}*.7)*14.+v1*16.); diffuseColor.rgb*=1.+${fuerza.toFixed(2)}*((v1-.48)*.8+(v2-.48)*.8+(v3-.48)*.7+(an-.5)*.22);`); };
  m.customProgramCacheKey = () => `veta${eje}_${esc}_${fuerza}_${giro}`; return m;
}
export const M = {};
export function materiales() {
  if (M.laca) return M; const std = o => new T.MeshStandardMaterial({ vertexColors: true, ...o });
  M.laca = std({ roughness: .19, metalness: .0, envMapIntensity: 1.15 }); M.laca2 = std({ roughness: .34, envMapIntensity: .55 }); M.oro = std({ roughness: .4, metalness: .62, envMapIntensity: 1.5 }); M.laton = std({ roughness: .2, metalness: .92, envMapIntensity: 1.7 });
  M.acero = std({ roughness: .26, metalness: .9, envMapIntensity: 1.8 }); M.tecla = std({ roughness: .2, envMapIntensity: 1.1 }); M.ebano = std({ roughness: .3, envMapIntensity: 1.3 }); M.mate = std({ roughness: .8 }); M.luz = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  M.fieltro = material({ rugosidad: 1, grano: .22, escala: 9 }); M.tela = material({ rugosidad: 1, grano: .35, escala: 14 });
  M.pino = madera({ eje: 2, esc: 60, rug: .6, fuerza: .45 }); M.tabla = madera({ eje: 2, esc: 45, rug: .5, fuerza: .5, giro: -.62 }); M.arce = madera({ eje: 0, esc: 1.2, rug: .55, fuerza: .42 }); M.arceV = madera({ eje: 1, esc: 1.2, rug: .55, fuerza: .42 }); M.roble = madera({ eje: 0, esc: 5, rug: .58, fuerza: .55 }); M.panel = madera({ eje: 1, esc: 3, rug: .6, fuerza: .5 }); M.chapa = madera({ eje: 1, esc: 20, rug: .3, fuerza: .6 }); M.puente = madera({ eje: 0, esc: 50, rug: .55, fuerza: .45 });
  const cu = lienzo(8, 32, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#6b3a22'); q.addColorStop(.25, '#d99a72'); q.addColorStop(.5, '#ffd0a8'); q.addColorStop(.8, '#c07a50'); q.addColorStop(1, '#5a2e1a'); g.fillStyle = q; g.fillRect(0, 0, w, h); }); cu.wrapS = cu.wrapT = T.RepeatWrapping; cu.repeat.set(1, 1); M.cobre = std({ map: cu, roughness: .32, metalness: .75, envMapIntensity: 1.9 });
  return M;
}
