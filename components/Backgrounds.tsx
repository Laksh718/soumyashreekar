"use client";

import { useEffect, useRef } from "react";
import { cssRgb, useAppearance } from "../lib/appearance";

/**
 * Performance model: these backgrounds are painted ONCE (and again only on
 * resize or theme change). All motion is a CSS transform/opacity animation,
 * which runs on the GPU compositor, so they cost no JavaScript per frame and
 * cannot make scrolling stutter.
 */

type Colors = { fx: string; acc: string; light: boolean };

function useStaticPaint(paint: (ctx: CanvasRenderingContext2D, w: number, h: number, c: Colors) => void, palette: string) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    let lastW = 0, lastH = 0, timer = 0;
    const render = () => {
      // canvas is oversized via CSS (see .bgfx-drift) so the drift never shows an edge
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      // ignore small height changes (mobile URL bar showing/hiding)
      if (w === lastW && Math.abs(h - lastH) < 120) return;
      lastW = w; lastH = h;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      paint(ctx, w, h, {
        fx: cssRgb("--fx-rgb"),
        acc: cssRgb("--accent-rgb"),
        light: getComputedStyle(document.documentElement).getPropertyValue("--scheme").trim() === "light",
      });
    };
    render();
    const onResize = () => { clearTimeout(timer); timer = window.setTimeout(render, 200); };
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(timer); window.removeEventListener("resize", onResize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [palette]);
  return ref;
}

const prng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ── Starfield: two pre-painted layers; the bright one twinkles via CSS opacity ── */
function paintStars(layer: 0 | 1) {
  return (ctx: CanvasRenderingContext2D, w: number, h: number, { fx, acc, light }: Colors) => {
    const rnd = prng(layer ? 29 : 11);
    const count = Math.round((w * h) / (layer ? 16000 : 5200));
    const k = light ? 0.55 : 1;
    for (let i = 0; i < count; i++) {
      const x = rnd() * w, y = rnd() * h, z = rnd();
      const r = layer ? 0.9 + z * 0.9 : 0.35 + z ** 3 * 0.9;
      const a = (layer ? 0.55 + 0.35 * z : 0.18 + 0.4 * z) * k;
      ctx.fillStyle = `rgba(${layer && rnd() < 0.25 ? acc : fx},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.2832);
      ctx.fill();
    }
  };
}

export function Stars() {
  const { palette } = useAppearance();
  const dim = useStaticPaint(paintStars(0), palette);
  const bright = useStaticPaint(paintStars(1), palette);
  return (
    <div className="bgfx bgfx-stars" aria-hidden="true">
      <canvas ref={dim} className="bgfx-drift" />
      <canvas ref={bright} className="bgfx-drift bgfx-twinkle" />
    </div>
  );
}

/* ── Contours: topographic isolines (marching squares), painted once ── */
function paintContours(ctx: CanvasRenderingContext2D, w: number, h: number, { fx, light }: Colors) {
  const cell = 12;
  const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  const s = 3.2 / Math.max(w, h, 1);
  const f = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = i * cell * s, y = j * cell * s;
      const wx = x + 0.35 * Math.sin(y * 2.1);
      const wy = y + 0.35 * Math.cos(x * 1.7);
      f[j * cols + i] =
        Math.sin(wx * 2.3) * Math.cos(wy * 1.9) +
        0.55 * Math.sin(wx * 4.1 - wy * 3.3 + 1.7) +
        0.3 * Math.cos(wx * 6.7 + wy * 5.9);
    }
  }
  ctx.lineWidth = 1;
  ctx.lineJoin = "round";
  const LEVELS = 14;
  const lerp = (a: number, b: number, iso: number) => (iso - a) / (b - a);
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
        const tx = x0 + cell * lerp(a, b, iso), ry = y0 + cell * lerp(b, c, iso);
        const bx = x0 + cell * lerp(d, c, iso), ly = y0 + cell * lerp(a, d, iso);
        const x1 = x0 + cell, y1 = y0 + cell;
        switch (idx) {
          case 1: case 14: ctx.moveTo(x0, ly); ctx.lineTo(bx, y1); break;
          case 2: case 13: ctx.moveTo(bx, y1); ctx.lineTo(x1, ry); break;
          case 3: case 12: ctx.moveTo(x0, ly); ctx.lineTo(x1, ry); break;
          case 4: case 11: ctx.moveTo(tx, y0); ctx.lineTo(x1, ry); break;
          case 6: case 9: ctx.moveTo(tx, y0); ctx.lineTo(bx, y1); break;
          case 7: case 8: ctx.moveTo(x0, ly); ctx.lineTo(tx, y0); break;
          case 5: ctx.moveTo(x0, ly); ctx.lineTo(tx, y0); ctx.moveTo(bx, y1); ctx.lineTo(x1, ry); break;
          case 10: ctx.moveTo(tx, y0); ctx.lineTo(x1, ry); ctx.moveTo(x0, ly); ctx.lineTo(bx, y1); break;
        }
      }
    }
    ctx.strokeStyle = `rgba(${fx},${((major ? 0.2 : 0.09) * (light ? 0.8 : 1)).toFixed(3)})`;
    ctx.stroke();
  }
}

export function Contours() {
  const { palette } = useAppearance();
  const ref = useStaticPaint(paintContours, palette);
  return (
    <div className="bgfx" aria-hidden="true">
      <canvas ref={ref} className="bgfx-drift" />
    </div>
  );
}

/* ── Survey grid: static, pure CSS ── */
export function Grid() {
  return <div className="bgfx bg-grid" aria-hidden="true" />;
}
