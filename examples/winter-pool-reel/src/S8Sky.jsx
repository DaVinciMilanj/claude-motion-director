// 42.6–53.6  "هر بهار، استخرای ترک‌خورده‌ای میان پیشمون که فقط یه زمستون، خالی مونده بودن... استخر صفار"
// The reference's closing sky with flowering shrubs (p5) and a swapped accent word, then the logo.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useTimeline, useT, Shader, P5Canvas, ZW, mkRng, blurIn, blurOut } from './lib.jsx';
import { SKY } from './shaders.js';

const OFF = 1278 / 30;
const L = (g) => g - OFF;
const BUSH = (() => {
  const r = mkRng(42), out = [];
  for (let c = 0; c < 9; c++) {
    const cx = -40 + c * 145 + r() * 40, cy = 1720 + r() * 140, R = 150 + r() * 90;
    const blobs = [];
    for (let k = 0; k < 70; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R;
      blobs.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.7, s: 26 + r() * 34, g: 0.75 + r() * 0.5, ph: r() * 6 });
    }
    const flowers = [];
    for (let k = 0; k < 26; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R * 0.95;
      flowers.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.7 - 10, s: 12 + r() * 12, c: [[255, 182, 210], [255, 255, 255], [255, 214, 90], [255, 140, 180]][Math.floor(r() * 4)], ph: r() * 6 });
    }
    out.push({ cx, cy, blobs, flowers, ph: r() * 6 });
  }
  return out;
})();

export const S8Sky = () => {
  const t = useT();
  const g = t + OFF;
  const scope = useTimeline((tl) => {
    blurIn(tl, '#s8-a', L(42.68), 0.3);
    blurIn(tl, '#s8-b .sm', L(43.57), 0.28);
    blurIn(tl, '#s8-b .bg', L(43.95), 0.3, { scale: 1, startAt: { scale: 1.15 } });
    blurIn(tl, '#s8-b2', L(44.9), 0.28);
    blurOut(tl, ['#s8-a', '#s8-b', '#s8-b2'], L(46.05), 0.22);
    blurIn(tl, '#s8-c', L(46.3), 0.3);
    blurIn(tl, '#s8-d .bg', L(47.55), 0.3);
    blurIn(tl, '#s8-d .sm', L(47.95), 0.28);
    blurOut(tl, ['#s8-c', '#s8-d'], L(48.9), 0.25);
    tl.fromTo('#s8-logo', { opacity: 0, scale: 0.6, y: 40, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'expo.out', immediateRender: false }, L(49.85));
    blurIn(tl, '#s8-name', L(50.05), 0.35);
    tl.fromTo('#s8-save', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: 'expo.out', immediateRender: false }, L(51.4));
  });

  const draw = (p, tt) => {
    p.clear(); p.noStroke();
    const gg = tt + OFF;
    const rise = Math.min(1, Math.max(0, (gg - 42.6) / 0.9));
    const lift = (1 - (1 - rise) ** 3) * 0;
    BUSH.forEach((b) => {
      b.blobs.forEach((o) => { const sw = Math.sin(gg * 1.3 + o.ph + b.ph) * 6 * ((b.cy - o.y + 200) / 300); p.fill(60 * o.g, 140 * o.g, 70 * o.g); p.circle(o.x + sw, o.y - lift, o.s); });
      b.flowers.forEach((f) => { const sw = Math.sin(gg * 1.3 + f.ph + b.ph) * 7; const pulse = 1 + Math.sin(gg * 2 + f.ph) * 0.06; p.fill(...f.c); for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + f.ph; p.circle(f.x + sw + Math.cos(a) * f.s * 0.45, f.y + Math.sin(a) * f.s * 0.45, f.s * 0.7 * pulse); } p.fill(255, 205, 70); p.circle(f.x + sw, f.y, f.s * 0.35); });
    });
  };

  const sh = { textShadow: '0 4px 34px rgba(10,40,110,0.35)' };
  return (
    <AbsoluteFill ref={scope} style={{ overflow: 'hidden', direction: 'rtl', fontFamily: 'Peyda' }}>
      <Shader frag={SKY} scale={0.5} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - Math.min(1, t / 1.2)) * 120}px)` }}><P5Canvas draw={draw} /></div>

      <div id="s8-a" style={{ position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontSize: 64, color: '#fff', opacity: 0, ...sh }}>هر بهار،</div>
      <div id="s8-b" style={{ position: 'absolute', left: 0, right: 0, top: 715, textAlign: 'center', whiteSpace: 'nowrap', ...sh }}>
        <span className="sm" style={{ display: 'inline-block', fontSize: 60, color: '#fff', marginLeft: 22, opacity: 0 }}>استخرای</span>
        <span className="bg" style={{ display: 'inline-block', fontSize: 124, color: '#1239d6', opacity: 0, textShadow: '0 4px 30px rgba(255,255,255,0.55)' }}>{`ترک${ZW}خورده`}</span>
      </div>
      <div id="s8-b2" style={{ position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontSize: 56, color: '#fff', opacity: 0, ...sh }}>میان پیشمون...</div>

      <div id="s8-c" style={{ position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontSize: 92, color: '#fff', opacity: 0, ...sh }}>فقط یه زمستون</div>
      <div id="s8-d" style={{ position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', whiteSpace: 'nowrap', ...sh }}>
        <span className="bg" style={{ display: 'inline-block', fontSize: 132, color: '#1239d6', marginLeft: 22, opacity: 0, textShadow: '0 4px 30px rgba(255,255,255,0.55)' }}>خالی</span>
        <span className="sm" style={{ display: 'inline-block', fontSize: 64, color: '#fff', opacity: 0 }}>مونده بودن.</span>
      </div>

      <div id="s8-logo" style={{ position: 'absolute', left: 540 - 135, top: 560, width: 270, height: 270, borderRadius: 64, overflow: 'hidden', boxShadow: '0 30px 80px rgba(10,40,110,0.4)', opacity: 0 }}>
        <Img src={staticFile('logo.png')} style={{ width: 270, height: 270 }} />
      </div>
      <div id="s8-name" style={{ position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', fontSize: 104, color: '#fff', opacity: 0, ...sh }}>استخر صفار</div>
      <div id="s8-save" style={{ position: 'absolute', left: 0, right: 0, top: 1040, display: 'flex', justifyContent: 'center', opacity: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 34px', borderRadius: 50, background: 'rgba(255,255,255,0.92)', color: '#0c1830', fontSize: 40, boxShadow: '0 12px 40px rgba(10,40,110,0.25)' }}>
          <svg width="30" height="38"><path d="M3 3 H27 V35 L15 26 L3 35 Z" fill="#1239d6" /></svg>
          <span>{`سیوش کن برای زمستونِ بعد`}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
