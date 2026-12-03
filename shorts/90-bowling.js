// STRIKE. Pins labelled FEAR, DOUBT, EXCUSES. Kai steps up, swings the ball called ACTION back and rolls it. The pins scatter with real physics.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const PH = require('../engine/physics'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, lerp, prog, at, line } = K;
const { label, makeShort, title, camera, impact, confetti } = require('./lib');
const FY = 1300; const T0 = 0.6; const ROLL = T0 + 1.1; const S = 1.1; const BS = 48; const X0 = 200;
const PINS = [['FEAR', 690], ['DOUBT', 780], ['EXCUSES', 870]];
const PIN = [[0, -26, 26], [0, -62, 31], [0, -100, 22], [0, -140, 15], [0, -172, 17]];
// the roll is simulated once: the ball leaves the hand low and rolls into the pins
let SIM = null; let HIT = 3.2;
function sim(release) { const ball = PH.body({ x: release[0], y: release[1], vx: 640, vy: 40, w: 640 / BS, r: BS, mass: 10, e: 0.15, f: 0.2, name: 'ball' });
  const pins = PINS.map(([s, x], i) => PH.body({ x, y: FY, parts: PIN, mass: 0.9, e: 0.5, f: 0.5, asleep: true, name: s }));
  const r = PH.simulate([ball, ...pins], { floor: FY, walls: [[1180, -1]] }, ROLL, ROLL + 4); const h = r.hits.find(([, a, b]) => a === 'ball' || b === 'ball'); HIT = h ? h[0] : ROLL + 1.2; return r; }
// run the simulation at load (on a scratch canvas) so the clip can end ~1.3 s after the strike
{ const { createCanvas } = require('@napi-rs/canvas'); K.use(createCanvas(8, 8).getContext('2d')); let rel; M.capture(() => { rel = A.bowl('kai', X0, FY, S, ROLL, T0).ball; }); SIM = sim([rel[0] + 20, Math.min(FY - BS, rel[1])]); }
const CUT = HIT + 1.3;
const kai = (t) => {
  const work = () => A.work('kai', X0, FY, S, t, { handR: [X0 + 60, FY - 175], handL: [X0 + 50, FY - 185], expr: 'determined' });
  const bowl = () => A.bowl('kai', X0, FY, S, t, T0);
  const cheer = () => M.celebrate('kai2', X0 + 150, FY, S, t, HIT + 0.35);
  if (t < T0 + 0.25) return M.transition(t, T0 - 0.05, 0.3, work, bowl);
  return M.transition(t, HIT + 0.1, 0.35, bowl, cheer);
};
module.exports = makeShort(CUT, (t) => {
  const hit = t > HIT;
  camera({ x: lerp(540, 600, prog(t, ROLL, HIT)), y: 1000, z: lerp(1, 1.04, prog(t, ROLL, HIT)), shake: impact(t, HIT, 16), t }, () => {
    BD.alley(t, FY); D.mono('#2a2440', 0.3);
    D.grad(-200, FY, 1480, 46, '#d9a66a', '#8a5a3c'); for (let i = 0; i < 30; i++) line([[i * 50 - 200, FY], [i * 50 - 200, FY + 46]], 'rgba(90,60,30,0.3)', 2); D.grad(-200, FY, 1480, 8, 'rgba(255,255,255,0.35)', 'rgba(255,255,255,0)');
    PINS.forEach(([s], i) => { const [x, y, a] = t < ROLL ? [PINS[i][1], FY, 0] : SIM.at(t, i + 1); at(x, y, 1, () => D.P.pin(s), a); });
    kai(t);
    // the ball: in the hand until it's released, then the simulation
    let b; let spin = 0;
    if (t < ROLL) { let hand; M.capture(() => { hand = t < T0 ? [X0 + 70, FY - 190] : A.bowl('kai', X0, FY, S, t, T0).ball; }); b = [hand[0] + 6, hand[1] - 8]; }
    else { const [x, y, a] = SIM.at(t, 0); b = [x, y]; spin = a; }
    if (b[1] > FY - BS - 30) D.shadow(b[0], FY + 2, BS * 1.2, 0.45); at(b[0], b[1], 1, () => { D.P.ball(BS, '#40c057', '#145524', spin); K.ctx().save(); K.ctx().rotate(spin); label('ACTION', 0, 18, 13, '#ffffff', { spacing: 1 }); K.ctx().restore(); });
    if (hit) confetti(t, HIT + 0.2, 760, 900);
  });
  D.finish(t, { vignette: 0.55 });
  title(hit ? 'STRIKE.' : 'ONE ROLL.', hit ? GREEN : '#ffffff', 320, 84, hit ? GREEN : undefined);
});
