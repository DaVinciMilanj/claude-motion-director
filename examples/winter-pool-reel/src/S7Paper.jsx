// 35.43–42.6  "این‌جوری، بهار... استخرت دقیقاً همون‌جوریه که ولش کردی"
// The reference's paper board of scattered orange-dot labels, zoom out, a trunk "report" grows
// branches to every node, leaves and blossoms (p5), warm light leaks (GLSL).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useT, Shader, P5Canvas, ZW, clamp, smooth, easeOut, lerp, mkRng } from './lib.jsx';
import { PAPER } from './shaders.js';

const OFF = 1063 / 30;
const NODES = [
  [250, 560, 'pH ۷.۴'], [520, 520, 'کُلُر ✓'], [800, 590, 'پمپ سالم'], [160, 700, 'فیلتر تمیز'], [430, 680, `لوله${ZW}ها سالم`],
  [690, 760, 'آب زلال'], [930, 720, 'اسکیمر ✓'], [260, 860, `کاشی${ZW}ها: ۰ افتاده`], [560, 880, 'ترک: ۰'], [820, 920, 'ضد جلبک ✓'],
  [150, 1010, 'شناورها ✓'], [420, 1040, 'بدنه سالم'], [680, 1080, 'پوشش ✓'], [240, 1180, 'هزینه‌ی تعمیر: ۰'], [520, 1210, 'دمای آب ۱۸°'],
  [790, 1250, `آماده${ZW}ی شنا`], [360, 1320, 'زمستون: رد شد'], [600, 1340, 'بدون نشتی'],
];
const CHIPS = (() => { const r = mkRng(77); return Array.from({ length: 12 }, () => ({ x: r() * 1080, y: 380 + r() * 1200, w: 90 + r() * 120, c: ['#ff8a1f', '#ffd23f', '#2f7bff', '#ff6fb1'][Math.floor(r() * 4)], b: 6 + r() * 12, ph: r() * 6 })); })();
const PETALS = (() => { const r = mkRng(5); return Array.from({ length: 34 }, () => ({ x: 100 + r() * 900, y: 380 + r() * 600, st: 39.0 + r() * 3.2, v: 70 + r() * 90, ph: r() * 6, s: 7 + r() * 6 })); })();

// trunk: cubic bezier from bottom-right up into the board
const TR = [[960, 1990], [900, 1650], [760, 1380], [700, 1180]];
const bz = (P, s) => { const u = 1 - s; return [0, 1].map((k) => u * u * u * P[0][k] + 3 * u * u * s * P[1][k] + 3 * u * s * s * P[2][k] + s * s * s * P[3][k]); };
const BR = NODES.map(([x, y], i) => {
  const s = clamp(0.55 + (1180 - y) / 1400 * 0.6 + 0.45, 0.55, 1);
  const S = bz(TR, Math.min(1, s));
  const E = [x, y];
  const C = [lerp(S[0], E[0], 0.35), Math.min(S[1], E[1]) + (E[1] < S[1] ? 60 : -80)];
  const d = Math.hypot(E[0] - S[0], E[1] - S[1]);
  return { S, C, E, d };
});
const ORDER = BR.map((b, i) => [b.d, i]).sort((a, b) => a[0] - b[0]).map((x, k) => ({ i: x[1], k }));
const growAt = {}; ORDER.forEach(({ i, k }) => { growAt[i] = 36.75 + k * 0.1; });
const q = (b, s) => { const u = 1 - s; return [u * u * b.S[0] + 2 * u * s * b.C[0] + s * s * b.E[0], u * u * b.S[1] + 2 * u * s * b.C[1] + s * s * b.E[1]]; };

