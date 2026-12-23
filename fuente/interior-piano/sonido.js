// Notas de piano sintetizadas (no son grabaciones). Respetan el botón «Sonido» de la visita.
let ac = null;
const activo = () => { const i = document.getElementById('ini'); if (i && !i.hidden) return false; if (document.hidden) return false; return ![...document.querySelectorAll('#bar button')].some(b => b.textContent === 'Sonido: no'); };
/** f: frecuencia en Hz; v: fuerza de 0 a 1; dur: segundos hasta que cae el apagador; des: desafinación en Hz de una segunda cuerda */
export function nota(f, v = .6, dur = 1.6, des = 0) {
  if (!activo()) return; try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); } catch { return; }
  const n = ac.currentTime + .01, sal = ac.createGain(); sal.gain.setValueAtTime(.16 * v, n); sal.gain.setValueAtTime(.16 * v, n + dur); sal.gain.exponentialRampToValueAtTime(.0002, n + dur + .16); sal.connect(ac.destination);
  for (const g0 of des ? [f, f + des] : [f]) for (let k = 1; k <= 9; k++) {                 // armónicos con decaimiento más rápido cuanto más agudos
    const fk = (g0 + 0) * k * Math.sqrt(1 + .0004 * k * k); if (fk > 9000) break; const o = ac.createOscillator(), g = ac.createGain(), a = Math.pow(k, -1.35) * (des ? .5 : 1) * (.55 + .45 * v), T = Math.max(.25, 3.4 * Math.pow(220 / f, .35) / (1 + .45 * (k - 1)));
    o.frequency.value = fk; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(a, n + .006); g.gain.exponentialRampToValueAtTime(a * .0015, n + .006 + T * 2.2); o.connect(g).connect(sal); o.start(n); o.stop(n + Math.min(dur + .2, T * 2.3)); }
}
/** Frecuencia de la tecla n (1 a 88) con el la central, tecla 49, a 440 Hz */
export const frec = n => 440 * 2 ** ((n - 49) / 12);
