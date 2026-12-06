# Technique bank

## Kinetic typography
- **Small/Big accent:** a small coloured word beside a big white word. Both enter with blur-in.
- **Blur-in / blur-out:** `opacity 0→1` and `filter blur(14px)→0` over 0.25–0.3 s.
- **Mask reveal:** text rises from behind an invisible edge. Use an `overflow:hidden` parent and animate `yPercent 100→0`.
- **Split text:** per char, word or line, with GSAP `SplitText`. Stagger 15–40 ms.
- **Typewriter:** slice `Array.from(text)` by time. Add a blinking caret (`floor(t*4)%2`).
- **Word swap:** one word changes inside a fixed sentence. Animate out with a y blur, then in.
- **Scale punch + shake:** a key word scales 1.25→1, plus 3–5 frames of ±8 px shake.
- **Counter:** count up a number with an ease. Format it per locale (Persian digits: `۰۱۲۳۴۵۶۷۸۹`).

## Shape and stroke
- **Trim paths / stroke draw:** set `pathLength="1"`, `strokeDasharray="1 1"`, and animate `strokeDashoffset 1→0`.
- **Shape morph:** GSAP MorphSVG between any two paths, for example ✗→✓ or drop→wave. Filled shapes morph more cleanly than strokes.
- **Rotating dashed ring loader:** animate the rotation on an inner `<g>`. Keep it separate from the GSAP scale on the outer group.
- **Lines retract to dots:** a bridge into the next scene.

## Camera
- **Push-in / pull-out:** scale the camera layer about the frame centre.
- **Dive / zoom-to-target:** `translate(cx,cy) scale(s) translate(-fx,-fy)`, where the focus point lerps from the centre to the target.
- **Punch-in:** an instant 1.0→1.12 on the beat.
- **Camera shake:** seeded noise over 3–6 frames, amplitude 6–12 px.
- **Parallax / 2.5D:** layers move at depth-scaled speeds.

## Transitions
| Name | How |
|---|---|
| Hard cut | On a beat or a voice pause |
| Match cut | Same shape, position or motion across two scenes |
| Shape carry | A ring, rectangle or dot from scene A becomes the frame of scene B |
| Iris / circle reveal | A disc scaling ×7+, or `clip-path: circle()` |
| Wipe | `clip-path inset()` or a polygon |
| Whip / smear | x ±900 px with blur 24 px in 0.18 s, then the next layer comes in from the other side |
| Pixel dissolve | Shader: `step(hash(floor(fragCoord/18)), progress)` |
| Whiteout / flash | A white overlay in 0.1 s, then a big word |
| Colour flood | Shader uniform `u_red` mixing the frame towards red |
| Zoom-through | Dive into a UI element, then reveal the next scene |
| Glitch / RGB split | Offset the R and B channels for 2–4 frames, plus `steps()` |
| Speed ramp | A time-remap curve (fast → slow → fast) |
| J-cut / L-cut | The next or previous scene's audio leads or trails the picture |

## Light and texture (GLSL)
- **Glow/bloom:** blur + add (SVG `feGaussianBlur` + `feMerge`) or a shader.
- **Light leaks:** warm gaussian blobs drifting with `sin(t)`.
- **Grain:** hash per pixel per frame, ±3%.
- **Fog/smoke:** fbm noise with domain warping.
- **Water:** sine waves, reflections, sparkle via `pow(noise, 18)`.
- **Vignette, chromatic aberration, bokeh, caustics.**

## Particles, physics, generative
- **Pixi particle fields:** glyph swarms, snow, pressure streams. Tint by time.
- **cannon-es rigid bodies:** falling tiles, floating objects with buoyancy and a righting torque.
- **p5 generative growth:** a bezier trunk and branches grown by time fraction, with leaves, blossoms and petals.
- **Voxels:** p5 WEBGL `box()` grids or Three.js InstancedMesh.

## UI mockups (the tech-promo staple)
- A prompt box with typing, a zoom to the send button, a click with anticipation and a glow pulse.
- A code editor with a menubar, a tab, line numbers, syntax colours, an error flood, "Fixing issue…", a ✗→✓ morph, and green line highlights.
- Inbox, notification and tab items on curves fanning out from an emitter.
- Poster cards spiralling out (polar coordinates plus a stagger), then a focus card whipping through faces.
- A checklist with draining progress bars and ✓ pops.
