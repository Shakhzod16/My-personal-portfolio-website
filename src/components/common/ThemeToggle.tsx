"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = (resolvedTheme ?? theme) === "dark";

  if (!mounted) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Toggle theme"
        className={cn(
          "focus-ring relative overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/60",
        )}
      >
        <Sun className="size-5 text-[#b45309]/85" />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "focus-ring relative overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/60",
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <motion.span
        key={isDark ? "dark" : "light"}
        initial={{ rotate: -28, opacity: 0.45, scale: 0.88 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 460, damping: 30 }}
        className="inline-flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="size-5 text-stone-300 [stroke-width:2.2]" />
        ) : (
          <Sun className="size-5 text-[#b45309] [stroke-width:2.2]" />
        )}
      </motion.span>
    </Button>
  );
}
