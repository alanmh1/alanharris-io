import { PaneMark } from "./SectionLabel"

export function Receipts() {
  return (
    <section id="results" className="relative border-b-[3px] border-border bg-muted/40" data-oid="ebbd688eca" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[1440px] gap-ds-2xl px-ds-lg py-ds-3xl lg:grid-cols-[0.35fr_0.65fr] lg:px-ds-2xl" data-oid="b5a90bcdec">
        <div className="lg:sticky lg:top-32 lg:self-start" data-oid="14064c96f2">
          <p className="type-label flex items-center gap-ds-sm text-muted-foreground" data-oid="e2dea027dc">
            <PaneMark className="bg-accent" />
            receipts
          </p>
          <h2 className="type-display mt-ds-md text-5xl lg:text-6xl" data-oid="d16996c4ca">Numbers, not adjectives.</h2>
          <p className="type-body mt-ds-lg max-w-md text-xl text-muted-foreground" data-oid="1c91c53bd2">A few things I built and then measured. Happy to walk you through how each one works on a call.</p>
        </div>

        <div className="grid gap-[4px] overflow-hidden rounded-xl border-[4px] border-border bg-foreground shadow-[10px_10px_0_0_var(--foreground)] md:grid-cols-12 md:grid-rows-[repeat(3,minmax(170px,auto))]" data-oid="9577392a31">
          <div className="@container relative flex min-w-0 flex-col justify-end bg-accent p-ds-lg sm:p-ds-xl text-accent-foreground md:col-span-7 md:row-span-2" data-oid="d63b50c54a">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/40 via-transparent to-transparent" data-oid="22dcc1a98f" />
            <p className="type-display relative whitespace-nowrap text-5xl @3xs:text-6xl @2xs:text-7xl @sm:text-8xl @md:text-[8rem]" data-oid="afe92b6590">$240K</p>
            <p className="type-body relative mt-ds-sm max-w-sm text-xl" data-oid="469087ebec">pipeline from an AI outbound engine I built from scratch</p>
          </div>
          <div className="relative flex min-w-0 flex-col justify-end bg-[hsl(260.2_53.4%_40.4%)] p-ds-lg text-primary-foreground md:col-span-5" data-oid="3cbf1946c9">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/20 via-transparent to-transparent" data-oid="5f56ba4612" />
            <p className="type-display relative text-6xl" data-oid="72d0ba86dc">3x</p>
            <p className="type-body relative mt-ds-xs text-lg" data-oid="ddb0a3e1e4">reply rate from personalized outbound</p>
          </div>
          <div className="@container relative flex min-w-0 flex-col justify-end bg-success p-ds-lg text-success-foreground md:col-span-5 md:row-span-2" data-oid="36407df3e9">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/20 via-transparent to-transparent" data-oid="3c1ad52ba6" />
            <p className="type-display relative whitespace-nowrap text-4xl @3xs:text-5xl @2xs:text-6xl @xs:text-7xl" data-oid="34ec82a525">&lt;15 min</p>
            <p className="type-body relative mt-ds-xs text-lg" data-oid="ec29e2a02f">lead response time, cut down from hours</p>
          </div>
          <div className="relative flex min-w-0 flex-col justify-end bg-secondary p-ds-lg text-secondary-foreground md:col-span-4" data-oid="d1025762f0">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/20 via-transparent to-transparent" data-oid="95dee1e12d" />
            <p className="type-display relative text-6xl" data-oid="6eb461aabf">4x</p>
            <p className="type-body relative mt-ds-xs text-lg" data-oid="00506d25fc">reactivation of dormant users vs. a control group</p>
          </div>
          <div aria-hidden="true" className="relative hidden overflow-hidden bg-primary md:col-span-3 md:block" data-oid="4fcbafef0a">
            <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" data-oid="7234799598">
              <g stroke="var(--foreground)" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
                <polygon points="0,0 92,0 58,74 0,96" fill="var(--primary)" vectorEffect="non-scaling-stroke" />
                <polygon points="92,0 200,0 200,62 128,88 58,74" fill="hsl(227.5 72% 21%)" vectorEffect="non-scaling-stroke" />
                <polygon points="0,96 58,74 84,138 0,170" fill="hsl(260.2 53.4% 40.4%)" vectorEffect="non-scaling-stroke" />
                <polygon points="58,74 128,88 84,138" fill="var(--accent)" vectorEffect="non-scaling-stroke" />
                <polygon points="128,88 200,62 200,148 150,160 84,138" fill="var(--secondary)" vectorEffect="non-scaling-stroke" />
                <polygon points="0,170 84,138 150,160 120,200 0,200" fill="var(--primary)" vectorEffect="non-scaling-stroke" />
                <polygon points="150,160 200,148 200,200 120,200" fill="var(--success)" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/25 via-transparent to-foreground/15" data-oid="bbc4ac21a0" />
          </div>
        </div>
      </div>
    </section>
  )
}
