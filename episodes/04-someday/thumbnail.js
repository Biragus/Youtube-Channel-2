// Thumbnail for "Someday": Kai big on the right, the red-eyed shadow looming behind him, SOMEDAY struck through, DAY ONE in green.
const K = require('../../engine/kit'); const TH = require('../../engine/thumb'); const WL = require('../../engine/wordless');
TH.render(__dirname + '/out/thumbnail.png', () => {
  K.bg('#1a1f2e', '#030407', 1400, 500, 1300);
  WL.demon(1560, 1500, 2.05, 0.8, { handL: [-330, -260], handR: [300, -300] });
  WL.glow(1380, 560, 460, 'rgba(57,255,20,0.28)');
  TH.bust('kai', 1380, 560, 2.7, 'determined', { look: -0.5 });
  const size = 200; TH.big('SOMEDAY', 80, 400, size, '#ffffff'); const w = K.textWidth('SOMEDAY', size, false, 2);
  const c = K.ctx(); c.save(); c.shadowColor = '#ff0000'; c.shadowBlur = 30; K.line([[60, 430], [80 + w + 20, 380]], '#ff2d2d', 34); c.restore();
  TH.big('DAY ONE.', 90, 660, 170, K.GREEN, { glow: K.GREEN });
  WL.vignette(0.45);
});
