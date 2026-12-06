<div align="center">

# 🎬 Claude Motion Director

**Turn Claude into a motion designer, editor and sound designer.**
Give it a script, a voiceover and a reference video. It returns a finished, reference-quality Reel, rendered from code.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Claude Code Skill](https://img.shields.io/badge/Claude%20Code-Skill-D97757)
![Remotion](https://img.shields.io/badge/Remotion-4-0B84F3)
![GSAP](https://img.shields.io/badge/GSAP-3%20%2B%20MorphSVG-88CE02)
![GLSL](https://img.shields.io/badge/GLSL-shaders-5586A4)
![RTL](https://img.shields.io/badge/RTL-فارسی%20%2F%20عربی-orange)

<img src="assets/demo.gif" width="300" alt="Demo: a 53-second Persian reel made entirely with this skill" />

<sub>A 53 s Persian explainer reel. Every frame is code: shaders, physics, generative trees, kinetic type.</sub>

</div>

---

## Why

Most AI video is either stock-footage slideshows or generative clips you can't control. Motion graphics from code are **exact, editable, brand-safe and repeatable**. Until now, though, they needed a motion designer who also writes WebGL.

This skill teaches Claude the whole craft:

- 🎞 **Reference matching.** It dissects any reference video into a beat table (layout, type, camera, transitions, technique, tool) and rebuilds that *grammar* around your content.
- 🗣 **Voiceover-first timing.** It detects every phrase in your voiceover (ElevenLabs or any other source) and hangs each visual event on it.
- 🧰 **The right tool per beat.** GSAP for timelines, MorphSVG for shape morphs, PixiJS for particles, GLSL for light, fog, water and dissolves, cannon-es for real physics, p5 for generative growth, Three.js for 3D, and FFmpeg for the finish.
- 🔒 **Deterministic rendering.** Every frame is a pure function of time, so Remotion renders it identically in parallel. No flicker, no drift.
- 🔊 **A real sound pass.** One effect per visible action, onsets aligned to the frame, ducking under the voice, loudness at −15 LUFS.
- 👀 **Frame-by-frame self-review.** It renders key stills and contact sheets and checks them before the full render.
- 🌍 **RTL built in.** Persian and Arabic type, zero-width non-joiners and Persian digits, all tested in production.

## Install

**As a Claude Code plugin (recommended)**
```
/plugin marketplace add DaVinciMilanj/claude-motion-director
/plugin install motion-director@motion-director
```

**As a plain skill**
```bash
git clone https://github.com/DaVinciMilanj/claude-motion-director
cp -r claude-motion-director/skills/motion-director ~/.claude/skills/
```

**Requirements:** Node 18+, FFmpeg, Python 3 + Pillow + NumPy, and Chrome or Chromium (needed for WebGL layers).

## Use it

> Here's my voiceover `voice.mp3` and a reference reel `ref.mp4`. Make a 1080×1920 motion-graphics reel in the same style about *[your topic]*. The brand only appears at the end.

> Break down this reference video into beats and tell me which tool you'd use for each.

> Add a red error flood with a ✗ that morphs into a ✓ at 31.4 s, plus a click sound.

Claude follows the work loop in [`SKILL.md`](skills/motion-director/SKILL.md): break down the reference, lock the audio, map the beats, build the scenes, review the stills, render, do the sound pass, verify.

## What's inside

```
skills/motion-director/
├── SKILL.md                    # work loop, house style, hard rules, review checklist
├── references/
│   ├── principles.md           # 12 principles + ease cheat sheet
│   ├── techniques.md           # kinetic type, camera, 20+ transitions, light, particles, UI mockups
│   ├── tools.md                # every tool: when, 2026 status, licences, After Effects → code map
│   ├── determinism.md          # seekable GSAP / Motion / Anime.js v4 / Pixi / p5 / Three / physics
│   ├── sound-and-delivery.md   # SFX palette, ducking, LUFS, codecs, Reels safe zones
│   ├── reference-breakdown.md  # how to dissect a reference into a beat table
│   └── glossary-fa.md          # full Persian glossary · مرجع کامل فارسی
└── templates/remotion-starter/ # lib (timeline seek, Shader, PixiStage, P5Canvas, Slot), shaders,
                                # physics recorder, example scene, stills + contact sheets, mixer
examples/winter-pool-reel/      # full source of the demo reel (8 scenes, 50-cue sound pass)
```

## The toolbox

| Layer | Tools |
|---|---|
| Composition & render | **Remotion** · Motion Canvas · HyperFrames |
| Timeline & easing | **GSAP** (+ MorphSVG, SplitText, DrawSVG, MotionPath, CustomEase) · Motion · Anime.js v4 |
| Pixels & light | **GLSL** shaders · PixiJS v8 · Three.js / R3F |
| Generative & physics | **p5.js** · **cannon-es** · Matter.js / Rapier |
| Vector animation | Lottie / dotLottie · Rive |
| Finish | **FFmpeg** (silencedetect, loudnorm, ebur128, xfade, lut3d) · ElevenLabs v3 |

## FAQ

**Is Remotion free?** It is free for individuals and companies of up to 3 people; larger companies need a [company licence](https://www.remotion.dev/docs/license/pricing). GSAP and all its plugins have been [100% free](https://webflow.com/blog/gsap-becomes-free) since 2025.

**Do I need After Effects?** No. If you have Lottie files, the skill can play them, but everything else is code.

**Vertical only?** No. The defaults are 1080×1920 for Reels, TikTok and Shorts, but any size works.

---

<div dir="rtl">

## 🇮🇷 فارسی

**Claude Motion Director** یک اسکیل برای Claude Code است. با آن، Claude مثل یک موشن‌دیزاینر حرفه‌ای کار می‌کند.

۱. ویس و ویدیوی مرجع را می‌گیرد.
۲. ویدیوی مرجع را بیت‌به‌بیت تحلیل می‌کند.
۳. تایم‌لاین را روی جمله‌های ویس قفل می‌کند.
۴. با Remotion، GSAP، شیدر، فیزیک و p5 صحنه‌ها را می‌سازد.
۵. فریم‌به‌فریم خودش را بررسی می‌کند.
۶. با FFmpeg صداگذاری می‌کند و ریلز نهایی را تحویل می‌دهد.

پشتیبانی کامل از فارسی و راست‌به‌چپ دارد، و مرجع کامل اصطلاحات موشن‌گرافی به فارسی در [`glossary-fa.md`](skills/motion-director/references/glossary-fa.md) است.

</div>

---

<div align="center">

**If this saved you a week of After Effects, please ⭐ the repo. It helps others find it.**

MIT © DaVinciMilanj

</div>
