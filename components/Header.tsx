"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import AppearancePanel from "./AppearancePanel";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/teaching", label: "Teaching" },
  { href: "/publications", label: "Publications" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/contact", label: "Contact" },
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01";

function ScrambleLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  const span = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    let t = 0;
    const tick = () => {
      const shown = Math.min(Math.floor(t / 3), label.length);
      const txt = label
        .split("")
        .map((c, i) => (c === " " ? " " : i < shown ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
        .join("");
      if (span.current) span.current.textContent = txt;
      t++;
      if (shown < label.length) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [label]);
  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (span.current) span.current.textContent = label;
  }, [label]);

  return (
    <Link
      href={href}
      className={`navlink${active ? " is-active" : ""}`}
      aria-current={active ? "page" : undefined}
      onMouseEnter={run}
      onFocus={run}
      onMouseLeave={reset}
      onBlur={reset}
    >
      <span ref={span}>{label}</span>
    </Link>
  );
}

function useClock() {
  const [t, setT] = useState({ h: "--", m: "--", p: "AM", tick: true });
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true });
    const upd = () => {
      const now = new Date();
      const parts = fmt.formatToParts(now);
      setT({
        h: parts.find((p) => p.type === "hour")?.value ?? "--",
        m: parts.find((p) => p.type === "minute")?.value ?? "--",
        p: parts.find((p) => p.type === "dayPeriod")?.value ?? "AM",
        tick: now.getSeconds() % 2 === 0,
      });
    };
    upd();
    const id = setInterval(upd, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Header() {
  const pathname = usePathname();
  const clock = useClock();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    // runs only on scroll/resize (at most once per frame), not continuously
    let raf = 0;
    const check = () => {
      raf = 0;
      const hh = header.current?.offsetHeight ?? 80;
      let over = false;
      document.querySelectorAll<HTMLElement>("[data-theme='light']").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < hh * 0.6 && r.bottom > hh * 0.4) over = true;
      });
      setLight(over);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header ref={header} className={`site-header${light ? " on-light" : ""}${open ? " is-open" : ""}`}>
      <Link href="/" className="brand" aria-label="Dr. Soumyashree Kar, home">
        <Logo className="brand-mark" />
        <span className="brand-name">
          <span className="brand-dr">Dr.</span> Soumyashree Kar
        </span>
        <span className="brand-sub mono">
          PI · PEARL LAB
          <br />
          CSRE, IIT BOMBAY
        </span>
      </Link>

      <div className="hdr-clock mono" aria-label="Local time in Mumbai">
        IST {clock.h}
        <span style={{ opacity: clock.tick ? 1 : 0.25 }}>:</span>
        {clock.m} {clock.p}
      </div>

      <dl className="hdr-status mono">
        <div><dt>LAB / STATE:</dt><dd><Link href="/opportunities" className="hdr-live"><span className="dot" aria-hidden="true" />RECRUITING</Link></dd></div>
        <div><dt>FIELD:</dt><dd>PLANTS ⇄ OCEANS</dd></div>
        <div><dt>SIGNAL:</dt><dd>HYPERSPECTRAL</dd></div>
      </dl>

      <nav className="hdr-nav mono" aria-label="Main navigation">
        {NAV.map((n) => (
          <ScrambleLink key={n.href} href={n.href} label={n.label.toUpperCase()} active={isActive(n.href)} />
        ))}
      </nav>

      <AppearancePanel />

      <button className="menu-btn mono" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
        {open ? "CLOSE" : "MENU"}
      </button>

      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        <nav aria-label="Mobile navigation">
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} className={`mobile-link${isActive(n.href) ? " is-active" : ""}`}>
              <span className="mono">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="mono mobile-meta">DR. SOUMYASHREE KAR · PEARL LAB, CSRE, IIT BOMBAY · IST {clock.h}:{clock.m} {clock.p}</p>
      </div>
    </header>
  );
}
