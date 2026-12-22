# Claude channel (second channel)

Long-form explainers about making money with Claude Code, drawn in code with the same engine as the story channel (`engine/kit.js`, `engine/characters.js`).
Fast motion-graphics style: a moving camera on every shot, a slide and flash on every cut, kinetic text.

## Video 01: make money on YouTube with Claude Code

- `narration.js`: the script, one line per shot. `node make-script.js` writes `script.md`.
- `lib.js`: motion-graphics helpers (kinetic words, terminal, charts, thumbnails, bars, waves).
- `shots-a.js` (chapters 1–3), `shots-b.js` (chapters 4–7): one drawing per line.
- `build.js`: renders `out/silent.mp4`. No voice yet, so each line lasts its word count at 175 wpm plus a short breath. `--sheets`, `--list`, `--still <id>`, `--from <id> --to <id>`.

When the voice is approved and generated, the shots can be re-timed to it with `engine/align.js`, as the story channel does.

## Video 03: Click here to give me 0.01$ (`03-click-here/`)

How YouTube pays (CPM, RPM, the 55% share, mid-rolls, Partner Program), then how Claude Code made the video, with most of the time on describing and iterating on a style.
Same builder and helpers as video 02: `narration.js`, `shots-a.js` (ch 1–3), `shots-b.js` (ch 4–7), `sfx.js`, `build.js`. The voice is sped up 1.07× (these takes were already quick, and 1.1× left only 2 seconds over 8 minutes). Music reuses video 02's tracks. `thumbnail.js` draws the thumbnail; title, description and tags are in `description.md`.

`look.js` holds the upgraded look: material shading, lit characters, coloured studio lights per chapter, motion-blurred transitions, bloom and grain. `build.js` surveys every shot first, so each cut waits for the first element and the camera frames whatever is on screen. `--cuts 1b,1c` writes strips of the frames through those transitions. Rendering is split over 4 processes.
