# Sound and delivery

## SFX palette: one sound per visible action
| Picture event | Sound |
|---|---|
| Scene transition, whip, card flip | whoosh / swoosh / swipe |
| Title slam, logo | impact (cinematic hit), optionally with a riser that ends on it |
| Icon pop, ✓, card in | pop / pluck |
| UI click, toggle | click / select |
| List items appearing | tick (alternate 2–3 samples so it doesn't sound robotic) |
| Error | glitch |
| Ice or glass, "aha" | glass ding / triangle |
| Typing | typing loop trimmed to the typing duration, with a 60 ms fade |
| Object into water | plop |

## Mix rules
- Place each effect so its **onset** (the first sample above 12% of its peak) lands one frame after the picture event.
- Gains: effects −16 to −26 dB relative to full scale before normalisation. Impacts are loudest; ticks are quietest.
- Duck the effects to about 70% under speech, using an envelope from the voice (a 100 ms moving max).
- Normalise with `loudnorm=I=-15:TP=-1.5:LRA=11` and verify with `ebur128`.
- With a music bed, set it −18 to −22 dB under the voice. Bring it up in pauses. Cut the edits on its beat grid.

## Delivery spec (Reels/TikTok/Shorts)
- 1080×1920, 30 fps (60 only for very fast motion), H.264 `-crf 16–18`, `yuv420p`, AAC 192 kbps, `-movflags +faststart`.
- Safe zone: Instagram publishes no official organic numbers. The consensus is to keep text out of the top ~270 px, the bottom ~400 px and the right ~120 px.
- Cover: one legible frame with the key phrase that also survives the 4:5 grid crop.
- Hook: motion and text from frame 0. Get to the premise within 2 s.
- Verify: `ffprobe -show_entries stream=codec_name,width,height,r_frame_rate:format=duration`.
