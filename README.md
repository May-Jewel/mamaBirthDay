# Blooming With Love 🌷

A small, handmade digital birthday garden for Mom. A three-tier birthday cake
opens the experience — she makes a wish and blows out its candles — then four
scenes follow: an opening garden, an interactive bouquet, a memory film and a
final letter, built as a static site with plain HTML, CSS and JavaScript.

> Flowers that never fade, memories that never leave, and love that never ends.

## Status

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Inspection & planning | Done |
| 1 | Foundation: structure, type, tokens, scene shell, transitions | Done |
| 2 | Opening garden: waking garden, blurred-garden bouquet reveal | Done |
| 3 | Interactive bouquet (10 flowers + message cards) | **Done** — awaiting approval |
| 4 | Memory film | Not started |
| 5 | Final letter + restart | Not started |
| 6 | Polish, mobile pass, accessibility, testing | Not started |

## Structure

```
index.html          Four scene sections, one <main>
styles/
  main.css          Tokens, resets, typography, buttons, scene shell
  cake.css          Opening birthday cake moment shown before the garden
  garden.css        Scene 1 and the garden atmosphere reused by Scene 4
  bouquet.css       Scene 2 atmosphere and bouquet canvas
  gift.css          Wrapped present boxes, bouquet reveal and film present
  memories.css      Scene 3 scrapbook / polaroid styling
  animations.css    Reusable keyframes and reduced-motion rules
scripts/
  transitions.js    Scene state, crossfade, focus handling (window.BWL.transitions)
  main.js           Boot, shared state, data-goto navigation, opening sequence
  music.js          Background music start / pause control (window.BWL.music)
  flowers.js        Flower data + message content and present progress (Phase 3)
  memories.js       Slide data + playback (Phase 4)
assets/
  fonts/            Bundled woff2 (Cormorant Garamond, Karla, Caveat)
  flowers/          Reserved for flower artwork
  backgrounds/      Reserved for watercolour washes / textures
  photos/           Real photographs go here (not yet supplied)
  music/            Background music (background.mp3) and applause
```

## Running it

No build step. Either open `index.html` directly, or serve the folder so that
everything loads exactly as it will when hosted:

```sh
python -m http.server 8000
# then visit http://localhost:8000
```

## Design foundations

- Palette, type scale and spacing live as custom properties in `styles/main.css`.
- Three local font families: Cormorant Garamond (headings), Karla (body),
  Caveat (handwritten notes).
- Scene 1's bouquet, sprigs, flower bed and butterfly are hand-drawn inline SVG
  sharing the gradients and symbols in the sprite at the top of `index.html`.
  The sequence is pure CSS, triggered by one class on the garden scene.
- Scene 1 opens on the garden alone: no bouquet is visible yet. On "Open Your
  Flowers" the garden itself wakes — the washes breathe, the edge sprigs flower
  and the low bed of buds opens. Only then does the garden soften out of focus,
  and the wrapped bouquet rises over the blurred background. Its ribbon and
  paper fall away, the petals unfurl in a staggered wave, and the experience
  crossfades into Scene 2.
- Portrait phones are the primary layout. On landscape phones the text stays
  centred and the low flower bed steps aside so the reveal clears the
  navigation.
- Scene motion is centralised in `scripts/transitions.js`. Individual modules
  never toggle scene classes themselves; they call `BWL.transitions.goTo(name)`.
- `prefers-reduced-motion` is honoured globally; scene entrance animations and
  transitions collapse to instant changes.

## Placeholders

Everything personal is a placeholder until the real material is supplied:

- Flower messages (Phase 3) — no personal memories are invented.
- Photographs and captions (Phase 4) — placeholder polaroids only.
- The letter (Phase 5) — the draft text from the brief.

The small dotted pill at the bottom of the screen is a **temporary development
scene switcher**. It will be removed before the experience is finished.

## Fonts & licences

All three families are under the SIL Open Font License 1.1
(see `assets/fonts/OFL.txt`) and are bundled locally so the site works offline:

- Cormorant Garamond — Copyright 2015 the Cormorant Project Authors
- Karla — Copyright 2012 The Karla Project Authors
- Caveat — Copyright 2014 The Caveat Project Authors

## Notes for later phases

- Swap images in `assets/photos/` and update `scripts/memories.js`; do not edit
  the slideshow logic to add photos.
- Keep flower hit areas at least 44 × 44 px on phones.
- Audio stays user-initiated with visible play/pause and volume.
- Background music (`assets/music/background.mp3`) fades in as the garden
  present appears after the candles are blown; the top-right button pauses and
  resumes it. The current file is a placeholder loop, replaced by filename.
