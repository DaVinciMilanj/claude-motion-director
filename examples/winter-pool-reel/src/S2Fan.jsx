// 2.55–8.1  "و خیلیا اولین کاری که می‌کنن... آب استخر رو کامل خالی می‌کنن."
// Glowing emitter + sine wave, curves fan out to "worry" items (like the reference's inbox/tabs), camera push-ins.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, useT, ZW } from './lib.jsx';

export const EMIT = [170, 720];
export const DOTS_END = [[420, 860], [640, 790], [560, 1010], [720, 1080], [380, 1090]];
const ITEMS = [
  { x: 880, y: 450, icon: 'mail', t: '۱۲ پیام جدید', s: 'آب استخرو خالی کنیم؟' },
  { x: 905, y: 640, icon: 'globe', t: `سرچ: زمستون_استخر`, s: '۴۸ نتیجه' },
  { x: 870, y: 830, icon: 'cal', t: 'یخبندان، پنجشنبه', s: 'سه روز دیگه' },
  { x: 905, y: 1015, icon: 'wrench', t: 'تعمیرکار', s: 'فردا صبح' },
  { x: 880, y: 1205, icon: 'drop', t: `تخلیه${ZW}ی کامل استخر`, s: '۱۰۰٪' },
];
const curve = (x1, y1, x2, y2, bend) => `M${x1} ${y1} C ${x1 + 260} ${y1 + bend}, ${x2 - 360} ${y2 - bend * 0.4}, ${x2} ${y2}`;
const DECOR = [[1140, 300, -80], [1140, 560, 120], [1140, 760, -160], [1140, 980, 200], [1140, 1320, -120], [1140, 1520, 260], [1140, 1700, 100]];

