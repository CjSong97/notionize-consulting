import type { ReactNode } from "react";
import { ArrowRight, Bot, Check, FileText, Sparkles, Zap } from "lucide-react";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";

/*
 * Stylised, obviously illustrative Notion mocks (pure HTML/CSS). Every mock is
 * decorative (aria-hidden) and carries a "Sample" corner label; rows are
 * generic and the audit uses unlabelled-value bars, never scores.
 */

type MockProps = { accent: Accent };

function MockShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-full overflow-hidden rounded-xl border border-line bg-canvas/60 p-3 ${className}`}
    >
      <span className="absolute right-2 top-2 z-10 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-widest text-ink-muted">
        Sample
      </span>
      {children}
    </div>
  );
}

function Bar({ className = "" }: { className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-line ${className}`} />;
}

function Tag({ accent, children }: { accent: Accent; children: ReactNode }) {
  const s = accentStyles[accent];
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[9px] font-medium ${s.softBg} ${s.border} ${s.text}`}
    >
      {children}
    </span>
  );
}

function ViewTabs({ accent, views }: { accent: Accent; views: string[] }) {
  return (
    <div className="mb-3 flex items-center gap-3 border-b border-line pb-2 pr-16 text-[10px] text-ink-muted">
      {views.map((view, i) => (
        <span
          key={view}
          className={i === 0 ? `relative font-medium text-ink` : undefined}
        >
          {view}
          {i === 0 && (
            <span
              className={`absolute -bottom-[9px] left-0 h-0.5 w-full rounded-full ${accentStyles[accent].bg}`}
            />
          )}
        </span>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- Kanban */

const kanbanColumns = [
  { name: "To do", cards: [["Ops", "w-4/5"], ["Hiring", "w-3/5"]] },
  { name: "In progress", cards: [["OKR", "w-full"], ["Wiki", "w-2/3"]] },
  { name: "Done", cards: [["Launch", "w-3/4"]] },
] as const;

export function MockKanban({ accent }: MockProps) {
  const s = accentStyles[accent];
  return (
    <MockShell>
      <ViewTabs accent={accent} views={["Board", "Timeline", "Team"]} />
      <div className="grid grid-cols-3 gap-2">
        {kanbanColumns.map((column, ci) => (
          <div key={column.name} className="min-w-0 rounded-lg bg-surface/60 p-1.5">
            <div className="mb-1.5 flex items-center gap-1.5 px-0.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${ci === 1 ? s.bg : ci === 2 ? "bg-automation" : "bg-line"}`}
              />
              <span className="truncate text-[10px] font-medium text-ink">{column.name}</span>
            </div>
            <div className="space-y-1.5">
              {column.cards.map(([tag, width], i) => (
                <div
                  key={`${tag}-${i}`}
                  className={`rounded-md border bg-surface p-1.5 ${
                    ci === 1 && i === 0 ? `${s.border} ${s.glow}` : "border-line"
                  }`}
                >
                  <Bar className={`mb-1 bg-ink-muted/40 ${width}`} />
                  <Bar className="mb-1.5 w-2/5" />
                  <div className="flex items-center justify-between gap-1">
                    <Tag accent={accent}>{tag}</Tag>
                    <span className="bg-brand-gradient h-3 w-3 shrink-0 rounded-full ring-2 ring-surface" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MockShell>
  );
}

/* -------------------------------------------------------------- Calendar */

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const events: Record<number, { label: string; row: number; strong?: boolean }[]> = {
  0: [{ label: "Video", row: 0, strong: true }],
  1: [{ label: "Draft", row: 1 }],
  2: [{ label: "Email", row: 0, strong: true }, { label: "Ideas", row: 2 }],
  3: [{ label: "Edit", row: 1 }],
  4: [{ label: "Post", row: 0, strong: true }],
  5: [{ label: "Audio", row: 2 }],
};

export function MockCalendar({ accent }: MockProps) {
  const s = accentStyles[accent];
  return (
    <MockShell>
      <ViewTabs accent={accent} views={["Calendar", "Idea bank", "Pipeline"]} />
      <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
        {days.map((day, d) => (
          <div key={day} className="min-w-0">
            <p className="mb-1 truncate text-center font-mono text-[9px] uppercase text-ink-muted">
              {day}
            </p>
            <div className="flex h-[118px] flex-col gap-1 rounded-md border border-line bg-surface/50 p-0.5 sm:p-1">
              {[0, 1, 2].map((row) => {
                const event = events[d]?.find((e) => e.row === row);
                if (!event) return <span key={row} className="h-[30px]" />;
                return (
                  <span
                    key={row}
                    className={`flex h-[30px] items-start overflow-hidden rounded px-0.5 pt-1 text-[7px] font-medium leading-none tracking-tight sm:px-1 sm:text-[8.5px] sm:tracking-normal ${
                      event.strong ? `${s.bg} text-navy-deep` : `${s.softBg} ${s.text} border ${s.border}`
                    }`}
                  >
                    {event.label}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </MockShell>
  );
}

/* -------------------------------------------------------------- Database */

const dbRows = [
  { client: "Client A", status: "In progress", strong: true },
  { client: "Client B", status: "Proposal" },
  { client: "Studio C", status: "Invoiced" },
];

export function MockDatabase({ accent }: MockProps) {
  const s = accentStyles[accent];
  return (
    <MockShell>
      <ViewTabs accent={accent} views={["Clients", "Projects", "Invoices"]} />
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[1.1fr_1.2fr_1fr_0.7fr] gap-2 border-b border-line bg-surface/70 px-2 py-1.5 font-mono text-[9px] uppercase tracking-wide text-ink-muted">
          <span>Client</span>
          <span>Project</span>
          <span>Status</span>
          <span>Due</span>
        </div>
        {dbRows.map((row, i) => (
          <div
            key={row.client}
            className={`grid grid-cols-[1.1fr_1.2fr_1fr_0.7fr] items-center gap-2 px-2 py-[7px] ${
              i < dbRows.length - 1 ? "border-b border-line" : ""
            }`}
          >
            <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-ink">
              <FileText className="h-3 w-3 shrink-0 text-ink-muted" />
              <span className="truncate">{row.client}</span>
            </span>
            <Bar className={i % 2 ? "w-3/5" : "w-4/5"} />
            <span>
              {row.strong ? (
                <span
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[9px] font-medium text-navy-deep ${s.bg}`}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  {row.status}
                </span>
              ) : (
                <Tag accent={accent}>{row.status}</Tag>
              )}
            </span>
            <Bar className="w-3/4" />
          </div>
        ))}
      </div>
    </MockShell>
  );
}

/* ----------------------------------------------------------------- Audit */

const auditAreas = [
  { label: "Structure", width: "w-[82%]" },
  { label: "Navigation", width: "w-[64%]" },
  { label: "Databases", width: "w-[73%]" },
  { label: "Automations", width: "w-[46%]" },
];

export function MockAudit({ accent }: MockProps) {
  const s = accentStyles[accent];
  return (
    <MockShell>
      <ViewTabs accent={accent} views={["Audit report", "Plan", "Quick wins"]} />
      <div className="grid grid-cols-[1.35fr_1fr] gap-3">
        <div className="space-y-2.5">
          {auditAreas.map((area) => (
            <div key={area.label}>
              <p className="mb-1 text-[10px] font-medium text-ink">{area.label}</p>
              <div className="h-2 overflow-hidden rounded-full bg-surface-raised">
                <div className={`h-full rounded-full ${s.bg} ${area.width}`} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-line bg-surface/60 p-2">
          <p className="mb-2 font-mono text-[9px] uppercase tracking-wide text-ink-muted">
            Quick wins
          </p>
          {["w-4/5", "w-3/5", "w-2/3"].map((width, i) => (
            <div key={width} className="mb-2 flex items-center gap-1.5">
              <span
                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded ${
                  i < 2 ? `${s.bg} text-navy-deep` : `border ${s.border}`
                }`}
              >
                {i < 2 && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
              </span>
              <Bar className={width} />
            </div>
          ))}
        </div>
      </div>
    </MockShell>
  );
}

/* ------------------------------------------------------------------ Flow */

const flowNodes = [
  { step: "Trigger", label: "Form reply", Icon: Zap },
  { step: "AI", label: "Summarise", Icon: Sparkles },
  { step: "Notion", label: "Create page", Icon: FileText },
];

const dash = {
  backgroundImage:
    "linear-gradient(to right, currentColor 0 6px, transparent 6px 12px)",
  backgroundSize: "12px 2px",
  backgroundRepeat: "repeat-x",
  backgroundPositionY: "center",
} as const;

export function MockFlow({ accent }: MockProps) {
  const s = accentStyles[accent];
  return (
    <MockShell>
      <ViewTabs accent={accent} views={["Workflow", "Runs", "Prompts"]} />
      <div className="flex items-center gap-1 pt-1">
        {flowNodes.map(({ step, label, Icon }, i) => (
          <div key={step} className="flex min-w-0 flex-1 items-center gap-1">
            <div
              className={`min-w-0 flex-1 rounded-lg border bg-surface p-2 ${
                i === 1 ? `${s.border} ${s.glow}` : "border-line"
              }`}
            >
              <span
                className={`mb-1.5 flex h-6 w-6 items-center justify-center rounded-md ${s.softBg} ${s.text}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <p className="font-mono text-[8.5px] uppercase tracking-wide text-ink-muted">{step}</p>
              <p className="text-[10px] font-medium leading-tight text-ink">{label}</p>
            </div>
            {i < flowNodes.length - 1 && (
              <span className={`flex shrink-0 items-center ${s.text}`}>
                <span className="animate-flow-dash block h-0.5 w-2.5 sm:w-4" style={dash} />
                <ArrowRight className="-ml-1 h-3 w-3" />
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2.5 rounded-lg border border-line bg-surface/60 px-2 py-1.5">
        <div className="mb-1.5 flex items-center gap-1.5">
          <Bot className={`h-3 w-3 ${s.text}`} />
          <p className="font-mono text-[9px] uppercase tracking-wide text-ink-muted">Recent runs</p>
        </div>
        {["w-3/5", "w-2/5"].map((width) => (
          <div key={width} className="flex items-center gap-2 py-0.5">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.bg}`} />
            <Bar className={width} />
            <span className="ml-auto">
              <Tag accent={accent}>Done</Tag>
            </span>
          </div>
        ))}
      </div>
    </MockShell>
  );
}
