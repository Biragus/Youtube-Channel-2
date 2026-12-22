// Writes script.md from narration.js.
const fs = require('fs');
const n = require('./narration');
const titles = { 1: 'One cent', 2: 'How YouTube pays', 3: 'The best part', 4: 'How it works', 5: 'The style', 6: 'The routine', 7: 'Your turn' };
let words = 0; let out = '# Click here to give me 0.01$ (video 03)\n\nOne paragraph per line; each line is its own shot.\n';
for (const c of n) { out += `\n## ${c.ch}. ${titles[c.ch]}\n\n`; for (const [, t] of c.lines) { out += `${t}\n\n`; words += t.split(/\s+/).length; } }
out += `---\n${words} words, about ${(words / 175).toFixed(1)} minutes at 175 words per minute.\n`;
fs.writeFileSync('script.md', out); console.log(words, 'words');
