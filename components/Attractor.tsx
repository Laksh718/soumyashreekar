"use client";

import { useEffect, useRef } from "react";
import { cssRgb, useAppearance } from "../lib/appearance";

/**
 * MORPHING STRANGE ATTRACTORS
 * Four chaotic systems are integrated once, normalised to a common size, and
 * the background morphs point-by-point between them as you scroll:
 *
 *   pearl     Aizawa      a sphere with a tube through its axis (PEARL lab)
 *   butterfly Lorenz      atmospheric convection, the birth of chaos theory
 *   bloom     Four-wing   a chaotic four-petalled flower
 *   vortex    Rössler     a spiral disc with a fold, like an eddy or current
 *
 * Drawn quietly in a single theme colour; no cursor or click effects.
 * Redraws only when the scroll position changes (no idle animation loop).
 */

export type Shape = "pearl" | "butterfly" | "bloom" | "vortex";
type Pose = { cx: number; cy: number; scl: number; yaw: number; pitch: number };

const N = 20000;
const R = 20; // normalised radius in world units
const smooth = (e: number) => e * e * (3 - 2 * e);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerpPose = (a: Pose, b: Pose, t: number): Pose => ({
  cx: a.cx + t * (b.cx - a.cx),
  cy: a.cy + t * (b.cy - a.cy),
  scl: a.scl + t * (b.scl - a.scl),
  yaw: a.yaw + t * (b.yaw - a.yaw),
  pitch: a.pitch + t * (b.pitch - a.pitch),
});

// ── systems ──
type Sys = { dt: number; sub?: number; warm: number; f: (x: number, y: number, z: number) => [number, number, number]; init: [number, number, number] };
const SYSTEMS: Record<Shape, Sys> = {
  pearl: {
    dt: 0.01, warm: 3000, init: [0.1, 0, 0],
    f: (x, y, z) => {
      const a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25, f = 0.1;
      return [(z - b) * x - d * y, d * x + (z - b) * y, c + a * z - (z * z * z) / 3 - (x * x + y * y) * (1 + e * z) + f * z * x * x * x];
    },
  },
  butterfly: {
    dt: 0.005, warm: 6000, init: [0.1, 0, 0],
    f: (x, y, z) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z],
  },
  bloom: {
    dt: 0.01, sub: 3, warm: 4000, init: [1.3, -0.18, 0.01],
    f: (x, y, z) => {
      const a = 0.2, b = 0.01, c = -0.4;
      return [a * x + y * z, b * x + c * y - x * z, -z - x * y];
    },
  },
  vortex: {
    dt: 0.012, sub: 3, warm: 4000, init: [0.1, 0, 0],
    f: (x, y, z) => [-y - z, x + 0.2 * y, 0.2 + z * (x - 5.7)],
  },
};

/** integrate → centre → scale so the 98th-percentile radius equals R; also returns heat (normalised height) */
function build(shape: Shape) {
  const s = SYSTEMS[shape];
  let [x, y, z] = s.init;
  const stepRK = () => {
    const [a1, b1, c1] = s.f(x, y, z);
    const [a2, b2, c2] = s.f(x + (a1 * s.dt) / 2, y + (b1 * s.dt) / 2, z + (c1 * s.dt) / 2);
    x += a2 * s.dt; y += b2 * s.dt; z += c2 * s.dt;
  };
  for (let i = 0; i < s.warm; i++) stepRK();
  const P = new Float32Array(N * 3);
  let mx = 0, my = 0, mz = 0;
  const sub = s.sub ?? 1;
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < sub; k++) stepRK();
    P[3 * i] = x; P[3 * i + 1] = y; P[3 * i + 2] = z;
    mx += x; my += y; mz += z;
  }
  mx /= N; my /= N; mz /= N;
  const rad = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    P[3 * i] -= mx; P[3 * i + 1] -= my; P[3 * i + 2] -= mz;
    rad[i] = Math.hypot(P[3 * i], P[3 * i + 1], P[3 * i + 2]);
  }
  const sorted = Array.from(rad).sort((a, b) => a - b);
  const k = R / (sorted[Math.floor(N * 0.98)] || 1);
  let zMin = Infinity, zMax = -Infinity;
  for (let i = 0; i < 3 * N; i++) P[i] *= k;
  for (let i = 0; i < N; i++) { const v = P[3 * i + 2]; if (v < zMin) zMin = v; if (v > zMax) zMax = v; }
  const heat = new Float32Array(N);
  for (let i = 0; i < N; i++) heat[i] = (P[3 * i + 2] - zMin) / (zMax - zMin || 1);
  return { P, heat };
}

type Key = { id: string; shape: Shape; pose: (w: number, h: number) => Pose };
const HOME_START = (w: number, h: number): Pose => ({ cx: 0.62 * w, cy: 0.5 * h, scl: Math.min(w, h) / 50, yaw: 0, pitch: 0.42 });
const HOME_KEYS: Key[] = [
  { id: "statement", shape: "butterfly", pose: (w, h) => ({ cx: 0.3 * w, cy: 0.56 * h, scl: Math.min(w, h) / 44, yaw: 0, pitch: 0.12 }) },
  { id: "themes", shape: "bloom", pose: (w, h) => ({ cx: 0.74 * w, cy: 0.44 * h, scl: Math.min(w, h) / 58, yaw: 0.35, pitch: 1.3 }) }, // near face-on to the petals
  { id: "trajectory", shape: "vortex", pose: (w, h) => ({ cx: 0.74 * w, cy: 0.5 * h, scl: Math.min(w, h) / 44, yaw: 0.7, pitch: 1.1 }) },
  { id: "join", shape: "pearl", pose: (w, h) => ({ cx: 0.5 * w, cy: 0.5 * h, scl: Math.min(w, h) / 38, yaw: 0.2, pitch: 0.6 }) },
];
const PAGE_POSE = (w: number, h: number): Pose => ({ cx: 0.74 * w, cy: 0.42 * h, scl: Math.min(w, h) / 48, yaw: -0.7, pitch: 0.7 });

