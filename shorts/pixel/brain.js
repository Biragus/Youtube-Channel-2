// "What happens if your brain starts a podcast?" — pixel brain-rot short. node shorts/build.js shorts/pixel/brain.js
const B = require('./brainrot');
const { c, clamp, prog, sm, lerp, pop, fig, room, scr, draw, drawAt, shot, pt, block, face, hud, callout, bigText, bubble, prop, ptxt, paper, phone, money, coin, sign, counter, flash, dim, ending, makeShort, INK } = B;

// the brain host: pink blob with folds, face, headphones and a mic
function brain(x, y, s, t, o = {}) { const talk = o.talk ? Math.floor(t * 9) % 2 : 0;
  prop(48, 40, s, x, y, o.k ?? 1, (p) => {
    p.fillStyle = INK; p.fillRect(6, 6, 36, 26); p.fillRect(8, 4, 32, 30); p.fillStyle = '#f783ac'; p.fillRect(7, 7, 34, 24); p.fillRect(9, 5, 30, 28); p.fillStyle = '#faa2c1'; p.fillRect(10, 7, 14, 6); p.fillRect(27, 9, 10, 4);
    p.fillStyle = '#d6336c'; [[12, 15, 8], [26, 14, 9], [16, 22, 6], [30, 23, 7], [23, 6, 1], [23, 8, 1], [23, 10, 1]].forEach(([a, b, w]) => p.fillRect(a, b, w, 1)); p.fillRect(23, 6, 1, 8);
    p.fillStyle = INK; p.fillRect(17, 16, 4, 5); p.fillRect(27, 16, 4, 5); p.fillStyle = '#fff'; p.fillRect(18, 17, 2, 3); p.fillRect(28, 17, 2, 3); p.fillStyle = INK; p.fillRect(18 + (o.look ?? 0), 18, 1, 2); p.fillRect(28 + (o.look ?? 0), 18, 1, 2);
    p.fillStyle = INK; if (talk || o.mouth === 'O') p.fillRect(22, 24, 4, 3); else if (o.mouth === 'grin') { p.fillRect(20, 24, 8, 2); p.fillStyle = '#fff'; p.fillRect(21, 24, 6, 1); } else p.fillRect(21, 25, 6, 1);
    if (o.phones !== false) { const dy = o.phones === undefined ? 0 : -Math.round((1 - o.phones) * 14); p.fillStyle = '#212529'; p.fillRect(7, 1 + dy, 34, 3); p.fillRect(4, 3 + dy, 3, 2); p.fillRect(41, 3 + dy, 3, 2); p.fillStyle = '#343a40'; p.fillRect(2, 14 + dy, 6, 10); p.fillRect(40, 14 + dy, 6, 10); p.fillStyle = '#e03131'; p.fillRect(3, 16 + dy, 2, 6); p.fillRect(43, 16 + dy, 2, 6); }
    if (o.mic !== false) { p.fillStyle = '#868e96'; p.fillRect(36, 28, 2, 10); p.fillRect(30, 38, 14, 2); p.fillStyle = '#212529'; p.fillRect(33, 22, 8, 8); p.fillStyle = '#495057'; p.fillRect(34, 23, 6, 2); p.fillRect(34, 26, 6, 1); }
  }); }
