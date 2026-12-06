// 19.3–20.75  "کار درست؟" — the reference's "connected." moment: smoke, spinning dashed ring,
// black disc with a glowing blue ring that expands open into a white world.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, useT, Shader } from './lib.jsx';
import { SMOKE } from './shaders.js';

export const S4Ring = () => {
  const t = useT();
  const open = Math.min(1, Math.max(0, (t - 0.82) / 0.4));
  const scope = useTimeline((tl) => {
    tl.fromTo('#s4-black', { opacity: 1 }, { opacity: 0, duration: 0.18, immediateRender: false }, 0.02);
    tl.fromTo('#s4-dash', { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.2, ease: 'expo.out', immediateRender: false }, 0.05);
    tl.to('#s4-dash', { opacity: 0, scale: 1.25, duration: 0.15 }, 0.22);
    tl.fromTo('#s4-disc', { scale: 0.55, opacity: 0, transformOrigin: '540px 960px' }, { scale: 1, opacity: 1, duration: 0.4, ease: 'expo.out', immediateRender: false }, 0.2);
    tl.fromTo('#s4-txt', { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.22, immediateRender: false }, 0.26);
    tl.to('#s4-disc', { scale: 7.5, duration: 0.5, ease: 'power2.in' }, 0.82);
    tl.to('#s4-hole', { attr: { fill: '#f7f9fc' }, duration: 0.3 }, 0.84);
    tl.to('#s4-txt', { color: '#1b2533', duration: 0.25 }, 0.86);
    tl.fromTo('#s4-grid', { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, 1.05);
  });
  return (
    <AbsoluteFill ref={scope} style={{ overflow: 'hidden' }}>
      <Shader frag={SMOKE} uniforms={{ u_open: open }} scale={0.4} />
      <div id="s4-grid" style={{ position: 'absolute', inset: 0, opacity: 0, backgroundImage: 'linear-gradient(rgba(30,60,110,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(30,60,110,0.06) 2px, transparent 2px)', backgroundSize: '135px 135px', backgroundPosition: '540px 960px' }} />
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <linearGradient id="s4-rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd3ff" /><stop offset=".45" stopColor="#1f5bff" /><stop offset="1" stopColor="#0a2fd8" /></linearGradient>
          <filter id="s4-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <g id="s4-dash" opacity="0"><g transform={`rotate(${t * 260} 540 960)`}>
          <circle cx="540" cy="960" r="170" fill="#06070a" opacity="0.85" />
          <circle cx="540" cy="960" r="170" fill="none" stroke="#fff" strokeWidth="22" strokeLinecap="round" strokeDasharray="95 38" />
        </g></g>
        <g id="s4-disc" opacity="0">
          <circle cx="540" cy="960" r="262" fill="none" stroke="url(#s4-rg)" strokeWidth="58" filter="url(#s4-gl)" transform={`rotate(${t * 90} 540 960)`} />
          <circle id="s4-hole" cx="540" cy="960" r="233" fill="#05060a" />
        </g>
      </svg>
      <div id="s4-txt" style={{ position: 'absolute', left: 0, right: 0, top: 930, textAlign: 'center', fontFamily: 'Peyda', fontSize: 46, color: '#ffffff', opacity: 0, direction: 'rtl' }}>کار درست؟</div>
      <div id="s4-black" style={{ position: 'absolute', inset: 0, background: '#030406' }} />
    </AbsoluteFill>
  );
};
