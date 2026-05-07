"use client";

import { motion, useSpring } from "framer-motion";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useState } from "react";

export function CustomCursor() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const dotSpring = useMemo(() => ({ stiffness: 2200, damping: 44, mass: 0.85 }), []);
  const ringSpring = useMemo(() => ({ stiffness: 1100, damping: 42, mass: 0.95 }), []);
  const mouseX = useSpring(0, dotSpring);
  const mouseY = useSpring(0, dotSpring);
  const ringX = useSpring(0, ringSpring);
  const ringY = useSpring(0, ringSpring);

  const moveCursor = useCallback(
    (x: number, y: number) => {
      mouseX.set(x);
      mouseY.set(y);
      ringX.set(x);
      ringY.set(y);
    },
    [mouseX, mouseY, ringX, ringY],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const fine =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;
    setEnabled(Boolean(fine));
  }, []);

  useEffect(() => {
    if (!mounted || !enabled) return;

    const onMove = (event: MouseEvent) => {
      moveCursor(event.clientX, event.clientY);
    };

    document.body.classList.add("mouse-custom");
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      document.body.classList.remove("mouse-custom");
      window.removeEventListener("mousemove", onMove);
    };
  }, [enabled, mounted, moveCursor]);

  if (!mounted || !enabled) return null;

  const dotColor =
    resolvedTheme === "light"
      ? "rgba(68, 64, 60, 0.9)"
      : "rgba(232, 224, 214, 0.88)";
  const ringColor =
    resolvedTheme === "light"
      ? "rgba(87, 83, 78, 0.35)"
      : "rgba(167, 176, 148, 0.42)";

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="h-10 w-10 rounded-full border"
          style={{ borderColor: ringColor }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[10000]"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="size-2 rounded-full shadow-[0_0_12px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
          style={{ backgroundColor: dotColor }}
        />
      </motion.div>
    </>
  );
}
