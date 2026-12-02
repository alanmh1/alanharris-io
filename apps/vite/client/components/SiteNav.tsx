export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-border bg-background/90 backdrop-blur" data-oid="77dddddef0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-ds-md px-ds-lg py-ds-md lg:px-ds-2xl" aria-label="Main" data-oid="36b8b02730">
        <a href="#top" className="flex items-center gap-ds-sm" data-oid="2e916f5e11">
          <span aria-hidden="true" className="relative grid h-8 w-8 grid-cols-2 overflow-hidden rounded-sm border-[3px] border-border" data-oid="3f69312386">
            <span className="bg-primary" data-oid="71a076d95e" />
            <span className="bg-[hsl(260.2_53.4%_40.4%)]" data-oid="e3d4ee2006" />
            <span className="bg-success" data-oid="de21121dd1" />
            <span className="bg-secondary" data-oid="5986671f32" />
            <svg viewBox="0 0 26 26" className="absolute inset-0 h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <g stroke="var(--foreground)" strokeWidth="5.5">
                <path d="M4 20 L10 12.5 L14 16 L20.5 7" />
                <path d="M15 6.5 H21 V12.5" />
              </g>
              <g stroke="var(--accent)" strokeWidth="2.5">
                <path d="M4 20 L10 12.5 L14 16 L20.5 7" />
                <path d="M15 6.5 H21 V12.5" />
              </g>
            </svg>
          </span>
          <span className="type-heading text-2xl font-bold" data-oid="8e32cd1093">alan harris</span>
        </a>
        <ul className="hidden items-center gap-ds-xl md:flex" data-oid="9d10d2c1c1">
          <li data-oid="2da94293f3">
            <a href="#work" className="type-label underline-offset-4 hover:underline" data-oid="9231d8dcb5">work</a>
          </li>
          <li data-oid="4d938bd143">
            <a href="#results" className="type-label underline-offset-4 hover:underline" data-oid="a0825d253c">results</a>
          </li>
          <li data-oid="e5477852cc">
            <a href="#about" className="type-label underline-offset-4 hover:underline" data-oid="2e5c27eece">about</a>
          </li>
        </ul>
        <a
          href="https://calendly.com/alanharris-io/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="ds-button ds-button-primary rounded-md border-[3px] border-border px-ds-md" data-oid="82823d8099"
        >
          book a 30-min call
        </a>
      </nav>
    </header>
  )
}
