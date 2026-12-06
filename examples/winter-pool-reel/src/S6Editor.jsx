// 30.43–35.67  "قبل از پوشوندنش هم، یه شوک کُلُر بزن... با ضد جلبک"
// The reference's code editor over a misty forest: an error floods the frame red ("cover before shock"),
// MorphSVG turns ✗ into ✓, anime.js drives the line highlights, p5 draws a voxel pool at the end.
import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill } from 'remotion';
import anime from 'animejs';
import { useTimeline, useT, Shader, P5Canvas, ZW, clamp, smooth, lerp } from './lib.jsx';
import { FOREST } from './shaders.js';

const OFF = 913 / 30;
const L = (g) => g - OFF; // global → local

const X_PATH = 'M-22 -14 L-14 -22 L0 -8 L14 -22 L22 -14 L8 0 L22 14 L14 22 L0 8 L-14 22 L-22 14 L-8 0 Z';
const V_PATH = 'M-24 0 L-16 -8 L-6 2 L16 -20 L24 -12 L-6 18 Z';

// [code, persian comment, appear(global), ok(global)]
const LINES = [
  ['def winterize(pool):', '', 0, null],
  ['    water.lower_to(skimmer)', 'زیر اسکیمر', 0, 30.9],
  ['    drain(pipes, pump, filter)', `تخلیه${ZW}ی کامل`, 0, 31.0],
  ['    add(antifreeze_floats)', 'شناور ضد یخ', 0, 31.1],
  ['    shock(chlorine)', 'شوک کُلُر', 32.35, 32.95],
  ['    add(algaecide)', 'ضد جلبک', 33.56, 33.95],
  ['    cover(pool)', 'پوشش', 0, 34.35],
  ['    return spring_ready(pool)', '', 0, null],
];
const LH = 58;

const typed = (s, g, at, dur = 0.4) => (at === 0 ? s : s.slice(0, Math.round(clamp((g - at) / dur) * s.length)));

