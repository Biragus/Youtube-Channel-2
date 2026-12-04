// SAME RACE. TWO RUNNERS. Top: he sprints off, burns out by km 5, slows to a walk, then sits on the kerb.
// Bottom: Kai jogs at one steady pace the whole way; the km markers keep passing; he crosses the finish line.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail'); const U = require('./duo');
const { GREEN, GOLD, lerp, prog, at, line, card, circle } = K;
const L = require('./lib');
const CUT = 21; const S = 0.66; const X = 480; const FIN = 16.0;
const BEATS = [[0, 'KM 0'], [3, 'KM 5'], [7, 'KM 15'], [11, 'KM 30'], [FIN, 'KM 42']];
// distance run (px of world), from speed over time; 1 km = 260 px
const KM = 260;
const himSpeed = (t) => (t < 2.5 ? 900 : (t < 5 ? lerp(900, 120, (t - 2.5) / 2.5) : (t < 6.5 ? lerp(120, 0, (t - 5) / 1.5) : 0)));
const kaiSpeed = (t) => (t < FIN ? 42 * KM / FIN : 0);
const dist = (sp, t) => { let d = 0; for (let x = 0; x < t; x += 0.02) d += sp(x) * 0.02; return d; };
function road(S0, off) { D.grad(-300, S0, 1700, 140, '#3a3f4b', '#23262e'); for (let i = -2; i < 12; i++) { const x = ((i * 160 - off) % 1920 + 1920) % 1920 - 300; card(x, S0 + 64, 80, 8, 'rgba(255,255,255,0.35)', 2); } }
function markers(S0, off, maxKm) { for (let k = 0; k <= 42; k += 5) { const x = k * KM - off + X; if (x < -100 || x > 1200) continue; line([[x, S0], [x, S0 - 120]], '#ced4da', 5); at(x, S0 - 140, 1, () => { K.card(-38, -24, 76, 44, '#0d1018', 8, k === 42 ? GOLD : '#adb5bd', 3); K.T(k === 42 ? 'FINISH' : k + ' KM', 0, 0, k === 42 ? 14 : 18, k === 42 ? GOLD : '#e9ecef'); }); } }
module.exports = U.make({ cut: CUT, zoom: 1.1, head: ['SAME RACE.', 'TWO RUNNERS.', GREEN], beats: BEATS, lessonAt: 17.6, lesson: ['HE STARTED FAST.', 'KAI NEVER STOPPED.', GREEN],
  draw: (y0, t, fy) => {
    const S0 = fy - 40; const d = y0 ? dist(kaiSpeed, Math.min(t, FIN)) : dist(himSpeed, t);
    U.outdoor(y0, t, S0, { sky: '#14203a', sky2: '#3a3050', moonX: 840, ground: '#24301e', ground2: '#141a10' }); road(S0, d); D.mono('#26304a', 0.28);
    markers(S0, d, 42);
    if (!y0) { const sp = himSpeed(t);
      if (t < 6.2) M.figure({ spec: U.him, ...M.gait(X - (t * 200 % 1), (t < 5 ? d : d) * 0.5, S0, S, sp > 300 ? 'run' : 'walk', { profile: true, lean: sp > 300 ? 8 : 18 }), hip: [X, S0 - (sp > 300 ? 138 : 148) * S], expr: t > 3.5 ? 'tired' : 'determined' });
      else M.transition(t, 6.2, 0.5, () => M.figure({ spec: U.him, ...M.stand(X, S0, S, t, { lean: 30, crouch: 30 }), profile: true, handR: [X + 30, S0 - 70], handL: [X + 20, S0 - 74], expr: 'tired' }), () => M.sit(U.him, X, S0, S, t, { seat: S0 - 40, lean: 24, tilt: 26, expr: 'sad' }));
      U.tag(y0, t > 6 ? 'BURNED OUT' : 'SPRINTS', '#ff8787'); U.counter(y0, 'DISTANCE', (d / KM).toFixed(1) + ' KM', '#ff8787'); return; }
    if (t < FIN) { const p = M.gait(0, d, S0, S, 'run', { profile: true, stride: 150 }); M.figure({ spec: t > 12 ? 'kai2' : 'kai', ...p, hip: [X, p.hip[1]], footL: [X + p.footL[0] - p.hip[0], p.footL[1]], footR: [X + p.footR[0] - p.hip[0], p.footR[1]], expr: 'determined' }); }
    else { M.transition(t, FIN, 0.4, () => M.figure({ spec: 'kai2', ...M.gait(0, d, S0, S, 'run', { profile: true, stride: 150 }), hip: [X, S0 - 138 * S], expr: 'happy' }), () => M.celebrate('kai2', X, S0, S, t, FIN + 0.4)); L.confetti(t, FIN, X, S0 - 600, 400);
      if (t > FIN) { line([[X - 40, S0 - 120], [X + 40, S0 - 100]], GOLD, 4); } }
    U.tag(y0, t > FIN ? 'FINISHED' : 'STEADY PACE', GREEN); U.counter(y0, 'DISTANCE', (Math.min(42, d / KM)).toFixed(1) + ' KM', GREEN);
  } });
