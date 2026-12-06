// 20.67–30.5  "آب رو فقط تا زیر اسکیمر... لوله‌ها، پمپ و فیلتر... شناور ضد یخ"
// The reference's prompt box on a landscape (pixel dissolve), zoom to send, posters fan out in a spiral,
// then one focus card whips through three faces. cannon-es floats in the last face.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, useT, Shader, ZW, clamp, smooth, easeOut, lerp } from './lib.jsx';
import { LAKE } from './shaders.js';
import { floatPose, floatStarts, FLOAT_W, FLOAT_H, WATER_Y } from './physics.js';

const OFF = 620 / 30; // global time of local 0
const PROMPT = `زمستون${ZW}خوابی اصولی استخر`;
const BTN = [205, 850];
const CARDS = [
  ['زیر اسکیمر', '#1f5bff', '#fff'], ['تخلیه', '#e5322d', '#fff'], ['یخ نزنه', '#ffd23f', '#111'], ['شناور ضد یخ', '#0b0d12', '#fff'],
  ['پمپ', '#ff7a1a', '#fff'], ['فیلتر', '#ffffff', '#111'], ['−۵°C', '#0d2a6b', '#7fd3ff'], ['شوک کُلُر', '#ff6fb1', '#fff'],
  ['ضد جلبک', '#19b36b', '#fff'], ['پوشش', '#7a3cff', '#fff'], ['بدون ترک', '#f2efe8', '#e5322d'], ['زمستون', '#7fd3ff', '#0b0d12'],
  ['بهار', '#c8f26b', '#0b0d12'], ['۰ خسارت', '#111111', '#ffd23f'],
];
const ROWS = [
  { k: 'pipe', name: `لوله${ZW}ها`, at: 2.93 },
  { k: 'pump', name: 'پمپ', at: 3.83 },
  { k: 'filter', name: 'فیلتر', at: 4.38 },
];

