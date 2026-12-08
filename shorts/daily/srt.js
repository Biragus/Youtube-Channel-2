// node shorts/daily/srt.js shorts/daily/day-001.js  ->  shorts/out/day-001.srt (editable captions, not burned in)
const path = require('path'); const fs = require('fs'); const f = process.argv[2]; const { lines } = require(path.resolve(f));
const ts = (s) => { const ms = Math.round(s * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
const out = lines.map((l, i) => `${i + 1}\n${ts(l.start)} --> ${ts(l.end - 0.05)}\n${l.text}\n`).join('\n');
const dst = path.join(__dirname, '..', 'out', path.basename(f, '.js') + '.srt'); fs.writeFileSync(dst, out); console.log(dst);
