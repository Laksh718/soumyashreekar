"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_APPEARANCE, STORAGE_KEY, type Appearance, type Bg, type Layout, type Palette } from "./appearance-config";

export * from "./appearance-config";

const listeners = new Set<() => void>();
let snapshot: Appearance = DEFAULT_APPEARANCE;

function readDom(): Appearance {
  const e = document.documentElement;
  return {
    bg: (e.getAttribute("data-bg") as Bg) || DEFAULT_APPEARANCE.bg,
    palette: (e.getAttribute("data-palette") as Palette) || DEFAULT_APPEARANCE.palette,
    layout: (e.getAttribute("data-layout") as Layout) || DEFAULT_APPEARANCE.layout,
  };
}

export function setAppearance(patch: Partial<Appearance>) {
  const next = { ...readDom(), ...patch };
  const e = document.documentElement;
  (Object.keys(next) as (keyof Appearance)[]).forEach((k) => e.setAttribute(`data-${k}`, next[k]));
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  snapshot = next;
  listeners.forEach((l) => l());
}

export function resetAppearance() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  setAppearance(DEFAULT_APPEARANCE);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(
    subscribe,
    () => {
      const d = readDom();
      if (d.bg !== snapshot.bg || d.palette !== snapshot.palette || d.layout !== snapshot.layout) snapshot = d;
      return snapshot;
    },
    () => DEFAULT_APPEARANCE,
  );
}

/** Reads an "r,g,b" custom property from an element (or :root). */
export function cssRgb(name: string, el: Element = document.documentElement, fallback = "220,225,215") {
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
}
