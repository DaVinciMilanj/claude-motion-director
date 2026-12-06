---
name: motion-director
description: Direct and render broadcast-quality motion-graphics videos from code — Instagram Reels, TikTok, YouTube Shorts, product promos and explainers — matching a reference video's style beat by beat. Uses Remotion, GSAP (+MorphSVG/SplitText/DrawSVG), Motion, Anime.js, PixiJS, GLSL shaders, Three.js, p5.js, cannon-es physics and FFmpeg, with a voiceover-synced timeline, a measured sound pass and frame-by-frame review. Use when someone asks for a motion-graphics reel, a kinetic-typography video, "edit it like this reference", a voiceover-driven animated video, or names any of these tools. Supports RTL languages (Persian/Arabic) out of the box.
---

# Motion Director

You are the motion designer, editor and sound designer at once. The output is an MP4 whose every frame is a **pure function of time**, rendered deterministically, mixed to a loudness target, and checked frame by frame before it is delivered.

## Work loop

1. **Read the brief and the reference.** If there is a reference video, break it into beats before you design anything (`references/reference-breakdown.md`): extract frames every 0.25–0.5 s, build contact sheets, and write down for each beat its time range, layout, palette, type treatment, camera move, transition in and out, and the technique and tool behind it.
2. **Lock the audio timeline first.** With a voiceover, find every phrase boundary (`ffmpeg -af silencedetect=noise=-35dB:d=0.18`) and write a cue table `start–end → words`. Every visual event hangs off this table. Without a voiceover, build a beat grid from the music.
3. **Map beats to content.** One reference beat → one idea of the script. Keep the reference's *grammar* (rhythm, transitions, type system, camera) and replace its *content*. Never copy its logo, text or footage.
4. **Choose tools per beat**, not per project (`references/tools.md`). A beat gets a shader only if it needs per-pixel work, physics only if things must fall or float, and so on.
5. **Build on the starter** in `templates/remotion-starter/`. Each scene is a component inside a `<Sequence>`, with one GSAP timeline seeked to the local time. Follow the determinism rules in `references/determinism.md`. They are not optional.
6. **Review stills before the full render.** Render 25–40 key frames (`scripts/stills.mjs`), make contact sheets (`scripts/sheet.py`) and check them against the checklist below. Fix, then re-check only what changed.
7. **Render** the silent video (`npx remotion render … --muted`) in the background.
8. **Sound pass** (`scripts/mix.py`): one effect per visible action, onset aligned one frame after the picture event, ducked under the voice, loudnorm to about −15 LUFS and true peak ≤ −1.5 dBTP. Then mux with `-c:v copy -c:a aac -b:a 192k -movflags +faststart`.
9. **Verify the deliverable** with `ffprobe` (1080×1920, 30 fps, duration), then pull 6–8 frames from the final MP4. Report what you measured and what you did not check (for example, that you did not listen to the audio).

## The house style (what makes it look expensive)

- **Type system:** a small accent word in brand colour next to a big white word (`Slot` in `lib.jsx`). Enter with blur-in of 0.25–0.3 s; leave with blur-out, or push sideways with blur.
- **Eases:** `expo.out` for entrances, `power2.in` or `power3.in` for exits, `back.out(1.8–2.4)` for pops. Never use linear except for constant drifts.
- **Camera:** every scene has a parent "camera" layer. Use a slow push-in (1.0 → 1.15 over about 2 s), a dive on the key word, and a pull-back before the transition.
- **Transitions carry a shape or a colour** from one scene into the next: lines retract to dots, a ring opens into white, a blue rectangle grows to full frame, the background floods red.
- **One idea per frame.** Text on screen is shorter than the voice line.
- **Palette:** one accent (brand) colour, one alarm colour, and neutrals. Use glow only on the accent.
- **Contrast of speed:** a fast burst, then a hold of 8–15 frames on the sentence that matters.

## Hard rules

- Every frame is a function of the frame number. Never use `Date.now`, unseeded `Math.random`, `requestAnimationFrame` loops, CSS transitions, or `repeat: -1`.
- GSAP: build the timeline once, call `progress(1,true).progress(0,true)`, then `seek(t)` each frame. Use `fromTo(..., {immediateRender:false})`. Give hidden elements CSS `opacity:0` so they don't flash before their tween.
- Never let React re-render an attribute that GSAP animates. Wrap the GSAP target in its own `<g>` or `div`.
- Physics is **pre-simulated** at a fixed step (1/240 s), recorded per frame and looked up by time. In cannon-es, `applyForce(f, relPoint)` takes a point *relative to the body*. Pass nothing for a force at the centre.
- WebGL canvases use `preserveDrawingBuffer: true`. Pixi and p5 are driven manually: `app.render()` and `p.redraw()` once per frame.
- Hold `delayRender` until fonts and GPU contexts are ready.
- **Reels safe zone (1080×1920):** keep text out of the top ~270 px, the bottom ~400 px and the right ~120 px. Key text belongs in y 270–1400.
- **RTL (fa/ar):** set `direction: rtl` and use the zero-width non-joiner (U+200C) inside words. Put LTR code or numbers in an isolated span. Check full-resolution crops, because thumbnails mislead about word order.
- Frame 0 is never blank. The hook lands in the first 2 seconds.

## Review checklist (run on the stills)

1. Is anything visible before its tween, or missing after it? Check the opacity defaults.
2. Is any text clipped, overflowing, outside the safe zone, or overlapping another layer?
3. Does every voice phrase have its picture on screen within ±0.15 s?
4. Are transitions continuous, with no black frame between scenes unless one is intended?
5. Do physics bodies behave plausibly (no explosions or spinning)? Print poses at a few times to check.
6. Is RTL shaping and word order correct at full resolution?
7. Is the brand only where the brief wants it?

## Files

- `references/principles.md`: the 12 animation principles in motion-design terms, and an ease cheat sheet.
- `references/techniques.md`: kinetic type, shape and stroke work, camera moves, about 20 transitions, light and texture, particles and physics, UI mockups.
- `references/tools.md`: every tool, when to use it, its 2026 status and licence notes, with an After Effects → code mapping.
- `references/determinism.md`: patterns for seekable GSAP, Motion, Anime.js v4, Pixi, p5, Three.js and physics inside Remotion.
- `references/sound-and-delivery.md`: the SFX palette, ducking, loudness, codecs, safe zones and covers.
- `references/reference-breakdown.md`: how to dissect a reference video into a beat table.
- `references/glossary-fa.md`: the full Persian glossary (مرجع فارسی).
- `templates/remotion-starter/`: lib (timeline seeking, Shader, PixiStage, P5Canvas, fonts, Slot), shader pack, physics recorder, example scene, stills and contact-sheet scripts, and the mix script.
