import { cn } from "@vibe/ui"

export function FolkDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 40"
      className={cn("pointer-events-none h-8 w-auto", className)}
      aria-hidden="true" data-oid="db780e8998" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
    >
      <line x1="0" y1="20" x2="70" y2="20" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
      <line x1="170" y1="20" x2="240" y2="20" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
      <g stroke="var(--foreground)" strokeWidth="1.5" strokeLinejoin="round">
        <g>
          <path d="M110 20 C 98 4, 82 4, 76 13 C 72 19, 80 22, 83 16 C 90 12, 100 14, 110 20 Z" fill="var(--secondary)" />
          <path d="M110 20 C 98 36, 82 36, 76 27 C 72 21, 80 18, 83 24 C 90 28, 100 26, 110 20 Z" fill="var(--success)" />
          <circle cx="66" cy="20" r="3.5" fill="var(--accent)" />
        </g>
        <g transform="translate(240 0) scale(-1 1)">
          <path d="M110 20 C 98 4, 82 4, 76 13 C 72 19, 80 22, 83 16 C 90 12, 100 14, 110 20 Z" fill="var(--secondary)" />
          <path d="M110 20 C 98 36, 82 36, 76 27 C 72 21, 80 18, 83 24 C 90 28, 100 26, 110 20 Z" fill="var(--success)" />
          <circle cx="66" cy="20" r="3.5" fill="var(--accent)" />
        </g>
        <ellipse cx="120" cy="11" rx="4.5" ry="8" fill="var(--accent)" />
        <ellipse cx="120" cy="29" rx="4.5" ry="8" fill="var(--accent)" />
        <ellipse cx="111" cy="20" rx="8" ry="4.5" fill="var(--primary)" />
        <ellipse cx="129" cy="20" rx="8" ry="4.5" fill="var(--primary)" />
        <circle cx="120" cy="20" r="4" fill="var(--secondary)" />
      </g>
    </svg>
  )
}
