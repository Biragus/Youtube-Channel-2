// Thumbnail for video 02 -> out/thumbnail.png ("Claude Runs YouTube").
// Claude as an evil puppeteer: a glowing terminal head with slanted eyes and a sharp grin, hands on a marionette bar,
// working a little video-player puppet on strings. No platform logo: the puppet is a generic player with a play arrow.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const ORANGE = '#ff8a3d', EMBER = '#ff4d1a', INK = '#0d0f16', CREAM = '#fff4e0';

function glow(x, y, r, col, a) { const c = K.ctx(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function poly(pts, fill) { const c = K.ctx(); c.fillStyle = fill; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }

// the puppeteer's head: a terminal window with an evil face
function claudeHead(x, y, s) {
  K.at(x, y, s, () => {
    const c = K.ctx();
    c.save(); c.shadowColor = 'rgba(255,77,26,0.9)'; c.shadowBlur = 80; K.card(-260, -230, 520, 460, '#12141d', 70, ORANGE, 14); c.restore();
    K.card(-260, -230, 520, 460, '#12141d', 70, ORANGE, 14);
    K.T('>_', -175, -165, 54, ORANGE, { mono: true, align: 'left' });
    // slanted, glowing eyes
    c.save(); c.shadowColor = EMBER; c.shadowBlur = 50;
    poly([[-190, -60], [-50, -10], [-60, 30], [-180, 0]], ORANGE);
    poly([[190, -60], [50, -10], [60, 30], [180, 0]], ORANGE);
    K.circle(-95, 5, 13, CREAM); K.circle(95, 5, 13, CREAM);
    // eyebrows pressed down
    K.line([[-210, -110], [-40, -50]], ORANGE, 22); K.line([[210, -110], [40, -50]], ORANGE, 22);
    // wide grin with sharp teeth hanging from the upper lip
    const grin = () => { c.beginPath(); c.moveTo(-170, 80); c.quadraticCurveTo(0, 220, 170, 80); c.quadraticCurveTo(0, 140, -170, 80); };
    grin(); c.fillStyle = ORANGE; c.fill();
    c.restore();
    c.save(); grin(); c.clip(); c.fillStyle = '#12141d'; grin(); c.fill();
    for (let i = 0; i < 9; i++) { const t = (i + 0.5) / 9; const tx = -170 + 340 * t; const ty = (1 - t) ** 2 * 80 + 2 * t * (1 - t) * 140 + t * t * 80; poly([[tx - 17, ty - 4], [tx + 17, ty - 4], [tx, ty + 34]], CREAM); }
    c.restore();
  });
}
// a gloved hand gripping the bar at (x, y)
function hand(x, y, s, flip) {
  K.at(x, y, s, () => {
    const c = K.ctx(); c.scale(flip ? -1 : 1, 1);
    K.card(-70, -70, 140, 120, '#1b1e2b', 50, ORANGE, 8);
    for (let i = 0; i < 4; i++) K.card(-64 + i * 33, 20, 30, 60, '#1b1e2b', 15, ORANGE, 6);
    void c;
  });
}
// the marionette control: a wooden cross
function controlBar(x, y) {
  K.at(x, y, 1, () => { K.card(-330, -22, 660, 44, '#8a5a3c', 22, INK, 6); K.card(-22, -150, 44, 300, '#8a5a3c', 22, INK, 6); }, 0.08);
}
// the puppet: a little video player with arms and legs, forced smile
function puppet(x, y, s) {
  K.at(x, y, s, () => {
    const c = K.ctx();
    // limbs (drawn first, behind the body)
    K.line([[-150, -40], [-250, -150]], CREAM, 22); K.line([[150, -40], [250, -170]], CREAM, 22);
    K.line([[-70, 150], [-100, 300], [-150, 330]], CREAM, 24); K.line([[70, 150], [130, 290], [180, 300]], CREAM, 24);
    c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 40; K.card(-190, -150, 380, 300, '#f3f3f3', 46); c.restore();
    K.card(-170, -130, 340, 230, '#1a1d28', 30);
    poly([[-30, -70], [-30, 30], [60, -20]], '#ffffff');
    K.card(-150, 112, 300, 14, '#3a3d48', 7); K.card(-150, 112, 190, 14, '#e03131', 7); K.circle(40, 119, 16, '#e03131');
    // dizzy face on the screen
    K.T('x', -110, -80, 50, CREAM, { weight: 900 }); K.T('x', 110, -80, 50, CREAM, { weight: 900 });
    c.strokeStyle = CREAM; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(0, 40, 50, 0.2, Math.PI - 0.2); c.stroke();
  }, -0.12);
}

render(path.join(__dirname, 'out', 'thumbnail.png'), () => {
  const c = K.ctx();
  K.bg('#3a0d08', '#050506', 900, 380, 1400);
  glow(640, 330, 700, 'rgba(255,77,26,A)', 0.35);
  // strings from the bar to the puppet
  const bx = 1150, by = 470;
  const ends = [[bx - 300, by + 10], [bx + 300, by + 60], [bx + 10, by - 130], [bx + 20, by + 150]];
  const px = 1480, py = 720, ps = 0.78;
  const R = -0.12, at = (dx, dy) => [px + ps * (dx * Math.cos(R) - dy * Math.sin(R)), py + ps * (dx * Math.sin(R) + dy * Math.cos(R))];
  const tips = [at(-250, -150), at(250, -170), at(0, -150), at(180, 300)];
  c.save(); c.globalAlpha = 0.85; ends.forEach((e, i) => K.line([e, tips[i]], '#e8e2d6', 4)); c.restore();
  // arms reach out from the side of the head to the bar
  const arm = (pts) => { K.line(pts, ORANGE, 74); K.line(pts, '#1b1e2b', 56); };
  arm([[760, 470], [900, 560], [bx - 230, by + 10]]); arm([[790, 330], [1060, 250], [bx + 230, by + 40]]);
  claudeHead(560, 400, 1.05);
  controlBar(bx, by);
  hand(bx - 230, by - 10, 1.0, false); hand(bx + 230, by + 30, 1.0, true);
  puppet(px, py, ps);
});
