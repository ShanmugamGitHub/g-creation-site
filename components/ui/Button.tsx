import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "link" | "icon";
export type ButtonSurface = "light" | "dark" | "inverted";
export type ButtonSize = "md" | "compact";

type SharedProps = {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    href?: never;
  };

type ButtonAsLinkProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const variantStyles: Record<ButtonVariant, Record<ButtonSurface, string>> = {
  primary: {
    light: "bg-brand text-white hover:bg-brand-hover",
    dark: "border border-brand-tint/60 bg-brand text-white hover:bg-brand-hover",
    inverted: "bg-ink-light text-ink hover:bg-stone",
  },
  secondary: {
    light: "border border-border-strong bg-transparent text-ink hover:bg-ink/[0.05]",
    dark: "border border-ink-light/45 bg-carbon-elevated/60 text-ink-light hover:border-ink-light/70 hover:bg-carbon-elevated",
    inverted: "border border-ink-light/45 bg-carbon-elevated/60 text-ink-light hover:border-ink-light/70 hover:bg-carbon-elevated",
  },
  link: {
    light:
      "bg-transparent text-brand underline decoration-1 underline-offset-4 hover:decoration-2",
    dark:
      "bg-transparent text-brand-tint underline decoration-1 underline-offset-4 hover:decoration-2",
    inverted:
      "bg-transparent text-brand-tint underline decoration-1 underline-offset-4 hover:decoration-2",
  },
  icon: {
    light: "border border-border-strong bg-transparent text-ink hover:bg-ink/[0.05]",
    dark: "border border-ink-light/45 bg-transparent text-ink-light hover:border-ink-light/70 hover:bg-carbon-elevated",
    inverted: "border border-ink-light/45 bg-transparent text-ink-light hover:border-ink-light/70 hover:bg-carbon-elevated",
  },
};

function getButtonClasses({
  variant,
  surface,
  size,
  isDisabled,
  className,
}: {
  variant: ButtonVariant;
  surface: ButtonSurface;
  size: ButtonSize;
  isDisabled: boolean;
  className?: string;
}) {
  const focusRing =
    surface === "light"
      ? "focus-visible:outline-brand"
      : "focus-visible:outline-brand-tint";

  const sizeClass =
    variant === "icon"
      ? "h-11 w-11 min-h-[44px] min-w-[44px] rounded-full p-0"
      : variant === "link"
        ? "min-h-[44px] px-1 py-2 text-[0.9375rem] font-semibold leading-[1.2] tracking-[-0.005em]"
        : size === "compact"
          ? "min-h-[44px] rounded-control px-4 py-2.5 text-sm font-semibold leading-[1.2] tracking-[-0.005em] whitespace-nowrap"
          : "min-h-[48px] rounded-control px-6 py-3 text-[0.9375rem] font-semibold leading-[1.2] tracking-[-0.005em] whitespace-nowrap";

  return cx(
    "inline-flex items-center justify-center gap-2 transition-colors duration-200",
    "focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-[3px]",
    "active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
    focusRing,
    sizeClass,
    variantStyles[variant][surface],
    isDisabled &&
      (variant === "icon"
        ? "pointer-events-none cursor-not-allowed opacity-40"
        : "pointer-events-none cursor-not-allowed opacity-50"),
    className
  );
}

function LoadingSpinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      className="shrink-0 animate-spin motion-reduce:animate-none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" className="opacity-25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
    </svg>
  );
}

const SAFE_DISABLED_LINK_ATTRS = new Set([
  "id",
  "title",
  "lang",
  "dir",
  "hidden",
  "slot",
]);

function getSafeDisabledLinkProps(
  anchorProps: Omit<ButtonAsLinkProps, keyof SharedProps | "href" | "onClick">
): AnchorHTMLAttributes<HTMLAnchorElement> {
  const safe: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(anchorProps)) {
    if (
      value !== undefined &&
      (SAFE_DISABLED_LINK_ATTRS.has(key) ||
        key.startsWith("aria-") ||
        key.startsWith("data-"))
    ) {
      safe[key] = value;
    }
  }
  return safe as AnchorHTMLAttributes<HTMLAnchorElement>;
}

export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      href,
      variant = "primary",
      surface = "light",
      size = "md",
      loading = false,
      disabled = false,
      className,
      children,
      onClick,
      ...anchorRest
    } = props;

    const isDisabled = disabled || loading;
    const classes = getButtonClasses({
      variant,
      surface,
      size,
      isDisabled,
      className,
    });

    const isInternalRoute =
      href.startsWith("/") && !href.startsWith("//") && anchorRest.target !== "_blank";

    if (isDisabled) {
      const safeDisabledProps = getSafeDisabledLinkProps(anchorRest);
      return (
        <a
          {...safeDisabledProps}
          role="link"
          aria-disabled="true"
          aria-busy={loading || undefined}
          className={classes}
        >
          {loading && <LoadingSpinner />}
          {children}
        </a>
      );
    }

    if (isInternalRoute) {
      return (
        <Link href={href} className={classes} onClick={onClick} {...anchorRest}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} onClick={onClick} {...anchorRest}>
        {children}
      </a>
    );
  }

  const {
    type = "button",
    variant = "primary",
    surface = "light",
    size = "md",
    loading = false,
    disabled = false,
    className,
    children,
    ...buttonRest
  } = props;

  const isDisabled = disabled || loading;
  const classes = getButtonClasses({
    variant,
    surface,
    size,
    isDisabled,
    className,
  });

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonRest}
    >
      {loading && <LoadingSpinner />}
      {children}
    </button>
  );
}
