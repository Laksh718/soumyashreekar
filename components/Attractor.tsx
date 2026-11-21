"use client";

import { useEffect, useRef } from "react";

/**
 * An Aizawa attractor: a chaotic orbit that wraps itself into a sphere with a
 * tube through its axis, a pearl drawn by a dynamical system, for PEARL lab.
 *
 *  · Camera pose interpolates between keyframes tied to page sections.
 *  · SPECTRAL LENS: strands near the cursor are re-coloured through a
 *    hyperspectral ramp (400→1000 nm) and brightened. Geometry is never
 *    displaced.
 *  · BUTTERFLY EFFECT: clicking perturbs the orbit at the nearest point and
 *    launches bright trajectories from there, showing sensitivity to initial
 *    conditions, the reason weather is hard to forecast.
 */

type Pose = { cx: number; cy: number; scl: number; yaw: number; pitch: number };
type Keyframe = { id: string; pose: (w: number, h: number) => Pose };
type Burst = { idx: number; born: number; x: number; y: number };

const N = 20000;
const smooth = (e: number) => e * e * (3 - 2 * e);
const lerpPose = (a: Pose, b: Pose, t: number): Pose => ({
  cx: a.cx + t * (b.cx - a.cx),
  cy: a.cy + t * (b.cy - a.cy),
  scl: a.scl + t * (b.scl - a.scl),
  yaw: a.yaw + t * (b.yaw - a.yaw),
  pitch: a.pitch + t * (b.pitch - a.pitch),
});

