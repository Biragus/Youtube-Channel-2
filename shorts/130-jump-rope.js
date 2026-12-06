// SAME ROPE, NEW YOU. Kai skips rope; the count climbs from 1 to 10,000 as the rope speeds up. A flash: suit on, still skipping.
const K = require('../engine/kit'); const M = require('../engine/motion'); const BD = require('./backdrops'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, line } = K;
const { dark, makeShort, title, camera, pill, spot } = require('./lib');
const CUT = 6.8; const FY = 1400; const S = 1.15; const SWAP = 4.6;
const turns = (t) => t * 1.6 + 1.2 * t * t * 0.18; // the rope speeds up
module.exports = makeShort(CUT, (t) => {
  const c = K.ctx(); const th = turns(t) * Math.PI * 2; const under = Math.cos(th); const jump = Math.max(0, under) ** 1.5 * 70; const suit = t > SWAP;
  const count = Math.floor(lerp(1, 10000, prog(t, 0.2, 6.2) ** 3));
  camera({ x: 540, y: 1100, z: lerp(1.0, 1.08, prog(t, 0, CUT)), t }, () => {
    BD.gym(t, FY); D.mono('#272b3c', 0.3);
    spot(540, FY - 200, 420, suit ? 'rgba(57,255,20,0.18)' : 'rgba(120,140,190,0.2)'); K.ctx().fillStyle = 'rgba(0,0,0,0.3)'; K.ctx().beginPath(); K.ctx().ellipse(540, FY + 6, 110 - jump * 0.5, 14, 0, 0, Math.PI * 2); K.ctx().fill();
    line([[60, FY], [1020, FY]], 'rgba(255,255,255,0.15)', 4);
    const hipY = FY - 150 * S - jump + Math.max(0, -under) * 6; const hand = (sd) => [540 + sd * 112 + Math.cos(th) * 10 * sd, hipY - 20 * S + Math.sin(th) * 10];
    const rope = (front) => { const hl = hand(-1); const hr = hand(1); const cy = Math.min(hl[1] + under * 740 - 60, 2 * FY - hl[1] - 8); if ((Math.sin(th) > 0) !== front) return; c.strokeStyle = '#e9ecef'; c.lineWidth = 6; c.beginPath(); c.moveTo(hl[0], hl[1]); c.quadraticCurveTo(540, cy, hr[0], hr[1]); c.stroke(); };
    rope(false);
    M.figure({ spec: suit ? 'kai2' : 'kai', hip: [540, hipY], ground: FY, s: S, footL: [520, FY - jump], footR: [560, FY - jump], handL: hand(-1), handR: hand(1), elbow: -1, lean: 0, expr: suit ? 'happy' : 'determined' });
    rope(true);
    if (t > SWAP - 0.1 && t < SWAP + 0.4) K.alpha(1 - prog(t, SWAP, SWAP + 0.4), () => { K.ctx().fillStyle = '#ffffff'; K.ctx().fillRect(0, 0, 1080, 1920); });
  });
  K.at(540, 430, 1, () => pill(`JUMPS: ${count.toLocaleString('en-US')}`, 0, 0, 32, suit ? GREEN : '#ffffff', { border: suit ? GREEN : undefined }));
  D.finish(t, { vignette: 0.55 });
  title(suit ? 'SAME ROPE. NEW YOU.' : 'ONE MORE. AGAIN.', suit ? GREEN : '#ffffff', 300, 70, suit ? GREEN : undefined);
});
