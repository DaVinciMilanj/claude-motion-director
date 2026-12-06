// Shared building blocks: deterministic timeline seeking (GSAP), GLSL shader canvas,
// PixiJS stage, p5 canvas, seeded RNG and type helpers. Everything is a pure function of frame time.
import React, { useLayoutEffect, useRef, useEffect, useState } from 'react';
import { useCurrentFrame, useVideoConfig, delayRender, continueRender, staticFile } from 'remotion';
import gsap from 'gsap';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import * as PIXI from 'pixi.js';
import p5 from 'p5';

gsap.registerPlugin(MorphSVGPlugin);
gsap.ticker.lagSmoothing(0);
gsap.ticker.sleep();
export { gsap };

export const ZW = '‌';
export const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
export const mkRng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const easeIn = (x) => Math.pow(clamp(x), 3);
export const lerp = (a, b, k) => a + (b - a) * k;

export const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

/* GSAP: build once, seek to local time every frame. All tweens get their
   start values recorded up front so random-access seeking is exact. */
export function useTimeline(build) {
  const t = useT();
  const scope = useRef(null);
  const tl = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ paused: true });
      build(timeline, scope.current);
      timeline.progress(1, true).progress(0, true);
      tl.current = timeline;
    }, scope);
    return () => ctx.revert();
  }, []);
  useLayoutEffect(() => { if (tl.current) tl.current.seek(t, false); });
  return scope;
}

/* GLSL fragment shader on a full-frame quad. Uniforms: u_t, u_res + custom floats/vecs. */
const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }';
export function Shader({ frag, uniforms = {}, scale = 0.5, style }) {
  const t = useT();
  const cv = useRef(null), st = useRef(null);
  const W = Math.round(1080 * scale), H = Math.round(1920 * scale);
  useLayoutEffect(() => {
    const gl = cv.current.getContext('webgl', { preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true });
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision highp float;\nuniform float u_t; uniform vec2 u_res;\n' + frag));
    gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    st.current = { gl, pr, locs: {} };
  }, []);
  useLayoutEffect(() => {
    const { gl, pr, locs } = st.current;
    const u = (n) => (locs[n] !== undefined ? locs[n] : (locs[n] = gl.getUniformLocation(pr, n)));
    gl.viewport(0, 0, W, H);
    gl.uniform1f(u('u_t'), t); gl.uniform2f(u('u_res'), W, H);
    for (const k in uniforms) { const v = uniforms[k]; if (typeof v === 'number') gl.uniform1f(u(k), v); else if (v.length === 2) gl.uniform2f(u(k), ...v); else if (v.length === 3) gl.uniform3f(u(k), ...v); else gl.uniform4f(u(k), ...v); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return <canvas ref={cv} width={W} height={H} style={{ position: 'absolute', inset: 0, width: 1080, height: 1920, ...style }} />;
}

/* PixiJS stage: setup(app) once (async init held by delayRender), update(app, t) per frame. */
export function PixiStage({ setup, update, style }) {
  const t = useT();
  const host = useRef(null), app = useRef(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('pixi init'));
  useEffect(() => {
    let alive = true;
    const a = new PIXI.Application();
    a.init({ width: 1080, height: 1920, backgroundAlpha: 0, antialias: true, preference: 'webgl', preserveDrawingBuffer: true, autoStart: false, sharedTicker: false, resolution: 1 })
      .then(() => { if (!alive) return; a.ticker.stop(); host.current.appendChild(a.canvas); app.current = a; a.__s = setup(a, PIXI) || {}; setReady(true); continueRender(handle); });
    return () => { alive = false; try { a.destroy(true, { children: true }); } catch (e) {} };
  }, []);
  useLayoutEffect(() => { if (ready && app.current) { update(app.current, t, app.current.__s, PIXI); app.current.render(); } });
  return <div ref={host} style={{ position: 'absolute', inset: 0, ...style }} />;
}

/* p5 instance canvas: draw(p, t) is called synchronously for every frame via redraw(). */
export function P5Canvas({ setup, draw, renderer, style }) {
  const t = useT();
  const host = useRef(null), inst = useRef(null), tr = useRef(t);
  tr.current = t;
  useLayoutEffect(() => {
    inst.current = new p5((p) => {
      p.setup = () => { p.createCanvas(1080, 1920, renderer === 'webgl' ? p.WEBGL : p.P2D); p.pixelDensity(1); p.noLoop(); if (setup) setup(p); };
      p.draw = () => draw(p, tr.current);
    }, host.current);
    return () => inst.current.remove();
  }, []);
  useLayoutEffect(() => { inst.current.redraw(); });
  return <div ref={host} style={{ position: 'absolute', inset: 0, ...style }} />;
}

/* Fonts: drop your font at public/font.woff2 (family "Brand"). Missing font → falls back silently. */
export function useFonts(file = 'font.woff2', family = 'Brand') {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const f = new FontFace(family, `url(${staticFile(file)})`);
    f.load().then((ff) => { document.fonts.add(ff); return document.fonts.ready; })
      .catch(() => console.warn(`font ${file} not found, using fallback`))
      .finally(() => continueRender(h));
  }, []);
}
export const FONT = "Brand, Inter, 'Segoe UI', Arial, sans-serif";

/* "small accent + big word" line, the reference's signature type treatment (RTL). */
export const Slot = ({ id, small, big, smallColor = '#2f7bff', bigColor = '#fff', size = 104, top = 880, style, hidden = true }) => (
  <div id={id} style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', direction: 'rtl', whiteSpace: 'nowrap', fontFamily: FONT, lineHeight: 1.2, ...style }}>
    {small ? <span className="sm" style={{ display: 'inline-block', fontSize: size * 0.46, color: smallColor, marginLeft: size * 0.18, verticalAlign: '0.12em', opacity: hidden ? 0 : 1 }}>{small}</span> : null}
    <span className="bg" style={{ display: 'inline-block', fontSize: size, color: bigColor, opacity: hidden ? 0 : 1 }}>{big}</span>
  </div>
);

/* Blur-in / blur-out helpers for timelines */
export const blurIn = (tl, sel, at, d = 0.28, extra = {}) => tl.fromTo(sel, { opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)', duration: d, ease: 'power2.out', immediateRender: false, ...extra }, at);
export const blurOut = (tl, sel, at, d = 0.22, extra = {}) => tl.to(sel, { opacity: 0, filter: 'blur(12px)', duration: d, ease: 'power1.in', ...extra }, at);
