// node shorts/daily/srt.js shorts/daily/day-001.js  ->  shorts/out/day-001.srt (editable captions, not burned in)
// With word timings: short caption chunks (up to 4 words, broken at punctuation) timed to the voice. Without: one caption per line.
const path = require('path'); const fs = require('fs'); const f = process.argv[2]; const { lines, words } = require(path.resolve(f));
const ts = (s) => { const ms = Math.max(0, Math.round(s * 1000)); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
let cues = [];
if (words) { let cur = [];
  const flush = () => { if (cur.length) cues.push({ text: cur.map((w) => w[0]).join(' '), start: cur[0][1], end: cur[cur.length - 1][2] }); cur = []; };
  for (const w of words) { cur.push(w); if (/[.!?…,:]$/.test(w[0]) || cur.length >= 4) flush(); } flush();
  cues.forEach((c, i) => { c.end = Math.min(c.end + 0.25, cues[i + 1] ? cues[i + 1].start : c.end + 0.6); });
} else cues = lines.filter((l) => l.text).map((l) => ({ text: l.text, start: l.start, end: l.end - 0.05 }));
const out = cues.map((c, i) => `${i + 1}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`).join('\n');
const dst = path.join(__dirname, '..', 'out', path.basename(f, '.js') + '.srt'); fs.writeFileSync(dst, out); console.log(dst, cues.length, 'captions');