const RowIcon = ({ k }) => {
  const s = { fill: 'none', stroke: '#fff', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (k === 'pipe') return <g {...s}><path d="M-34 -14 H10 a14 14 0 0 1 14 14 V34" /><path d="M-34 14 H6 a-2 -2 0 0 1 -10 0" opacity="0" /><path d="M-34 -24 V-4 M-34 4 V24" /></g>;
  if (k === 'pump') return <g {...s}><circle r="28" /><path d="M0 0 L0 -20 M0 0 L17 10 M0 0 L-17 10" /><circle r="5" fill="#fff" /></g>;
  return <g {...s}><rect x="-22" y="-32" width="44" height="64" rx="12" /><path d="M-22 -12 H22 M-22 8 H22" /></g>;
};

export const S5Prompt = () => {
  const t = useT();
  const g = t + OFF;

  const scope = useTimeline((tl) => {
    tl.fromTo('#s5-grid', { opacity: 1 }, { opacity: 0, duration: 0.35, immediateRender: false }, 0.05);
    tl.fromTo('#s5-q', { opacity: 0, filter: 'blur(14px)', y: 20 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.3, ease: 'power2.out', immediateRender: false }, 0.12);
    tl.fromTo('#s5-pill', { opacity: 0, scale: 0.92, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.3, ease: 'expo.out', immediateRender: false }, 0.18);
    tl.to('#s5-q', { opacity: 0, filter: 'blur(10px)', duration: 0.2 }, 0.75);
    tl.fromTo('#s5-btn', { scale: 1, transformOrigin: '50% 50%' }, { scale: 0.82, duration: 0.07, ease: 'power2.in', yoyo: true, repeat: 1, immediateRender: false }, 0.93);
    tl.fromTo('#s5-pulse', { opacity: 0, scale: 0.2 }, { opacity: 0.9, scale: 1, duration: 0.2, ease: 'expo.out', immediateRender: false }, 0.96);
    tl.to('#s5-pulse', { opacity: 0, scale: 2.2, duration: 0.5 }, 1.16);
    tl.fromTo('#s5-dim', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 1.35);
    // focus card
    tl.fromTo('#s5-card', { opacity: 0, scale: 0.55, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: 'expo.out', immediateRender: false }, 1.42);
    tl.fromTo('#s5-fA .ti', { opacity: 0, x: 60, filter: 'blur(10px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.3, stagger: 0.08, immediateRender: false }, 1.55);
    // whip A → B
    tl.to('#s5-fA', { x: -900, filter: 'blur(24px)', duration: 0.18, ease: 'power3.in' }, 2.84);
    tl.fromTo('#s5-fB', { x: 900, filter: 'blur(24px)' }, { x: 0, filter: 'blur(0px)', duration: 0.22, ease: 'power3.out', immediateRender: false }, 2.92);
    tl.fromTo('#s5-cardbg', { backgroundColor: '#1f5bff' }, { backgroundColor: '#e5322d', duration: 0.15, immediateRender: false }, 2.9);
    ROWS.forEach((r, i) => {
      tl.fromTo(`#s5-r${i}`, { opacity: 0, x: 80, filter: 'blur(10px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.3, ease: 'power2.out', immediateRender: false }, r.at);
      tl.fromTo(`#s5-bar${i}`, { scaleX: 1, transformOrigin: '0% 50%' }, { scaleX: 0, duration: 0.6, ease: 'power2.inOut', immediateRender: false }, 5.03 + i * 0.15);
      tl.fromTo(`#s5-ok${i}`, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.4)', immediateRender: false }, 5.78 + i * 0.1);
    });
    // whip B → C
    tl.to('#s5-fB', { x: -900, filter: 'blur(24px)', duration: 0.18, ease: 'power3.in' }, 6.58);
    tl.fromTo('#s5-fC', { x: 900, filter: 'blur(24px)' }, { x: 0, filter: 'blur(0px)', duration: 0.22, ease: 'power3.out', immediateRender: false }, 6.66);
    tl.to('#s5-cardbg', { backgroundColor: '#0b0d12', duration: 0.15 }, 6.64);
    tl.fromTo('#s5-ice', { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power1.inOut', immediateRender: false }, 29.2 - OFF);
    tl.fromTo('#s5-icetxt', { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.3, immediateRender: false }, 29.3 - OFF);
    // whiteout "اصولی." then blue rectangle
    tl.fromTo('#s5-white', { opacity: 0 }, { opacity: 1, duration: 0.12, immediateRender: false }, 9.28);
    tl.fromTo('#s5-word', { opacity: 0, scale: 1.25, filter: 'blur(16px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.22, ease: 'expo.out', immediateRender: false }, 9.3);
    tl.fromTo('#s5-blue', { width: 220, height: 130, borderRadius: 34, opacity: 0 }, { opacity: 1, duration: 0.05, immediateRender: false }, 9.52);
    tl.to('#s5-blue', { width: 1080, height: 1920, borderRadius: 0, duration: 0.24, ease: 'expo.in' }, 9.55);
  });

  // camera zoom into the send button
  const zk = smooth((t - 0.72) / 0.24);
  const zs = 1 + 1.1 * zk;
  const fx = lerp(540, BTN[0], zk), fy = lerp(960, BTN[1], zk);
  const camT = `translate(540px, 960px) scale(${zs}) translate(${-fx}px, ${-fy}px)`;

  const chars = Array.from(PROMPT);
  const n = Math.round(clamp((t - 0.3) / 0.42) * chars.length);
  const caret = t > 0.2 && t < 0.95 && Math.floor(t * 4) % 2 === 0;

  // water level for face A
  const lvl = lerp(352, 478, smooth((g - 22.25) / 1.0));
  let wave = `M90 ${lvl}`;
  for (let x = 90; x <= 730; x += 10) wave += ` L${x} ${(lvl + Math.sin(x * 0.03 + t * 5) * 5).toFixed(1)}`;
  wave += ' L730 800 L90 800 Z';

  const poses = floatPose(g);

  return (
    <AbsoluteFill ref={scope} style={{ background: '#fbfcfe', overflow: 'hidden', direction: 'rtl' }}>
      <Shader frag={LAKE} uniforms={{ u_dissolve: smooth((t - 0.05) / 0.5), u_zoom: zs }} scale={0.5} />
      <div id="s5-grid" style={{ position: 'absolute', inset: 0, backgroundColor: '#f7f9fc', backgroundImage: 'linear-gradient(rgba(30,60,110,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(30,60,110,0.06) 2px, transparent 2px)', backgroundSize: '135px 135px', backgroundPosition: '540px 960px' }} />
      <div id="s5-q" style={{ position: 'absolute', left: 0, right: 0, top: 610, textAlign: 'center', fontFamily: 'Peyda', fontSize: 58, color: '#0c1830', opacity: 0, textShadow: '0 2px 30px rgba(255,255,255,0.8)' }}>استخرت رو چطور زمستونی کنی؟</div>

      <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: camT }}>
        <div id="s5-pill" style={{ position: 'absolute', left: 110, top: 800, width: 860, height: 100, borderRadius: 50, background: 'rgba(255,255,255,0.96)', boxShadow: '0 20px 60px rgba(20,50,90,0.22)', opacity: 0 }}>
          <div style={{ position: 'absolute', right: 34, top: 22, fontSize: 48, color: '#7d8796', fontFamily: 'Consolas' }}>+</div>
          <div style={{ position: 'absolute', right: 90, top: 24, fontFamily: 'Peyda', fontSize: 38, color: '#0c1830', whiteSpace: 'nowrap' }}>
            {n === 0 ? <span style={{ color: '#9aa3b0' }}>چی بپرسیم؟</span> : chars.slice(0, n).join('')}
            <span style={{ display: 'inline-block', width: 3, height: 40, background: '#1f5bff', marginRight: 4, verticalAlign: '-6px', opacity: caret ? 1 : 0 }} />
          </div>
          <svg width="40" height="40" style={{ position: 'absolute', left: 110, top: 30 }}><g fill="none" stroke="#7d8796" strokeWidth="3" strokeLinecap="round"><rect x="13" y="3" width="14" height="22" rx="7" /><path d="M7 19 a13 13 0 0 0 26 0 M20 32 V38" /></g></svg>
          <div id="s5-btn" style={{ position: 'absolute', left: 20, top: 10, width: 80, height: 80, borderRadius: 40, background: '#1f5bff', boxShadow: '0 6px 24px rgba(31,91,255,0.5)' }}>
            <svg width="80" height="80"><path d="M40 56 V26 M28 37 L40 25 L52 37" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>

      <div id="s5-pulse" style={{ position: 'absolute', left: 540 - 300, top: 960 - 300, width: 600, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(90,150,255,0.85) 0%, rgba(31,91,255,0.35) 40%, rgba(31,91,255,0) 70%)', opacity: 0 }} />

      {/* poster cards spiralling out of the send button */}
      {CARDS.map(([txt, bg, fg], i) => {
        const s0 = 0.98 + i * 0.022;
        const p = easeOut((t - s0) / 0.45);
        if (t < s0 || t > 1.75) return null;
        const ex = smooth((t - 1.4) / 0.28);
        const ang = (i / CARDS.length) * Math.PI * 2 + (t - 1) * 1.1 - (1 - p) * 1.6;
        const rad = 40 + 430 * p + 520 * ex;
        const x = 540 + Math.cos(ang) * rad, y = 960 + Math.sin(ang) * rad * 1.25;
        const rot = (ang * 180) / Math.PI + 90;
        return (
          <div key={i} style={{ position: 'absolute', left: x - 180, top: y - 115, width: 360, height: 230, borderRadius: 28, background: bg, color: fg, transform: `rotate(${rot}deg) scale(${0.3 + 0.7 * p})`, opacity: clamp(p * 3) * (1 - ex), overflow: 'hidden', boxShadow: '0 18px 50px rgba(10,30,80,0.28)', fontFamily: 'Peyda' }}>
            <div style={{ position: 'absolute', left: -60, top: -70, width: 220, height: 220, borderRadius: 110, border: `14px solid ${fg}`, opacity: 0.14 }} />
            {i % 3 === 1 ? <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(135deg, ${fg}22 0 10px, transparent 10px 26px)` }} /> : null}
            <div style={{ position: 'absolute', right: 26, bottom: 30, fontSize: txt.length > 7 ? 56 : 72, lineHeight: 1, whiteSpace: 'nowrap' }}>{txt}</div>
            <div style={{ position: 'absolute', right: 28, top: 22, fontSize: 24, opacity: 0.7 }}>{String(i + 1).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])}</div>
          </div>
        );
      })}

      <div id="s5-dim" style={{ position: 'absolute', inset: 0, background: 'rgba(8,20,40,0.28)', opacity: 0 }} />

      {/* focus card */}
      <div id="s5-card" style={{ position: 'absolute', left: 130, top: 470, width: 820, height: 900, opacity: 0 }}>
        <div id="s5-cardbg" style={{ position: 'absolute', inset: 0, borderRadius: 52, overflow: 'hidden', background: '#1f5bff', boxShadow: '0 40px 120px rgba(5,20,60,0.45)' }}>
          {/* Face A — water down to below the skimmer */}
          <div id="s5-fA" style={{ position: 'absolute', inset: 0 }}>
            <div className="ti" style={{ opacity: 0, position: 'absolute', right: 64, top: 70, fontFamily: 'Peyda', fontSize: 44, color: 'rgba(255,255,255,0.75)' }}>آب، فقط تا</div>
            <div className="ti" style={{ opacity: 0, position: 'absolute', right: 60, top: 128, fontFamily: 'Peyda', fontSize: 104, color: '#fff', lineHeight: 1.1 }}>زیر اسکیمر</div>
            <svg width="820" height="900" style={{ position: 'absolute', inset: 0 }}>
              <path d={wave} fill="rgba(255,255,255,0.26)" />
              <path d={wave.split(' L730 800')[0]} fill="none" stroke="#fff" strokeWidth="4" />
              <path d="M90 330 V800 H730 V330" fill="none" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
              <rect x="664" y="380" width="66" height="56" rx="6" fill="#0b2fae" stroke="#fff" strokeWidth="5" />
              <line x1="90" y1="462" x2="730" y2="462" stroke="#ffd23f" strokeWidth="4" strokeDasharray="16 12" opacity={smooth((g - 22.0) / 0.3)} />
              <g opacity={smooth((g - 22.3) / 0.3) * (1 - smooth((g - 23.2) / 0.2))}><path d="M160 380 V450 M140 430 L160 452 L180 430" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></g>
            </svg>
            <div style={{ position: 'absolute', left: 430, top: 386, fontFamily: 'Peyda', fontSize: 34, color: '#fff', width: 220, textAlign: 'right', direction: 'ltr' }}>اسکیمر →</div>
            <div style={{ position: 'absolute', left: 110, top: 478, fontFamily: 'Peyda', fontSize: 30, color: '#ffd23f', opacity: smooth((g - 22.0) / 0.3) }}>حدِ آب</div>
          </div>

          {/* Face B — drain pipes, pump, filter */}
          <div id="s5-fB" style={{ position: 'absolute', inset: 0, transform: 'translateX(900px)' }}>
            <div style={{ position: 'absolute', right: 60, top: 80, fontFamily: 'Peyda', fontSize: 104, color: '#fff', lineHeight: 1.1 }}>{`تخلیه${ZW}ی کامل`}</div>
            {ROWS.map((r, i) => (
              <div key={i} id={`s5-r${i}`} style={{ position: 'absolute', left: 60, right: 60, top: 300 + i * 180, height: 140, borderRadius: 32, background: 'rgba(255,255,255,0.12)', opacity: 0 }}>
                <svg width="80" height="80" style={{ position: 'absolute', right: 30, top: 30 }}><g transform="translate(40 40)"><RowIcon k={r.k} /></g></svg>
                <div style={{ position: 'absolute', right: 130, top: 34, fontFamily: 'Peyda', fontSize: 58, color: '#fff' }}>{r.name}</div>
                <div style={{ position: 'absolute', left: 120, top: 58, width: 260, height: 24, borderRadius: 12, background: 'rgba(0,0,0,0.25)', overflow: 'hidden' }}>
                  <div id={`s5-bar${i}`} style={{ width: '100%', height: '100%', background: '#9fd2ff' }} />
                </div>
                <svg id={`s5-ok${i}`} width="70" height="70" style={{ position: 'absolute', left: 32, top: 35, opacity: 0 }}><circle cx="35" cy="35" r="32" fill="#22c37a" /><path d="M20 36 L31 47 L51 25" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            ))}
          </div>

          {/* Face C — anti-freeze floats (cannon-es buoyancy) */}
          <div id="s5-fC" style={{ position: 'absolute', inset: 0, transform: 'translateX(900px)' }}>
            <div style={{ position: 'absolute', right: 60, top: 80, fontFamily: 'Peyda', fontSize: 104, color: '#fff', lineHeight: 1.1 }}>شناور ضد یخ</div>
            <svg width="820" height="900" style={{ position: 'absolute', inset: 0 }}>
              <defs><linearGradient id="s5-wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7bff" stopOpacity="0.85" /><stop offset="1" stopColor="#0a1f66" /></linearGradient></defs>
              {floatStarts.map((s, i) => {
                const rel = s.t - 0.45;
                if (g < rel) return null;
                const p = poses[i];
                return (
                  <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(2)})`} opacity={smooth((g - rel) / 0.12)}>
                    <rect x={-FLOAT_W / 2} y={-FLOAT_H / 2} width={FLOAT_W} height={FLOAT_H} rx="22" fill="#f4f6fa" />
                    <rect x={-FLOAT_W / 2} y={-FLOAT_H / 2 + 34} width={FLOAT_W} height="16" fill="#ff7a1a" />
                    <rect x={-FLOAT_W / 2} y={-FLOAT_H / 2 + 62} width={FLOAT_W} height="16" fill="#ff7a1a" />
                    <rect x="-8" y={-FLOAT_H / 2 - 16} width="16" height="20" rx="4" fill="#cfd6e0" />
                  </g>
                );
              })}
              <rect x="0" y={WATER_Y} width="820" height={900 - WATER_Y} fill="url(#s5-wg)" opacity="0.82" />
              <path d={(() => { let d = `M0 ${WATER_Y}`; for (let x = 0; x <= 820; x += 10) d += ` L${x} ${(WATER_Y + Math.sin(x * 0.025 + t * 4) * 4).toFixed(1)}`; return d; })()} fill="none" stroke="#9fd2ff" strokeWidth="4" />
              {floatStarts.map((s, i) => {
                const k = (g - (s.t + 0.13)) / 1.1;
                if (k < 0 || k > 1) return null;
                return <ellipse key={i} cx={s.x} cy={WATER_Y} rx={20 + 150 * easeOut(k)} ry={6 + 18 * easeOut(k)} fill="none" stroke="#cfe6ff" strokeWidth={4 * (1 - k)} opacity={1 - k} />;
              })}
              <g id="s5-ice" opacity="0">
                <rect x="0" y={WATER_Y - 6} width="820" height="58" fill="rgba(225,240,255,0.55)" />
                {[60, 140, 300, 470, 610, 720].map((x, i) => <path key={i} d={`M${x} ${WATER_Y - 4} l${18 + i * 3} 26 l-12 22`} fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.8" />)}
              </g>
            </svg>
            <div id="s5-icetxt" style={{ position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', fontFamily: 'Peyda', fontSize: 44, color: '#ffffff', opacity: 0 }}>فشارِ یخ رو، اون می‌گیره</div>
          </div>
        </div>
      </div>

      <div id="s5-white" style={{ position: 'absolute', inset: 0, background: '#ffffff', opacity: 0 }} />
      <div id="s5-word" style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: 'Peyda', fontSize: 150, color: '#0c1830', opacity: 0 }}>اصولی.</div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div id="s5-blue" style={{ background: '#1f5bff', width: 220, height: 130, borderRadius: 34, opacity: 0 }} />
      </div>
    </AbsoluteFill>
  );
};
