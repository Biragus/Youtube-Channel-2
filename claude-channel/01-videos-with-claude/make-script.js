// Writes script.md from narration.js.
const fs = require('fs');
const n = require('./narration');
const titles = { 1: 'Open loop', 2: 'The dream', 3: 'The honest math', 4: 'Shorts vs long videos', 5: 'How this video was made', 6: 'Two tips (and the one thing)', 7: 'Close' };
let words = 0; let out = '# Make money on YouTube with Claude Code (video 01)\n\nOne paragraph per line; each line is its own shot.\n';
for (const c of n) { out += `\n## ${c.ch}. ${titles[c.ch]}\n\n`; for (const [, t] of c.lines) { out += `${t}\n\n`; words += t.split(/\s+/).length; } }
out += `---\n${words} words, about ${(words / 175).toFixed(1)} minutes at 175 words per minute.\n`;
fs.writeFileSync('script.md', out); console.log(words, 'words');
