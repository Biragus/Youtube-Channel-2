// Writes script.md from narration.js.
const fs = require('fs');
const n = require('./narration');
const titles = { 1: 'Open loop', 2: 'Why now', 3: 'The tools', 4: 'Step 1: the script', 5: 'Step 2: the voice', 6: 'Step 3: the visuals', 7: 'Step 4: music, sound and render', 8: 'Step 5: thumbnail, title, upload', 9: 'Close' };
let words = 0; let out = '# Claude runs YouTube (video 02)\n\nOne paragraph per line; each line is its own shot.\n';
for (const c of n) { out += `\n## ${c.ch}. ${titles[c.ch]}\n\n`; for (const [, t] of c.lines) { out += `${t}\n\n`; words += t.split(/\s+/).length; } }
out += `---\n${words} words, about ${(words / 175).toFixed(1)} minutes at 175 words per minute.\n`;
fs.writeFileSync('script.md', out); console.log(words, 'words');
