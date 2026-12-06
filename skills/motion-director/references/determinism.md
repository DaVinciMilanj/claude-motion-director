# Determinism patterns (Remotion renders frames out of order, in parallel)

A frame must render identically whether it is the first frame rendered or the 900th, and from any tab.

## GSAP: build once, seek every frame
```jsx
export function useTimeline(build) {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const scope = useRef(null), tl = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true });
      build(timeline);
      timeline.progress(1, true).progress(0, true); // record every start value
      tl.current = timeline;
    }, scope);
    return () => ctx.revert();
  }, []);
  useLayoutEffect(() => { tl.current?.seek(t, false); });
  return scope;
}
```
- Call `gsap.ticker.sleep()` and `gsap.ticker.lagSmoothing(0)` once at import.
- Use `fromTo(..., { immediateRender: false })`. Before its start time the element reverts to its CSS value, so give hidden elements `opacity: 0` in CSS.
- An attribute GSAP animates must not also be set by React props on each render. Move the per-frame React transform onto a wrapper.
- Scope selectors with `gsap.context(..., scope)`. Use ids unique per scene, such as `s3-`, `s5-`.

## Motion (vanilla)
```js
const controls = animate(sequence, { autoplay: false });
controls.time = t; // seconds
```

## Anime.js v4
```js
import { createTimeline } from 'animejs';
const tl = createTimeline({ autoplay: false });
tl.add(target, { opacity: [0, 1], duration: 260, ease: 'outExpo' }, startMs);
tl.seek(t * 1000);
```

## PixiJS v8
- `await app.init({ preserveDrawingBuffer: true, autoStart: false, backgroundAlpha: 0 })` behind `delayRender`.
- `setup()` builds the sprites once. `update(t)` sets every property from `t` (no velocity integration), then calls `app.render()`.

## p5
- Use instance mode with `p.noLoop()`. Store `t` in a ref and call `p.redraw()` in `useLayoutEffect`.
- Seed every random value with `mkRng(seed)` and precompute arrays outside `draw`.

## Raw GLSL
- One `<canvas>` per shader, with `preserveDrawingBuffer: true`. Set uniforms and draw in `useLayoutEffect` on every render.
- Render at 0.4–0.5× resolution for soft backgrounds (it is upscaled by CSS) to keep renders fast.

## Physics (cannon-es)
```js
const DT = 1/240, FPS = 30;
function record(world, bodies, t0, t1, preStep) {
  const frames = []; let t = t0, next = t0;
  while (t <= t1) {
    if (t >= next) { frames.push(bodies.map(b => ({ x: b.position.x, y: -b.position.y,
      a: -2 * Math.atan2(b.quaternion.z, b.quaternion.w) * 180 / Math.PI }))); next += 1/FPS; }
    preStep?.(t); world.step(DT); t += DT;
  }
  return time => frames[Math.max(0, Math.min(frames.length - 1, Math.round((time - t0) * FPS)))];
}
```
- Screen pixels are the world units, with y flipped.
- Keep bodies STATIC until their release time, then switch them to DYNAMIC and give them an initial velocity.
- **Gotcha:** `body.applyForce(force, relativePoint)`. Passing `body.position` there creates a huge torque. Omit the point.
- Buoyancy: force = g·k·submerged, plus vertical damping. Stop at about 2.0× gravity at full submersion for a half-sunk float.

## Fonts and assets
- Load fonts with `FontFace` + `document.fonts.add`, then `continueRender`.
- Reference files with `staticFile('x.png')` from `public/`.

## Rendering
```
npx remotion render src/index.js Reel out.mp4 --muted --concurrency=4 --crf=16 \
  --browser-executable="<path to Chrome>" --gl=angle
```
- `--gl=angle` (Windows) or `--gl=egl`/`swangle` (Linux CI) is needed for WebGL layers.
- Use `renderStill` for review frames; it is much faster than a full render.
