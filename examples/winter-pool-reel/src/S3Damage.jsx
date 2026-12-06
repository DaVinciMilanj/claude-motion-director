// 8.1–19.35  "این... بزرگ‌ترین اشتباهه" → empty pool under soil pressure + frost → cracks → tiles fall.
// Line-art in the reference's dark world. PixiJS pressure particles, GSAP MorphSVG wall bowing, cannon-es tiles.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useTimeline, useT, PixiStage, Slot, blurIn, blurOut, mkRng, ZW } from './lib.jsx';
import { DOTS_END } from './S2Fan.jsx';
import { tilePose, tileStarts, TILE } from './physics.js';

const T0 = 8.1;
const INNER = 'M220 820 C220 940 220 1060 220 1180 C400 1180 680 1180 860 1180 C860 1060 860 940 860 820';
const INNER_BOW = 'M220 820 C258 940 258 1060 226 1174 C400 1140 680 1140 854 1174 C822 1060 822 940 860 820';
const OUTER = 'M190 820 C190 950 190 1080 190 1210 C400 1210 680 1210 890 1210 C890 1080 890 950 890 820';
const OUTER_BOW = 'M190 820 C222 950 222 1080 196 1204 C400 1172 680 1172 884 1204 C858 1080 858 950 890 820';
const CORNERS = [[190, 820], [890, 820], [190, 1210], [890, 1210], [540, 1210]];

const staticTiles = (() => {
  const a = [];
  const falling = new Set(tileStarts.map((s) => `${s.x},${s.y}`));
  for (let y = 854; y <= 1154; y += 30) { if (!falling.has(`235,${y}`)) a.push([235, y]); a.push([845, y]); }
  for (let x = 270; x <= 840; x += 30) if (!falling.has(`${x},1167`)) a.push([x, 1167]);
  return a;
})();
const flakes = (() => { const r = mkRng(12); return [[70, 880], [120, 1010], [60, 1130], [150, 1250], [960, 900], [1020, 1040], [950, 1160], [330, 1300], [520, 1340], [740, 1290], [880, 1330], [100, 1400]].map(([x, y]) => ({ x, y, s: 0.7 + r() * 0.6, rot: r() * 60 })); })();

