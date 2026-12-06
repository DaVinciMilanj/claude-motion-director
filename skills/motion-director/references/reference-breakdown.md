# Dissecting a reference video

1. Probe it: `ffprobe` gives the size, fps and duration.
2. Extract frames: `ffmpeg -i ref.mp4 -vf fps=4,scale=270:-1 f_%04d.png`. On fast sections use `fps=8`.
3. Build contact sheets (`scripts/sheet.py`, 4 columns, timestamps on each tile) and read them in order.
4. Find the cuts: `ffmpeg -i ref.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null -`.
5. Write a beat table:

| t | Layout | Type treatment | Camera | Transition in/out | Technique | Tool |
|---|---|---|---|---|---|---|
| 0–2.7 | black, crosshair lines, flying glyphs | small blue + big white | static | — / blur-push right | particles, stroke draw | Pixi, GSAP |
| 2.7–7.3 | emitter dot + sine wave, curves fan to icon items | label + sublabel | push-in, dive | lines retract to dots | trim paths, stagger | SVG, GSAP |
| 7.7–9.3 | smoke, dashed ring, glowing ring "connected." | single word | — | ring expands into white grid | shader smoke, iris | GLSL, GSAP |
| 11.3–15 | pixel dissolve into photo, prompt box typing, poster cards spiral | big headline | zoom to button | whiteout word | dissolve, UI mockup | GLSL, DOM |
| 15–21 | forest + code editor, red flood on error, ✓ lines, voxel cube | code | push on error line | blue rect grows | colour flood, morph | GLSL, MorphSVG, p5 |
| 21–26.5 | paper, orange-dot labels, trunk grows branches and blossoms | report title | zoom out 2→1 | hard cut | generative growth, light leaks | p5, GLSL |
| 26.7–31 | sky + flowering shrubs, "One place to [word]", logo | word swap | slow rise | — | word swap, logo reveal | GLSL, p5 |

6. Note the **grammar** worth keeping: pacing (beats of 1.5–4 s), the type system, the colour logic, and which elements carry across cuts.
7. Map each beat to a line of your own script. If the voice is longer than the reference, stretch the holds and add sub-beats (a camera dive, a card face whip) rather than slowing the moves down.
