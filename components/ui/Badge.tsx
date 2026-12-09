import type { ReactNode } from "react";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { cx } from "./cx";

export type BadgeProps = {
  accent?: Accent;
  className?: string;
  children?: ReactNode;
};

export function Badge({ accent, className, children }: BadgeProps) {
  const styles = accent ? accentStyles[accent] : null;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1",
        "font-mono text-xs font-medium uppercase tracking-wide",
        styles
          ? cx(styles.softBg, styles.border, styles.text)
          : "border-line bg-surface-raised text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
