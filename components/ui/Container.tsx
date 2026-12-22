import type { HTMLAttributes } from "react";
import { cx } from "@/lib/utils";

type ContainerTag = "div" | "section" | "article" | "header" | "footer";

export function Container({
  as: Tag = "div",
  className,
  children,
  ...props
}: {
  as?: ContainerTag;
  className?: string;
  children: React.ReactNode;
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cx(
        "mx-auto w-full max-w-container px-5 md:px-8 lg:px-12",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type GridTag = "div" | "ul" | "ol";

export function EditorialGrid({
  as: Tag = "div",
  className,
  children,
  ...props
}: {
  as?: GridTag;
  className?: string;
  children: React.ReactNode;
} & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cx(
        "grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12 lg:gap-8",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
