"use client";

import { useEffect, useState } from "react";
import Attractor, { type Shape } from "./Attractor";
import { Contours, Grid, Stars } from "./Backgrounds";
import { useAppearance } from "../lib/appearance";

/** Renders whichever background the visitor has selected. */
export default function Backdrop({ mode = "page", shape = "pearl" }: { mode?: "home" | "page"; shape?: Shape }) {
  const { bg } = useAppearance();
  // render only after mount so the stored choice (not the server default) is used
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  switch (bg) {
    case "attractor": return <Attractor mode={mode} shape={shape} />;
    case "stars": return <Stars />;
    case "contours": return <Contours />;
    case "grid": return <Grid />;
    default: return null;
  }
}
