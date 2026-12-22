import { Eyebrow } from "@/components/ui/Eyebrow";
import { cx } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

const headingSizeClasses: Record<HeadingTag, string> = {
  h1: "type-hero max-w-[18ch]",
  h2: "type-section max-w-[20ch]",
  h3: "type-feature max-w-[26ch]",
  h4: "type-feature max-w-[26ch]",
};

export function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  titleId,
  showEyebrowRule = true,
  className,
  titleClassName,
  descriptionClassName,
}: {
  as?: HeadingTag;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split" | "center";
  titleId?: string;
  showEyebrowRule?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  const isDark = tone === "dark";
  const isSplit = align === "split";
  const isCenter = align === "center";

  return (
    <div
      className={cx(
        isSplit
          ? "flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          : isCenter
            ? "mx-auto flex max-w-3xl flex-col items-center text-center"
            : "flex flex-col",
        className
      )}
    >
      <div className={cx(isCenter && "flex flex-col items-center")}>
        {eyebrow && (
          <Eyebrow
            tone={isDark ? "light" : "brand"}
            showRule={showEyebrowRule}
          >
            {eyebrow}
          </Eyebrow>
        )}
        <Heading
          id={titleId}
          className={cx(
            headingSizeClasses[Heading],
            "[text-wrap:balance]",
            eyebrow && "mt-4",
            isDark ? "text-ink-light" : "text-ink",
            titleClassName
          )}
        >
          {title}
        </Heading>
      </div>

      {description && (
        <p
          className={cx(
            "type-lead max-w-[60ch] [text-wrap:pretty]",
            !isSplit && "mt-4",
            isDark ? "text-muted-light" : "text-muted",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
