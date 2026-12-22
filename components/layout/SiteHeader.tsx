"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { brand, navigation } from "@/data/content";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [isWide, setIsWide] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [supportsPopover, setSupportsPopover] = useState(true);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const { openConsultation } = useConsultation();

  const isMobileMenuOpen = !isWide && (supportsPopover ? popoverOpen : fallbackOpen);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 36);
      if (y < 100) {
        setActiveHref(null);
      }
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
    let rafId: number | null = null;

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
        setPopoverOpen(false);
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

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        header.classList.remove("is-measuring");
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => updateLayout(false));
    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !supportsPopover) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: string };
      const isOpen = toggleEvent.newState === "open";
      setPopoverOpen(isOpen);
      if (!isOpen && menu.contains(document.activeElement)) {
        menuButtonRef.current?.focus();
      }
    };

    menu.addEventListener("toggle", handleToggle);
    return () => menu.removeEventListener("toggle", handleToggle);
  }, [supportsPopover]);

  useEffect(() => {
    if (isWide || supportsPopover || !fallbackOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setFallbackOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        menuRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setFallbackOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isWide, supportsPopover, fallbackOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) {
          setActiveHref(null);
          return;
        }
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
    const menu = menuRef.current as
      | (HTMLUListElement & {
          hidePopover?: () => void;
        })
      | null;
    if (!isWide) {
      setFallbackOpen(false);
      setPopoverOpen(false);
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
      data-surface={!isScrolled ? "dark" : undefined}
      className={cx(
        "site-header border-b motion-reduce:transition-none",
        isWide && "is-wide",
        isScrolled
          ? "is-scrolled border-silver bg-ivory-paper/95 text-ink shadow-sm backdrop-blur-md"
          : "border-silver/15 bg-ink text-white"
      )}
    >
      <Container>
        <div
          ref={innerRef}
          className="header-inner flex h-[4.75rem] items-center justify-between gap-6"
        >
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center rounded-lg pr-2"
            aria-label={`${brand.name} — Back to top`}
          >
            <Image
              src="/assets/extracted/g-creation-logo.svg"
              alt=""
              width={116}
              height={52}
              className={cx(
                "h-8 w-auto transition-[filter] duration-200 motion-reduce:transition-none md:h-9",
                !isScrolled && "brightness-0 invert"
              )}
              priority
            />
          </a>

          <nav className="site-nav flex items-center gap-3" aria-label="Primary">
            <button
              ref={menuButtonRef}
              className={cx(
                "menu-button inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-control border px-3.5 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none",
                isScrolled
                  ? "border-border-strong bg-transparent text-ink hover:bg-ink/[0.05]"
                  : "border-silver/40 bg-white/[0.04] text-white hover:bg-white/[0.12]"
              )}
              type="button"
              popoverTarget={supportsPopover ? "site-menu" : undefined}
              popoverTargetAction={supportsPopover ? "toggle" : undefined}
              aria-controls="site-menu"
              aria-expanded={isWide ? undefined : isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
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
                {isMobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
              <span>Menu</span>
            </button>

            <ul
              ref={menuRef}
              id="site-menu"
              className={cx(
                "site-menu site-nav-links gap-1 rounded-2xl border p-3 shadow-overlay",
                !isWide && !supportsPopover && (fallbackOpen ? "is-fallback-open flex flex-col" : "hidden"),
                isScrolled
                  ? "border-silver bg-ivory-paper text-ink"
                  : "border-silver/20 bg-ink-elevated text-white"
              )}
            >
              {navigation.map((item) => {
                const isCurrent = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleNavClick}
                      aria-current={isCurrent ? "location" : undefined}
                      className={cx(
                        "site-nav-link inline-flex min-h-[44px] w-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none",
                        isScrolled
                          ? isCurrent
                            ? "text-brand"
                            : "text-muted hover:text-ink"
                          : isCurrent
                            ? "text-white"
                            : "text-muted-dark hover:text-white"
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className={isWide ? "pl-3 pt-0" : "pt-2"}>
                <Button
                  type="button"
                  variant="primary"
                  surface={isScrolled ? "light" : "dark"}
                  size="compact"
                  onClick={() => {
                    openConsultation();
                    handleNavClick();
                  }}
                  className={isWide ? "w-auto" : "w-full"}
                >
                  <span>Discuss Your Project</span>
                  <span aria-hidden="true">→</span>
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