const ALPHA_BUCKETS = 10;

export default function Attractor({ mode = "home", shape = "pearl" }: { mode?: "home" | "page"; shape?: Shape }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { palette } = useAppearance();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const rgb = cssRgb("--fx-rgb");
    const lightBg = getComputedStyle(document.documentElement).getPropertyValue("--scheme").trim() === "light";
    const gain = lightBg ? 0.75 : 1;

    const needed: Shape[] = mode === "home" ? ["pearl", "butterfly", "bloom", "vortex"] : [shape];
    const sets = {} as Record<Shape, { P: Float32Array; heat: Float32Array }>;
    needed.forEach((s) => (sets[s] = build(s)));

    const cur = new Float32Array(N * 3);
    const heat = new Float32Array(N);
    const sx = new Float32Array(N), sy = new Float32Array(N);
    const order = new Uint32Array(N), counts = new Uint32Array(ALPHA_BUCKETS + 1), bucketOf = new Uint8Array(N);
    let w = 0, h = 0, raf = 0, lastKey = "";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastKey = "";
    };
    resize();

    const progress = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return 0;
      return smooth(clamp01((h * 0.9 - el.getBoundingClientRect().top) / (h * 0.75)));
    };

    const blendInto = (target: { P: Float32Array; heat: Float32Array }, t: number) => {
      if (t >= 1) { cur.set(target.P); heat.set(target.heat); return; }
      const TP = target.P, TH = target.heat;
      for (let i = 0; i < 3 * N; i++) cur[i] += (TP[i] - cur[i]) * t;
      for (let i = 0; i < N; i++) heat[i] += (TH[i] - heat[i]) * t;
    };

    /** Draws only when the visible state actually changed (scroll position / size). */
    const draw = () => {
      raf = 0;
      const mobile = w < 768;
      let pose: Pose;
      if (mode === "home") {
        // quantise progress so tiny scroll jitter doesn't trigger a redraw
        const ps = HOME_KEYS.map((k) => Math.round(progress(k.id) * 400) / 400);
        const key = `${w}x${h}:${ps.join(",")}`;
        if (key === lastKey) return;
        lastKey = key;
        cur.set(sets.pearl.P); heat.set(sets.pearl.heat);
        pose = HOME_START(w, h);
        HOME_KEYS.forEach((k, i) => {
          if (ps[i] <= 0) return;
          blendInto(sets[k.shape], ps[i]);
          pose = lerpPose(pose, k.pose(w, h), ps[i]);
        });
      } else {
        // page mode: geometry is static; scrolling only changes CSS opacity (GPU)
        cv.style.opacity = Math.max(0.35, 1 - window.scrollY / (h * 1.1)).toFixed(3);
        const key = `${w}x${h}`;
        if (key === lastKey) return;
        lastKey = key;
        cur.set(sets[shape].P); heat.set(sets[shape].heat);
        pose = PAGE_POSE(w, h);
      }

      const cx = mobile ? 0.5 * w : pose.cx;
      const cy = mobile ? 0.46 * h : pose.cy;
      const scl = pose.scl * (mobile ? 1.15 : 1);
      const cyw = Math.cos(pose.yaw), syw = Math.sin(pose.yaw), cp = Math.cos(pose.pitch), sp = Math.sin(pose.pitch);
      const step = mobile ? 4 : 2;

      counts.fill(0);
      for (let i = 0; i < N; i += step) {
        const px = cur[3 * i], py = cur[3 * i + 1], pz = cur[3 * i + 2];
        const ax = px * cyw - py * syw, ay = px * syw + py * cyw;
        const depth = Math.max(-1, Math.min(1, (ay * cp - pz * sp) / R));
        const persp = 1 + 0.22 * depth;
        sx[i] = cx + ax * scl * persp;
        sy[i] = cy - (ay * sp + pz * cp) * scl * persp;
        const b = Math.min(ALPHA_BUCKETS - 1, (clamp01(heat[i] * 0.7 + (depth + 1) * 0.15) * ALPHA_BUCKETS) | 0);
        bucketOf[i] = b;
        counts[b + 1]++;
      }
      for (let b = 1; b <= ALPHA_BUCKETS; b++) counts[b] += counts[b - 1];
      const fill = counts.slice(0, ALPHA_BUCKETS);
      for (let i = step; i < N; i += step) order[fill[bucketOf[i]]++] = i;

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let b = 0; b < ALPHA_BUCKETS; b++) {
        const from = counts[b], to = fill[b];
        if (to <= from) continue;
        ctx.beginPath();
        for (let k = from; k < to; k++) {
          const i = order[k], j = i - step;
          ctx.moveTo(sx[j], sy[j]);
          ctx.lineTo(sx[i], sy[i]);
        }
        ctx.strokeStyle = `rgba(${rgb},${((0.06 + 0.28 * (b + 0.5) / ALPHA_BUCKETS) * gain).toFixed(3)})`;
        ctx.stroke();
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();

    let rt = 0;
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { resize(); schedule(); }, 150); };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", schedule);
    };
  }, [mode, shape, palette]);

  return <canvas ref={ref} className="bgfx" aria-hidden="true" role="presentation" />;
}
