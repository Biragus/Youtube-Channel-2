// DON'T LOOK DOWN. Kai walks a rope between two cliffs, arms out. Gusts of DOUBT push; he wobbles, steadies, and makes it across.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line, circle } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const L0 = 230; const L1 = 850; const RY = 1050; const S = 0.72; const ARR = 5.2; const GUST = [1.6, 3.3];
const sag = (x) => RY + Math.sin(Math.max(0, Math.min(1, (x - L0) / (L1 - L0))) * Math.PI) * 50;
module.exports = makeShort(CUT, (t) => {
  dark(800); const x = lerp(L0 - 60, L1 + 40, M.smooth(prog(t, 0.2, ARR)) * 0.3 + prog(t, 0.2, ARR) * 0.7); const there = t > ARR;
  const wob = GUST.reduce((s, a) => s + (t > a ? Math.sin((t - a) * 9) * 18 * Math.exp(-(t - a) * 2.2) : 0), 0);
  camera({ x: 540, y: 1100, z: 1.0, t }, () => {
    card(-200, RY, L0 + 200, 1200, '#141823', 8); card(L1, RY, 800, 1200, '#141823', 8); for (let i = 0; i < 8; i++) circle(540 + Math.sin(i * 2) * 200, 1500 + i * 40, 30, 'rgba(255,255,255,0.02)');
    K.ctx().strokeStyle = '#ced4da'; K.ctx().lineWidth = 4; K.ctx().beginPath(); for (let xx = L0; xx <= L1; xx += 10) xx === L0 ? K.ctx().moveTo(xx, sag(xx)) : K.ctx().lineTo(xx, sag(xx)); K.ctx().stroke();
    GUST.forEach((a, i) => { const k = prog(t, a - 0.5, a + 0.6); if (k <= 0 || k >= 1) return; K.alpha(Math.sin(k * Math.PI), () => { for (let j = 0; j < 3; j++) line([[120 + k * 500, RY - 300 + j * 50], [260 + k * 500, RY - 300 + j * 50]], 'rgba(160,200,255,0.5)', 5); label('DOUBT', 190 + k * 500, RY - 340, 26, '#74c0fc', { spacing: 3 }); }); });
    if (there) { spot(L1 + 60, RY - 200, 260, 'rgba(57,255,20,0.25)'); M.celebrate('kai2', L1 + 60, RY, S, t, ARR); confetti(t, ARR, L1, RY - 700, 300); }
    else { const p = M.onGround(M.gait(L0 - 60, x - (L0 - 60), 0, S, 'walk', { profile: true, stride: 60 }), (xx) => (xx < L0 || xx > L1 ? RY : sag(xx)));
      p.footL = [p.footL[0], (p.footL[0] < L0 || p.footL[0] > L1) ? p.footL[1] : Math.min(p.footL[1], sag(p.footL[0]))];
      M.figure({ spec: 'kai', ...p, lean: wob * 0.4, tilt: -wob * 0.3, armL: [-82 + wob, 4], armR: [82 + wob, 4], expr: Math.abs(wob) > 6 ? 'worried' : 'determined' }); }
  });
  D.finish(t, { vignette: 0.55 });
  title(there ? 'YOU DIDN\'T LOOK DOWN.' : 'DON\'T LOOK DOWN.', there ? GREEN : '#ffffff', 300, 70, there ? GREEN : undefined);
});
