"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { cx } from "./cx";

export type CardProps = {
  accent?: Accent;
  spotlight?: boolean;
  as?: "div" | "article" | "li";
  className?: string;
  children?: ReactNode;
};

// Literal class strings so Tailwind can detect them (no runtime prefixing).
const hoverGlow: Record<Accent, string> = {
  templates: "hover:shadow-[0_0_40px_-12px_var(--color-templates)]",
  audits: "hover:shadow-[0_0_40px_-12px_var(--color-audits)]",
  automation: "hover:shadow-[0_0_40px_-12px_var(--color-automation)]",
};

export function Card({
  accent,
  spotlight = false,
  as: Tag = "div",
  className,
  children,
}: CardProps) {
  const ref = useRef<HTMLElement | null>(null);

  // Writes CSS variables directly on the element: no React state, no re-render.
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const spotColor = accent ? `var(--${accent})` : "var(--brand)";

  return (
    <Tag
      ref={ref as never}
      onPointerMove={spotlight ? handlePointerMove : undefined}
      className={cx(
        "group relative isolate overflow-hidden rounded-2xl border bg-surface p-6 md:p-8",
        "transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none",
        accent ? accentStyles[accent].border : "border-line",
        accent && hoverGlow[accent],
        className,
      )}
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, ${spotColor} 16%, transparent), transparent 65%)`,
          }}
        />
      )}
      {children}
    </Tag>
  );
}
