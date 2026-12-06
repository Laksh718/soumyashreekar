"use client";

import { useEffect, useRef, useState } from "react";
import { BACKGROUNDS, LAYOUTS, PALETTES, resetAppearance, setAppearance, useAppearance, type Bg, type Layout } from "../lib/appearance";

/** Tiny line drawings that preview each background option. */
function BgThumb({ id }: { id: Bg }) {
  const common = { viewBox: "0 0 60 36", fill: "none", stroke: "currentColor", strokeWidth: 1 } as const;
  switch (id) {
    case "contours":
      return (
        <svg {...common}>
          <path d="M-2 26c10-6 16 4 26-2s14-14 26-8 10 2 12 0" opacity=".55" />
          <path d="M-2 18c12-5 15 3 25-3s16-11 27-6 8 1 12-1" opacity=".35" />
          <path d="M-2 10c10-4 18 2 28-2s15-8 26-4 6 0 10-1" opacity=".55" />
          <ellipse cx="40" cy="27" rx="7" ry="3.5" opacity=".35" />
        </svg>
      );
    case "stars":
      return (
        <svg viewBox="0 0 60 36" fill="currentColor">
          {[[8, 7, 1], [21, 14, 0.6], [33, 6, 0.8], [47, 11, 1.1], [13, 25, 0.7], [28, 29, 1], [41, 24, 0.6], [53, 30, 0.8], [5, 17, 0.5], [55, 4, 0.5]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} opacity={0.4 + (i % 3) * 0.2} />
          ))}
        </svg>
      );
    case "attractor":
      return (
        <svg {...common}>
          <path d="M30 18c-6-9-18-9-18 0s12 9 18 0 18-9 18 0-12 9-18 0" opacity=".6" />
          <path d="M30 18c-5-7-14-7-14 0s9 7 14 0 14-7 14 0-9 7-14 0" opacity=".35" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 60 36" fill="currentColor">
          {Array.from({ length: 6 }, (_, i) => Array.from({ length: 4 }, (_, j) => (
            <circle key={`${i}-${j}`} cx={6 + i * 9.6} cy={5 + j * 8.7} r=".7" opacity=".55" />
          )))}
        </svg>
      );
    default:
      return <svg {...common}><path d="M22 18h16" opacity=".3" /></svg>;
  }
}

/** Schematic wireframes showing where things sit in each layout. */
function LayoutThumb({ id }: { id: Layout }) {
  const t = { fill: "currentColor" } as const;
  const d = { fill: "currentColor", opacity: 0.35 } as const;
  switch (id) {
    case "immersive":
      return (
        <svg viewBox="0 0 60 40">
          <rect x="3" y="3" width="10" height="2" {...d} /><rect x="40" y="3" width="17" height="2" {...d} />
          <rect x="22" y="20" width="35" height="6" rx="1" {...t} /><rect x="30" y="28" width="16" height="6" rx="1" {...t} />
          <rect x="34" y="36" width="23" height="1.5" {...d} />
        </svg>
      );
    case "editorial":
      return (
        <svg viewBox="0 0 60 40">
          <rect x="24" y="3" width="12" height="2" {...d} /><rect x="14" y="7" width="32" height="1.5" {...d} />
          <rect x="12" y="16" width="36" height="6" rx="1" {...t} /><rect x="22" y="24" width="16" height="6" rx="1" {...t} />
          <rect x="17" y="33" width="26" height="1.5" {...d} />
        </svg>
      );
    case "minimal":
      return (
        <svg viewBox="0 0 60 40">
          <rect x="3" y="3" width="10" height="2" {...d} /><rect x="28" y="3" width="29" height="1.5" {...d} />
          <rect x="3" y="14" width="26" height="4.5" rx="1" {...t} /><rect x="3" y="20" width="12" height="4.5" rx="1" {...t} />
          <rect x="3" y="28" width="22" height="1.5" {...d} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 60 40">
          <rect x="0" y="0" width="15" height="40" {...d} opacity={0.14} />
          <rect x="3" y="4" width="8" height="2" {...d} />
          {[10, 13, 16, 19, 22, 25].map((y) => <rect key={y} x="3" y={y} width="7" height="1.2" {...d} />)}
          <rect x="20" y="16" width="30" height="5" rx="1" {...t} /><rect x="20" y="23" width="14" height="5" rx="1" {...t} />
          <rect x="20" y="32" width="24" height="1.5" {...d} />
        </svg>
      );
  }
}

export default function AppearancePanel() {
  const a = useAppearance();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="appear" ref={wrap}>
      <button
        className="appear-btn mono"
        aria-expanded={open}
        aria-controls="appear-panel"
        onClick={() => setOpen((o) => !o)}
        title="Change background, theme and layout"
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" />
          <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
        </svg>
        <span className="appear-btn-l">VIEW</span>
      </button>

      {open && (
        <div id="appear-panel" className="appear-panel" role="dialog" aria-label="Appearance">
          <fieldset>
            <legend className="mono">BACKGROUND</legend>
            <div className="ap-bgs">
              {BACKGROUNDS.map((b) => (
                <button key={b.id} className={`ap-bg${a.bg === b.id ? " on" : ""}`} aria-pressed={a.bg === b.id} onClick={() => setAppearance({ bg: b.id })} title={b.note}>
                  <BgThumb id={b.id} />
                  <span className="mono">{b.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mono">THEME</legend>
            <div className="ap-row">
              {PALETTES.map((p) => (
                <button key={p.id} className={`ap-pal${a.palette === p.id ? " on" : ""}`} aria-pressed={a.palette === p.id} onClick={() => setAppearance({ palette: p.id })}>
                  <span className="ap-sw" style={{ background: p.swatch[0] }}>
                    <span style={{ background: p.swatch[1] }} />
                  </span>
                  <span className="mono">{p.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mono">LAYOUT</legend>
            <div className="ap-list">
              {LAYOUTS.map((l) => (
                <button key={l.id} className={`ap-lay${a.layout === l.id ? " on" : ""}`} aria-pressed={a.layout === l.id} onClick={() => setAppearance({ layout: l.id })}>
                  <LayoutThumb id={l.id} />
                  <span className="ap-lay-t">{l.label}</span>
                  <span className="mono dim">{l.note}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <button className="ap-reset mono" onClick={resetAppearance}>RESET TO DEFAULT</button>
        </div>
      )}
    </div>
  );
}
