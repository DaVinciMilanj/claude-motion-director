# Tools: what, when, status (Dec 2026)

## Composition and render engines
| Tool | Use it for | Notes |
|---|---|---|
| **Remotion** | Default engine. React components plus `useCurrentFrame`. Sequences, server/Lambda rendering | Free for individuals and companies of up to 3 people; larger teams need a company licence ([pricing](https://www.remotion.dev/docs/license/pricing)). Pin a version when `@latest` fails to resolve |
| **Motion Canvas** / **Revideo** | Procedural generator-based canvas animation: diagrams, code, LaTeX explainers | MIT. Canvas-only, so no DOM text layout |
| **HyperFrames** | HTML → video with a Studio people can edit | Good when the client wants to tweak it themselves |
| **Theatre.js** | Visual keyframe editor for web scenes | Not a renderer; it needs a capture pipeline |

## Animation engines
| Tool | Use it for | Notes |
|---|---|---|
| **GSAP 3** | The master timeline in every scene | Fully free since 2025, including MorphSVG, SplitText, DrawSVG, MotionPath, CustomEase, Flip, Physics2D and ScrollTrigger |
| **Motion** (ex-Framer Motion) | Spring-based moves | `animate(sequence, { autoplay:false })` returns controls you can seek, so it is usable for video |
| **Anime.js v4** | Lightweight SVG, stagger and timelines | v4 API: `import { createTimeline, stagger } from 'animejs'` and `ease` (not `easing`). v3's `anime.timeline` is legacy. Seek with `.seek(ms)` |
| **Lottie / dotLottie** | Playing After Effects (Bodymovin) or Lottie Creator files | Only when you have a .json/.lottie file. Drive it with `goToAndStop(frame, true)` |
| **Rive** | Interactive state-machine animation for apps | Rarely needed for linear video |
| **Lenis** | Smooth scrolling on websites (with ScrollTrigger) | Not for video |

## Graphics, 3D, physics
| Tool | Use it for |
|---|---|
| **PixiJS v8** | Thousands of sprites/text particles on the GPU, blur filters. Use async `init` behind `delayRender` |
| **GLSL (raw WebGL)** | Backgrounds, weather, water, smoke, dissolves, floods, grain |
| **Three.js / R3F** | Real 3D, via `@remotion/three` `<ThreeCanvas>`. Animate from `useCurrentFrame`, never `useFrame`. A WebGPU canvas is available |
| **p5.js** | Generative growth, organic shapes, quick WEBGL voxels |
| **cannon-es** | 3D rigid bodies, constrained to 2D with `linearFactor`/`angularFactor` |
| **Matter.js / Rapier** | 2D physics or fast WASM physics |

## Finishing
| Tool | Use it for |
|---|---|
| **FFmpeg** | `silencedetect`, `loudnorm`, `ebur128`, `amix`/`adelay`, `xfade`, `lut3d`/`eq`/`curves`, `minterpolate`, `scale`/`crop`/`pad`, and muxing |
| **ElevenLabs v3** | Voiceover with emotion tags (`[warmly]`, `[pause]`). Add diacritics for tricky words |

## After Effects → code
| AE | Code |
|---|---|
| Composition / Precomp | `<Sequence>` / component |
| Keyframe + Graph Editor | `tl.fromTo` + `ease` / `CustomEase` |
| Null parent | Wrapper `div`/`g` ("camera") |
| Anchor point | `transformOrigin` |
| Mask / Track matte | `clip-path`, `mask-image`, SVG `clipPath` |
| Trim Paths | `strokeDashoffset` with `pathLength=1` / DrawSVG |
| Shape morph | MorphSVG |
| Expressions | Plain JS of `t` |
| Particular / Trapcode | PixiJS |
| Fractal Noise | GLSL fbm |
| Newton / physics | cannon-es pre-simulation |
| Motion blur | Directional blur or sub-frame sampling |
