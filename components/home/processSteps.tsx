import { Check, Lightbulb, Search, Zap } from "lucide-react";
import type { TimelineStep } from "./Timeline";

const iconClass = "h-6 w-6 text-brand";

export const processSteps: TimelineStep[] = [
  {
    number: "01",
    title: "Discovery Call",
    description: "We'll discuss your current Notion setup and pain points.",
    icon: <Search className={iconClass} aria-hidden="true" />,
  },
  {
    number: "02",
    title: "Workshop Session",
    description: "Live audit of your workspace with real-time improvements.",
    icon: <Lightbulb className={iconClass} aria-hidden="true" />,
  },
  {
    number: "03",
    title: "Quick Wins",
    description: "Immediate improvements you can implement right away.",
    icon: <Zap className={iconClass} aria-hidden="true" />,
  },
  {
    number: "04",
    title: "Deliverables",
    description: "Receive your customized improvement plan and next steps.",
    icon: <Check className={iconClass} aria-hidden="true" />,
  },
];
