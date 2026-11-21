/** Mark: three orbits around a seed point, part attractor and part leaf venation. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.3">
        <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(-30 24 24)" />
        <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(30 24 24)" />
        <ellipse cx="24" cy="24" rx="20" ry="8.5" transform="rotate(90 24 24)" opacity=".55" />
        <ellipse cx="24" cy="24" rx="12" ry="4.5" transform="rotate(-30 24 24)" opacity=".5" />
      </g>
      <circle cx="24" cy="24" r="2.6" fill="var(--accent)" />
    </svg>
  );
}
