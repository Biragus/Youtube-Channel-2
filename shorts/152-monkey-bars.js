// DON'T LET GO. Monkey bars over a gap labelled QUIT. Kai swings bar to bar, hand over hand, arms shaking at the middle; he reaches the platform.
const K = require('../engine/kit'); const M = require('../engine/motion'); const D = require('./detail');
const { GREEN, lerp, prog, at, card, line } = K;
const { dark, label, makeShort, title, camera, confetti, spot } = require('./lib');
const CUT = 6.8; const BY = 900; const S = 0.82; const X0 = 140; const GAPB = 95; const NB = 7; const PER = 0.65; const T0 = 0.4; const DONE = T0 + (NB - 1) * PER;
const bar = (i) => X0 + i * GAPB;
module.exports = makeShort(CUT, (t) => {
  dark(900); const v = Math.min(NB - 1, Math.max(0, (t - T0) / PER)); const i = Math.floor(v); const k = v - i; const done = t > DONE + 0.4;
  camera({ x: 540, y: 1100, z: 1.0, t }, () => {
    card(-200, 1380, X0 - 40 + 200, 800, '#141823', 6); card(bar(NB - 1) + 60, 1380, 800, 800, '#141823', 6); K.ctx().fillStyle = 'rgba(255,60,60,0.06)'; K.ctx().fillRect(X0 - 40, 1380, bar(NB - 1) - X0 + 100, 600); label('QUIT', 540, 1520, 40, '#ff8787', { spacing: 10 });
    line([[X0 - 40, BY], [bar(NB - 1) + 40, BY]], '#868e96', 8); line([[X0 - 40, BY], [X0 - 40, 1380]], '#868e96', 10); line([[bar(NB - 1) + 40, BY], [bar(NB - 1) + 40, 1380]], '#868e96', 10); for (let b = 0; b < NB; b++) K.circle(bar(b), BY, 9, '#ced4da');
    if (done) { spot(bar(NB - 1) + 160, 1200, 260, 'rgba(57,255,20,0.25)'); M.celebrate('kai2', bar(NB - 1) + 130, 1380, S, t, DONE + 0.4); confetti(t, DONE + 0.4, 800, 600, 300); }
    else { // alternate hands: the back hand swings forward to the next bar while the body swings under the front one
      const lead = i % 2 === 0; const swing = Math.sin(k * Math.PI); const shake = v > 2.5 && v < 4 ? Math.sin(t * 50) * 3 : 0;
      const hFront = [bar(i + 1 > NB - 1 ? NB - 1 : i + 1), BY]; const hBack = [bar(i), BY]; const reach = M.smooth(k * 1.6);
      const hMove = [lerp(bar(i), bar(Math.min(NB - 1, i + 1)), reach), BY - Math.sin(reach * Math.PI) * 30]; const hipX = lerp(bar(i), bar(Math.min(NB - 1, i + 1)), M.smooth(k)) - 10 + Math.sin(k * Math.PI * 2) * 14; const hy = BY + 222 + shake + swing * 8;
      const hcx = (hMove[0] + hBack[0]) / 2; M.figure({ spec: 'kai', hip: [hcx - 84, BY + 192 + shake], ground: BY + 300, s: S, profile: true, lean: Math.sin(k * Math.PI * 2) * 6, tilt: -12, footL: [hcx - 110 - swing * 30, BY + 300], footR: [hcx - 70 + swing * 30, BY + 290], handL: lead ? hMove : hBack, handR: lead ? hBack : hMove, elbow: 1, expr: v > 2.5 && v < 4 ? 'tired' : 'determined' }); }
  });
  D.finish(t, { vignette: 0.55 });
  title(done ? 'YOU DIDN\'T LET GO.' : 'DON\'T LET GO.', done ? GREEN : '#ffffff', 300, 74, done ? GREEN : undefined);
});
