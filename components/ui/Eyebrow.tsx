import { cx } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "brand",
  className,
}: {
  children: React.ReactNode;
  tone?: "brand" | "light";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2.5 text-xs font-semibold tracking-widest2 uppercase",
        tone === "brand" ? "text-brand" : "text-brand-400",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "inline-block h-[2px] w-5 rounded-full",
          tone === "brand" ? "bg-brand" : "bg-brand-400"
        )}
      />
      {children}
    </span>
  );
}
