import type { ReactNode } from "react";
import { cx } from "./cx";

export type BentoGridProps = {
  className?: string;
  children?: ReactNode;
};

export function BentoGrid({ className, children }: BentoGridProps) {
  return (
    <div className={cx("grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3", className)}>
      {children}
    </div>
  );
}

export type BentoItemProps = {
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  className?: string;
  children?: ReactNode;
};

const colSpans = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
} as const;

const rowSpans = {
  1: "lg:row-span-1",
  2: "lg:row-span-2",
} as const;

export function BentoItem({ colSpan = 1, rowSpan = 1, className, children }: BentoItemProps) {
  return <div className={cx("min-w-0", colSpans[colSpan], rowSpans[rowSpan], className)}>{children}</div>;
}
