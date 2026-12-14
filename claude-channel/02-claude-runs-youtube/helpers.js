// Drawing helpers shared by the video 02 shots. Plain name tiles only: no real logos.
const L = require('../01-videos-with-claude/lib');
const { T, card, line, circle, at, alpha, pop, rnd, who, ORANGE, CREAM, MUTED, BLUE, MINT, GOLD, INK, BERRY } = L;
const cx = () => L.K.ctx();

const dark = () => { cx().fillStyle = '#0f1420'; cx().fillRect(0, 0, 640, 400); };
// "Claude Code" name tile: a terminal prompt glyph over the name
function claudeTile(x, y, s) { at(x, y, s, () => { card(-150 + 8, -110 + 12, 300, 220, 'rgba(0,0,0,0.35)', 34); card(-150, -110, 300, 220, '#151823', 34, ORANGE, 6); T('>_', 0, -28, 80, ORANGE, { mono: true }); T('Claude Code', 0, 62, 38, CREAM, { weight: 800 }); }); }
// "ElevenLabs" name tile: a small sound wave over the name
function labsTile(x, y, s) { at(x, y, s, () => { card(-150 + 8, -110 + 12, 300, 220, 'rgba(0,0,0,0.35)', 34); card(-150, -110, 300, 220, '#151823', 34, BLUE, 6); for (let i = 0; i < 9; i++) { const h = [20, 44, 70, 52, 84, 52, 70, 44, 20][i]; line([[-80 + i * 20, -28 - h / 2], [-80 + i * 20, -28 + h / 2]], BLUE, 10); } T('ElevenLabs', 0, 62, 38, CREAM, { weight: 800 }); }); }
function stepTitle(f, n, title) { const k = pop(f.t, 0.05, 0.3); const w = 180 + 30 + L.textWidth(title, 64, false, 4); at(960, 250, k, () => { const x0 = -w / 2; card(x0, -60, 180, 120, ORANGE, 24); T(String(n), x0 + 90, 4, 90, INK); T(title, x0 + 210, 4, 64, CREAM, { align: 'left', spacing: 4 }); }, -0.02); }
// a tiny faceless-channel frame: a stickman, a chart or a coin, on a coloured panel (about 340x190 at s = 1)
function faceless(x, y, s, t, seed = 0) {
  at(x, y, s, () => {
    const cols = ['#1f2a44', '#2b1f3a', '#173328', '#3a2418', '#1d2e3a', '#33291a']; card(-170, -95, 340, 190, cols[seed % cols.length], 14);
    const kind = seed % 3;
    if (kind === 0) { who(BERRY, { x: -80, y: 90, s: 0.3, pose: 'point', expr: 'happy', still: true }); L.chart(-10, -60, 150, 110, 1, [0.1, 0.2, 0.18, 0.4, 0.55, 0.9], MINT, true, { lw: 5, glow: 6 }); }
    else if (kind === 1) { who(BERRY, { x: 0, y: 90, s: 0.32, pose: 'wave', expr: 'happy', still: true }); T('?!', 110, -30, 60, GOLD); }
    else { L.dollar(-60, 0, 0.8, MINT); T('$$$', 80, 0, 54, MINT, { mono: true }); }
    void t; void rnd;
  });
}
// a page of script with lines filling in (k 0..1); variant shifts the line lengths
function scriptPage(x, y, s, k = 1, variant = 0) {
  at(x, y, s, () => { card(-300 + 10, -380 + 14, 600, 760, 'rgba(0,0,0,0.35)', 18); card(-300, -380, 600, 760, CREAM, 18);
    for (let i = 0; i < 11; i++) { const kk = Math.max(0, Math.min(1, k * 11 - i)); card(-240, -310 + i * 62, (300 + rnd(i + variant * 13) * 180) * kk, 22, '#b9b2a6', 8); } });
}
// ordinary viewers, each a little different
const CROWD = ['#c0392b', '#2e86c1', '#d68910', '#1e8449', '#7d3c98', '#5d6d7e', '#b03a2e'].map((col, i) => ({ skin: ['#e8c3a3', '#c68e64', '#8d5a3b', '#f1d2b6'][i % 4], hair: { type: i % 2 ? 'short' : 'curly', color: ['#2b2b33', '#5a3a24', '#111114'][i % 3] }, top: { type: 'tee', color: col, sleeves: 'short' }, pants: '#3b4252', shoes: '#e5e5e5' }));
function checklist() {}
function channelCard() {}
function studio() {}

module.exports = { CROWD, dark, claudeTile, labsTile, stepTitle, faceless, scriptPage, checklist, channelCard, studio, cx, MUTED, MINT, GOLD };
