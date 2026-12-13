# Claude channel (second channel)

Long-form explainers about making money with Claude Code, drawn in code with the same engine as the story channel (`engine/kit.js`, `engine/characters.js`).
Fast motion-graphics style: a moving camera on every shot, a slide and flash on every cut, kinetic text.

## Video 01: make money on YouTube with Claude Code

- `narration.js`: the script, one line per shot. `node make-script.js` writes `script.md`.
- `lib.js`: motion-graphics helpers (kinetic words, terminal, charts, thumbnails, bars, waves).
- `shots-a.js` (chapters 1–3), `shots-b.js` (chapters 4–7): one drawing per line.
- `build.js`: renders `out/silent.mp4`. No voice yet, so each line lasts its word count at 175 wpm plus a short breath. `--sheets`, `--list`, `--still <id>`, `--from <id> --to <id>`.

When the voice is approved and generated, the shots can be re-timed to it with `engine/align.js`, as the story channel does.
