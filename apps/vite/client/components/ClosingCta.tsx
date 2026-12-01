import { CalendarDays } from "lucide-react"

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-border bg-primary text-primary-foreground" data-oid="0618b8b9a8" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true" data-oid="ce827ac2b1"
      >
        <g stroke="var(--foreground)" strokeWidth="4" strokeLinejoin="round">
          <polygon points="0,0 260,0 180,190 0,140" fill="hsl(227.5 72% 21%)" fillOpacity="0.6" />
          <polygon points="0,140 180,190 120,420 0,420" fill="hsl(223.9 65.1% 50.6%)" fillOpacity="0.5" />
          <polygon points="180,190 260,0 420,120 330,300" fill="hsl(260.2 53.4% 40.4%)" fillOpacity="0.35" />
          <polygon points="120,420 180,190 330,300 300,420" fill="hsl(227.5 72% 21%)" fillOpacity="0.4" />
          <polygon points="1440,0 1180,0 1250,160 1440,210" fill="hsl(223.9 65.1% 50.6%)" fillOpacity="0.5" />
          <polygon points="1180,0 1020,110 1110,280 1250,160" fill="hsl(227.5 72% 21%)" fillOpacity="0.5" />
          <polygon points="1250,160 1110,280 1170,420 1440,420 1440,210" fill="hsl(260.2 53.4% 40.4%)" fillOpacity="0.4" />
          <polygon points="1110,280 1020,110 960,420 1170,420" fill="hsl(223.9 65.1% 50.6%)" fillOpacity="0.3" />
          <polygon points="1290,60 1340,40 1360,110 1310,120" fill="var(--accent)" />
          <polygon points="90,300 130,280 140,330" fill="var(--accent)" />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/15 via-transparent to-transparent" data-oid="5736bc3c0f" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-ds-lg py-ds-3xl text-center" data-oid="8d59d34746">
        <h2 className="type-display text-5xl lg:text-display" data-oid="4a1812da59">Got a leaky funnel? Let's fix it.</h2>
        <p className="type-body mt-ds-lg max-w-xl text-xl opacity-90" data-oid="1f7820b1a8">Thirty minutes, no pitch deck. Tell me where people drop off and I'll tell you what I'd try first.</p>
        <a
          href="https://calendly.com/alanharris-io/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="ds-button mt-ds-xl min-h-[60px] rounded-md border-[3px] border-border bg-accent px-ds-xl text-lg text-accent-foreground shadow-[6px_6px_0_0_var(--foreground)] hover:bg-background" data-oid="d5aa8cb42a"
        >
          <CalendarDays className="h-5 w-5" aria-hidden="true" data-oid="d6d04e74c0" />
          book a 30-min call
        </a>
      </div>
    </section>
  )
}