export const S3Damage = () => {
  const t = useT();
  const scope = useTimeline((tl) => {
    // dots drift in from the previous scene
    DOTS_END.forEach((p, i) => tl.to(`#s3-d${i}`, { attr: { cx: CORNERS[i][0], cy: CORNERS[i][1] }, duration: 0.5, ease: 'power3.inOut' }, 2.25 + i * 0.03));
    tl.to('.s3-dot', { opacity: 0, duration: 0.3 }, 2.9);
    blurIn(tl, '#s3-in', 0.15, 0.25); blurOut(tl, '#s3-in', 0.72);
    blurIn(tl, '#s3-big .sm', 0.85, 0.25); blurIn(tl, '#s3-big .bg', 1.18, 0.28);
    tl.to('.s3-dot', { fill: '#ff4d5e', duration: 0.12 }, 1.5);
    tl.to('#s3-big .bg', { color: '#ff4d5e', duration: 0.15 }, 1.5);
    tl.to('#s3-cam', { keyframes: [{ x: -12, y: 7, duration: 0.035 }, { x: 10, y: -5, duration: 0.035 }, { x: -6, y: 4, duration: 0.035 }, { x: 0, y: 0, duration: 0.05 }], ease: 'none' }, 1.5);
    blurOut(tl, '#s3-big', 2.15);
    // the cross-section draws itself
    tl.fromTo('.s3-ln', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: 'power2.inOut', immediateRender: false }, 2.45);
    tl.fromTo('.s3-tile', { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.008, immediateRender: false }, 2.9);
    tl.fromTo('.s3-hatch', { opacity: 0 }, { opacity: 0.35, duration: 0.6, immediateRender: false }, 2.9);
    // slots
    const slot = (id, tin, tout) => { blurIn(tl, `#${id} .sm`, tin, 0.25); blurIn(tl, `#${id} .bg`, tin + 0.1, 0.28); if (tout) blurOut(tl, `#${id}`, tout); };
    slot('s3-a', 2.85, 3.85); slot('s3-b', 3.9, 4.9); slot('s3-c', 4.95, 5.8); slot('s3-d', 5.88, 7.5);
    blurIn(tl, '#s3-e .bg', 7.76, 0.25); blurOut(tl, '#s3-e', 8.7);
    blurIn(tl, '#s3-f .bg', 8.82, 0.25); slot('s3-g', 9.62, 10.95);
    tl.to('#s3-f', { y: -110, scale: 0.7, duration: 0.4, ease: 'power3.inOut' }, 9.55);
    blurOut(tl, '#s3-f', 10.95);
    tl.fromTo('.s3-flake', { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' }, { opacity: 0.9, scale: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(2)', immediateRender: false }, 4.95);
    // "تنهایی تحمل می‌کنه": walls bow (MorphSVG)
    tl.to('#s3-inner', { morphSVG: INNER_BOW, duration: 1.1, ease: 'power2.inOut' }, 5.9);
    tl.to('#s3-outer', { morphSVG: OUTER_BOW, duration: 1.1, ease: 'power2.inOut' }, 5.9);
    tl.to('.s3-wall', { stroke: '#ffb199', duration: 0.6 }, 6.4);
    // cracks
    tl.fromTo('.s3-ck', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.42, stagger: 0.12, ease: 'power3.in', immediateRender: false }, 8.85);
    tl.to('#s3-cam', { keyframes: [{ x: -10, y: 6, duration: 0.035 }, { x: 9, y: -4, duration: 0.035 }, { x: -5, y: 3, duration: 0.035 }, { x: 0, y: 0, duration: 0.05 }], ease: 'none' }, 9.32);
    // collapse into a point for the ring
    tl.to('#s3-cam', { scale: 0.12, opacity: 0, filter: 'blur(10px)', duration: 0.3, ease: 'power3.in' }, 10.97);
  });

  const setup = (app, PIXI) => {
    const r = mkRng(5);
    const glow = new PIXI.Container(); const core = new PIXI.Container();
    glow.filters = [new PIXI.BlurFilter({ strength: 10 })]; glow.blendMode = 'add';
    app.stage.addChild(glow, core);
    const parts = [];
    const mk = (n, region) => { for (let i = 0; i < n; i++) {
      const g = new PIXI.Graphics().circle(0, 0, 3 + r() * 3).fill(0xffffff);
      const gg = new PIXI.Graphics().circle(0, 0, 7 + r() * 4).fill(0xffffff);
      core.addChild(g); glow.addChild(gg);
      parts.push({ g, gg, ...region(r), ph: r(), v: 0.35 + r() * 0.5 });
    } };
    mk(70, (r) => ({ x0: 0, y0: 840 + r() * 360, dx: 185, dy: 0 }));
    mk(70, (r) => ({ x0: 1080, y0: 840 + r() * 360, dx: -185, dy: 0 }));
    mk(90, (r) => ({ x0: 210 + r() * 660, y0: 1460, dx: 0, dy: -245 }));
    return { parts };
  };
  const update = (app, tl, s) => {
    const g = tl + T0;
    const on = Math.min(1, Math.max(0, (g - 12.0) / 0.45)) * (g > 19.05 ? Math.max(0, 1 - (g - 19.05) / 0.2) : 1);
    const ice = Math.min(1, Math.max(0, (g - 13.05) / 0.5));
    const slow = g > 16.95 ? 0.25 : 1;
    const col = (a, b, k) => { const ca = [(a >> 16) & 255, (a >> 8) & 255, a & 255], cb = [(b >> 16) & 255, (b >> 8) & 255, b & 255]; return ca.map((c, i) => Math.round(c + (cb[i] - c) * k)).reduce((x, c) => (x << 8) | c, 0); };
    const tint = col(0xff7a35, 0x9fdcff, ice);
    // time integrates speed so slowing never jumps
    const tt = g < 16.95 ? g : 16.95 + (g - 16.95) * slow;
    s.parts.forEach((p) => {
      const k = (tt * p.v + p.ph) % 1;
      const x = p.x0 + p.dx * k, y = p.y0 + p.dy * k;
      const a = Math.sin(Math.PI * k) * on;
      p.g.x = p.gg.x = x; p.g.y = p.gg.y = y; p.g.alpha = a * 0.95; p.gg.alpha = a * 0.6;
      p.g.tint = tint; p.gg.tint = tint;
    });
  };

  return (
    <AbsoluteFill ref={scope} style={{ background: '#030406', overflow: 'hidden', direction: 'rtl' }}>
      <div id="s3-cam" style={{ position: 'absolute', inset: 0, transformOrigin: '540px 1000px' }}>
        <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <filter id="s3-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <filter id="s3-glowR" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <pattern id="s3-hp" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="26" stroke="#6b7482" strokeWidth="1.5" /></pattern>
          </defs>
          <path className="s3-hatch" d="M0 822 H190 V1212 H890 V822 H1080 V1500 H0 Z" fill="url(#s3-hp)" opacity="0" />
          <g filter="url(#s3-glow)" fill="none" stroke="#e9eef5" strokeWidth="3" strokeLinecap="round">
            <path className="s3-ln" d="M0 820 H190" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
            <path className="s3-ln" d="M1080 820 H890" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
            <path id="s3-outer" className="s3-ln s3-wall" d={OUTER} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
            <path id="s3-inner" className="s3-ln s3-wall" d={INNER} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
          </g>
          <g>{staticTiles.map(([x, y], i) => <rect key={i} className="s3-tile" x={x - 12} y={y - 12} width="24" height="24" rx="3" fill="rgba(120,190,255,0.14)" stroke="#9fd0ff" strokeWidth="1.6" opacity="0" />)}</g>
          <g>{tileStarts.map((s, i) => {
            const g = t + T0; const p = g < 17.7 ? { x: s.x, y: s.y, a: 0 } : tilePose(g);
            const q = g < 17.7 ? p : p[i];
            return <rect key={i} className="s3-tile" x={-12} y={-12} width="24" height="24" rx="3" fill={g > s.t ? 'rgba(255,120,120,0.22)' : 'rgba(120,190,255,0.14)'} stroke={g > s.t ? '#ffb3b3' : '#9fd0ff'} strokeWidth="1.6" opacity="0" transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} />;
          })}</g>
          <g fill="none" stroke="#ff4d5e" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" filter="url(#s3-glowR)">
            <polyline className="s3-ck" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" points="224,836 206,884 228,930 200,978 226,1024 204,1076 230,1120 214,1178" />
            <polyline className="s3-ck" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" points="222,1182 276,1170 330,1194 386,1176 440,1198 500,1182" />
            <polyline className="s3-ck" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" points="204,980 168,996 140,984 112,1000" />
          </g>
          {flakes.map((f, i) => (
            <g key={i} className="s3-flake" opacity="0" transform={`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(${f.s})`}>
              <g stroke="#bfe6ff" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M0 -22 V22 M-19 -11 L19 11 M-19 11 L19 -11 M-6 -16 L0 -10 L6 -16 M-6 16 L0 10 L6 16" /></g>
            </g>
          ))}
          {DOTS_END.map((p, i) => { const k = Math.min(1, t / 0.6) * (t < 2.2 ? 1 : Math.max(0, 1 - (t - 2.2) / 0.3)); return (
            <g key={i} transform={`translate(${(Math.sin(t * 1.3 + i) * 12 * k).toFixed(2)} ${(Math.cos(t * 1.1 + i * 2) * 10 * k).toFixed(2)})`}>
              <circle id={`s3-d${i}`} className="s3-dot" cx={p[0]} cy={p[1]} r="9" fill="#fff" />
            </g>); })}
        </svg>
        <PixiStage setup={setup} update={update} />
        <div className="lb" style={{ position: 'absolute', left: 0, right: 0, top: 1262, textAlign: 'center', fontFamily: 'Peyda', fontSize: 40, color: t + T0 > 13.05 ? '#bfe6ff' : '#ffb08a', opacity: t + T0 > 12.05 && t + T0 < 19.05 ? 1 : 0, transition: 'none' }}>
          {t + T0 > 13.05 ? `فشار خاک + یخ${ZW}زدگی` : 'فشار خاک'}
        </div>
      </div>
      <div id="s3-in" style={{ position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: 'Peyda', fontSize: 70, color: '#e8edf4', opacity: 0 }}>این...</div>
      <Slot id="s3-big" small={`بزرگ${ZW}ترین`} big="اشتباه" size={150} top={840} smallColor="#ff4d5e" style={{ opacity: 1 }} />
      <Slot id="s3-a" small="استخر" big="خالی" size={124} top={300} smallColor="#3b7dff" />
      <Slot id="s3-b" small="فشار" big="خاک" size={124} top={300} smallColor="#ff8a3d" />
      <Slot id="s3-c" small="+" big={`یخ${ZW}زدگی`} size={124} top={300} smallColor="#9fdcff" />
      <Slot id="s3-d" small="تنها،" big="زیر فشار" size={124} top={300} smallColor="#9fdcff" />
      <Slot id="s3-e" big={`نتیجه${ZW}ش؟`} size={130} top={300} />
      <Slot id="s3-f" big="ترک..." size={150} top={290} bigColor="#ff4d5e" />
      <Slot id="s3-g" small="و" big={`کاشی${ZW}ها`} size={120} top={330} smallColor="#ff4d5e" />
    </AbsoluteFill>
  );
};
