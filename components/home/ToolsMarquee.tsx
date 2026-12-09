import { Marquee } from "@/components/ui";

const tools = [
  "Notion",
  "Zapier",
  "Make",
  "Slack",
  "Google Workspace",
  "Gmail",
  "Jira",
  "ClickUp",
  "Atlassian",
  "Microsoft Teams",
];

export default function ToolsMarquee() {
  return (
    <section aria-label="Tools we work with" className="relative border-y border-line py-10">
      <p className="mb-6 text-center font-mono text-xs font-medium uppercase tracking-widest text-ink-muted">
        Works with
      </p>
      <Marquee duration={40}>
        {tools.map((tool) => (
          <span
            key={tool}
            className="whitespace-nowrap rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-ink-muted"
          >
            {tool}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