const Icon = ({ k }) => {
  const s = { fill: 'none', stroke: '#e8edf5', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (k === 'mail') return <g {...s}><rect x="-26" y="-18" width="52" height="36" rx="4" /><path d="M-26 -16 L0 4 L26 -16" /></g>;
  if (k === 'globe') return <g {...s}><circle r="22" /><ellipse rx="10" ry="22" /><path d="M-22 0 H22 M-18 -11 H18 M-18 11 H18" /></g>;
  if (k === 'cal') return <g {...s}><rect x="-24" y="-20" width="48" height="42" rx="5" /><path d="M-24 -8 H24 M-12 -26 V-14 M12 -26 V-14" /><circle cx="-8" cy="6" r="2.5" fill="#e8edf5" /><circle cx="8" cy="6" r="2.5" fill="#e8edf5" /></g>;
  if (k === 'wrench') return <g {...s}><path d="M14 -22 a12 12 0 1 0 8 20 L-14 26 a6 6 0 0 1 -10 -10 L10 -12 a12 12 0 0 0 4 -10 Z" /></g>;
  return <g {...s}><path id="s2-dropOutline" d="M0 -26 C 10 -12, 20 -2, 20 8 A 20 20 0 0 1 -20 8 C -20 -2, -10 -12, 0 -26 Z" /><clipPath id="s2-dropClip"><path d="M0 -26 C 10 -12, 20 -2, 20 8 A 20 20 0 0 1 -20 8 C -20 -2, -10 -12, 0 -26 Z" /></clipPath><rect id="s2-dropFill" x="-22" y="-28" width="44" height="58" fill="#3b8bff" stroke="none" clipPath="url(#s2-dropClip)" opacity="0" /></g>;
};

export const S2Fan = () => {
  const t = useT();
  const scope = useTimeline((tl) => {
    tl.fromTo('#s2-emit', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'expo.out', immediateRender: false }, 0.05);
    tl.fromTo('#s2-wave', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 0.05);
    tl.fromTo('.s2-dec', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.07, ease: 'power2.inOut', immediateRender: false }, 0.35);
    ITEMS.forEach((it, i) => {
      tl.fromTo(`#s2-c${i}`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', immediateRender: false }, 0.45 + i * 0.16);
      tl.fromTo(`#s2-i${i}`, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, 1.05 + i * 0.22);
      tl.fromTo(`#s2-l${i}`, { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.3, immediateRender: false }, 1.12 + i * 0.22);
    });
    // camera: slow push, then dive to the chosen item on "آب استخر رو کامل خالی می‌کنن" (5.60 → local 3.05)
    tl.fromTo('#s2-cam', { scale: 1, x: 0, y: 0 }, { scale: 1.16, x: -60, y: -40, duration: 2.4, ease: 'power1.inOut', immediateRender: false }, 0.5);
    tl.to('#s2-cam', { scale: 1.75, x: -130, y: -490, duration: 0.85, ease: 'power3.inOut' }, 3.0);
    tl.to(['.s2-c', '.s2-dec'], { opacity: 0.22, duration: 0.4 }, 3.05);
    tl.to(['#s2-i0', '#s2-i1', '#s2-i2', '#s2-i3', '#s2-l0', '#s2-l1', '#s2-l2', '#s2-l3'], { opacity: 0.25, duration: 0.4 }, 3.05);
    tl.to('#s2-c4', { opacity: 1, stroke: '#5aa8ff', strokeWidth: 5, duration: 0.4 }, 3.05);
    tl.to('#s2-dropFill', { opacity: 1, duration: 0.2 }, 3.2);
    tl.fromTo('#s2-dropFill', { y: 0 }, { y: 54, duration: 1.2, ease: 'power2.inOut', immediateRender: false }, 3.5);
    tl.fromTo('#s2-chk', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2.2)', immediateRender: false }, 4.45);
    // pull back, retract the lines into dots
    tl.to('#s2-cam', { scale: 1, x: 0, y: 0, duration: 0.7, ease: 'power3.inOut' }, 4.95);
    tl.to(['.s2-c', '.s2-dec'], { strokeDashoffset: 1, duration: 0.55, ease: 'power2.in', stagger: 0.02 }, 5.0);
    tl.to(['.s2-item', '.s2-lab', '#s2-chk'], { opacity: 0, filter: 'blur(8px)', duration: 0.3 }, 5.05);
    tl.to(['#s2-emit', '#s2-wave'], { opacity: 0, duration: 0.35 }, 5.2);
    ITEMS.forEach((it, i) => {
      tl.fromTo(`#s2-d${i}`, { opacity: 0, attr: { cx: it.x, cy: it.y + 40 } }, { opacity: 1, duration: 0.15, immediateRender: false }, 5.15);
      tl.to(`#s2-d${i}`, { attr: { cx: DOTS_END[i][0], cy: DOTS_END[i][1] }, duration: 0.45, ease: 'power3.inOut' }, 5.1 + i * 0.03);
    });
  });

  // travelling sine wave into the emitter (left edge → dot)
  let d = `M-20 ${EMIT[1]}`;
  for (let x = -20; x <= EMIT[0]; x += 4) {
    const env = Math.sin(Math.PI * (x + 20) / (EMIT[0] + 20));
    d += ` L${x} ${(EMIT[1] + Math.sin(x * 0.075 - t * 9) * 28 * env * env).toFixed(1)}`;
  }

  return (
    <AbsoluteFill ref={scope} style={{ background: '#030406', overflow: 'hidden' }}>
      <div id="s2-cam" style={{ position: 'absolute', inset: 0, transformOrigin: '540px 960px' }}>
        <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <defs>
            <radialGradient id="s2-g"><stop offset="0" stopColor="#d9ecff" /><stop offset=".25" stopColor="#2f7bff" /><stop offset="1" stopColor="#1a4bff" stopOpacity="0" /></radialGradient>
            <filter id="s2-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <path id="s2-wave" d={d} fill="none" stroke="#cfd6e0" strokeWidth="2.4" filter="url(#s2-glow)" />
          {DECOR.map(([x, y, b], i) => <path key={i} className="s2-dec" d={curve(EMIT[0], EMIT[1], x, y, b)} fill="none" stroke="#c9d0da" strokeWidth="2" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" opacity="0.75" />)}
          {ITEMS.map((it, i) => <path key={i} id={`s2-c${i}`} className="s2-c" d={curve(EMIT[0], EMIT[1], it.x, it.y + 40, (i - 2) * 140)} fill="none" stroke="#eef2f7" strokeWidth="2.6" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" filter="url(#s2-glow)" />)}
          {ITEMS.map((it, i) => <g key={i} id={`s2-i${i}`} className="s2-item" transform={`translate(${it.x} ${it.y})`} opacity="0"><Icon k={it.icon} /><circle cy="40" r="5" fill="#fff" /></g>)}
          <g id="s2-chk" transform={`translate(${ITEMS[4].x + 30} ${ITEMS[4].y - 34})`} opacity="0"><circle r="20" fill="#22c37a" /><path d="M-9 0 L-3 7 L10 -7" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          {ITEMS.map((it, i) => <circle key={i} id={`s2-d${i}`} r="9" fill="#fff" opacity="0" />)}
          <circle id="s2-emit" cx={EMIT[0]} cy={EMIT[1]} r="70" fill="url(#s2-g)" />
        </svg>
        {ITEMS.map((it, i) => (
          <div key={i} id={`s2-l${i}`} className="s2-lab" style={{ position: 'absolute', right: 1080 - it.x + 48, top: it.y - 34, textAlign: 'right', direction: 'rtl', fontFamily: 'Peyda', whiteSpace: 'nowrap', opacity: 0 }}>
            <div style={{ fontSize: 38, color: '#f1f4f8', lineHeight: 1.1 }}>{it.t}</div>
            <div style={{ fontSize: 26, color: '#7d8796', marginTop: 4 }}>{it.s}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
