"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Hydration-safe wrapper around Motion's `useReducedMotion`.
 * Ensures SSR and initial client hydration render identical output before
 * applying the client's `prefers-reduced-motion` preference.
 */
export function useSafeReducedMotion() {
  const shouldReduceMotion = useReducedMotion();
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  return {
    hasMounted,
    shouldReduceMotion: hasMounted && Boolean(shouldReduceMotion),
  };
}
