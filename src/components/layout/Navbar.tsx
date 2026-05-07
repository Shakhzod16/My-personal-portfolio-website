"use client";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";

import { ThemeToggle } from "@/components/common/ThemeToggle";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { cn } from "@/lib/utils";

type NavKey = "home" | "about" | "skills" | "projects" | "contact";

const SECTIONS: ReadonlyArray<{ id: string; key: NavKey }> = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "contact", key: "contact" },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: "easeOut" },
  },
};

const mobileNavVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const spy = useMemo(() => SECTIONS.map(({ id }) => id), []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const options: IntersectionObserverInit = {
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    };

    spy.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(id);
        });
      }, options);
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [spy]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[80] w-full border-b border-transparent transition-[background-color,border-color,backdrop-filter]",
          scrolled &&
            "border-[var(--border)]/40 bg-[var(--bg-primary)]/40 backdrop-blur-xl",
        )}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <motion.button
            type="button"
            onClick={() => scrollToSection("home")}
            aria-label={t("home")}
            className="flex items-center gap-0.5 font-grotesk text-lg font-bold tracking-tight"
          >
            <motion.span
              className="gradient-text"
              whileHover={{ rotate: 6, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
            >
              S
            </motion.span>
            <motion.span
              className="brand-accent-text-second font-grotesk font-bold"
              whileHover={{ rotate: -8, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
            >
              Q
            </motion.span>
          </motion.button>

          <motion.nav
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary"
          >
            {SECTIONS.map(({ id, key }) => (
              <motion.button
                key={id}
                type="button"
                variants={itemVariants}
                onClick={() => scrollToSection(id)}
                className="nav-link-underline relative px-0.5 text-sm transition-colors hover:text-accent"
              >
                <span
                  className={cn(
                    active === id
                      ? "gradient-text font-bold"
                      : "font-medium text-[var(--text-muted)]",
                  )}
                >
                  {t(key)}
                </span>
              </motion.button>
            ))}
          </motion.nav>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>

          <div className="flex md:hidden">
            <HamburgerToggle
              open={mobileOpen}
              onToggle={() => setMobileOpen((v) => !v)}
              labelOpen="Close navigation"
              labelClosed="Open navigation"
            />
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Dismiss menu backdrop"
              className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 34 }}
              className="fixed inset-y-0 right-0 z-[95] flex h-[100dvh] w-full flex-col bg-[var(--bg-primary)]/98 p-8 pt-[max(6rem,env(safe-area-inset-top)+4rem)] shadow-2xl md:hidden"
            >
              <motion.div
                className="flex flex-1 flex-col gap-2 overflow-y-auto"
                variants={mobileNavVariants}
                initial="hidden"
                animate="visible"
              >
                {SECTIONS.map(({ id, key }) => (
                  <motion.button
                    key={id}
                    type="button"
                    variants={mobileItemVariants}
                    className={cn(
                      "rounded-xl px-3 py-3 text-left text-lg transition-colors hover:bg-[var(--bg-secondary)]",
                      active === id
                        ? "font-bold"
                        : "font-medium text-[var(--text-muted)]",
                    )}
                    onClick={() => scrollToSection(id)}
                  >
                    <span
                      className={cn(
                        active === id ? "gradient-text" : undefined,
                      )}
                    >
                      {t(key)}
                    </span>
                  </motion.button>
                ))}
              </motion.div>

              <motion.div
                className="mt-8 flex flex-col gap-4 border-t border-[var(--border)]/70 pt-6"
                variants={mobileNavVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={mobileItemVariants} className="flex flex-wrap items-center gap-3">
                  <LanguageSwitcher />
                  <ThemeToggle />
                </motion.div>
              </motion.div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function HamburgerToggle({
  open,
  onToggle,
  labelOpen,
  labelClosed,
}: {
  open: boolean;
  onToggle: () => void;
  labelOpen: string;
  labelClosed: string;
}) {
  const bar = "absolute left-0 block h-[2px] w-6 rounded-full bg-[var(--text-primary)]";

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={open ? labelOpen : labelClosed}
      className="focus-ring relative flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-secondary)]/50"
      onClick={onToggle}
    >
      <span className="relative block h-[14px] w-6 overflow-visible">
        <motion.span
          className={cn(bar)}
          style={{ top: 0 }}
          initial={false}
          animate={
            open
              ? { top: "6px", rotate: 45, opacity: 1 }
              : { top: "0px", rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className={cn(bar)}
          style={{ top: "6px", left: 0 }}
          initial={false}
          animate={
            open
              ? { scaleX: 0, opacity: 0 }
              : { scaleX: 1, opacity: 1 }
          }
          transition={{ duration: 0.2, ease: "easeOut" }}
        />
        <motion.span
          className={cn(bar)}
          style={{ top: "12px" }}
          initial={false}
          animate={
            open
              ? { top: "6px", rotate: -45, opacity: 1 }
              : { top: "12px", rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
    </button>
  );
}
