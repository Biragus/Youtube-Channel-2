// "What happens if your hair starts a cult?" — pixel brain-rot short. node shorts/build.js shorts/pixel/hair.js
const B = require('./brainrot');
const { c, clamp, prog, sm, lerp, pop, fig, room, scr, draw, drawAt, shot, pt, block, face, hud, callout, bigText, bubble, prop, ptxt, paper, sign, counter, flash, dim, ending, makeShort, INK } = B;
const HAIR = ['#2e241f', '#1b1513', '#4e3e35'];

// head-local point (head centre, rotated with the head) -> source px
const hp = (fg, x, y) => { const h = fg.pts.head; const a = fg.pts.ang; const s = 0.9; return [h[0] + (x * Math.cos(a) - y * Math.sin(a)) * s, h[1] + (x * Math.sin(a) + y * Math.cos(a)) * s]; };
const at = (s, x, y) => scr(hp(s.fg, x, y), s.f, s.z, s.sx);
function cam(name, arg, o, f, z, shake = 0, theme = 'light') { const s = shot(name, arg, o, f, z, shake, theme); s.f = f; return s; }
const headF = (name, arg, o, dy = 0) => { const fg = fig(name, arg, o); const p = hp(fg, 0, -20); return [p[0], p[1] + dy]; };
// the Prophet: one tall curl with a face, rising k 0..1
function prophet(p, ps, t, o = {}) { const k = o.k ?? 1; if (k <= 0) return; const [x, y] = p; const h = Math.round(9 * k); const sway = Math.round(Math.sin(t * 4) * 1);
  for (let i = 0; i < h; i++) { const xx = x + (sway * i / 9 - 1.5) * ps; const yy = y - (i + 1) * ps * 1.4; block(xx - 0.5 * ps, yy, 5, 1.5, INK, ps); block(xx, yy, 4, 1.5, i % 2 ? HAIR[0] : HAIR[2], ps); block(xx + 0.5 * ps, yy, 1, 1.5, '#7a6253', ps); }
  const top = [x + sway * ps - 2 * ps, y - h * ps * 1.4 - 4 * ps]; [[0, 0], [1, -1], [2, -1], [3, 0], [3, 1], [2, 2], [1, 1]].forEach(([dx, dy]) => { block(top[0] + dx * ps * 1.6 - 0.4 * ps, top[1] + dy * ps * 1.6 - 0.4 * ps, 2.8, 2.8, INK, ps); block(top[0] + dx * ps * 1.6, top[1] + dy * ps * 1.6, 2, 2, dx % 2 ? HAIR[2] : HAIR[0], ps); });
  if (k > 0.8) { face([x + ps * 0.5, y - h * ps * 0.7], ps * 0.9, { mouth: o.mouth ?? 'smirk', brow: o.brow ?? 0, browCol: '#000', look: o.look ?? 0, open: o.open ?? 1 }); }
  if (o.halo) { const g = c(); g.save(); g.globalAlpha = 0.9; g.strokeStyle = '#ffd43b'; g.lineWidth = ps * 0.9; g.beginPath(); g.ellipse(top[0] + 2 * ps, top[1] - 3 * ps, 5 * ps, 1.6 * ps, 0, 0, Math.PI * 2); g.stroke(); g.restore(); } }
// followers: little strands with eyes, leaning towards the Prophet
function strands(s, t, lean = 0, n = 9, eyes = true) { const ps = s.z * 3; for (let i = 0; i < n; i++) { const lx = -58 + i * 12; const p = at(s, lx, -78 + Math.abs(lx) * 0.18); const l = lean * Math.sign(-lx) * (1 + Math.sin(t * 6 + i) * 0.1);
  for (let j = 0; j < 4; j++) { block(p[0] + l * j * ps * 0.6 - ps * 0.8, p[1] - (j + 1) * ps * 1.2, 2, 1.3, INK, ps); block(p[0] + l * j * ps * 0.6 - ps * 0.5, p[1] - (j + 1) * ps * 1.2, 1.4, 1.3, j % 2 ? HAIR[2] : '#6b5446', ps); } if (eyes) { const ex = p[0] + l * 2.4 * ps; const ey = p[1] - 5.4 * ps; block(ex - 1.4 * ps, ey, 2.8, 1.2, INK, ps); block(ex - 1.2 * ps, ey + 0.2 * ps, 1, 0.8, '#fff', ps); block(ex + 0.2 * ps, ey + 0.2 * ps, 1, 0.8, '#fff', ps); } } }
