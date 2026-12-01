import { ArrowDownRight, CalendarDays } from "lucide-react"
import { StainedGlassPanel } from "./StainedGlassPanel"
import { FolkDivider } from "./FolkDivider"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-[3px] border-border" data-oid="49191c5b28" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,var(--accent)_0%,transparent_40%)] opacity-30" data-oid="1a25e7fd25" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-ds-2xl px-ds-lg py-ds-2xl lg:grid-cols-[1.15fr_0.85fr] lg:px-ds-2xl lg:py-ds-3xl" data-oid="64a64277d1">
        <div className="max-w-3xl" data-oid="ea8171e8c7">
          <p className="type-label flex items-center gap-ds-sm text-muted-foreground" data-oid="1eb258582a">
            <span aria-hidden="true" className="inline-block h-3 w-3 rotate-45 rounded-[2px] border-2 border-border bg-secondary" data-oid="ca4b4a3a1d" />
            independent growth &amp; lifecycle marketing for b2b saas
          </p>
          <h1 className="type-display mt-ds-lg text-5xl lg:text-display 2xl:text-[5.5rem]" data-oid="4a40fdc1eb">
            Fixing and filling leaky funnels since 2014
          </h1>
          <FolkDivider className="mt-ds-lg h-9" />
          <p className="type-body mt-ds-lg max-w-2xl text-xl text-muted-foreground" data-oid="5e426f6d01">
            I build lifecycle, demand gen, and AI-powered outbound for B2B SaaS. 12+ years at Segment, Retool, Apollo, and TLDR. No templates, no 40-slide strategy decks.
          </p>
          <div className="mt-ds-xl flex flex-wrap gap-ds-md" data-oid="fe923463d9">
            <a
              href="https://calendly.com/alanharris-io/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="ds-button ds-button-primary min-h-[56px] rounded-md border-[3px] border-border px-ds-lg text-base shadow-[5px_5px_0_0_var(--foreground)]" data-oid="34fef0b6ca"
            >
              <CalendarDays className="h-5 w-5" aria-hidden="true" data-oid="48b8cfaf05" />
              book a 30-min call
            </a>
            <a
              href="#results"
              className="ds-button ds-button-secondary min-h-[56px] rounded-md border-[3px] border-border px-ds-lg text-base shadow-[5px_5px_0_0_var(--foreground)]" data-oid="278e62daa9"
            >
              see what I've built
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" data-oid="b8f5528df6" />
            </a>
          </div>
          <p className="type-caption mt-ds-xl text-muted-foreground" data-oid="5e2d146a00">
            for founders and marketing leads at seed to series c saas &amp; dev tools
          </p>
        </div>
        <StainedGlassPanel />
      </div>
    </section>
  )
}
