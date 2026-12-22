import { cx } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "brand",
  showRule = true,
  className,
}: {
  children: React.ReactNode;
  tone?: "brand" | "light";
  showRule?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2.5 font-sans text-xs font-semibold uppercase leading-[1.4] tracking-eyebrow",
        tone === "brand" ? "text-brand" : "text-brand-tint",
        className
      )}
    >
      {showRule && (
        <span
          aria-hidden="true"
          className={cx(
            "inline-block h-[2px] w-5 shrink-0 rounded-full",
            tone === "brand" ? "bg-brand" : "bg-brand-tint"
          )}
        />
      )}
      {children}
    </span>
  );
}
