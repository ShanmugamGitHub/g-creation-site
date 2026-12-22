"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/components/motion/useSafeReducedMotion";
import {
  showreel,
  showreelChapters,
  type ShowreelChapter,
} from "@/data/content";
import { cx } from "@/lib/utils";
import { ShowreelDialog } from "@/components/multimedia/ShowreelDialog";

function formatTimecode(seconds: number) {
  const clamped = Math.max(0, Math.min(showreel.totalDurationSec, Math.floor(seconds)));
  const mins = String(Math.floor(clamped / 60)).padStart(2, "0");
  const secs = String(clamped % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function HeroShowreelStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { hasMounted, shouldReduceMotion } = useSafeReducedMotion();

  const [manualPlayState, setManualPlayState] = useState<boolean | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const isPlaying = !hasMounted
    ? false
    : shouldReduceMotion
      ? (manualPlayState ?? false)
      : (manualPlayState ?? true);

  const activeChapterIndex = Math.min(
    showreelChapters.length - 1,
    Math.floor(elapsedSec / 6)
  );
  const activeChapter: ShowreelChapter =
    showreelChapters[activeChapterIndex] ?? showreelChapters[0];

  // Pause cycle when scrolled off-screen
  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === node) {
            setIsInView(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    if (!isInView && !isDialogOpen) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => (prev + 1) % showreel.totalDurationSec);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying, isInView, isDialogOpen, shouldReduceMotion]);

  const handleTogglePlay = useCallback(() => {
    setManualPlayState(!isPlaying);
  }, [isPlaying]);

  const handleSelectChapter = useCallback((index: number) => {
    const chapter = showreelChapters[index] ?? showreelChapters[0];
    setElapsedSec(chapter.startSec);
  }, []);

  const handleScrub = useCallback((seconds: number) => {
    const clamped = Math.max(0, Math.min(showreel.totalDurationSec - 1, seconds));
    setElapsedSec(clamped);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setIsDialogOpen(false);
  }, []);

  const kenBurnsActive = isPlaying && !shouldReduceMotion;

  return (
    <div
      ref={stageRef}
      data-surface="dark"
      className="overflow-hidden rounded-media border border-ink/[0.16] bg-carbon text-ink-light shadow-cinema"
    >
      {/* 16:9 Cinema Bezel — Unobstructed Photography */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ink-light/[0.14] bg-carbon">
        <AnimatePresence mode="wait">
          <m.div
            key={activeChapter.id}
            initial={shouldReduceMotion ? false : { opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            className="relative flex h-full w-full items-center justify-center bg-carbon"
          >
            {activeChapter.aspect === "9:16" ? (
              <m.div
                animate={
                  kenBurnsActive
                    ? { scale: [1, 1.035] }
                    : { scale: 1 }
                }
                transition={
                  kenBurnsActive
                    ? { duration: 6, ease: "linear" }
                    : { duration: 0 }
                }
                className="relative h-[88%] aspect-[9/16] overflow-hidden rounded-[16px] border border-ink-light/30 bg-carbon-elevated shadow-2xl"
              >
                <Image
                  src={activeChapter.src}
                  alt={activeChapter.alt}
                  fill
                  sizes="(max-width: 1023px) 40vw, 200px"
                  className="object-cover"
                />
              </m.div>
            ) : (
              <m.div
                animate={
                  kenBurnsActive
                    ? { scale: [1, 1.045], x: [0, -8] }
                    : { scale: 1, x: 0 }
                }
                transition={
                  kenBurnsActive
                    ? { duration: 6, ease: "linear" }
                    : { duration: 0 }
                }
                className="relative h-full w-full"
              >
                <Image
                  src={activeChapter.src}
                  alt={activeChapter.alt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 620px"
                  className="object-cover"
                  priority={activeChapterIndex === 0}
                />
              </m.div>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      {/* Dedicated Bottom Cinema Control Strip */}
      <div className="space-y-3 bg-carbon p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-sans text-xs font-medium text-muted-light">
            {activeChapter.caption}
          </p>
          <span className="font-mono text-xs font-medium tabular-nums text-ink-light">
            {formatTimecode(elapsedSec)} / {showreel.totalTimecode}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex min-w-[200px] flex-1 items-center gap-2.5">
            <button
              type="button"
              aria-pressed={isPlaying}
              aria-label={
                isPlaying ? "Pause studio reel preview" : "Play studio reel preview"
              }
              onClick={handleTogglePlay}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-control border border-ink-light/45 bg-carbon-elevated text-ink-light transition-colors motion-reduce:transition-none hover:border-ink-light/80"
            >
              {isPlaying ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5.5v13l10-6.5-10-6.5z" />
                </svg>
              )}
            </button>

            <input
              type="range"
              min={0}
              max={showreel.totalDurationSec - 1}
              step={1}
              value={elapsedSec}
              onChange={(e) => handleScrub(Number(e.target.value))}
              aria-label="Studio reel timeline scrubber"
              aria-valuetext={`${formatTimecode(elapsedSec)} of ${showreel.totalTimecode} — ${activeChapter.title}`}
              className="showreel-range min-h-[44px] min-w-0 flex-1"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-control border border-brand-tint/60 bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-eyebrow text-white transition-colors motion-reduce:transition-none hover:bg-brand-hover sm:w-auto"
          >
            <span>Watch Studio Reel</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div
          role="group"
          aria-label="Studio reel chapters"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {showreelChapters.map((chapter, index) => {
            const isActive = index === activeChapterIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectChapter(index)}
                className={cx(
                  "flex min-h-[44px] flex-col items-start justify-center rounded-control border px-2.5 py-1.5 text-left transition-colors motion-reduce:transition-none",
                  isActive
                    ? "border-brand-tint bg-carbon-elevated text-ink-light"
                    : "border-ink-light/45 bg-carbon text-muted-light hover:border-ink-light/75 hover:text-ink-light"
                )}
              >
                <span className="font-mono text-[11px] font-medium text-brand-tint">
                  {chapter.index}
                </span>
                <span className="mt-0.5 text-xs font-semibold leading-tight text-ink-light">
                  {chapter.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ShowreelDialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        activeChapterIndex={activeChapterIndex}
        elapsedSec={elapsedSec}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onSelectChapter={handleSelectChapter}
        onScrub={handleScrub}
      />
    </div>
  );
}