function cap(x, y, s, k = 1, rot = 0) { prop(34, 16, s, x, y, k, (p) => { p.fillStyle = INK; p.fillRect(4, 0, 22, 12); p.fillRect(0, 10, 34, 5); p.fillStyle = '#e03131'; p.fillRect(5, 1, 20, 10); p.fillRect(1, 11, 32, 3); p.fillStyle = '#ff8787'; p.fillRect(8, 2, 6, 3); p.fillStyle = '#fff'; p.fillRect(13, 5, 5, 4); }, rot); }
function clippers(x, y, s) { prop(30, 12, s, x, y, 1, (p) => { p.fillStyle = INK; p.fillRect(0, 0, 30, 12); p.fillStyle = '#495057'; p.fillRect(1, 1, 22, 10); p.fillStyle = '#ced4da'; p.fillRect(23, 1, 6, 10); p.fillStyle = '#e03131'; p.fillRect(4, 4, 3, 3); }); }
// eyebrow cultists: tiny hoods over the brow
function hoods(s, t, k = 1) { const p = at(s, -44, -30); const ps = s.z * 2.6; for (let i = 0; i < 4; i++) { const x = p[0] + (i - 1.5) * 5 * ps + Math.sin(t * 5 + i) * ps * 0.3; const y = p[1] - 2 * ps - Math.abs(Math.sin(t * 3 + i)) * ps * 0.8 * k;
  block(x - 1.5 * ps, y - 3 * ps, 3, 4, '#5f3dc4', ps); block(x - ps, y - 4 * ps, 2, 1, '#5f3dc4', ps); block(x - 0.5 * ps, y - 2 * ps, 1, 1, '#ffd43b', ps); } }