// the guest: a jittery purple scribble
function anxiety(x, y, s, t, k = 1) { const j = () => (Math.sin(t * 97 + x) * 0.5 + Math.sin(t * 61) * 0.5) * s * 1.2; const g = c(); g.save(); g.translate(x + j(), y + j() * 0.7); g.scale(k, k); g.strokeStyle = '#7048e8'; g.lineWidth = s * 1.6; g.lineJoin = 'round'; g.beginPath();
  for (let i = 0; i <= 60; i++) { const a = i * 0.61 + t * 13; const r = s * (10 + 4 * Math.sin(i * 1.7 + t * 23)); const px = Math.cos(a) * r; const py = Math.sin(a * 1.1) * r * 1.1; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
  if (k > 0.5) face([x + j(), y - s * 2 + j()], s * 1.4, { open: 1.3, mouth: 'O', look: Math.sin(t * 40) > 0 ? 1 : -1, brow: 1, browCol: '#3b1f8f' }); }
function onAir(x, y, t, on = true) { prop(54, 18, 7, x, y, 1, (p) => { p.fillStyle = INK; p.fillRect(0, 0, 54, 18); p.fillStyle = on && Math.floor(t * 2) % 2 === 0 ? '#e03131' : '#5c1a1a'; p.fillRect(1, 1, 52, 16); ptxt(p, 'ON AIR', 27, 9, '#fff', 10); }); }
// studio inside the head
function studio(t, z = 1) { const g = c(); g.fillStyle = '#1a1424'; g.fillRect(0, 0, 1080, 1920); for (let y = 0; y < 1300; y += 80) for (let x = (y / 80) % 2 * 40; x < 1080; x += 80) { g.fillStyle = '#231b31'; g.fillRect(x, y, 40, 40); }
  g.fillStyle = '#3b2f2f'; g.fillRect(0, 1300, 1080, 620); g.fillStyle = '#5c4033'; g.fillRect(0, 1300, 1080, 24); onAir(860, 300, t); }
// lying in bed: stand sprite turned on its back (head right, face up)
function bed(o = {}, z = 0.9, at = [430, 1120], t = 0) { const g = c(); const fg = fig('stand', 0, { expr: o.expr ?? 'sleep', sweat: o.sweat ?? false }); const rot = Math.PI / 2;
  g.fillStyle = '#3d2b1f'; g.fillRect(0, at[1] + 70 * z, 1080, 260 * z); g.fillStyle = '#dbe4ff'; g.fillRect(0, at[1] + 50 * z, 1080, 60 * z); g.fillStyle = '#f1f3f5'; g.fillRect(at[0] + 330 * z, at[1] - 30 * z, 260 * z, 90 * z);
  drawAt(fg, fg.pts.hip, at, z, rot); const hp = fg.pts.head; const hip = fg.pts.hip; const head = [at[0] + (hip[1] - hp[1]) * z, at[1] + (hp[0] - hip[0]) * z];
  g.fillStyle = '#4263eb'; g.fillRect(0, at[1] - 70 * z, at[0] + 140 * z, 150 * z); g.fillStyle = '#5c7cfa'; g.fillRect(0, at[1] - 70 * z, at[0] + 140 * z, 18 * z); return head; }
const night = () => room([480, 520], 1, 0, 'night');
const zzz = (x, y, t) => { for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; bigText('z', x + k * 120 + i * 10, y - k * 260, 10 + i * 2, '#bac8ff', 1 - k * 0.2, { px: 6 }); } };
const clock = (x, y, s, k = 1) => { prop(64, 18, 9, x, y, k, (p) => { p.fillStyle = INK; p.fillRect(0, 0, 64, 18); p.fillStyle = '#111'; p.fillRect(1, 1, 62, 16); ptxt(p, s, 32, 9, '#ff6b6b', 12); }); };

