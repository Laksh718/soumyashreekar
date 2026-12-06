"use client";

import { useEffect, useRef } from "react";
import type { ThemeId } from "../lib/data";
import { cssRgb, useAppearance } from "../lib/appearance";

/**
 * Small generative instruments, one per research theme.
 *  phenomics → rotating 3D point cloud of a plant (stem + leaves)
 *  ocean     → stacked wave signal with an extreme event travelling through
 *  spectral  → a hyperspectral cube with a scanning spectral signature
 */
export default function ThemeGlyph({ kind, light = false }: { kind: ThemeId; light?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { palette } = useAppearance();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ink = cssRgb("--fg-rgb", cv);
    const acc = cssRgb("--acc-rgb", cv);
    let w = 0, h = 0, raf = 0, visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // plant point cloud (deterministic PRNG)
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const plant: [number, number, number, number][] = [];
    for (let i = 0; i < 260; i++) plant.push([(rnd() - 0.5) * 0.04, -1 + 2 * (i / 260), (rnd() - 0.5) * 0.04, 0]);
    for (let L = 0; L < 7; L++) {
      const baseY = -0.75 + L * 0.27, ang = L * 2.4, len = 0.9 - L * 0.07;
      for (let i = 0; i < 160; i++) {
        const s = rnd(), wdt = Math.sin(Math.PI * s) * 0.17 * (rnd() - 0.5) * 2;
        const lx = s * len, ly = baseY + s * 0.35 - s * s * 0.35;
        const px = Math.cos(ang) * lx - Math.sin(ang) * wdt;
        const pz = Math.sin(ang) * lx + Math.cos(ang) * wdt;
        plant.push([px, ly, pz, 1 - L / 8]);
      }
    }

    let lastT = 0;
    const draw = (time: number) => {
      // cap at ~30fps: these are small ambient animations
      if (time - lastT < 32 && !reduced) { raf = requestAnimationFrame(draw); return; }
      lastT = time;
      ctx.clearRect(0, 0, w, h);
      const t = reduced ? 1.2 : time / 1000;

      if (kind === "phenomics") {
        const a = t * 0.45, ca = Math.cos(a), sa = Math.sin(a), s = Math.min(w, h) * 0.42;
        for (const [x, y, z, g] of plant) {
          const rx = x * ca - z * sa, rz = x * sa + z * ca;
          const p = 1 + rz * 0.35;
          const X = w / 2 + rx * s * p, Y = h * 0.54 - y * s * p;
          const scan = Math.abs(((y + 1) / 2) - ((t * 0.25) % 1)) < 0.04;
          ctx.fillStyle = scan ? `rgba(${acc},1)` : `rgba(${g ? acc : ink},${(0.35 + 0.4 * (rz + 1) / 2).toFixed(2)})`;
          ctx.fillRect(X, Y, scan ? 2.2 : 1.4, scan ? 2.2 : 1.4);
        }
      } else if (kind === "ocean") {
        const rows = 14;
        const ev = ((t * 0.12) % 1.4) - 0.2; // travelling extreme event
        for (let r = 0; r < rows; r++) {
          const y0 = h * 0.18 + (r / (rows - 1)) * h * 0.66;
          ctx.beginPath();
          for (let i = 0; i <= 120; i++) {
            const u = i / 120;
            const base =
              Math.sin(u * 14 + t * 1.3 + r * 0.6) * 3 +
              Math.sin(u * 31 - t * 0.9 + r) * 1.4;
            const spike = Math.exp(-((u - ev) ** 2) / 0.0025) * (r === 6 ? 34 : 10 * Math.exp(-((r - 6) ** 2) / 6));
            const Y = y0 + base - spike;
            i ? ctx.lineTo(u * w, Y) : ctx.moveTo(u * w, Y);
          }
          ctx.strokeStyle = r === 6 ? `rgba(${acc},0.95)` : `rgba(${ink},${(0.18 + 0.03 * r).toFixed(2)})`;
          ctx.lineWidth = r === 6 ? 1.4 : 1;
          ctx.stroke();
        }
        // uncertainty band
        const bx = ev * w;
        ctx.fillStyle = `rgba(${acc},0.08)`;
        ctx.fillRect(bx - 18, h * 0.1, 36, h * 0.8);
      } else {
        // hyperspectral cube
        const bands = 22, cw = w * 0.42, ch = h * 0.46, ox = w * 0.18, oy = h * 0.3, dx = 5.5, dy = -3.6;
        for (let b = bands - 1; b >= 0; b--) {
          const X = ox + b * dx, Y = oy + b * dy;
          const hue = b / bands;
          ctx.strokeStyle = `rgba(${b % 5 === 0 ? acc : ink},${(0.12 + 0.5 * (1 - hue)).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(X, Y, cw, ch);
        }
        // pixel probe
        const px = ox + cw * (0.5 + 0.35 * Math.sin(t * 0.6)), py = oy + ch * (0.5 + 0.3 * Math.cos(t * 0.45));
        ctx.fillStyle = `rgba(${acc},1)`;
        ctx.fillRect(px - 2, py - 2, 4, 4);
        ctx.strokeStyle = `rgba(${acc},0.5)`;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(w * 0.74, h * 0.62); ctx.stroke();
        // spectrum
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60;
          const v = 0.25 + 0.5 / (1 + Math.exp(-(u - 0.45) * 22)) - 0.12 * Math.exp(-((u - 0.82) ** 2) / 0.003) + 0.05 * Math.sin(u * 20 + t);
          const X = w * 0.66 + u * w * 0.3, Y = h * 0.86 - v * h * 0.5;
          i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
        }
        ctx.strokeStyle = `rgba(${acc},0.95)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); };
  }, [kind, light, palette]);

  return <canvas ref={ref} className="glyph" aria-hidden="true" />;
}
