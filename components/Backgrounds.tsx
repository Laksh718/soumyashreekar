"use client";

import { useEffect, useRef } from "react";
import { cssRgb, useAppearance } from "../lib/appearance";

type Ctx = { ctx: CanvasRenderingContext2D; w: number; h: number };

/** Shared canvas loop: sizing, reduced-motion, tab-hidden throttling. */
function useCanvasLoop(
  draw: (c: Ctx, t: number, colors: { fx: string; acc: string; light: boolean }) => void,
  fps: number,
  deps: unknown[],
) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const colors = {
      fx: cssRgb("--fx-rgb"),
      acc: cssRgb("--accent-rgb"),
      light: getComputedStyle(document.documentElement).getPropertyValue("--scheme").trim() === "light",
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c: Ctx = { ctx, w: 0, h: 0 };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      c.w = window.innerWidth; c.h = window.innerHeight;
      cv.width = Math.round(c.w * dpr); cv.height = Math.round(c.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const t0 = performance.now();
    let raf = 0, last = 0;
    const interval = 1000 / fps;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden || now - last < interval) return;
      last = now;
      draw(c, (now - t0) / 1000, colors);
    };
    const still = () => draw(c, 0, colors);
    if (reduced) still(); else raf = requestAnimationFrame(tick);
    const onResize = () => { resize(); if (reduced) still(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/* ── Starfield: sparse stars, slow twinkle, gentle parallax with scroll ── */
export function Stars() {
  const { palette } = useAppearance();
  const stars = useRef<{ x: number; y: number; z: number; r: number; p: number; a: boolean }[]>([]);
  const ref = useCanvasLoop(({ ctx, w, h }, t, { fx, acc, light }) => {
    const want = Math.round((w * h) / 4200);
    if (stars.current.length !== want) {
      let seed = 11;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      stars.current = Array.from({ length: want }, () => ({
        x: rnd(), y: rnd(), z: 0.2 + rnd() * 0.8, r: 0.4 + rnd() ** 3 * 1.3, p: rnd() * 6.28, a: rnd() < 0.05,
      }));
    }
    ctx.clearRect(0, 0, w, h);
    const sy = window.scrollY;
    const k = light ? 0.55 : 1;
    for (const s of stars.current) {
      const y = ((s.y * h - sy * s.z * 0.12) % h + h) % h;
      const tw = 0.55 + 0.45 * Math.sin(t * (0.6 + s.z) + s.p);
      ctx.fillStyle = `rgba(${s.a ? acc : fx},${(tw * (0.25 + 0.5 * s.z) * k).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, y, s.r, 0, 6.2832);
      ctx.fill();
    }
  }, 30, [palette]);
  return <canvas ref={ref} className="bgfx" aria-hidden="true" />;
}

/* ── Contours: topographic isolines of a slowly drifting field (marching squares) ── */
export function Contours() {
  const { palette } = useAppearance();
  const ref = useCanvasLoop(({ ctx, w, h }, t, { fx, light }) => {
    const cell = w < 768 ? 22 : 18;
    const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
    const off = window.scrollY * 0.0009;
    const s = 1 / Math.max(w, h);
    const f = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = i * cell * s * 3.2, y = j * cell * s * 3.2 + off;
        const wx = x + 0.35 * Math.sin(y * 2.1 + t * 0.05);
        const wy = y + 0.35 * Math.cos(x * 1.7 - t * 0.04);
        f[j * cols + i] =
          Math.sin(wx * 2.3 + t * 0.03) * Math.cos(wy * 1.9) +
          0.55 * Math.sin(wx * 4.1 - wy * 3.3 + 1.7) +
          0.3 * Math.cos(wx * 6.7 + wy * 5.9 - t * 0.02);
      }
    }
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    const LEVELS = 14;
    for (let L = 0; L < LEVELS; L++) {
      const iso = -1.6 + (3.2 * (L + 0.5)) / LEVELS;
      const major = L % 4 === 1;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
          const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x0 = i * cell, y0 = j * cell;
          const top = () => [x0 + cell * ((iso - a) / (b - a)), y0];
          const right = () => [x0 + cell, y0 + cell * ((iso - b) / (c - b))];
          const bottom = () => [x0 + cell * ((iso - d) / (c - d)), y0 + cell];
          const left = () => [x0, y0 + cell * ((iso - a) / (d - a))];
          const seg = (p: number[], q: number[]) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
          switch (idx) {
            case 1: case 14: seg(left(), bottom()); break;
            case 2: case 13: seg(bottom(), right()); break;
            case 3: case 12: seg(left(), right()); break;
            case 4: case 11: seg(top(), right()); break;
            case 6: case 9: seg(top(), bottom()); break;
            case 7: case 8: seg(left(), top()); break;
            case 5: seg(left(), top()); seg(bottom(), right()); break;
            case 10: seg(top(), right()); seg(left(), bottom()); break;
          }
        }
      }
      ctx.strokeStyle = `rgba(${fx},${((major ? 0.2 : 0.09) * (light ? 0.8 : 1)).toFixed(3)})`;
      ctx.stroke();
    }
  }, 20, [palette]);
  return <canvas ref={ref} className="bgfx" aria-hidden="true" />;
}

/* ── Survey grid: static, pure CSS ── */
export function Grid() {
  return <div className="bgfx bg-grid" aria-hidden="true" />;
}
