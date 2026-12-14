import type { Service } from "@/data/content";
import { cx } from "@/lib/utils";

const paths: Record<Service["icon"], React.ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.3-4.3" strokeLinecap="round" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.7l7.6-3.4M8.2 13.3l7.6 3.4" strokeLinecap="round" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.3" />
      <path d="M5.5 19c1-3.3 3.6-5 6.5-5s5.5 1.7 6.5 5" strokeLinecap="round" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-6.1 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.9 6.5 11 6.5 11z" />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" stroke="none" />
    </>
  ),
  video: (
    <>
      <rect x="3.5" y="7" width="12" height="10" rx="1.6" />
      <path d="M15.5 10.3l5-2.6v8.6l-5-2.6" strokeLinejoin="round" />
    </>
  ),
};

export function IconTile({
  icon,
  variant = "dark",
}: {
  icon: Service["icon"];
  variant?: "dark" | "brand" | "light";
}) {
  return (
    <div
      className={cx(
        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
        variant === "dark" &&
          "bg-gradient-to-br from-ink to-ink-950 text-white shadow-sm",
        variant === "brand" &&
          "bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm",
        variant === "light" &&
          "border border-brand/20 bg-surface-tint text-brand"
      )}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        {paths[icon]}
      </svg>
    </div>
  );
}
