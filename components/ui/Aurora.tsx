import { accentStyles } from "@/lib/accents";
import type { Accent } from "@/lib/accents";
import { cx } from "./cx";

export type AuroraProps = {
  tint?: Accent | "brand";
  className?: string;
};

export function Aurora({ tint = "brand", className }: AuroraProps) {
  const blobs =
    tint === "brand"
      ? ["bg-brand", "bg-brand-2", "bg-audits"]
      : [accentStyles[tint].bg, "bg-brand", "bg-brand-2"];

  return (
    <div
      aria-hidden="true"
      className={cx(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-30 dark:opacity-40",
        className,
      )}
    >
      <div
        className={cx(
          "animate-aurora-drift absolute -left-[10%] -top-[20%] h-[60%] w-[55%] rounded-full blur-[110px]",
          blobs[0],
        )}
      />
      <div
        className={cx(
          "animate-aurora-drift absolute -right-[10%] top-[5%] h-[55%] w-[50%] rounded-full blur-[120px]",
          blobs[1],
        )}
        style={{ animationDelay: "-8s" }}
      />
      <div
        className={cx(
          "animate-aurora-drift absolute -bottom-[25%] left-[25%] h-[50%] w-[45%] rounded-full blur-[130px]",
          blobs[2],
        )}
        style={{ animationDelay: "-16s" }}
      />
    </div>
  );
}
