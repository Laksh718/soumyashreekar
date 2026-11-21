"use client";

import { useEffect, useRef } from "react";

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
 *  · SPECTRAL LENS: strands near the cursor take on hyperspectral colour and
 *    brighten. Geometry is never displaced.
 *  · BUTTERFLY EFFECT: a click launches two diverging trajectories.
 */

export type Shape = "pearl" | "butterfly" | "bloom" | "vortex";
type Pose = { cx: number; cy: number; scl: number; yaw: number; pitch: number };
type Burst = { idx: number; born: number; x: number; y: number };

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

const BASE: [number, number, number][] = [
  [18, 70, 92],
  [40, 150, 140],
  [120, 205, 120],
  [214, 246, 120],
  [240, 244, 226],
];
const SPEC: [number, number, number][] = [
  [123, 92, 255], [61, 123, 255], [34, 195, 214], [95, 224, 138],
  [232, 228, 106], [255, 138, 76], [255, 79, 109], [179, 82, 155],
];
function ramp(stops: [number, number, number][], t: number): [number, number, number] {
  const x = clamp01(t) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const a = stops[i], b = stops[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
const BUCKETS = 64;
const BASE_RGB = Array.from({ length: BUCKETS }, (_, i) => ramp(BASE, i / (BUCKETS - 1)));
const BASE_STR = BASE_RGB.map(([r, g, b]) => `${r | 0},${g | 0},${b | 0}`);

type Key = { id: string; shape: Shape; pose: (w: number, h: number) => Pose };
const HOME_START = (w: number, h: number): Pose => ({ cx: 0.62 * w, cy: 0.5 * h, scl: Math.min(w, h) / 50, yaw: 0, pitch: 0.42 });
const HOME_KEYS: Key[] = [
  { id: "statement", shape: "butterfly", pose: (w, h) => ({ cx: 0.3 * w, cy: 0.56 * h, scl: Math.min(w, h) / 44, yaw: 0, pitch: 0.12 }) },
  { id: "themes", shape: "bloom", pose: (w, h) => ({ cx: 0.74 * w, cy: 0.44 * h, scl: Math.min(w, h) / 58, yaw: 0.35, pitch: 1.3 }) }, // near face-on to the petals
  { id: "trajectory", shape: "vortex", pose: (w, h) => ({ cx: 0.74 * w, cy: 0.5 * h, scl: Math.min(w, h) / 44, yaw: 0.7, pitch: 1.1 }) },
  { id: "join", shape: "pearl", pose: (w, h) => ({ cx: 0.5 * w, cy: 0.5 * h, scl: Math.min(w, h) / 38, yaw: 0.2, pitch: 0.6 }) },
];
const PAGE_POSE = (w: number, h: number): Pose => ({ cx: 0.74 * w, cy: 0.42 * h, scl: Math.min(w, h) / 48, yaw: -0.7, pitch: 0.7 });

const LENS = 190;
const BURST_LIFE = 4.5;

export default function Attractor({ mode = "home", shape = "pearl" }: { mode?: "home" | "page"; shape?: Shape }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;
    const monoFamily = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";

    const needed: Shape[] = mode === "home" ? ["pearl", "butterfly", "bloom", "vortex"] : [shape];
    const sets = {} as Record<Shape, { P: Float32Array; heat: Float32Array }>;
    needed.forEach((s) => (sets[s] = build(s)));

    const cur = new Float32Array(N * 3);
    const heat = new Float32Array(N);
    const sx = new Float32Array(N), sy = new Float32Array(N), sd = new Float32Array(N);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, timer = 0, head = 0, ox = 0, oy = 0, oyaw = 0, opitch = 0, lensR = 0;
    const t0 = performance.now();
    const bursts: Burst[] = [];
    let w = 0, h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

    const frame = () => {
      const mobile = w < 768;
      const now = (performance.now() - t0) / 1000;
      const { x: mxp, y: myp } = mouse.current;
      const hover = mxp > -9000 && !mobile;

      let pose: Pose;
      let fade = 1;
      if (mode === "home") {
        cur.set(sets.pearl.P); heat.set(sets.pearl.heat);
        pose = HOME_START(w, h);
        for (const k of HOME_KEYS) {
          const p = progress(k.id);
          if (p <= 0) continue;
          blendInto(sets[k.shape], p);
          pose = lerpPose(pose, k.pose(w, h), p);
        }
      } else {
        cur.set(sets[shape].P); heat.set(sets[shape].heat);
        pose = PAGE_POSE(w, h);
        fade = Math.max(0.28, 1 - window.scrollY / (h * 1.1));
      }
      cv.style.opacity = fade.toFixed(3);
      const spin = reduced ? 0 : Math.sin(now * 0.16) * 0.32; // gentle sway, keeps each shape near its best view

      if (hover) {
        const ex = (mxp - 0.5 * w) / (0.5 * w), ey = (myp - 0.5 * h) / (0.5 * h);
        ox += (-8 * ex - ox) * 0.035; oy += (-8 * ey - oy) * 0.035;
        oyaw += (0.05 * ex - oyaw) * 0.035; opitch += (0.035 * ey - opitch) * 0.035;
      } else { ox *= 0.96; oy *= 0.96; oyaw *= 0.96; opitch *= 0.96; }
      lensR += ((hover ? LENS : 0) - lensR) * 0.08;

      const cx = (mobile ? 0.5 * w : pose.cx) + ox;
      const cy = (mobile ? 0.46 * h : pose.cy) + oy;
      const scl = pose.scl * (mobile ? 1.15 : 1);
      const yaw = pose.yaw + oyaw + spin, pitch = pose.pitch + opitch;
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);

      for (let i = 0; i < N; i++) {
        const px = cur[3 * i], py = cur[3 * i + 1], pz = cur[3 * i + 2];
        const ax = px * cyw - py * syw, ay = px * syw + py * cyw;
        const depth = Math.max(-1, Math.min(1, (ay * cp - pz * sp) / R));
        const persp = 1 + 0.22 * depth;
        sx[i] = cx + ax * scl * persp;
        sy[i] = cy - (ay * sp + pz * cp) * scl * persp;
        sd[i] = depth;
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#0a0c0b";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "screen";
      ctx.lineWidth = 1.15;
      const step = mobile ? 3 : 1;
      const lr = lensR, lr2 = lr * lr;
      for (let i = step; i < N - step; i += step) {
        const hb = Math.min(BUCKETS - 1, Math.max(0, (heat[i] * (BUCKETS - 1)) | 0));
        let a = Math.min(1, (0.1 + 0.46 * heat[i]) * (1 + 0.4 * sd[i]));
        let stroke: string;
        const dx = sx[i] - mxp, dy = sy[i] - myp;
        const d2 = dx * dx + dy * dy;
        if (lr > 2 && d2 < lr2) {
          const f = Math.min(1, 1.25 * (1 - Math.sqrt(d2) / lr) ** 0.9);
          const [r2, g2, b2] = ramp(SPEC, (dx / lr + 1) / 2);
          const [r1, g1, b1] = BASE_RGB[hb];
          a = Math.min(1, a + 0.7 * f);
          stroke = `rgba(${(r1 + (r2 - r1) * f) | 0},${(g1 + (g2 - g1) * f) | 0},${(b1 + (b2 - b1) * f) | 0},${a.toFixed(2)})`;
        } else {
          stroke = `rgba(${BASE_STR[hb]},${a.toFixed(2)})`;
        }
        ctx.beginPath();
        ctx.moveTo((sx[i - step] + sx[i]) / 2, (sy[i - step] + sy[i]) / 2);
        ctx.quadraticCurveTo(sx[i], sy[i], (sx[i + step] + sx[i]) / 2, (sy[i + step] + sy[i]) / 2);
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }

      if (!reduced) {
        head = (head + 0.6) % N;
        ctx.lineWidth = 1.5;
        for (let c = 0; c < 4; c++) {
          const start = Math.floor((head + 5000 * c) % N);
          for (let k = 1; k < 200; k++) {
            const i = (start - k + N) % N, j = (i + 1) % N;
            const f = 1 - k / 200;
            ctx.beginPath();
            ctx.moveTo(sx[i], sy[i]);
            ctx.lineTo(sx[j], sy[j]);
            ctx.strokeStyle = `rgba(226,255,170,${(f * f * 0.8).toFixed(2)})`;
            ctx.stroke();
          }
        }
      }

      for (let b = bursts.length - 1; b >= 0; b--) {
        const B = bursts[b];
        const age = now - B.born;
        if (age > BURST_LIFE) { bursts.splice(b, 1); continue; }
        const life = 1 - age / BURST_LIFE;
        const travel = Math.floor(age * 520);
        [0, 37].forEach((off, bi) => {
          const tail = 260;
          for (let k = 0; k < tail; k++) {
            const i = (B.idx + off + travel - k + N) % N, j = (i + 1) % N;
            const f = (1 - k / tail) * life;
            ctx.beginPath();
            ctx.moveTo(sx[i], sy[i]);
            ctx.lineTo(sx[j], sy[j]);
            ctx.lineWidth = 2;
            ctx.strokeStyle = bi === 0 ? `rgba(255,255,255,${(f * 0.95).toFixed(2)})` : `rgba(255,120,150,${(f * 0.95).toFixed(2)})`;
            ctx.stroke();
          }
        });
        B.x = sx[B.idx]; B.y = sy[B.idx];
        ctx.globalCompositeOperation = "source-over";
        ctx.font = `11px ${monoFamily}`;
        ctx.fillStyle = `rgba(236,240,232,${Math.min(1, life * 1.6).toFixed(2)})`;
        ctx.fillText("Δx₀ = 10⁻⁹", B.x + 12, B.y - 10);
        ctx.fillStyle = `rgba(255,120,150,${Math.min(1, life * 1.6).toFixed(2)})`;
        ctx.fillText("TRAJECTORIES DIVERGE", B.x + 12, B.y + 6);
        ctx.beginPath();
        ctx.arc(B.x, B.y, 3 + (1 - life) * 22, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(236,240,232,${(life * 0.5).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalCompositeOperation = "screen";
      }

      if (document.hidden) timer = window.setTimeout(frame, 120);
      else raf = requestAnimationFrame(frame);
    };
    frame();

    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    const onLeave = () => { mouse.current = { x: -9999, y: -9999 }; };
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("a, button, input, textarea, label, summary, [role='button']")) return;
      let best = -1, bd = 60 * 60;
      for (let i = 0; i < N; i += 4) {
        const dx = sx[i] - e.clientX, dy = sy[i] - e.clientY, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = i; }
      }
      if (best < 0) return;
      bursts.push({ idx: best, born: (performance.now() - t0) / 1000, x: sx[best], y: sy[best] });
      if (bursts.length > 4) bursts.shift();
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mode, shape]);

  return <canvas ref={ref} className="attractor" aria-hidden="true" role="presentation" />;
}
