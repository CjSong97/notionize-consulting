import type { Accent } from "@/lib/accents";

export type ShowcaseSlide = {
  id: string;
  kind: "template" | "service";
  title: string;
  subtitle: string;
  accent: Accent;
  price?: string;
  mock: "database" | "kanban" | "calendar" | "audit" | "flow";
  cta: { label: string; href: string; external?: boolean };
  image?: string;
};

export const NOTION_PROFILE_URL = "https://www.notion.com/@nconsulting";

const templateCta = { label: "Get template →", href: NOTION_PROFILE_URL, external: true };

export const showcaseSlides: ShowcaseSlide[] = [
  {
    id: "startup-ops",
    kind: "template",
    title: "Startup Operations Hub",
    subtitle:
      "All-in-one workspace for early-stage startups to manage projects, tasks, and team collaboration.",
    accent: "templates",
    price: "$29",
    mock: "kanban",
    cta: templateCta,
  },
  {
    id: "creator-suite",
    kind: "template",
    title: "Content Creator Suite",
    subtitle:
      "Organize your content calendar, track ideas, and manage collaborations all in one place.",
    accent: "templates",
    price: "$24",
    mock: "calendar",
    cta: templateCta,
  },
  {
    id: "freelance-os",
    kind: "template",
    title: "Freelance Business OS",
    subtitle:
      "Manage clients, projects, invoices, and time tracking in a single, streamlined system.",
    accent: "templates",
    price: "$19",
    mock: "database",
    cta: templateCta,
  },
  {
    id: "workspace-audit",
    kind: "service",
    title: "Workspace Audit",
    subtitle:
      "An expert review of your Notion workspace, with an improvement plan and quick wins.",
    accent: "audits",
    price: "From $75",
    mock: "audit",
    cta: { label: "Book an audit →", href: "/contact?type=audit" },
  },
  {
    id: "ai-automation",
    kind: "service",
    title: "AI Automation",
    subtitle: "Smart automations that connect Notion with your favorite tools using AI.",
    accent: "automation",
    price: "From $1,000",
    mock: "flow",
    cta: { label: "Start automating →", href: "/solutions/automation" },
  },
];
