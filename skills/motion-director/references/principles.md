# Motion principles

These are the 12 classic animation principles, restated for motion design.

| Principle | Meaning | Default in practice |
|---|---|---|
| Timing | How many frames a move takes | Snappy UI or type: 6–12 frames. Heavy objects: 15–25. Camera: 20–60 |
| Spacing | Distance travelled between frames; this is what eases shape | Controlled by the ease curve |
| Easing | Acceleration and deceleration | Enter with `expo.out`, exit with `power2.in`, move with `power3.inOut` |
| Anticipation | A small opposite move before the main one | Button scales to 0.85 before a click; a card pulls back 20 px before it flies |
| Overshoot / settle | Passes the target, then returns | `back.out(1.8)` for icons and checkmarks |
| Follow-through / overlap | Parts arrive after the lead part | Subtitle lands 60–120 ms after the title |
| Stagger | Cascaded starts | 20–80 ms per item; 22 ms for big spirals |
| Arcs | Natural motion curves | MotionPath, or polar coordinates for spirals |
| Squash & stretch | Deformation that sells weight | Drops, balls, buttons; keep the volume constant |
| Secondary action | Small motion that keeps a frame alive | Water waves, a slow rotation, drifting particles |
| Staging | One focal point at a time | Dim or blur everything else (a 0.25–0.35 black overlay) |
| Hold | Deliberate stillness | 8–15 frames after the key sentence |
| Speed contrast | Burst, then calm | Fast transition into a slow push-in |
| Exaggeration | Push the motion past realism | Use scale punches of 1.15–1.3 on key words |
| Appeal | Clean silhouettes and consistent language | One type system, one ease family |

## Ease cheat sheet (GSAP names)

- `expo.out`: the "premium tech" entrance, used everywhere in Apple/Google-style promos.
- `power3.inOut`: camera moves and slides.
- `power2.in`: exits that accelerate away.
- `back.out(n)`: pops; n = 1.4 is subtle, 2.4 is cartoony.
- `elastic.out(1, 0.4)`: playful only. Use it rarely.
- `steps(n)`: stop-motion, typewriter, glitch.
- `CustomEase.create("x", "M0,0 C0.2,0 0,1 1,1")`: a graph-editor curve written as code.
- Springs (Motion or Remotion `spring()`): `stiffness 100–300`, `damping 12–30`. Lower damping gives more wobble.
