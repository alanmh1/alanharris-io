import { Repeat, Radar, Database } from "lucide-react"
import { PaneMark } from "./SectionLabel"
import { FolkDivider } from "./FolkDivider"

export function Services() {
  return (
    <section id="help" className="relative border-b-[3px] border-border" data-oid="28388acf33" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1440px] px-ds-lg py-ds-3xl lg:px-ds-2xl" data-oid="f8123804bd">
        <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="0086390473">
          <div data-oid="713eb37185">
            <p className="type-label flex items-center gap-ds-sm text-muted-foreground" data-oid="f36f4bb7d1">
              <PaneMark className="bg-secondary" />
              how I can help
            </p>
            <h2 className="type-display mt-ds-md max-w-3xl text-5xl lg:text-6xl" data-oid="32e840517b">Three panes. Pick one, or the whole window.</h2>
          </div>
          <FolkDivider className="h-10" />
        </div>

        <div className="mt-ds-2xl grid gap-ds-lg lg:grid-cols-12 lg:grid-rows-2" data-oid="cd88bf3cc7">
          <article className="relative overflow-hidden rounded-lg border-[4px] border-border bg-primary/95 p-ds-xl text-primary-foreground shadow-[8px_8px_0_0_var(--foreground)] lg:col-span-7 lg:row-span-2 lg:p-ds-2xl" data-oid="1cc23d6f4d">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/25 via-transparent to-transparent" data-oid="e38d461274" />
            <svg viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-6 -right-6 h-64 w-64 opacity-40" aria-hidden="true" data-oid="8ac12a3e8d">
              <g stroke="var(--foreground)" strokeWidth="4" fill="var(--background)" fillOpacity="0.25">
                <polygon points="0,200 90,60 200,120 200,200" />
                <polygon points="90,60 200,0 200,120" />
                <polygon points="40,120 120,140 60,200" />
              </g>
            </svg>
            <div className="relative flex h-full flex-col" data-oid="f35e9a7cda">
              <div className="flex items-center justify-between" data-oid="65df998df0">
                <span className="grid h-14 w-14 place-items-center rounded-md border-[3px] border-border bg-accent text-accent-foreground" data-oid="41236ef1c8">
                  <Repeat className="h-7 w-7" aria-hidden="true" data-oid="0a3e12ddb4" />
                </span>
                <span className="type-display text-6xl opacity-60" data-oid="837036aabe">01</span>
              </div>
              <h3 className="type-display mt-ds-xl text-5xl" data-oid="fd9a7cfbc1">Lifecycle &amp; activation</h3>
              <p className="type-body mt-ds-md max-w-xl text-xl opacity-90" data-oid="e5a0c8e5f5">Most signups never see the good part. I fix the path between “created an account” and “can't live without it.”</p>
              <ul className="type-body mt-ds-xl grid gap-ds-sm text-lg sm:grid-cols-2" data-oid="eb5d0af03a">
                <li className="rounded-md border-[3px] border-border bg-background/15 px-ds-md py-ds-sm" data-oid="ce7970f023">Onboarding audits</li>
                <li className="rounded-md border-[3px] border-border bg-background/15 px-ds-md py-ds-sm" data-oid="ffb2030d7e">Welcome &amp; activation flows</li>
                <li className="rounded-md border-[3px] border-border bg-background/15 px-ds-md py-ds-sm" data-oid="8ccecf507d">PQL scoring</li>
                <li className="rounded-md border-[3px] border-border bg-background/15 px-ds-md py-ds-sm" data-oid="328d828c1c">Win-back for dormant users</li>
              </ul>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-lg border-[4px] border-border bg-secondary/95 p-ds-xl text-secondary-foreground shadow-[8px_8px_0_0_var(--foreground)] lg:col-span-5" data-oid="0ccca4cb02">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/25 via-transparent to-transparent" data-oid="b27ae1fa66" />
            <div className="relative" data-oid="35669fd71a">
              <div className="flex items-center justify-between" data-oid="173a651372">
                <span className="grid h-12 w-12 place-items-center rounded-md border-[3px] border-border bg-accent text-accent-foreground" data-oid="ed3a3601fe">
                  <Radar className="h-6 w-6" aria-hidden="true" data-oid="3ba4236bed" />
                </span>
                <span className="type-display text-5xl opacity-60" data-oid="a120328d78">02</span>
              </div>
              <h3 className="type-heading mt-ds-lg text-4xl font-bold" data-oid="f640bea154">Demand gen &amp; outbound</h3>
              <p className="type-body mt-ds-md text-lg opacity-95" data-oid="8161b43c8a">Signal-based outbound, per-lead personalization with Claude, sequence automation, LinkedIn and Google ads, and event demand gen.</p>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-lg border-[4px] border-border bg-success/95 p-ds-xl text-success-foreground shadow-[8px_8px_0_0_var(--foreground)] lg:col-span-5" data-oid="a1691d7c1a">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/25 via-transparent to-transparent" data-oid="52a49679cf" />
            <div className="relative" data-oid="0955fa08de">
              <div className="flex items-center justify-between" data-oid="57b08c45fa">
                <span className="grid h-12 w-12 place-items-center rounded-md border-[3px] border-border bg-accent text-accent-foreground" data-oid="aedda0c573">
                  <Database className="h-6 w-6" aria-hidden="true" data-oid="93e3fdf744" />
                </span>
                <span className="type-display text-5xl opacity-60" data-oid="ac44789780">03</span>
              </div>
              <h3 className="type-heading mt-ds-lg text-4xl font-bold" data-oid="cfa32385f6">Growth data &amp; ops</h3>
              <p className="type-body mt-ds-md text-lg opacity-95" data-oid="62cbad31ae">Instrumentation audits, cohorts, and CRM and lead routing in HubSpot, Salesforce, Clay, and Zapier. The plumbing nobody brags about.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
