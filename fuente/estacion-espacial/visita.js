import { iniciar } from '../../motor/motor.js';
import { crearTierra, estrellas } from './tierra.js';
import { materiales, ESCENAS } from './estacion.js';
import { PARADAS } from './contenido.js';
let tierra, cielo;
iniciar({ id: 'estacion-espacial', PARADAS, ESCENAS, inicio: { giro: -.12, incl: -.32 },
  preparar({ mg, esc }) { tierra = crearTierra(mg); cielo = estrellas(); esc.add(tierra.grupo, cielo); materiales(); },
  entrar(S) { tierra.grupo.visible = cielo.visible = !!S.tierra; if (S.tierra) { tierra.poner({ ojo: S.ojo, sol: S.sol, ...S.tierra }); cielo.position.copy(S.ojo); } },
  mover(dt, S) { if (S?.tierra) tierra.mover(dt); } });