export const S6Editor = () => {
  const t = useT();
  const g = t + OFF;

  const scope = useTimeline((tl) => {
    tl.fromTo('#s6-blue', { opacity: 1 }, { opacity: 0, duration: 0.3, ease: 'power1.in', immediateRender: false }, L(30.55));
    tl.fromTo('#s6-win', { scale: 0.86, y: 60, transformOrigin: '50% 50%' }, { scale: 1, y: 0, duration: 0.6, ease: 'expo.out', immediateRender: false }, L(30.5));
    // camera push on the error line
    tl.fromTo('#s6-cam', { scale: 1, y: 0, transformOrigin: '540px 960px' }, { scale: 1.12, y: -50, duration: 0.5, ease: 'power3.inOut', immediateRender: false }, L(31.25));
    tl.fromTo('#s6-err', { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.25, immediateRender: false }, L(31.45));
    tl.fromTo('#s6-mark', { morphSVG: X_PATH, fill: '#ff3b3b' }, { morphSVG: V_PATH, fill: '#22c37a', duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, L(32.3));
    tl.to('#s6-err', { opacity: 0, duration: 0.2 }, L(32.3));
    tl.to('#s6-cam', { scale: 1, y: 0, duration: 0.6, ease: 'power3.inOut' }, L(32.4));
    tl.fromTo('#s6-vox', { opacity: 0, scale: 0.6, transformOrigin: '780px 1330px' }, { opacity: 1, scale: 1, duration: 0.45, ease: 'expo.out', immediateRender: false }, L(34.4));
    tl.to('#s6-all', { scale: 0.86, opacity: 0, filter: 'blur(10px)', transformOrigin: '540px 960px', duration: 0.3, ease: 'power2.in' }, L(35.35));
  });

  // anime.js: line highlights + ✓ badges, seeked to the frame time
  const host = useRef(null), anim = useRef(null);
  useLayoutEffect(() => {
    const a = anime.timeline({ autoplay: false, easing: 'easeOutExpo' });
    a.add({ targets: host.current.querySelector('#s6-hl-err'), opacity: [0, 1], duration: 180 }, L(31.4) * 1000);
    a.add({ targets: host.current.querySelector('#s6-hl-err'), opacity: [1, 0], duration: 250, easing: 'linear' }, L(32.3) * 1000);
    LINES.forEach((ln, i) => {
      if (ln[3] == null) return;
      const at = L(ln[3]) * 1000;
      a.add({ targets: host.current.querySelector(`#s6-hl${i}`), opacity: [0, 1], scaleX: [0, 1], duration: 260 }, at);
      a.add({ targets: host.current.querySelector(`#s6-ok${i}`), opacity: [0, 1], scale: [0.2, 1], duration: 420, easing: 'easeOutBack' }, at + 60);
    });
    anim.current = a;
  }, []);
  useLayoutEffect(() => { anim.current && anim.current.seek(Math.max(0, t * 1000)); });

  const red = smooth((g - 31.4) / 0.18) * (1 - smooth((g - 32.3) / 0.35));
  const spin = Math.floor(g * 10) % 4;

  // row positions: line 4–5 insert pushes the rest down
  const ins4 = smooth((g - 32.3) / 0.25), ins5 = smooth((g - 33.5) / 0.25);
  const rowY = (i) => {
    if (i <= 3) return i * LH;
    if (i === 4) return 4 * LH;
    if (i === 5) return (4 + ins4) * LH;
    return (4 + ins4 + ins5 + (i - 6)) * LH;
  };
  const vis = (i) => (i === 4 ? ins4 : i === 5 ? ins5 : 1);
  const errRow = 6; // cover(pool) is the error before shock exists

  const voxDraw = (p, tt) => {
    p.clear();
    const gg = tt + OFF;
    if (gg < 34.3) return;
    const k = clamp((gg - 34.4) / 1.0);
    p.push();
    p.translate(780 - 540, 1330 - 960, 0);
    p.rotateX(-0.55); p.rotateY(0.7 + (gg - 34.4) * 0.9);
    p.noStroke();
    const c1 = [47, 123, 255], c2 = [138, 70, 255];
    const S = 34;
    for (let x = 0; x < 5; x++) for (let z = 0; z < 5; z++) for (let y = 0; y < 3; y++) {
      const edge = x === 0 || x === 4 || z === 0 || z === 4 || y === 0;
      const isWater = !edge && y > 0;
      if (!edge && !isWater) continue;
      p.push();
      p.translate((x - 2) * S, -(y - 1) * S, (z - 2) * S);
      const m = clamp(k + (x + z) * 0.05);
      if (isWater) p.fill(120, 200, 255, 170); else p.fill(lerp(c1[0], c2[0], m), lerp(c1[1], c2[1], m), lerp(c1[2], c2[2], m));
      p.box(S * 0.94);
      p.pop();
    }
    p.pop();
  };

  return (
    <AbsoluteFill ref={scope} style={{ overflow: 'hidden', background: '#dfe5e5' }}>
      <div id="s6-all" style={{ position: 'absolute', inset: 0 }}>
        <Shader frag={FOREST} uniforms={{ u_red: red, u_zoom: 1 + t * 0.03 }} scale={0.5} />
        <div id="s6-cam" style={{ position: 'absolute', inset: 0 }}>
          <div id="s6-win" ref={host} style={{ position: 'absolute', left: 70, top: 520, width: 940, height: 760, borderRadius: 26, background: 'rgba(16,19,26,0.94)', boxShadow: '0 50px 120px rgba(0,0,0,0.45)', overflow: 'hidden', direction: 'ltr' }}>
            <div style={{ height: 54, background: '#1c212b', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 20, fontFamily: 'Segoe UI, Arial', fontSize: 21, color: '#8a93a3' }}>
              <span style={{ display: 'flex', gap: 9 }}><i style={{ width: 14, height: 14, borderRadius: 7, background: '#ff5f57', display: 'block' }} /><i style={{ width: 14, height: 14, borderRadius: 7, background: '#febc2e', display: 'block' }} /><i style={{ width: 14, height: 14, borderRadius: 7, background: '#28c840', display: 'block' }} /></span>
              {['File', 'Edit', 'View', 'Go', 'Run', 'Terminal', 'Window', 'Help'].map((m) => <span key={m}>{m}</span>)}
            </div>
            <div style={{ height: 46, background: '#151920', display: 'flex', alignItems: 'flex-end', paddingLeft: 18 }}>
              <div style={{ background: 'rgba(16,19,26,1)', color: '#d6dbe4', fontFamily: 'Consolas', fontSize: 21, padding: '9px 20px', borderTop: '2px solid #2f7bff' }}>winter_pool.py</div>
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 130 }}>
              <div id="s6-hl-err" style={{ position: 'absolute', left: 0, right: 0, top: rowY(errRow) - 6, height: LH, background: 'rgba(255,40,40,0.35)', borderLeft: '6px solid #ff3b3b', opacity: 0 }} />
              {LINES.map((ln, i) => (
                <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: rowY(i) - 6, height: LH, opacity: vis(i) }}>
                  <div id={`s6-hl${i}`} style={{ position: 'absolute', inset: 0, background: 'rgba(34,195,122,0.2)', borderLeft: '6px solid #22c37a', transformOrigin: '0 50%', opacity: 0 }} />
                  <div style={{ position: 'absolute', left: 22, top: 10, width: 40, textAlign: 'right', fontFamily: 'Consolas', fontSize: 26, color: '#4b5363' }}>{i + 1}</div>
                  <div style={{ position: 'absolute', left: 90, top: 7, fontFamily: 'Consolas', fontSize: 30, color: '#d6dbe4', whiteSpace: 'pre' }}>
                    {(() => {
                      const s = typed(ln[0], g, ln[2]);
                      const m = s.match(/^(\s*)(def |return )?([\w.]+)?(.*)$/);
                      return <>{m[1]}<span style={{ color: '#c586c0' }}>{m[2] || ''}</span><span style={{ color: '#7fb7ff' }}>{m[3] || ''}</span><span style={{ color: '#e5c07b' }}>{m[4] || ''}</span></>;
                    })()}
                    {ln[1] && (ln[2] === 0 || g > ln[2] + 0.4) ? <span style={{ color: '#6a9955', fontFamily: 'Peyda', fontSize: 27, marginLeft: 24, unicodeBidi: 'isolate', direction: 'rtl' }}>{'# ' + ln[1]}</span> : null}
                  </div>
                  <svg id={`s6-ok${i}`} width="44" height="44" style={{ position: 'absolute', right: 26, top: 7, opacity: 0 }}><circle cx="22" cy="22" r="20" fill="#22c37a" /><path d="M12 23 L19 30 L32 15" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              ))}
            </div>
            <div id="s6-err" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 96, background: '#2a0d10', borderTop: '2px solid #ff3b3b', display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', opacity: 0 }}>
              <span style={{ fontFamily: 'Consolas', fontSize: 26, color: '#ff8a8a' }}>{'Error: cover() before shock()'}</span>
              <span style={{ fontFamily: 'Consolas', fontSize: 26, color: '#d6dbe4', marginLeft: 'auto' }}>{'Fixing issue' + '.'.repeat(spin)}</span>
            </div>
          </div>
          <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <g transform={`translate(${860} ${520 + 130 + rowY(errRow) + 22 - 6}) scale(1.4)`} opacity={smooth((g - 31.4) / 0.15) * (1 - smooth((g - 33.0) / 0.3))}>
              <circle r="34" fill="#10131a" />
              <path id="s6-mark" d={X_PATH} fill="#ff3b3b" />
            </g>
          </svg>
          {/* header text above the window */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', direction: 'rtl', fontFamily: 'Peyda', whiteSpace: 'nowrap' }}>
            {(() => {
              const a = smooth((g - 30.55) / 0.25) * (1 - smooth((g - 33.45) / 0.2));
              const b = smooth((g - 33.56) / 0.25);
              return <>
                <div style={{ position: 'absolute', left: 0, right: 0, opacity: a, filter: `blur(${(1 - a) * 12}px)` }}>
                  <span style={{ fontSize: 50, color: '#1f5bff', marginLeft: 18 }}>قبل از پوشش،</span>
                  <span style={{ fontSize: 96, color: '#0c1830' }}>شوک کُلُر</span>
                </div>
                <div style={{ position: 'absolute', left: 0, right: 0, opacity: b, filter: `blur(${(1 - b) * 12}px)` }}>
                  <span style={{ fontSize: 50, color: '#1f5bff', marginLeft: 18 }}>با</span>
                  <span style={{ fontSize: 96, color: '#0c1830' }}>ضد جلبک</span>
                </div>
              </>;
            })()}
          </div>
        </div>
        <div id="s6-vox" style={{ position: 'absolute', inset: 0, opacity: 0 }}>
          <P5Canvas renderer="webgl" draw={voxDraw} />
        </div>
      </div>
      <div id="s6-blue" style={{ position: 'absolute', inset: 0, background: '#1f5bff' }} />
    </AbsoluteFill>
  );
};
