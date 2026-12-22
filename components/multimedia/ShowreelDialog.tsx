"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { useSafeReducedMotion } from "@/components/motion/useSafeReducedMotion";
import {
  showreel,
  showreelChapters,
  type ShowreelChapter,
} from "@/data/content";
import { cx } from "@/lib/utils";
import { useConsultation } from "@/components/layout/ConsultationProvider";
import { Button } from "@/components/ui/Button";

function formatTimecode(seconds: number) {
  const clamped = Math.max(0, Math.min(showreel.totalDurationSec, Math.floor(seconds)));
  const mins = String(Math.floor(clamped / 60)).padStart(2, "0");
  const secs = String(clamped % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

type ShowreelDialogProps = {
  open: boolean;
  onClose: () => void;
  activeChapterIndex: number;
  elapsedSec: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSelectChapter: (index: number) => void;
  onScrub: (seconds: number) => void;
};

export function ShowreelDialog({
  open,
  onClose,
  activeChapterIndex,
  elapsedSec,
  isPlaying,
  onTogglePlay,
  onSelectChapter,
  onScrub,
}: ShowreelDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const { shouldReduceMotion } = useSafeReducedMotion();
  const { openConsultation } = useConsultation();

  const activeChapter: ShowreelChapter =
    showreelChapters[activeChapterIndex] ?? showreelChapters[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      const activeEl = document.activeElement;
      openerRef.current =
        activeEl instanceof HTMLElement &&
        activeEl !== document.body &&
        activeEl !== document.documentElement
          ? activeEl
          : null;
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close("dismiss");
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const isElementVisible = (el: HTMLElement | null): el is HTMLElement => {
      if (
        !el ||
        !el.isConnected ||
        el === document.body ||
        el === document.documentElement
      ) {
        return false;
      }
      if (el.closest("[hidden], [inert]")) return false;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return false;
      return el.getClientRects().length > 0;
    };

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
      const opener = openerRef.current;
      openerRef.current = null;
      if (isElementVisible(opener)) {
        if (document.activeElement !== opener) {
          opener.focus();
        }
      }
    };

    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close("backdrop");
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (element) =>
        element.tabIndex >= 0 &&
        element.getClientRects().length > 0 &&
        window.getComputedStyle(element).visibility !== "hidden"
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleDiscussProject = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close("cta");
    }
    onClose();
    window.requestAnimationFrame(() => {
      openConsultation();
    });
  };

  return (
    <dialog
      ref={dialogRef}
      data-surface="dark"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="showreel-dialog"
      onKeyDown={handleDialogKeyDown}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-ink-light/[0.14] bg-carbon-elevated px-5 py-4 sm:px-7">
        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-brand-tint">
            Studio Craft &amp; Production Capability
          </p>
          <h2
            id={titleId}
            className="mt-1 font-display text-xl font-medium text-ink-light sm:text-2xl"
          >
            {showreel.title}
          </h2>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => dialogRef.current?.close("button")}
          aria-label="Close studio reel modal"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-ink-light/45 bg-carbon text-ink-light transition-colors motion-reduce:transition-none hover:border-ink-light/80 hover:bg-carbon-elevated"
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
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto bg-carbon">
        <div className="relative aspect-video w-full overflow-hidden border-b border-ink-light/[0.14] bg-carbon">
          {showreel.videoSrc ? (
            <video
              src={showreel.videoSrc}
              poster={showreel.posterSrc}
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <AnimatePresence mode="wait">
              <m.div
                key={activeChapter.id}
                initial={shouldReduceMotion ? false : { opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
                className="relative flex h-full w-full items-center justify-center bg-carbon"
              >
                {activeChapter.aspect === "9:16" ? (
                  <div className="relative h-[88%] aspect-[9/16] overflow-hidden rounded-[18px] border border-ink-light/30 bg-carbon-elevated shadow-2xl">
                    <Image
                      src={activeChapter.src}
                      alt={activeChapter.alt}
                      fill
                      sizes="(max-width: 768px) 45vw, 240px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <Image
                    src={activeChapter.src}
                    alt={activeChapter.alt}
                    fill
                    sizes="(max-width: 1024px) 94vw, 900px"
                    className="object-cover"
                  />
                )}
              </m.div>
            </AnimatePresence>
          )}
        </div>

        <div className="space-y-4 px-5 py-5 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-medium text-brand-tint">
                {activeChapter.index} · {activeChapter.title}
              </p>
              <p className="mt-0.5 text-sm text-muted-light">
                {activeChapter.caption}
              </p>
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-ink-light">
              {formatTimecode(elapsedSec)} / {showreel.totalTimecode}
            </span>
          </div>

          {!showreel.videoSrc && (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  aria-pressed={isPlaying}
                  aria-label={
                    isPlaying
                      ? "Pause studio reel storyboard"
                      : "Play studio reel storyboard"
                  }
                  onClick={onTogglePlay}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-control border border-ink-light/45 bg-carbon-elevated px-4 py-2 text-xs font-semibold uppercase tracking-eyebrow text-ink-light transition-colors motion-reduce:transition-none hover:border-ink-light/80"
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>

                <div className="flex min-w-[160px] flex-1 items-center">
                  <input
                    type="range"
                    min={0}
                    max={showreel.totalDurationSec - 1}
                    step={1}
                    value={elapsedSec}
                    onChange={(e) => onScrub(Number(e.target.value))}
                    aria-label="Modal showreel timeline scrubber"
                    aria-valuetext={`${formatTimecode(elapsedSec)} of ${showreel.totalTimecode} — ${activeChapter.title}`}
                    className="showreel-range min-h-[44px] w-full"
                  />
                </div>
              </div>

              <div
                role="group"
                aria-label="Showreel chapters"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {showreelChapters.map((chapter, index) => {
                  const isActive = index === activeChapterIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onSelectChapter(index)}
                      className={cx(
                        "flex min-h-[44px] flex-col items-start justify-center rounded-control border px-3 py-2 text-left transition-colors motion-reduce:transition-none",
                        isActive
                          ? "border-brand-tint bg-carbon-elevated text-ink-light"
                          : "border-ink-light/45 bg-carbon text-muted-light hover:border-ink-light/75 hover:text-ink-light"
                      )}
                    >
                      <span className="font-mono text-[11px] font-medium text-brand-tint">
                        {chapter.index} · {chapter.timecode}
                      </span>
                      <span className="mt-0.5 text-xs font-semibold text-ink-light">
                        {chapter.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <div className="flex flex-col justify-between gap-4 border-t border-ink-light/[0.14] pt-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-muted-light">
              {showreel.pendingNote}
            </p>
            <Button
              type="button"
              variant="primary"
              surface="inverted"
              size="compact"
              onClick={handleDiscussProject}
              className="shrink-0"
            >
              <span>Discuss Your Project</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
