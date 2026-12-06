// A 6-second demo of the house style: crosshair draw, Pixi glyph swarm, small/big type with blur-in,
// camera push-in, MorphSVG ✗→✓, whiteout word, and a blue rectangle that carries into the next scene.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, useT, PixiStage, Slot, blurIn, blurOut, mkRng, smooth } from './lib.jsx';

const X = 'M-22 -14 L-14 -22 L0 -8 L14 -22 L22 -14 L8 0 L22 14 L14 22 L0 8 L-14 22 L-22 14 L-8 0 Z';
const V = 'M-24 0 L-16 -8 L-6 2 L16 -20 L24 -12 L-6 18 Z';

export const ExampleScene = () => {
  const t = useT();
  const scope = useTimeline((tl) => {
    tl.fromTo('#ex-h', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'expo.out', immediateRender: false }, 0);
    tl.fromTo('.ex-v', { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'expo.out', stagger: 0.08, immediateRender: false }, 0.08);
    blurIn(tl, '#ex-a .sm', 0.2); blurIn(tl, '#ex-a .bg', 0.35);
    tl.fromTo('#ex-cam', { scale: 1 }, { scale: 1.15, duration: 2.4, ease: 'power1.inOut', immediateRender: false }, 0.3);
    blurOut(tl, '#ex-a', 2.2);
    tl.fromTo('#ex-mark', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, 2.4);
    tl.fromTo('#ex-path', { morphSVG: X, fill: '#ff3b3b' }, { morphSVG: V, fill: '#22c37a', duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, 3.1);
    tl.fromTo('#ex-white', { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, 4.2);
    tl.fromTo('#ex-word', { opacity: 0, scale: 1.25, filter: 'blur(16px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.25, ease: 'expo.out', immediateRender: false }, 4.25);
    tl.fromTo('#ex-blue', { width: 220, height: 130, borderRadius: 34, opacity: 0 }, { opacity: 1, duration: 0.05, immediateRender: false }, 5.4);
    tl.to('#ex-blue', { width: 1080, height: 1920, borderRadius: 0, duration: 0.3, ease: 'expo.in' }, 5.45);
  });

  const setup = (app, PIXI) => {
    const r = mkRng(7), items = [];
    for (let i = 0; i < 60; i++) {
      const o = new PIXI.Text({ text: ['*', '/', '<', '>', '+'][i % 5], style: { fontFamily: 'Inter, Arial', fontSize: 24 + r() * 20, fill: r() < 0.25 ? 0x3b7dff : 0xdfe6f0 } });
      o.anchor.set(0.5); app.stage.addChild(o);
      items.push({ o, a: r() * Math.PI * 2, r0: 140 + r() * 360, v: 40 + r() * 120 });
    }
    return { items };
  };
  const update = (app, tt, s) => s.items.forEach((it) => {
    const rad = it.r0 + it.v * tt;
    it.o.x = 540 + Math.cos(it.a) * rad; it.o.y = 960 + Math.sin(it.a) * rad * 1.45;
    it.o.alpha = Math.min(1, tt / 0.4) * (1 - smooth((tt - 2.0) / 0.4)) * 0.9;
  });

  return (
    <AbsoluteFill ref={scope} style={{ background: '#030406', overflow: 'hidden' }}>
      <div id="ex-cam" style={{ position: 'absolute', inset: 0, transformOrigin: '540px 960px' }}>
        <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
          <line id="ex-h" x1="0" y1="960" x2="1080" y2="960" stroke="#2b3038" strokeWidth="2" style={{ transformOrigin: '540px 960px' }} />
          <line className="ex-v" x1="468" y1="0" x2="468" y2="1920" stroke="#23272e" strokeWidth="2" style={{ transformOrigin: '468px 960px' }} />
          <line className="ex-v" x1="612" y1="0" x2="612" y2="1920" stroke="#23272e" strokeWidth="2" style={{ transformOrigin: '612px 960px' }} />
        </svg>
        <PixiStage setup={setup} update={update} />
        <Slot id="ex-a" small="code-driven" big="Motion" size={140} top={860} style={{ direction: 'ltr' }} />
        <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
          <g id="ex-mark" opacity="0" transform="translate(540 960) scale(7)"><path id="ex-path" d={X} fill="#ff3b3b" /></g>
        </svg>
      </div>
      <div id="ex-white" style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0 }} />
      <div id="ex-word" style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: 'Inter, Arial', fontWeight: 800, fontSize: 150, color: '#0c1830', opacity: 0 }}>Seconds.</div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div id="ex-blue" style={{ background: '#1f5bff', opacity: 0 }} />
      </div>
    </AbsoluteFill>
  );
};
