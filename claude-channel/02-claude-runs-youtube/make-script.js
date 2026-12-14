// Writes script.md from narration.js.
const fs = require('fs');
const n = require('./narration');
const titles = { 1: 'Open loop', 2: 'A channel is a team', 3: 'Ideas and titles', 4: 'The script', 5: 'Visuals and thumbnail', 6: 'Voice, music and sound', 7: 'The rest of the team', 8: 'The one job I keep', 9: 'Close' };
let words = 0; let out = '# Claude runs YouTube (video 02)\n\nOne paragraph per line; each line is its own shot.\n';
for (const c of n) { out += `\n## ${c.ch}. ${titles[c.ch]}\n\n`; for (const [, t] of c.lines) { out += `${t}\n\n`; words += t.split(/\s+/).length; } }
out += `---\n${words} words, about ${(words / 175).toFixed(1)} minutes at 175 words per minute.\n`;
fs.writeFileSync('script.md', out); console.log(words, 'words');