export const S7Paper = () => {
  const t = useT();
  const g = t + OFF;
  const zk = smooth((g - 35.5) / 1.3);
  const cam = 2 - zk;
  const fadeIn = smooth(t / 0.2);

  const draw = (p, tt) => {
    const gg = tt + OFF;
    p.clear();
    p.noFill();
    // trunk grows bottom-up
    const tg = easeOut((gg - 36.2) / 0.6);
    const N = 40;
    for (let k = 0; k < N * tg; k++) {
      const a = bz(TR, k / N), b = bz(TR, Math.min(tg, (k + 1) / N));
      p.stroke(92, 64, 44); p.strokeWeight(lerp(46, 22, k / N)); p.strokeCap(p.ROUND);
      p.line(a[0], a[1], b[0], b[1]);
    }
    // branches
    BR.forEach((b, i) => {
      const f = easeOut((gg - growAt[i]) / 0.6);
      if (f <= 0) return;
      const M = 24;
      for (let k = 0; k < M * f; k++) {
        const a = q(b, k / M), c = q(b, Math.min(f, (k + 1) / M));
        p.stroke(92, 64, 44); p.strokeWeight(lerp(12, 3, k / M));
        p.line(a[0], a[1], c[0], c[1]);
      }
      // leaves
      [0.32, 0.55, 0.78].forEach((s, j) => {
        const lk = easeOut((gg - (38.3 + i * 0.08 + j * 0.07)) / 0.4);
        if (lk <= 0 || s > f) return;
        const P = q(b, s), P2 = q(b, s + 0.02);
        const ang = Math.atan2(P2[1] - P[1], P2[0] - P[0]) + (j % 2 ? 0.9 : -0.9) + Math.sin(gg * 2 + i + j) * 0.12;
        p.push(); p.translate(P[0], P[1]); p.rotate(ang); p.noStroke();
        p.fill(86, 170, 92, 235); p.ellipse(16 * lk, 0, 34 * lk, 14 * lk); p.pop();
      });
      // blossoms around the node dot
      const bk = easeOut((gg - (38.6 + i * 0.09)) / 0.45);
      if (bk > 0) {
        p.noStroke();
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2 + i;
          p.fill(255, 170, 200, 240); p.circle(b.E[0] + Math.cos(a) * 15 * bk, b.E[1] + Math.sin(a) * 15 * bk, 20 * bk);
        }
        p.fill(255, 220, 90); p.circle(b.E[0], b.E[1], 10 * bk);
      }
    });
    // falling petals
    p.noStroke();
    PETALS.forEach((pt) => {
      const k = gg - pt.st; if (k < 0) return;
      const x = pt.x + Math.sin(k * 2 + pt.ph) * 30, y = pt.y + k * pt.v;
      p.push(); p.translate(x, y); p.rotate(k * 2 + pt.ph); p.fill(255, 175, 205, 220 * Math.min(1, k * 3)); p.ellipse(0, 0, pt.s * 1.6, pt.s); p.pop();
    });
  };

  const hd1 = smooth((g - 35.62) / 0.22) * (1 - smooth((g - 37.45) / 0.2));
  const hd2 = smooth((g - 36.69) / 0.22) * (1 - smooth((g - 37.45) / 0.2));
  const hs = smooth((g - 38.0) / 0.25), hb = smooth((g - 38.36) / 0.28);

  return (
    <AbsoluteFill style={{ background: '#f4efe4', overflow: 'hidden', opacity: fadeIn }}>
      <Shader frag={PAPER} uniforms={{ u_leak: smooth((g - 38.3) / 0.8) }} scale={0.5} />
      <div style={{ position: 'absolute', inset: 0, transformOrigin: '540px 960px', transform: `scale(${cam})` }}>
        {CHIPS.map((c, i) => (
          <div key={i} style={{ position: 'absolute', left: c.x + Math.sin(g * 0.6 + c.ph) * 20, top: c.y + Math.cos(g * 0.5 + c.ph) * 16, width: c.w, height: 38, borderRadius: 19, background: c.c, opacity: 0.4, filter: `blur(${c.b}px)` }} />
        ))}
        <P5Canvas draw={draw} />
        <div style={{ position: 'absolute', left: 838, top: 1560, transform: 'rotate(-68deg)', transformOrigin: '0 0', fontFamily: 'Peyda', fontSize: 34, color: '#f4e9d8', whiteSpace: 'nowrap', opacity: smooth((g - 36.5) / 0.3), direction: 'rtl' }}>گزارش بهار</div>
        {NODES.map(([x, y, label], i) => {
          const a = smooth((g - (35.45 + i * 0.03)) / 0.3);
          const right = x > 760;
          return (
            <div key={i} style={{ position: 'absolute', left: 0, top: 0, opacity: a }}>
              <div style={{ position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: '#ff7a1a', boxShadow: '0 0 0 6px rgba(255,122,26,0.18)' }} />
              <div style={{ position: 'absolute', top: y - 22, ...(right ? { right: 1080 - x + 22 } : { left: x + 22 }), fontFamily: 'Peyda', fontSize: 30, color: '#3a2e22', whiteSpace: 'nowrap', direction: 'rtl' }}>{label}</div>
            </div>
          );
        })}
      </div>
      {/* header */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', direction: 'rtl', fontFamily: 'Peyda', whiteSpace: 'nowrap' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, opacity: Math.max(hd1, 0) }}>
          <span style={{ fontSize: 52, color: '#ff7a1a', marginLeft: 20, opacity: hd1, filter: `blur(${(1 - hd1) * 10}px)`, display: 'inline-block' }}>{`این${ZW}جوری،`}</span>
          <span style={{ fontSize: 112, color: '#1d160f', opacity: hd2, filter: `blur(${(1 - hd2) * 12}px)`, display: 'inline-block' }}>بهار...</span>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, opacity: hs, filter: `blur(${(1 - hs) * 10}px)`, fontSize: 52, color: '#ff7a1a' }}>دقیقاً</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 70, opacity: hb, filter: `blur(${(1 - hb) * 12}px)`, fontSize: 88, color: '#1d160f' }}>{`همون${ZW}جوری که ولش کردی`}</div>
      </div>
    </AbsoluteFill>
  );
};
