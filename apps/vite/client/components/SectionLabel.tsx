import { cn } from "@vibe/ui"

export function PaneMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-3 w-3 rotate-45 rounded-[2px] border-2 border-border", className)} data-oid="769f935266" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
    />
  )
}
