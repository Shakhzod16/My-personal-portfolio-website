"use client";

import { useSyncExternalStore } from "react";

export function useScrollProgress(): number {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => undefined;
      window.addEventListener("scroll", onStoreChange, { passive: true });
      return () => window.removeEventListener("scroll", onStoreChange);
    },
    () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const delta = scrollHeight - clientHeight;
      if (delta <= 0) return 0;
      return window.scrollY / delta;
    },
    () => 0,
  );
}

export function useScrolledPast(threshold: number): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => undefined;
      window.addEventListener("scroll", onStoreChange, { passive: true });
      return () => window.removeEventListener("scroll", onStoreChange);
    },
    () => window.scrollY > threshold,
    () => false,
  );
}
