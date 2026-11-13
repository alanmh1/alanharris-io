import { SiteNav } from "../components/SiteNav"
import { Hero } from "../components/Hero"
import { Intro } from "../components/Intro"
import { Logos } from "../components/Logos"
import { Services } from "../components/Services"
import { Receipts } from "../components/Receipts"
import { Process } from "../components/Process"
import { ClosingCta } from "../components/ClosingCta"
import { SiteFooter } from "../components/SiteFooter"

export default function Index() {
  return (
    <main className="min-h-screen scroll-smooth bg-background text-foreground" data-oid="fdeb5922f8" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SiteNav />
      <Hero />
      <Intro />
      <Logos />
      <Services />
      <Receipts />
      <Process />
      <ClosingCta />
      <SiteFooter />
    </main>
  )
}
