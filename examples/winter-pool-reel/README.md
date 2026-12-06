# Example: "The biggest winter mistake" (Persian, RTL, 53.6 s)

This is the full source of the reel shown in the demo GIF: a voiceover-driven Persian explainer about winterizing a swimming pool, built beat-for-beat on the grammar of a tech-promo reference.

| Scene | Time | Techniques | Tools |
|---|---|---|---|
| `S1Glyphs` | 0–2.9 | crosshair draw, glyph swarm, small/big type | GSAP, PixiJS |
| `S2Fan` | 2.6–8.1 | emitter + sine wave, curves fan to items, camera dive, lines → dots | SVG, GSAP |
| `S3Damage` | 8.1–19.4 | pool section, soil/frost pressure particles, crack, **falling tiles**, MorphSVG walls | GSAP, MorphSVG, PixiJS, cannon-es |
| `S4Ring` | 19.3–20.8 | smoke, dashed ring, glowing ring expands into white | GLSL, GSAP |
| `S5Prompt` | 20.7–30.5 | pixel dissolve, prompt typing, zoom to send, poster spiral, whipping focus card, **buoyant floats** | GLSL, GSAP, cannon-es |
| `S6Editor` | 30.4–35.7 | forest, code editor, red error flood, ✗→✓ morph, line highlights, voxel pool | GLSL, MorphSVG, Anime.js, p5 WEBGL |
| `S7Paper` | 35.4–42.6 | paper + light leaks, labels, zoom out, generative tree with blossoms | GLSL, p5 |
| `S8Sky` | 42.6–53.6 | sky, flowering shrubs, accent words, logo | GLSL, p5, GSAP |

To run it, copy `src/` over the starter's `src/` and add a `public/` folder containing `voice.mp3`, `logo.png` and `Peyda.woff2` (or any font, renamed). This example uses **anime.js v3** (`npm i animejs@3`); the starter targets v4. `mix.py` shows a real 50-cue sound pass. Point `SFX` at your own CC0 sound library.

The voice, logo and font are not included.
