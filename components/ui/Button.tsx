import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "./cx";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
  external?: never;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium " +
  "transition-[translate,transform,box-shadow,background-color,border-color,color] duration-200 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-canvas " +
  "disabled:pointer-events-none disabled:opacity-50 " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-gradient text-white " +
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_-10px_rgba(37,99,235,0.7)] " +
    "hover:-translate-y-0.5 " +
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_32px_-10px_rgba(79,70,229,0.75)] " +
    "active:translate-y-0",
  secondary:
    "glass text-ink hover:-translate-y-0.5 hover:border-brand/60 hover:bg-surface-raised/70 active:translate-y-0",
  ghost: "text-ink-muted hover:bg-surface-raised hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cx(base, variants[variant], sizes[size], className);

  if (rest.href !== undefined) {
    const { href, external, ...anchorRest } = rest;
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : null)}
        {...anchorRest}
      >
        {children}
      </Link>
    );
  }

  const { type, ...buttonRest } = rest;
  return (
    <button type={type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
