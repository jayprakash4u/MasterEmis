const glyphs = {
  institutions: (
    <>
      <path d="M3 24h22M5 24V12l9-6 9 6v12M3.5 13 14 6l10.5 7M11 24v-6h6v6" />
      <circle cx="14" cy="12.5" r="1.5" />
      <path d="M8 16v2m12-2v2M14 6V3h4" />
    </>
  ),
  students: (
    <>
      <path d="m2.75 11 11.25-5 11.25 5L14 16 2.75 11ZM7.5 13.15v5.2c3.4 3.2 9.6 3.2 13 0v-5.2" />
      <path d="M25.25 11v6.5m-1 2 1-2 1 2" />
    </>
  ),
  staff: (
    <>
      <circle cx="10" cy="8.5" r="3.25" />
      <path d="M3.5 22v-1.5a6.5 6.5 0 0 1 13 0V22M18 5.5a3.25 3.25 0 0 1 0 6.5m1 3a6.25 6.25 0 0 1 5.5 6.25V22" />
    </>
  ),
  uptime: (
    <>
      <path d="M14 3.75a17.5 17.5 0 0 0 8.75 3.5v6.1c0 4.35-3.4 8.15-8.75 10.9-5.35-2.75-8.75-6.55-8.75-10.9v-6.1A17.5 17.5 0 0 0 14 3.75Z" />
      <path d="M8.5 14h2.75l1.65-3.25 2.15 6.25 1.6-3h2.85" />
    </>
  ),
  support: (
    <>
      <path d="M5.5 16v-3.5a8.5 8.5 0 0 1 17 0V19a4.5 4.5 0 0 1-4.5 4.5h-2" />
      <rect x="4.5" y="13.5" width="4.5" height="6.5" rx="1.5" />
      <rect x="19" y="13.5" width="4.5" height="6.5" rx="1.5" />
      <path d="M13 23.5h3" />
    </>
  ),
};

export function HeroStatIcon({ name }: { name: keyof typeof glyphs }) {
  return (
    <svg className="hero-stat-icon" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {glyphs[name]}
    </svg>
  );
}
