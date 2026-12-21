# Assets

| Folder | What goes here |
| --- | --- |
| `fonts/` | Bundled woff2 files (already present) |
| `flowers/` | Optional flower artwork — Phase 3 draws flowers as inline SVG |
| `backgrounds/` | Watercolour washes, paper textures, ribbon details |
| `photos/` | Real photographs for the memory film (not supplied yet) |
| `music/` | Applause and the background music loop |

## Sound

`assets/music/applause.mp3` (or `.m4a`) plays as soon as the candles are blown
out in the opening cake moment. If the file is missing, the moment still works
silently.

`assets/music/background.mp3` is the background music. It is a generated
placeholder loop (32 seconds, seamless) and starts on its own when the garden
present appears after the candles are blown. The round button in the top-right
corner pauses and resumes it. To use a real song, replace
`assets/music/background.mp3` with a file of the same name — no code changes are
needed. The current placeholder was generated locally, so it is free to use and
replace.

## Photos

When the real photographs arrive:

- Prefer `.webp` or compressed `.jpg`, longest edge around 1400 px.
- Name them by memory, e.g. `childhood-01.jpg`, `garden-2019.jpg`.
- Add the file, alt text, caption and film part to `BWL.memories.slides` in
  `scripts/memories.js`. No other code changes are needed.
- The `ratio` value (`width / height`) is optional. It sets the frame shape
  before the photo loads; the film then corrects itself from the photo's real
  dimensions, so photos of any orientation keep their own frame.

Never invent personal photos or captions — leave the placeholders until the
real memories are provided.
