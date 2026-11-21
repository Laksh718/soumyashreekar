/** PEARL mark: a sphere with orbit latitudes and a tube through its axis (the Aizawa form) and a highlight. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="1.3" />
      <g stroke="currentColor" strokeWidth="1.1">
        <ellipse cx="24" cy="24" rx="19" ry="6.5" opacity=".7" />
        <ellipse cx="24" cy="17" rx="14.5" ry="4.2" opacity=".4" />
        <ellipse cx="24" cy="31" rx="14.5" ry="4.2" opacity=".4" />
        <path d="M24 5v38" opacity=".85" />
      </g>
      <circle cx="17" cy="15" r="2.6" fill="var(--accent)" />
    </svg>
  );
}
