/**
 * Visitor-selectable appearance. Stored on <html> as data attributes
 * (data-bg, data-palette, data-layout) so CSS can react, and in localStorage.
 */
export const BACKGROUNDS = [
  { id: "contours", label: "Contours", note: "Slow topographic lines" },
  { id: "stars", label: "Starfield", note: "Quiet twinkling stars" },
  { id: "attractor", label: "Attractor", note: "Morphing chaotic orbit" },
  { id: "grid", label: "Survey grid", note: "Static dot grid" },
  { id: "none", label: "Plain", note: "No background" },
] as const;

export const PALETTES = [
  { id: "ink", label: "Ink", swatch: ["#0b0d0c", "#c8de8c"] },
  { id: "paper", label: "Paper", swatch: ["#f3f1eb", "#2f6f4a"] },
  { id: "ocean", label: "Ocean", swatch: ["#08131b", "#7fd1c7"] },
  { id: "midnight", label: "Midnight", swatch: ["#0c0c17", "#e3c27a"] },
] as const;

export const LAYOUTS = [
  { id: "immersive", label: "Immersive", note: "Huge name, bottom right" },
  { id: "editorial", label: "Centred", note: "Symmetric, serif, classic" },
  { id: "minimal", label: "Minimal", note: "Left-aligned, compact" },
  { id: "sidebar", label: "Sidebar", note: "Fixed side menu, academic" },
] as const;

export type Bg = (typeof BACKGROUNDS)[number]["id"];
export type Palette = (typeof PALETTES)[number]["id"];
export type Layout = (typeof LAYOUTS)[number]["id"];
export type Appearance = { bg: Bg; palette: Palette; layout: Layout };

export const DEFAULT_APPEARANCE: Appearance = { bg: "contours", palette: "ink", layout: "immersive" };
export const STORAGE_KEY = "sk-appearance";

/** Runs in <head> before paint so a saved choice never flashes the default. */
export const BOOT_SCRIPT = `(function(){try{var d=${JSON.stringify(DEFAULT_APPEARANCE)};var s=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"{}");var e=document.documentElement;for(var k in d){e.setAttribute("data-"+k,s[k]||d[k]);}}catch(_){}})();`;

