export type Accent = "templates" | "audits" | "automation";

export const accentStyles: Record<
  Accent,
  { text: string; bg: string; softBg: string; border: string; glow: string }
> = {
  templates: {
    text: "text-templates",
    bg: "bg-templates",
    softBg: "bg-templates/10",
    border: "border-templates/30",
    glow: "shadow-[0_0_40px_-12px_var(--color-templates)]",
  },
  audits: {
    text: "text-audits",
    bg: "bg-audits",
    softBg: "bg-audits/10",
    border: "border-audits/30",
    glow: "shadow-[0_0_40px_-12px_var(--color-audits)]",
  },
  automation: {
    text: "text-automation",
    bg: "bg-automation",
    softBg: "bg-automation/10",
    border: "border-automation/30",
    glow: "shadow-[0_0_40px_-12px_var(--color-automation)]",
  },
};
