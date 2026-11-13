import { assetPath } from "../lib/assetPath"
import { PaneMark } from "./SectionLabel"

const RING_COLORS = [
  "var(--primary)",
  "var(--accent)",
  "var(--secondary)",
  "var(--success)",
  "hsl(260.2 53.4% 40.4%)",
  "hsl(221.7 69.7% 74.1%)",
]

function ringSegments(n: number, rOut: number, rIn: number, c: number) {
  const segs: { d: string; fill: string }[] = []
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2
    const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2
    const p = (r: number, a: number) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`
    segs.push({
      d: `M ${p(rOut, a0)} A ${rOut} ${rOut} 0 0 1 ${p(rOut, a1)} L ${p(rIn, a1)} A ${rIn} ${rIn} 0 0 0 ${p(rIn, a0)} Z`,
      fill: RING_COLORS[i % RING_COLORS.length],
    })
  }
  return segs
}

const SEGMENTS = ringSegments(18, 146, 116, 150)

export function Intro() {
  return (
    <section id="about" className="relative border-b-[3px] border-border bg-muted/40" data-oid="bacc357626" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[1440px] items-center gap-ds-2xl px-ds-lg py-ds-3xl lg:grid-cols-[0.8fr_1.2fr] lg:px-ds-2xl" data-oid="d40047d13f">
        <div className="relative mx-auto aspect-square w-full max-w-[420px]" data-oid="28904832d4">
          <svg viewBox="0 0 300 300" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" data-oid="9a4fcba19c" data-oid-text-editable="false" data-oid-text-source="element:circle|expression:f595f1e4266f">
            <circle cx="150" cy="150" r="148" fill="var(--foreground)" />
            {SEGMENTS.map((s, i) => (
              <path key={i} d={s.d} fill={s.fill} stroke="var(--foreground)" strokeWidth="3.5" strokeLinejoin="round" />
            ))}
          </svg>
          <div className="absolute inset-[11.5%] overflow-hidden rounded-full border-[4px] border-border bg-primary/30" data-oid="55b9a84817">
            <img
              src={assetPath("mercury-stock/adobe-stock-471842068-e236cd7f6e98.jpg")}
              alt="Portrait of Alan Harris smiling"
              className="h-full w-full object-cover object-[35%_center]"
              onError={(event) => {
                event.currentTarget.hidden = true
              }} data-oid="a5dd847c3b"
            />
          </div>
          <span aria-hidden="true" className="absolute -right-2 top-6 h-10 w-10 rotate-12 rounded-sm border-[3px] border-border bg-accent" data-oid="2859b51bd5" />
          <span aria-hidden="true" className="absolute -left-1 bottom-10 h-7 w-7 -rotate-12 rounded-sm border-[3px] border-border bg-secondary" data-oid="81711dde88" />
        </div>
        <div className="max-w-3xl" data-oid="b799626ad5">
          <p className="type-label flex items-center gap-ds-sm text-muted-foreground" data-oid="1ae105b0c6">
            <PaneMark className="bg-success" />
            about
          </p>
          <h2 className="type-display mt-ds-md text-5xl lg:text-6xl" data-oid="b0c239199e">hi, I'm Alan</h2>
          <p className="type-body mt-ds-lg text-2xl leading-snug" data-oid="2a10cc879f">
            Before marketing, I managed cafés in San Francisco, including Philz. It's still the best training I've had for figuring out why people walk in and leave without buying.
          </p>
          <p className="type-body mt-ds-md text-xl text-muted-foreground" data-oid="3637711760">
            Now I do that for SaaS funnels, from first signup to closed deal. On the side I built{" "}
            <a
              href="https://liftcamp.app"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline decoration-[3px] underline-offset-4 hover:text-secondary" data-oid="c986f8c1b3"
            >
              LiftCamp
            </a>
            , a strength-training app that's live on the App Store.
          </p>
        </div>
      </div>
    </section>
  )
}