const STORY = [
  ['What happens if your brain starts a podcast?', [
    (t, d) => { const s = shot('stand', 0, {}, [480, lerp(520, 470, t / d)], 1.45); brain(s.head[0] + 280, s.head[1] - 40, 7, t, { k: pop(t, 0.3), mic: false }); hud('WHAT HAPPENS IF YOUR', 'BRAIN STARTS A PODCAST?', '#ffa94d', t); },
    (t) => { studio(t); brain(540, 1000, 15, t, { talk: true }); hud('WHAT HAPPENS IF YOUR', 'BRAIN STARTS A PODCAST?', '#ffa94d', 9); }]],
  ['Night one. You lie down to sleep.', [
    (t) => { night(); const h = bed(); zzz(h[0] + 40, h[1] - 120, t); hud('NIGHT 1', 'SLEEP MODE: ON', '#bac8ff', t); }]],
  ['Your brain puts on headphones.', [
    (t) => { night(); const h = bed({}, 1.6, [300, 1100]); brain(h[0] - 60, h[1] - 420, 9, t, { phones: sm(prog(t, 0.2, 0.8)), mic: false, look: 1 }); }]],
  ['"Welcome back to the show."', [
    (t) => { studio(t); brain(540, 1000, 15, t, { talk: true, look: -1 }); bubble(540, 560, 'WELCOME BACK!', pop(t, 0.15), { size: 52, tail: 0 }); }]],
  ['Episode one: every embarrassing thing you did in 2014.', [
    (t) => { studio(t); brain(380, 1050, 11, t, { talk: true }); paper(800, 900, 6.4, pop(t, 0.2), [['EPISODE 1', '#212529', 8], ['CRINGE', '#e03131', 9], ['2014', '#868e96', 8]], null, 0, 0.08); },
    (t) => { night(); const h = bed({ expr: 'shock' }, 1.6, [300, 1100]); bubble(560, 520, '"YOU TOO!" TO A WAITER', pop(t, 0.1), { size: 36, tail: 1 }); bubble(520, 820, 'THE SCHOOL PHOTO', pop(t, 0.5), { size: 36, tail: 1 }); }]],
  ['Three hours long. No ads.', [
    (t, d) => { night(); const h = bed({ expr: 'shock' }); const m = Math.floor(lerp(0, 180, t / d)); clock(540, 420, `${1 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} AM`); sign(540, 1560, pop(t, 0.5), 'NO ADS', '#c92a2a'); }]],
  ['Night four. It brings a guest.', [
    (t) => { studio(t); brain(330, 1050, 11, t, { mouth: 'grin' }); const k = pop(t, 0.4); prop(10, 26, 10, 760, 1180, k, (p) => { p.fillStyle = '#868e96'; p.fillRect(4, 8, 2, 18); p.fillStyle = '#212529'; p.fillRect(1, 0, 8, 9); }); hud('NIGHT 4', 'GUEST: INCOMING', '#ffa94d', t); }]],
  ['Anxiety. Long-time listener, first-time caller.', [
    (t) => { studio(t); anxiety(560, 1000, 22, t, pop(t, 0.05)); callout([560, 820], [520, 560], 'ANXIETY', pop(t, 0.3)); },
    (t) => { studio(t); brain(300, 1050, 10, t, { talk: true, look: 1 }); anxiety(780, 1020, 14, t); bubble(760, 600, 'BIG FAN!!', pop(t, 0.15), { size: 44, tail: 0 }); }]],
  ['They talk until 5 a.m.', [
    (t) => { night(); const h = bed({ expr: 'shock' }, 0.9, [430, 1120]); clock(540, 420, '5:00 AM', pop(t, 0.05)); brain(300, 760, 6, t, { talk: true, mic: false }); anxiety(760, 760, 9, t); }]],
  ['Night ten. The podcast hits number one.', [
    (t) => { studio(t); brain(540, 1050, 14, t, { mouth: 'grin' }); bigText('#1', 540, 560, 22, '#ffd43b', pop(t, 0.2), { px: 9 }); for (let i = 0; i < 24; i++) { const y = ((t * 700 + i * 170) % 1900) - 100; block(40 + (i * 97) % 1000, y, 3, 2, ['#ffd43b', '#ff6b6b', '#4dabf7', '#69db7c'][i % 4], 8); } hud('NIGHT 10', 'CHARTS: #1', '#ffd43b', t); }]],
  ['Your eyelids file a noise complaint.', [
    (t) => { const f = pt('stand', 0, { expr: 'shock', sweat: false }, 'head'); shot('stand', 0, { expr: 'shock', sweat: false }, [f[0] - 10, f[1] + 10], 5.2, 0, 'night'); },
    (t) => { night(); paper(540, 960, 9.5, pop(t, 0.05), [['NOISE', '#212529', 9], ['COMPLAINT', '#212529', 9], ['FROM: EYELIDS', '#868e96', 6]], 'URGENT', prog(t, 0.5, 0.65), -0.04); }]],
  ['Night thirty. The brain announces a live tour.', [
    (t) => { studio(t); prop(64, 90, 10, 540, 980, pop(t, 0.1), (p) => { p.fillStyle = INK; p.fillRect(0, 0, 64, 90); p.fillStyle = '#f08c00'; p.fillRect(1, 1, 62, 88); ptxt(p, 'BRAIN', 32, 10, '#fff', 11); ptxt(p, 'LIVE TOUR', 32, 22, INK, 8); p.fillStyle = '#f783ac'; p.fillRect(20, 32, 24, 18); p.fillStyle = '#d6336c'; p.fillRect(24, 38, 16, 1); p.fillRect(31, 32, 1, 18);
      ['MON 3AM', 'TUE 3AM', 'WED 3AM', 'THU 3AM'].forEach((d, i) => ptxt(p, d, 32, 58 + i * 8, INK, 6)); }); hud('NIGHT 30', 'TOUR: SOLD OUT', '#ffa94d', t); }]],
  ["You haven't slept since.", [
    (t, d) => { const s = shot('slump', 0, { expr: 'shock' }, [480, lerp(560, 520, t / d)], 1.45, 0, 'night'); hud('NIGHT 31', 'SLEEP: 0 HOURS', '#ff6b6b', t); brain(s.head[0] + 40, s.head[1] - 260, 5, t, { talk: true, mic: false }); }]],
  ...ending('brain', (s, t, i) => { if (i === 0 || i === 2) brain(s.head[0] + 230, s.head[1] - 230, 6, t, { mouth: i === 2 ? 'grin' : undefined, talk: i === 0, mic: false }); }),
];

module.exports = makeShort(STORY, { name: 'brain', sfx: [['blip', 0, 0, 0.3], ['paper', 4, 0, 0.2], ['error', 5, 0, 0.5, 0.4], ['blip', 6, 0, 0.4], ['buzz', 7, 0, 0.05], ['boom', 9, 0, 0.2, 0.5], ['paper', 10, 1, 0.05], ['slam', 10, 1, 0.5, 0.6], ['chime', 11, 0, 0.1], ['cash', 14, 0, 0.4, 0.7], ['send', 15, 0, 1.9]] });
