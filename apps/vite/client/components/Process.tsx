import { Search, Hammer, KeyRound } from "lucide-react"
import { PaneMark } from "./SectionLabel"
import { FolkDivider } from "./FolkDivider"

export function Process() {
  return (
    <section id="process" className="relative border-b-[3px] border-border" data-oid="c438ae9020" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1440px] px-ds-lg py-ds-3xl lg:px-ds-2xl" data-oid="6ef7acae73">
        <p className="type-label flex items-center gap-ds-sm text-muted-foreground" data-oid="8ca444ba9b">
          <PaneMark className="bg-[hsl(260.2_53.4%_40.4%)]" />
          how it works
        </p>
        <h2 className="type-display mt-ds-md max-w-3xl text-5xl lg:text-6xl" data-oid="9dff987c1b">Three months, then you're cooking.</h2>

        <div className="relative mt-ds-2xl" data-oid="6644b93564">
          <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-10 hidden h-[4px] bg-foreground lg:block" data-oid="baf4900b54" />
          <ol className="relative grid gap-ds-xl lg:grid-cols-3" data-oid="91cdecf39b">
            <li className="relative flex flex-col" data-oid="634befade1">
              <span className="relative grid h-20 w-20 place-items-center rounded-full border-[4px] border-border bg-primary text-primary-foreground" data-oid="018da72691">
                <Search className="h-8 w-8" aria-hidden="true" data-oid="27434823bf" />
              </span>
              <div className="mt-ds-lg flex-1 rounded-lg border-[3px] border-border bg-primary/10 p-ds-lg" data-oid="a3cc624186">
                <p className="type-caption font-semibold uppercase tracking-widest text-primary" data-oid="6b46257eb0">weeks 1 to 2</p>
                <h3 className="type-heading mt-ds-xs text-4xl font-bold" data-oid="f40dcbc4d7">Audit</h3>
                <p className="type-body mt-ds-sm text-muted-foreground" data-oid="352b4e26f3">I dig through your funnel, data, and tooling. You get a short list of what's leaking and what to fix first.</p>
              </div>
            </li>
            <li className="relative flex flex-col" data-oid="59cb7a8669">
              <span className="relative grid h-20 w-20 place-items-center rounded-full border-[4px] border-border bg-secondary text-secondary-foreground" data-oid="1858102752">
                <Hammer className="h-8 w-8" aria-hidden="true" data-oid="f18769bfbf" />
              </span>
              <div className="mt-ds-lg flex-1 rounded-lg border-[3px] border-border bg-secondary/10 p-ds-lg" data-oid="f1f434cce3">
                <p className="type-caption font-semibold uppercase tracking-widest text-secondary" data-oid="cbcf6e6d98">months 1 to 2</p>
                <h3 className="type-heading mt-ds-xs text-4xl font-bold" data-oid="14e0c18d49">Build</h3>
                <p className="type-body mt-ds-sm text-muted-foreground" data-oid="ec2f105b04">I build the flows, sequences, and routing myself. Weekly check-ins, real numbers, no status theater.</p>
              </div>
            </li>
            <li className="relative flex flex-col" data-oid="a621301133">
              <span className="relative grid h-20 w-20 place-items-center rounded-full border-[4px] border-border bg-success text-success-foreground" data-oid="c6037973c8">
                <KeyRound className="h-8 w-8" aria-hidden="true" data-oid="84597893e1" />
              </span>
              <div className="mt-ds-lg flex-1 rounded-lg border-[3px] border-border bg-success/10 p-ds-lg" data-oid="826c93fb1d">
                <p className="type-caption font-semibold uppercase tracking-widest text-success" data-oid="8e3dadaf0c">month 3</p>
                <h3 className="type-heading mt-ds-xs text-4xl font-bold" data-oid="9610eed98e">Run and hand off</h3>
                <p className="type-body mt-ds-sm text-muted-foreground" data-oid="308afda47a">We run it together, tune what's working, and I hand your team the keys and the docs.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="mt-ds-2xl flex flex-wrap items-center gap-ds-md" data-oid="20765fac2b">
          <FolkDivider className="h-7" />
          <p className="type-label text-muted-foreground" data-oid="6e5d104e08">Monthly retainers. Remote. Based in Oakland.</p>
        </div>
      </div>
    </section>
  )
}