const STORY = [
  ['What happens if your hair starts a cult?', [
    (t, d) => { const s = cam('stand', 0, {}, [480, lerp(520, 480, t / d)], 1.45); hud('WHAT HAPPENS IF YOUR', 'HAIR STARTS A CULT?', '#ffa94d', t); },
    (t, d) => { const f = headF('stand', 0, {}, -40); const z = lerp(3.6, 4.2, t / d); const s = cam('stand', 0, {}, f, z); prophet(at(s, 6, -88), z * 3.6, t, { k: sm(prog(t, 0.1, 0.6)), halo: t > 0.8 }); hud('WHAT HAPPENS IF YOUR', 'HAIR STARTS A CULT?', '#ffa94d', 9); }]],
  ['Day one. One curl stands up. Just one.', [
    (t, d) => { const f = headF('stand', 0, {}, -60); const z = 4; const s = cam('stand', 0, {}, f, z); prophet(at(s, 6, -88), z * 3.6, t, { k: sm(prog(t, 0.3, 1.2)), look: -1 }); hud('DAY 1: HAIR', 'REBEL CURLS: 1', '#ffd43b', t); callout(at(s, 6, -150), [780, 420], 'JUST ONE', pop(t, 1.3)); }]],
  ['The others notice.', [
    (t) => { const f = headF('stand', 0, {}, -60); const z = 4; const s = cam('stand', 0, {}, f, z); strands(s, t, 0, 9, t > 0.3); prophet(at(s, 6, -88), z * 3.6, t, { look: 1 }); }]],
  ['Day four. It calls itself the Prophet.', [
    (t) => { const f = headF('stand', 0, {}, -90); const z = 4.4; const s = cam('stand', 0, {}, f, z); prophet(at(s, 6, -88), z * 3.8, t, { halo: true, mouth: 'grin', brow: 0.5 }); callout(at(s, 10, -150), [780, 560], 'THE PROPHET', pop(t, 0.3)); hud('DAY 4: HAIR', 'LEADER: ELECTED', '#ffd43b', t); }]],
  ['Every strand starts following it.', [
    (t, d) => { const f = headF('stand', 0, {}, -60); const z = 4; const s = cam('stand', 0, {}, f, z); strands(s, t, sm(prog(t, 0.1, 0.8)) * 1.2); prophet(at(s, 6, -88), z * 3.6, t, { halo: true }); counter(540, 1560, 'FOLLOWERS', Math.round(lerp(1, 100000, sm(prog(t, 0, d - 0.2)))).toLocaleString('en-US') + ' STRANDS', '#ffd43b'); }]],
  ['Day nine. They demand worship. Hats are banned.', [
    (t) => { const f = headF('stand', 0, {}, -60); const z = 4; const s = cam('stand', 0, {}, f, z); strands(s, t, 1.2); prophet(at(s, 6, -88), z * 3.6, t, { halo: true, mouth: 'O', brow: -0.8 }); hud('DAY 9: DEMANDS', 'WORSHIP: DAILY', '#ff6b6b', t); },
    (t) => { room([480, 520], 1.5, 0, 'light'); prop(40, 40, 18, 540, 900, pop(t, 0.05), (p) => { p.fillStyle = '#e03131'; p.beginPath(); p.arc(20, 20, 19, 0, Math.PI * 2); p.fill(); p.fillStyle = '#fff'; p.beginPath(); p.arc(20, 20, 15, 0, Math.PI * 2); p.fill(); p.fillStyle = '#e03131'; p.fillRect(8, 14, 24, 8); p.fillStyle = INK; p.fillRect(13, 22, 14, 6); p.fillRect(10, 27, 20, 2); p.fillStyle = '#e03131'; p.save(); p.translate(20, 20); p.rotate(-0.78); p.fillRect(-17, -2, 34, 4); p.restore(); });
      bigText('NO HATS', 540, 1460, 16, '#ff6b6b', pop(t, 0.3), { px: 7 }); }]],
  ['You try a hat. The hat gets launched.', [
    (t) => { const f = headF('stand', 0, { expr: 'smile' }, 40); const z = 2.6; const s = cam('stand', 0, { expr: 'smile' }, f, z); const top = at(s, 4, -92); cap(top[0], lerp(-100, top[1] - 20, sm(prog(t, 0, 0.5))), 2.6 * z / 1.3, 1); },
    (t) => { const f = headF('stand', 0, { expr: 'shock' }, 40); const z = 2.6; const s = cam('stand', 0, { expr: 'shock' }, f, z, t < 0.4 ? 10 : 0); const top = at(s, 4, -92); const k = sm(prog(t, 0.05, 0.6));
      cap(lerp(top[0], 900, k), lerp(top[1] - 20, -150, k), 2.6 * z / 1.3, 1, k * 9); strands(s, t, 0.6); prophet(at(s, 6, -88), z * 3.6, t, { brow: -0.8, mouth: 'grin' }); if (t < 0.12) flash(0.5); }]],
  ['Day fifteen. They hold a meeting at 3 a.m.', [
    (t) => { const f = headF('stand', 0, { expr: 'sleep', sweat: false }, -60); const z = 4; const s = cam('stand', 0, { expr: 'sleep', sweat: false }, f, z, 0, 'night'); strands(s, t, 1.4); prophet(at(s, 6, -88), z * 3.6, t, { halo: true, mouth: 'O' }); dim(0.25);
      for (let i = 0; i < 2; i++) { const p = at(s, i ? 70 : -80, -60); block(p[0], p[1] - 40, 2, 6, '#fff3bf', z * 2); block(p[0] + z, p[1] - 40 - z * 5, 1, 2, '#ffd43b', z * 2); } bigText('3:00 AM', 540, 1560, 14, '#ff6b6b', 1, { px: 7 }); }]],
  ['You wake up with a new hairstyle. Nobody chose it.', [
    (t) => { const f = headF('stand', 0, { expr: 'shock' }, 0); const z = 3; const s = cam('stand', 0, { expr: 'shock' }, f, z, t < 0.3 ? 6 : 0); const ps = z * 2.4;
      for (let i = 0; i < 9; i++) { const p = at(s, -48 + i * 11, -86); const hgt = 10 + Math.round(10 * Math.sin((i / 8) * Math.PI)); for (let j = 0; j < hgt; j++) block(p[0] - 6 * z, p[1] - j * ps, 12 * z / ps + 0.3, 1, j % 3 ? HAIR[0] : '#e64980', ps); } callout(at(s, 0, -200), [820, 420], '???', pop(t, 0.4)); },
    (t) => { room([480, 520], 1.5, 0, 'light'); paper(540, 920, 9, pop(t, 0.05), [['HAIRSTYLE', '#212529', 8], ['CHOSEN BY:', '#212529', 7], ['THE CULT', '#e03131', 8]], 'FINAL', prog(t, 0.6, 0.75)); }]],
  ['Day twenty. You shave it all off.', [
    (t, d) => { const k = sm(prog(t, 0.1, d - 0.2)); const bald = k > 0.5; const f = headF('stand', 0, {}, -40); const z = 3.6; const s = cam('stand', 0, { expr: 'strain', bald }, f, z); const a = at(s, lerp(70, -70, k), -96); clippers(a[0], a[1] - 20, z * 2.4); hud('DAY 20', 'OPERATION: BALD', '#ffa94d', t);
      for (let i = 0; i < 10; i++) { const kk = (t * 1.6 + i / 10) % 1; block(a[0] + Math.sin(i * 7) * 90, a[1] + kk * 700, 1, 3, HAIR[0], z * 2); } }]],
  ['Peace. Silence. Finally.', [
    (t, d) => { const s = cam('stand', 0, { expr: 'smile', bald: true, sweat: false }, [480, lerp(520, 480, t / d)], 1.5); hud('DAY 21', 'CULT MEMBERS: 0', '#69db7c', t); bigText('PEACE', 540, 1560, 14, '#69db7c', pop(t, 0.3), { px: 7 }); }]],
  ['Day thirty. Your eyebrows start chanting.', [
    (t) => { const fg = fig('stand', 0, { expr: 'shock', bald: true, sweat: false }); const f = hp(fg, -40, -10); const z = 5.5; const s = cam('stand', 0, { expr: 'shock', bald: true, sweat: false }, f, z); hoods(s, t, 1); bubble(380, 520, 'OMMMM', pop(t, 0.3), { size: 54, tail: 1 }); hud('DAY 30', 'EYEBROWS: CHANTING', '#ffa94d', t); }]],
  ['The cult went underground.', [
    (t, d) => { const fg = fig('stand', 0, { expr: 'sad', bald: true, sweat: false }); const f = hp(fg, -40, -10); const z = lerp(5.5, 2.4, sm(t / d)); const s = cam('stand', 0, { expr: 'sad', bald: true, sweat: false }, f, z); hoods(s, t, 1); hud('CULT STATUS', 'UNDERGROUND', '#e64980', t); }]],
  ...ending('hair', (s, t, i) => { if (i === 1) return; s.f = s.f ?? null; const h = s.head; const z = s.z; prophet([h[0] + 6 * z * 0.9, h[1] - 80 * z * 0.9], z * 3.6, t, { halo: true, mouth: i === 2 ? 'grin' : 'smirk' }); }),
];

module.exports = makeShort(STORY, { name: 'hair', sfx: [['blip', 0, 1, 0.6], ['blip', 1, 0, 0.3], ['chime', 3, 0, 0.1], ['riser', 4, 0, 0, 0.5], ['error', 5, 1, 0.05, 0.5], ['poof', 6, 1, 0.05, 0.6], ['scratch', 8, 0, 0], ['slam', 8, 1, 0.6, 0.6], ['engine', 9, 0, 0.1, 0.6, 1.6], ['chime', 10, 0, 0.3], ['cash', 14, 0, 0.4, 0.7], ['send', 15, 0, 1.9]] });