// base ramp: deep ocean → teal → canopy → chlorophyll lime
const BASE: [number, number, number][] = [
  [18, 70, 92],
  [40, 150, 140],
  [120, 205, 120],
  [214, 246, 120],
  [240, 244, 226], // pearl
];
// lens ramp: violet → blue → cyan → green → yellow → red → red-edge → NIR
const SPEC: [number, number, number][] = [
  [123, 92, 255],
  [61, 123, 255],
  [34, 195, 214],
  [95, 224, 138],
  [232, 228, 106],
  [255, 138, 76],
  [255, 79, 109],
  [179, 82, 155],
];
function ramp(stops: [number, number, number][], t: number): [number, number, number] {
  const x = Math.max(0, Math.min(1, t)) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const a = stops[i], b = stops[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

const HOME_BASE = (w: number, h: number): Pose => ({
  cx: 0.62 * w, cy: 0.52 * h, scl: Math.min(w, h) / 50, yaw: 0, pitch: 0.42,
});
const HOME_KEYS: Keyframe[] = [
  { id: "statement", pose: (w, h) => ({ cx: 0.26 * w, cy: 0.62 * h, scl: Math.min(w, h) / 52, yaw: 1.25, pitch: 0.9 }) },
  { id: "themes", pose: (w, h) => ({ cx: 0.74 * w, cy: 0.46 * h, scl: Math.min(w, h) / 50, yaw: -1.55, pitch: 1.35 }) },
  { id: "trajectory", pose: (w, h) => ({ cx: 0.72 * w, cy: 0.52 * h, scl: Math.min(w, h) / 34, yaw: 0.4, pitch: 0.2 }) },
  { id: "join", pose: (w, h) => ({ cx: 0.5 * w, cy: 0.5 * h, scl: Math.min(w, h) / 26, yaw: 0.2, pitch: 0.6 }) },
];
const PAGE_BASE = (w: number, h: number): Pose => ({
  cx: 0.74 * w, cy: 0.42 * h, scl: Math.min(w, h) / 46, yaw: -0.7, pitch: 0.5,
});

const LENS = 190;
const BURST_LIFE = 4.5;

export default function Attractor({ mode = "home" }: { mode?: "home" | "page" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;
    const monoFamily = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";

    // ── integrate the Aizawa system: a chaotic orbit that wraps a sphere
    //    with a tube through its axis. A pearl, drawn by a dynamical system. ──
    const A = 0.95, Bp = 0.7, Cp = 0.6, D = 3.5, E = 0.25, F = 0.1;
    let x = 0.1, y = 0, z = 0;
    const dt = 0.01;
    const step3 = () => {
      const dx = (z - Bp) * x - D * y;
      const dy = D * x + (z - Bp) * y;
      const dz = Cp + A * z - (z * z * z) / 3 - (x * x + y * y) * (1 + E * z) + F * z * x * x * x;
      x += dt * dx; y += dt * dy; z += dt * dz;
    };
    for (let i = 0; i < 3000; i++) step3();
    const K = 13; // scale into the same screen units the camera expects
    const P = new Float32Array(N * 3);
    let zMin = Infinity, zMax = -Infinity;
    for (let i = 0; i < N; i++) {
      step3();
      P[3 * i] = x * K; P[3 * i + 1] = y * K; P[3 * i + 2] = z * K;
      if (z < zMin) zMin = z;
      if (z > zMax) zMax = z;
    }
    let mx = 0, my = 0, mz = 0;
    for (let i = 0; i < N; i++) { mx += P[3 * i]; my += P[3 * i + 1]; mz += P[3 * i + 2]; }
    mx /= N; my /= N; mz /= N;
    const zLo = zMin * K, zSpan = (zMax - zMin) * K;

    const baseRGB = new Float32Array(N * 3);
    const heat = new Float32Array(N);
    const col: string[] = new Array(N);
    for (let i = 0; i < N; i++) {
      const t = Math.max(0, Math.min(1, (P[3 * i + 2] - zLo) / zSpan));
      heat[i] = t;
      const [r, g, b] = ramp(BASE, t);
      baseRGB[3 * i] = r; baseRGB[3 * i + 1] = g; baseRGB[3 * i + 2] = b;
      col[i] = `${r | 0},${g | 0},${b | 0}`;
    }

    const sx = new Float32Array(N), sy = new Float32Array(N), sd = new Float32Array(N);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, timer = 0, head = 0, ox = 0, oy = 0, oyaw = 0, opitch = 0;
    let lensR = 0; // eased lens radius (grows when the cursor is present)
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
      return smooth(Math.max(0, Math.min(1, (h - el.getBoundingClientRect().top) / h)));
    };

    const frame = () => {
      const mobile = w < 768;
      const now = (performance.now() - t0) / 1000;
      const { x: mxp, y: myp } = mouse.current;
      const hover = mxp > -9000 && !mobile;

      let pose: Pose;
      let squash = 1;
      let fade = 1;
      if (mode === "home") {
        pose = HOME_BASE(w, h);
        for (const k of HOME_KEYS) {
          const p = progress(k.id);
          pose = lerpPose(pose, k.pose(w, h), p);
          squash *= (1 - 2 * p * (1 - p)) * (1 + 0.2 * p);
        }
      } else {
        pose = PAGE_BASE(w, h);
        fade = Math.max(0.28, 1 - window.scrollY / (h * 1.1));
      }
      cv.style.opacity = fade.toFixed(3);
      const drift = reduced ? 0 : now * 0.085; // slow spin around the axis

      if (hover) {
        const ex = (mxp - 0.5 * w) / (0.5 * w), ey = (myp - 0.5 * h) / (0.5 * h);
        ox += (-8 * ex - ox) * 0.035; oy += (-8 * ey - oy) * 0.035;
        oyaw += (0.05 * ex - oyaw) * 0.035; opitch += (0.035 * ey - opitch) * 0.035;
      } else { ox *= 0.96; oy *= 0.96; oyaw *= 0.96; opitch *= 0.96; }
      lensR += ((hover ? LENS : 0) - lensR) * 0.08;

      const cx = (mobile ? 0.5 * w : pose.cx) + ox;
      const cy = (mobile ? 0.5 * h : pose.cy) + oy;
      const scl = pose.scl * squash * (mobile ? 0.9 : 1);
      const yaw = pose.yaw + oyaw + drift, pitch = pose.pitch + opitch;
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const rx = mx * cyw - my * syw, ry = mx * syw + my * cyw;
      const cDepth = ry * cp - mz * sp, cH = ry * sp + mz * cp;

      for (let i = 0; i < N; i++) {
        const px = P[3 * i], py = P[3 * i + 1], pz = P[3 * i + 2];
        const ax = px * cyw - py * syw, ay = px * syw + py * cyw;
        const depth = Math.max(-1, Math.min(1, (ay * cp - pz * sp - cDepth) / 18));
        const persp = 1 + 0.22 * depth;
        sx[i] = cx + (ax - rx) * scl * persp;
        sy[i] = cy - (ay * sp + pz * cp - cH) * scl * persp;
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
        let a = Math.min(1, (0.1 + 0.46 * heat[i]) * (1 + 0.4 * sd[i]));
        let stroke: string;
        const dx = sx[i] - mxp, dy = sy[i] - myp;
        const d2 = dx * dx + dy * dy;
        if (lr > 2 && d2 < lr2) {
          // spectral lens: hue by horizontal position across the lens
          const f = Math.min(1, 1.25 * (1 - Math.sqrt(d2) / lr) ** 0.9);
          const [r2, g2, b2] = ramp(SPEC, (dx / lr + 1) / 2);
          const r = baseRGB[3 * i] + (r2 - baseRGB[3 * i]) * f;
          const g = baseRGB[3 * i + 1] + (g2 - baseRGB[3 * i + 1]) * f;
          const b = baseRGB[3 * i + 2] + (b2 - baseRGB[3 * i + 2]) * f;
          a = Math.min(1, a + 0.7 * f);
          stroke = `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(2)})`;
        } else {
          stroke = `rgba(${col[i]},${a.toFixed(2)})`;
        }
        ctx.beginPath();
        ctx.moveTo((sx[i - step] + sx[i]) / 2, (sy[i - step] + sy[i]) / 2);
        ctx.quadraticCurveTo(sx[i], sy[i], (sx[i + step] + sx[i]) / 2, (sy[i + step] + sy[i]) / 2);
        ctx.strokeStyle = stroke;
        ctx.stroke();
      }

      // ambient comets travelling along the orbit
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

      // butterfly bursts: two diverging trajectories from the clicked point
      for (let b = bursts.length - 1; b >= 0; b--) {
        const B = bursts[b];
        const age = now - B.born;
        if (age > BURST_LIFE) { bursts.splice(b, 1); continue; }
        const life = 1 - age / BURST_LIFE;
        const travel = Math.floor(age * 520);
        const branches = [0, 37]; // second branch offset = the "tiny perturbation"
        branches.forEach((off, bi) => {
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
      // nearest orbit point on screen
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
  }, [mode]);

  return <canvas ref={ref} className="attractor" aria-hidden="true" role="presentation" />;
}
