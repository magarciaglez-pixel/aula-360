import { iniciar } from '../../motor/motor.js';
import { T, materiales } from './comun.js';
import { META, PARADAS } from './contenido.js';
import { parque, techo } from './parque.js';
import { torre, gondola, buje } from './interior.js';
import { engranajes, generador } from './maquina.js';
import { hierro } from './hierro.js';
const ESCENAS = { parque, torre, gondola, engranajes, generador, buje, techo, hierro };
// Las sombras se calculan al entrar en cada parada (y en cada cuadro solo donde algo grande se mueve cerca: S.vivas)
let R0; iniciar({ id: META.id, PARADAS, ESCENAS, preparar({ rend }) { R0 = rend; materiales(); rend.shadowMap.enabled = true; rend.shadowMap.type = T.PCFShadowMap; rend.shadowMap.autoUpdate = false; }, entrar(S) { R0.shadowMap.needsUpdate = true; } });
