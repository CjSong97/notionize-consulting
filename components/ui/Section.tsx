import type { ReactNode } from "react";
import { cx } from "./cx";

export type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
  children?: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  children,
}: SectionProps) {
  const hasHeader = eyebrow || title || subtitle;
  const centered = align === "center";

  return (
    <section id={id} className={cx("relative py-24 md:py-32", className)}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {hasHeader && (
          <header
            className={cx(
              "mb-14 max-w-3xl md:mb-20",
              centered ? "mx-auto text-center" : "text-left",
            )}
          >
            {eyebrow && (
              <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-brand">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-ink">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-muted">{subtitle}</p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
