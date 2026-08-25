const cols = [
  {
    title: 'Showcase',
    items: [
      { label: 'Product', href: '#product' },
      { label: 'How it works', href: '#how' },
      { label: 'Vision', href: '#vision' },
      { label: 'Benefits', href: '#benefits' },
    ],
  },
  {
    title: 'About',
    items: [
      { label: 'Mission', href: '#vision' },
      { label: 'Capabilities', href: '#product' },
      { label: 'User journey', href: '#how' },
      { label: 'Outcomes', href: '#benefits' },
    ],
  },
];

function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="ta-foot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B4DFF" />
          <stop offset="100%" stopColor="#0D9F8F" />
        </linearGradient>
      </defs>
      <rect rx="8" width="32" height="32" fill="url(#ta-foot)" />
      <path d="M9 22V10l7 8 7-8v12h-3V15l-4 5-4-5v7z" fill="white" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-canvas-soft">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#top" className="flex items-center gap-2.5 select-none">
              <LogoMark />
              <span className="font-display text-lg font-bold tracking-tight text-ink-900">
                TuneAlgo
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-sub">
              A product showcase for TuneAlgo — a personal algorithm for social media. This site is
              informational only.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="font-mono text-micro uppercase text-fg-muted">{col.title}</div>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((it) => (
                  <li key={it.label}>
                    <a
                      href={it.href}
                      className="text-sm text-fg-sub transition-colors hover:text-ink-900"
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-fg-muted">© 2026 TuneAlgo. Product demonstration.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-fg-muted">
            <span>WCAG 2.1 AA</span>
            <span className="h-1 w-1 rounded-full bg-ink-200" aria-hidden />
            <span>Privacy by design</span>
            <span className="h-1 w-1 rounded-full bg-ink-200" aria-hidden />
            <span>No commerce on this site</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
