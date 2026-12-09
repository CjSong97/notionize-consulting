import type { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";

export type PricingCardProps = {
  accent: Accent;
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
  /** Small text after the price. Defaults to "one-time"; pass "" to hide it. */
  priceNote?: string;
  features: string[];
  cta: { label: string; href: string; external?: boolean };
  /** Overrides the default (primary when popular, secondary otherwise). */
  ctaVariant?: "primary" | "secondary";
  popular?: boolean;
};

/**
 * Pricing / offer card. When `popular`, the card sits inside a conic-gradient
 * border (see `.popular-border` in globals.css) that rotates only when the
 * user has not asked for reduced motion.
 */
export function PricingCard({
  accent,
  icon,
  title,
  description,
  price,
  priceNote = "one-time",
  features,
  cta,
  ctaVariant,
  popular = false,
}: PricingCardProps) {
  const styles = accentStyles[accent];

  const card = (
    <Card as="article" accent={accent} spotlight className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${styles.softBg} ${styles.border}`}
        >
          {icon}
        </div>
        {popular && <Badge accent={accent}>Most popular</Badge>}
      </div>

      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 text-ink-muted">{description}</p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight text-ink">{price}</span>
        {priceNote && <span className="text-sm text-ink-muted">{priceNote}</span>}
      </p>

      {features.length > 0 && (
        <ul className="mt-6 space-y-3 border-t border-line pt-6">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-ink">
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${styles.text}`} aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-8">
        <Button
          href={cta.href}
          external={cta.external}
          variant={ctaVariant ?? (popular ? "primary" : "secondary")}
          className="w-full"
        >
          {cta.label}
          {cta.external && <span className="sr-only"> (opens in a new tab)</span>}
        </Button>
      </div>
    </Card>
  );

  if (!popular) return card;

  return (
    <div
      className={`popular-border h-full rounded-[calc(1rem+1.5px)] p-[1.5px] ${styles.glow}`}
      style={{ "--popular-accent": `var(--${accent})` } as CSSProperties}
    >
      {card}
    </div>
  );
}
