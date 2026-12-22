"use client";

import { useEffect, useRef } from "react";
import { HERO_DEPTH_CONFIG, prefersReducedMotion } from "@/lib/motion";
import { cx } from "@/lib/utils";

export function HeroDepthFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const frame = frameRef.current;
    const sheen = sheenRef.current;
    if (!wrapper || !frame) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const isMotionEnabled = () => !prefersReducedMotion() && pointerQuery.matches;

    let rafId: number | null = null;
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetGlowX = 30;
    let targetGlowY = 20;
    let currentGlowX = 30;
    let currentGlowY = 20;
    let targetGlowOpacity = 0;
    let currentGlowOpacity = 0;
    let targetScrollY = 0;
    let currentScrollY = 0;
    let targetScale = 1;
    let currentScale = 1;

    const resetStyles = () => {
      frame.style.transform = "";
      if (sheen) {
        sheen.style.opacity = "0";
      }
      targetRx = 0;
      targetRy = 0;
      currentRx = 0;
      currentRy = 0;
      targetGlowOpacity = 0;
      currentGlowOpacity = 0;
      targetScrollY = 0;
      currentScrollY = 0;
      targetScale = 1;
      currentScale = 1;
    };

    const updateScrollTargets = () => {
      if (!isMotionEnabled()) {
        targetScrollY = 0;
        targetScale = 1;
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      // Bounded hand-off as the hero leaves the viewport (0 when resting, 1 when scrolled past)
      const scrolledPast = Math.max(0, Math.min(1, (80 - rect.top) / Math.max(viewportHeight * 0.75, 1)));
      targetScrollY = -scrolledPast * HERO_DEPTH_CONFIG.maxScrollShiftPx;
      targetScale = 1 - scrolledPast * HERO_DEPTH_CONFIG.maxScrollScaleDelta;
    };

    const tick = () => {
      rafId = null;
      if (!isMotionEnabled()) {
        resetStyles();
        return;
      }

      currentRx += (targetRx - currentRx) * HERO_DEPTH_CONFIG.lerpFactor;
      currentRy += (targetRy - currentRy) * HERO_DEPTH_CONFIG.lerpFactor;
      currentGlowX += (targetGlowX - currentGlowX) * HERO_DEPTH_CONFIG.lerpFactor;
      currentGlowY += (targetGlowY - currentGlowY) * HERO_DEPTH_CONFIG.lerpFactor;
      currentGlowOpacity += (targetGlowOpacity - currentGlowOpacity) * HERO_DEPTH_CONFIG.lerpFactor;
      currentScrollY += (targetScrollY - currentScrollY) * HERO_DEPTH_CONFIG.scrollLerpFactor;
      currentScale += (targetScale - currentScale) * HERO_DEPTH_CONFIG.scrollLerpFactor;

      frame.style.transform = `perspective(1200px) translate3d(0, ${currentScrollY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)}) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg)`;

      if (sheen) {
        sheen.style.opacity = currentGlowOpacity.toFixed(3);
        sheen.style.background = `radial-gradient(circle at ${currentGlowX.toFixed(1)}% ${currentGlowY.toFixed(1)}%, rgba(110, 168, 255, 0.22), rgba(255, 255, 255, 0.06) 34%, transparent 64%)`;
      }

      const settled =
        Math.abs(targetRx - currentRx) < 0.01 &&
        Math.abs(targetRy - currentRy) < 0.01 &&
        Math.abs(targetGlowOpacity - currentGlowOpacity) < 0.005 &&
        Math.abs(targetScrollY - currentScrollY) < 0.05 &&
        Math.abs(targetScale - currentScale) < 0.0005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!isMotionEnabled()) return;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isMotionEnabled() || event.pointerType === "touch") {
        return;
      }
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      targetRy = nx * HERO_DEPTH_CONFIG.maxTiltDeg;
      targetRx = -ny * HERO_DEPTH_CONFIG.maxTiltDeg;
      targetGlowX = ((nx + 1) / 2) * 100;
      targetGlowY = ((ny + 1) / 2) * 100;
      targetGlowOpacity = 0.85;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      if (!isMotionEnabled()) return;
      targetRx = 0;
      targetRy = 0;
      targetGlowOpacity = 0;
      scheduleTick();
    };

    const handleScroll = () => {
      if (!isMotionEnabled()) return;
      updateScrollTargets();
      scheduleTick();
    };

    const handleMediaChange = () => {
      const enabled = isMotionEnabled();
      frame.style.willChange = enabled ? "transform" : "auto";
      if (!enabled) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        resetStyles();
      } else {
        updateScrollTargets();
        scheduleTick();
      }
    };

    const initiallyEnabled = isMotionEnabled();
    frame.style.willChange = initiallyEnabled ? "transform" : "auto";
    if (initiallyEnabled) {
      updateScrollTargets();
      scheduleTick();
    }

    wrapper.addEventListener("pointermove", handlePointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    motionQuery.addEventListener("change", handleMediaChange);
    pointerQuery.addEventListener("change", handleMediaChange);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      motionQuery.removeEventListener("change", handleMediaChange);
      pointerQuery.removeEventListener("change", handleMediaChange);
      frame.style.willChange = "auto";
      resetStyles();
    };
  }, []);

  return (
    <div ref={wrapperRef} className={cx("relative", className)}>
      {/* Restrained static cobalt ambient backplate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle_at_55%_45%,rgba(40,107,238,0.22),transparent_68%)]"
      />
      <div
        ref={frameRef}
        className="relative motion-reduce:transform-none"
      >
        {children}
        {/* Interactive specular sheen overlay (fine-pointer + motion allowed only) */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-media opacity-0 transition-opacity duration-300 motion-reduce:hidden"
        />
      </div>
    </div>
  );
}
