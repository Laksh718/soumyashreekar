/**
 * Mark: a lit pearl with a spectral orbit passing behind and in front of it,
 * and a small satellite. It stands for a living system observed across the spectrum.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="pl-pearl" cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#eef2e4" />
          <stop offset="0.68" stopColor="#a9b8a6" />
          <stop offset="1" stopColor="#4f6a62" />
        </radialGradient>
        <radialGradient id="pl-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: "var(--accent)" }} stopOpacity="0.22" />
          <stop offset="1" style={{ stopColor: "var(--accent)" }} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pl-orbit" x1="-22" x2="22" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7b5cff" />
          <stop offset="0.3" stopColor="#22c3d6" />
          <stop offset="0.55" stopColor="#5fe08a" />
          <stop offset="0.8" stopColor="#e8e46a" />
          <stop offset="1" stopColor="#ff8a4c" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#pl-glow)" />
      <g transform="translate(24 24) rotate(-24)">
        {/* orbit, back half */}
        <path d="M-21.5 0A21.5 6.6 0 0 1 21.5 0" stroke="url(#pl-orbit)" strokeWidth="1.4" opacity="0.45" />
        {/* pearl */}
        <circle r="12.5" fill="url(#pl-pearl)" />
        <circle r="12.5" className="logo-rim" />
        <ellipse cx="-4.6" cy="-5" rx="3.4" ry="2.2" fill="#fff" opacity="0.85" transform="rotate(24 -4.6 -5)" />
        {/* orbit, front half */}
        <path d="M-21.5 0A21.5 6.6 0 0 0 21.5 0" stroke="url(#pl-orbit)" strokeWidth="2" strokeLinecap="round" />
        {/* satellite */}
        <circle cx="15.2" cy="4.68" r="2.1" style={{ fill: "var(--accent)" }} />
      </g>
    </svg>
  );
}
