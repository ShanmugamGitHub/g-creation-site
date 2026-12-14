"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brand, navigation } from "@/data/content";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const [isWide, setIsWide] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(navigation[0].href);
  const [supportsPopover, setSupportsPopover] = useState(true);
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const { openConsultation } = useConsultation();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    setSupportsPopover(hasPopover);
    let lastCollapsedWidth = 0;

    const updateLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const currentlyWide = header.classList.contains("is-wide");
      if (!force && !currentlyWide && currentWidth <= lastCollapsedWidth) {
        return;
      }

      const wasOpen = hasPopover && menu.matches(":popover-open");

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth;

      if (fits) {
        setIsWide(true);
        setFallbackOpen(false);
      } else {
        lastCollapsedWidth = currentWidth;
        header.classList.remove("is-wide");
        if (hasPopover) {
          menu.setAttribute("popover", "auto");
          if (wasOpen) {
            try {
              (menu as HTMLElement & { showPopover?: () => void }).showPopover?.();
            } catch {
              // Ignore if already open or detached
            }
          }
        }
        setIsWide(false);
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => updateLayout(false));
    observer.observe(header);
    observer.observe(menu);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.slice(1));

    if (
      typeof CSS !== "undefined" &&
      CSS.supports("scroll-target-group: auto")
    ) {
      const syncAriaCurrent = () => {
        const current = document.querySelector<HTMLAnchorElement>(
          ".site-nav-links a:target-current"
        );
        const href = current?.getAttribute("href");
        if (href) setActiveHref(href);
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    const menu = menuRef.current as (HTMLUListElement & {
      hidePopover?: () => void;
    }) | null;
    if (!isWide) {
      setFallbackOpen(false);
      if (menu && supportsPopover) {
        try {
          if (menu.matches(":popover-open")) {
            menu.hidePopover?.();
          }
        } catch {
          // Ignore
        }
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={cx(
        "site-header is-wide border-b transition-colors",
        isScrolled
          ? "is-scrolled border-ink/10 bg-white/90 text-ink shadow-sm backdrop-blur-md"
          : "border-white/10 bg-ink-950/75 text-white backdrop-blur-md"
      )}
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-6 px-6"
      >
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-3 rounded-lg pr-2"
          aria-label={`${brand.name} — Back to top`}
        >
          <Image
            src="/assets/extracted/g-creation-logo.svg"
            alt={brand.name}
            width={116}
            height={52}
            className={cx(
              "h-9 w-auto transition-all duration-200",
              !isScrolled && "brightness-0 invert"
            )}
            priority
          />
        </a>

        <nav className="site-nav flex items-center gap-3" aria-label="Primary">
          <button
            className={cx(
              "menu-button inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors",
              isScrolled
                ? "border-ink/15 bg-white text-ink hover:bg-surface-tint"
                : "border-white/20 bg-white/10 text-white hover:bg-white/15"
            )}
            type="button"
            popoverTarget={supportsPopover ? "site-menu" : undefined}
            popoverTargetAction={supportsPopover ? "toggle" : undefined}
            aria-controls="site-menu"
            aria-expanded={!isWide && !supportsPopover ? fallbackOpen : undefined}
            onClick={() => {
              if (!supportsPopover) {
                setFallbackOpen((prev) => !prev);
              }
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className={cx(
              "site-menu site-nav-links gap-1 rounded-2xl border p-3 shadow-card",
              !isWide && !supportsPopover && (fallbackOpen ? "flex flex-col" : "hidden"),
              isScrolled
                ? "border-ink/10 bg-white text-ink"
                : "border-white/15 bg-ink-900 text-white"
            )}
          >
            {navigation.map((item) => {
              const isCurrent = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    aria-current={isCurrent ? "true" : undefined}
                    className={cx(
                      "site-nav-link inline-flex min-h-[40px] w-full items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      isScrolled
                        ? "text-slate hover:bg-surface-tint/70 hover:text-ink"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 md:pl-2 md:pt-0">
              <button
                type="button"
                onClick={() => {
                  handleNavClick();
                  openConsultation();
                }}
                className={cx(
                  "inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all",
                  isScrolled
                    ? "bg-brand text-white shadow-sm hover:bg-brand-600"
                    : "bg-white text-ink hover:bg-surface-tint"
                )}
              >
                <span>Start a Project</span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
