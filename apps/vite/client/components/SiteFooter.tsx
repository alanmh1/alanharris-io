import { Mail, Linkedin } from "lucide-react"
import { FolkDivider } from "./FolkDivider"

export function SiteFooter() {
  return (
    <footer className="bg-background" data-oid="1086875e72" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-ds-lg px-ds-lg py-ds-xl lg:flex-row lg:items-center lg:justify-between lg:px-ds-2xl" data-oid="92310ed989">
        <div className="flex flex-wrap items-center gap-ds-lg" data-oid="a21f0eca37">
          <a href="mailto:hello@alanharris.io" className="type-label flex items-center gap-ds-sm underline-offset-4 hover:underline" data-oid="96f15feebd">
            <Mail className="h-5 w-5" aria-hidden="true" data-oid="e7fbc0e6bb" />
            hello@alanharris.io
          </a>
          <a
            href="https://www.linkedin.com/in/alanharris1"
            target="_blank"
            rel="noreferrer"
            className="type-label flex items-center gap-ds-sm underline-offset-4 hover:underline" data-oid="dd72f35c9b"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" data-oid="4d329c58fd" />
            LinkedIn
          </a>
        </div>
        <FolkDivider className="hidden h-7 lg:block" />
        <p className="type-caption text-muted-foreground" data-oid="804365144d">© 2026 Alan Harris. Hand-cut in Oakland.</p>
      </div>
    </footer>
  )
}
