import type { ReactNode } from "react";
import { FileText, Home, Inbox, Lock, Search, Settings } from "lucide-react";

const sidebarItems = [
  { label: "Home", Icon: Home },
  { label: "Inbox", Icon: Inbox },
  { label: "Search", Icon: Search },
  { label: "Settings", Icon: Settings },
];

const pageSkeletons = ["w-16", "w-20", "w-12", "w-[4.5rem]"];

/**
 * Decorative browser + Notion-style window chrome around the showcase slides.
 * The chrome is aria-hidden; only `children` (the slide) is exposed.
 */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.04)_inset]">
      {/* Title bar */}
      <div
        aria-hidden="true"
        className="relative flex h-11 items-center gap-3 border-b border-line bg-canvas/80 px-4"
      >
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-7 min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface/80 px-3 sm:max-w-xs">
          <Lock className="h-3 w-3 shrink-0 text-ink-muted" />
          <span className="truncate font-mono text-[11px] text-ink-muted">{url}</span>
        </div>
        <div className="hidden w-[46px] sm:block" />
      </div>

      <div className="flex">
        {/* Faux Notion sidebar */}
        <div
          aria-hidden="true"
          className="hidden w-44 shrink-0 flex-col gap-1 border-r border-line bg-canvas/50 p-3 sm:flex"
        >
          <div className="mb-2 flex items-center gap-2 px-1.5">
            <span className="bg-brand-gradient flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold text-white">
              N
            </span>
            <span className="truncate text-xs font-semibold text-ink">Notionize</span>
          </div>
          {sidebarItems.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-md px-1.5 py-1 text-[11px] text-ink-muted"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </div>
          ))}
          <p className="mb-1 mt-3 px-1.5 font-mono text-[9px] uppercase tracking-widest text-ink-muted/70">
            Workspace
          </p>
          {pageSkeletons.map((width, i) => (
            <div
              key={width}
              className={`flex items-center gap-2 rounded-md px-1.5 py-1 ${i === 0 ? "bg-surface-raised" : ""}`}
            >
              <FileText className="h-3.5 w-3.5 text-ink-muted/80" />
              <span className={`h-1.5 rounded-full bg-line ${width}`} />
            </div>
          ))}
        </div>

        {/* Page body */}
        <div className="relative min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
