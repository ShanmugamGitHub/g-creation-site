import { cx } from "@/lib/utils";

export function Pill({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide",
        tone === "dark"
          ? "border border-white/20 bg-white/[0.06] text-white/90 backdrop-blur-sm"
          : "border border-ink/12 bg-surface-tint/70 text-ink",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "h-1.5 w-1.5 rounded-full",
          tone === "dark" ? "bg-brand-400" : "bg-brand"
        )}
      />
      {children}
    </span>
  );
}
