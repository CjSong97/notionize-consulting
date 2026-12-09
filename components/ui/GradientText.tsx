import type { ReactNode } from "react";
import { cx } from "./cx";

export type GradientTextProps = {
  serif?: boolean;
  className?: string;
  children?: ReactNode;
};

export function GradientText({ serif = false, className, children }: GradientTextProps) {
  return (
    <span
      className={cx(
        "text-brand-gradient",
        // Small right padding keeps italic glyph overhang inside the clipped background.
        serif && "pr-[0.08em] font-serif italic",
        className,
      )}
    >
      {children}
    </span>
  );
}
