export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <path d="M16 2 29 9.5v13L16 30 3 22.5v-13Z" fill="none" stroke="url(#lg)" strokeWidth="2.2" />
      <path d="M10 11h12M16 11v12" stroke="url(#lg)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="23" r="1.8" fill="var(--accent)" />
    </svg>
  );
}
