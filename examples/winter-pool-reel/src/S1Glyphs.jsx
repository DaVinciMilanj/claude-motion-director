// 0.0–2.9  "سرمای زمستون داره میاد..."  — crosshair + flying glyphs (PixiJS), small/big type.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, PixiStage, Slot, blurIn, blurOut, mkRng, ZW } from './lib.jsx';

const GLYPHS = ['❄', '*', '/', '<', '>', '−۵°', '۰°C', '*', '/', '❄', '<', '>'];
const CODE = ['pool.drain()', 'freeze(pipe)', 'temp = -5', `یخ${ZW}زدگی`, 'pump.stop()', 'لوله', 'if water < 0:', 'skimmer.level', 'tiles.crack()', 'filter.empty()'];

export const S1Glyphs = () => {
  const scope = useTimeline((tl) => {
    tl.fromTo('#s1-h', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'expo.out', immediateRender: false }, 0);
    tl.fromTo('.s1-v', { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'expo.out', stagger: 0.08, immediateRender: false }, 0.08);
    tl.fromTo('#s1-slot', { filter: 'blur(5px)', opacity: 0.85 }, { filter: 'blur(0px)', opacity: 1, duration: 0.25, immediateRender: false }, 0);
    tl.fromTo('#s1-slot .bg', { textShadow: '0 0 0px rgba(110,190,255,0)' }, { textShadow: '0 0 36px rgba(110,190,255,0.55)', duration: 1, immediateRender: false }, 0.3);
    blurIn(tl, '#s1-sub', 1.74, 0.3);
    tl.to(['#s1-slot', '#s1-sub'], { x: 160, opacity: 0, filter: 'blur(16px)', duration: 0.38, ease: 'power3.in' }, 2.3);
    tl.to('.s1-line', { opacity: 0, duration: 0.3 }, 2.45);
  });

  const setup = (app, PIXI) => {
    const r = mkRng(3);
    const sharp = new PIXI.Container(), soft = new PIXI.Container();
    soft.filters = [new PIXI.BlurFilter({ strength: 3 })];
    app.stage.addChild(soft, sharp);
    const items = [];
    for (let i = 0; i < 70; i++) {
      const g = GLYPHS[i % GLYPHS.length];
      const tx = new PIXI.Text({ text: g, style: { fontFamily: 'Peyda', fontSize: 26 + r() * 22, fill: r() < 0.25 ? 0x3b7dff : 0xdfe6f0 } });
      tx.anchor.set(0.5); sharp.addChild(tx);
      items.push({ o: tx, a: r() * Math.PI * 2, r0: 120 + r() * 380, v: 40 + r() * 130, spin: (r() - 0.5) * 2, d: r() * 0.6 });
    }
    for (let i = 0; i < 26; i++) {
      const tx = new PIXI.Text({ text: CODE[i % CODE.length], style: { fontFamily: 'Consolas, Peyda', fontSize: 22 + r() * 10, fill: r() < 0.5 ? 0x6f8fd8 : 0x8a95a8 } });
      tx.anchor.set(0.5); soft.addChild(tx);
      items.push({ o: tx, a: r() * Math.PI * 2, r0: 260 + r() * 420, v: 30 + r() * 80, spin: 0, d: 0.2 + r() * 0.8, code: true });
    }
    return { items };
  };
  const update = (app, t, s) => {
    const exitBoost = t > 2.3 ? (t - 2.3) * (t - 2.3) * 2600 : 0;
    s.items.forEach((it) => {
      const k = Math.max(0, t - it.d);
      const rad = it.r0 + it.v * k + exitBoost * (it.code ? 0.6 : 1);
      it.o.x = 540 + Math.cos(it.a) * rad * (it.code ? 1.1 : 1);
      it.o.y = 960 + Math.sin(it.a) * rad * 1.45;
      it.o.rotation = it.spin * k * 0.3;
      const fin = Math.min(1, k / 0.35), fout = t > 2.35 ? Math.max(0, 1 - (t - 2.35) / 0.35) : 1;
      it.o.alpha = (it.code ? 0.55 : 0.9) * fin * fout;
    });
  };

  return (
    <AbsoluteFill ref={scope} style={{ background: '#030406', direction: 'rtl' }}>
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <line className="s1-line" id="s1-h" x1="0" y1="960" x2="1080" y2="960" stroke="#2b3038" strokeWidth="2" style={{ transformOrigin: '540px 960px' }} />
        <line className="s1-line s1-v" x1="468" y1="0" x2="468" y2="1920" stroke="#23272e" strokeWidth="2" style={{ transformOrigin: '468px 960px' }} />
        <line className="s1-line s1-v" x1="612" y1="0" x2="612" y2="1920" stroke="#23272e" strokeWidth="2" style={{ transformOrigin: '612px 960px' }} />
        <text className="s1-line" x="300" y="972" fill="#4a505a" fontSize="30" fontFamily="Consolas">//</text>
        <text className="s1-line" x="760" y="972" fill="#4a505a" fontSize="30" fontFamily="Consolas">/</text>
      </svg>
      <PixiStage setup={setup} update={update} />
      <Slot id="s1-slot" small="سرمای" big="زمستون" size={124} top={872} smallColor="#3b7dff" hidden={false} />
      <div id="s1-sub" style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', fontFamily: 'Peyda', fontSize: 50, color: '#8892a2', opacity: 0 }}>داره میاد...</div>
    </AbsoluteFill>
  );
};
