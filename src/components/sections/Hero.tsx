"use client";

import { Github, Instagram, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

import { CustomCursor } from "@/components/common/CustomCursor";
import { GradientText } from "@/components/common/GradientText";
import { HeroAvatar } from "@/components/sections/HeroAvatar";
import { PERSONAL, ROLE_TITLES } from "@/data/personal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const t = useTranslations("hero");

  const sequence: (string | number)[] = ROLE_TITLES.flatMap((title) => [
    title,
    2000,
  ]);

  const stagger = {
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.02,
      },
    },
    hidden: { opacity: 0 },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="hero-mesh-bg relative flex min-h-[100svh] min-h-[100vh] flex-col items-center justify-center overflow-hidden px-4 pt-24 sm:px-8 sm:pt-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <Image
          src="/hero-glow.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div
          className="animate-float absolute -left-28 top-20 h-64 w-64 rounded-full bg-gradient-to-br from-[#9a8b7a]/55 to-transparent blur-[70px]"
          style={{ animationDuration: "6s", animationDelay: "0s" }}
        />
        <div
          className="animate-float absolute right-[-20%] top-10 h-[18rem] w-[18rem] rounded-full bg-gradient-to-bl from-stone-700/40 to-transparent blur-[72px] dark:from-stone-500/25"
          style={{ animationDuration: "6s", animationDelay: "0.45s" }}
        />
        <div
          className="animate-float absolute bottom-12 left-[12%] h-72 w-72 rounded-full bg-gradient-to-tr from-[#6b7160]/42 to-transparent blur-[80px]"
          style={{ animationDuration: "6s", animationDelay: "0.2s" }}
        />
      </div>

      <CustomCursor />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:gap-14"
      >
        <div className="order-2 flex flex-col items-center gap-8 text-center lg:order-1 lg:items-start lg:text-left">
        <motion.div variants={item}>
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--bg-card)]/70 px-4 py-2 text-sm text-[var(--text-muted)] shadow-sm backdrop-blur">
            <span className="relative flex items-center gap-2 text-[var(--text-primary)]">
              <motion.span
                aria-hidden
                className="h-2.5 w-2.5 rounded-full bg-[var(--accent-olive)]"
                animate={{
                  scale: [1, 1.35, 1],
                  opacity: [1, 0.75, 1],
                  boxShadow: [
                    "0 0 0 0 color-mix(in srgb, var(--accent-olive) 55%, transparent)",
                    "0 0 0 12px color-mix(in srgb, var(--accent-olive) 0%, transparent)",
                    "0 0 0 0 color-mix(in srgb, var(--accent-olive) 0%, transparent)",
                  ],
                }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
              />
              <span>{t("badge")}</span>
            </span>
          </div>
        </motion.div>

        <motion.p
          variants={item}
          className="text-lg text-[var(--text-muted)] sm:text-xl md:text-2xl"
        >
          {t("greeting")}
        </motion.p>

        <motion.h1
          id="hero-heading"
          variants={item}
          className="font-heading max-w-[18ch] text-[clamp(3rem,8vw,6rem)] font-bold leading-[1.05] tracking-tight"
        >
          <GradientText as="span" className="inline-block">
            {PERSONAL.name}
          </GradientText>
        </motion.h1>

        <motion.div
          variants={item}
          className="flex min-h-[2.75rem] items-center justify-center font-grotesk text-xl font-medium text-accent sm:text-2xl lg:justify-start"
        >
          <TypeAnimation
            sequence={sequence}
            wrapper="span"
            speed={52}
            repeat={Infinity}
            cursor
          />
        </motion.div>

        <motion.p
          variants={item}
          className="mx-auto max-w-3xl text-base text-[var(--text-muted)] sm:text-lg line-clamp-1 lg:mx-0 lg:max-w-2xl"
        >
          {t("bio")}
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              className={cn(
                "group organic-bar-gradient rounded-full border border-white/15 px-8 text-[15px] font-semibold text-white shadow-lg",
                "shadow-[0_8px_36px_color-mix(in_srgb,var(--accent)_32%,transparent)]",
                "transition-shadow duration-300 hover:shadow-[0_14px_44px_color-mix(in_srgb,var(--accent-olive)_28%,transparent)]",
                "focus-visible:ring-2 focus-visible:ring-accent",
              )}
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label={t("cta_projects")}
            >
              {t("cta_projects")}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              variant="outline"
              aria-label={t("cta_cv")}
              type="button"
              className={cn(
                "rounded-full px-8 text-[15px] font-semibold",
                "border-[var(--border)] bg-transparent text-[var(--text-primary)]",
                "transition-colors duration-200",
                "hover:border-accent hover:bg-accent hover:text-white hover:shadow-[0_0_28px_color-mix(in_srgb,var(--accent)_35%,transparent)]",
              )}
              onClick={() =>
                window.open(PERSONAL.githubUrl, "_blank", "noopener,noreferrer")
              }
            >
              {t("cta_cv")}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={item}
          className="flex items-center justify-center gap-6 text-[var(--text-muted)] lg:justify-start"
        >
          <SocialLink
            ariaLabel="Telegram profile"
            href={PERSONAL.telegramUrl}
            icon={<Send className="size-5" />}
          />
          <SocialLink
            ariaLabel={`GitHub ${PERSONAL.githubHandle}`}
            href={PERSONAL.githubUrl}
            icon={<Github className="size-5" />}
          />
          <SocialLink
            ariaLabel={`Instagram ${PERSONAL.instagramHandle}`}
            href={PERSONAL.instagramUrl}
            icon={<Instagram className="size-5" />}
          />
        </motion.div>
        </div>

        <motion.div
          variants={item}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <HeroAvatar />
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 justify-center sm:bottom-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.button
          type="button"
          className={cn(
            "pointer-events-auto flex flex-col items-center gap-2 rounded-2xl px-3 py-1",
            "text-[var(--text-muted)] outline-none transition-colors",
            "hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]",
          )}
          aria-label={t("scroll_down")}
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
            {t("scroll_down")}
          </span>
          <span
            className="relative flex h-[3.25rem] w-[1.65rem] justify-center rounded-full border-2 border-[color-mix(in_srgb,var(--accent)_55%,transparent)] bg-[var(--bg-card)]/55 shadow-sm backdrop-blur-sm dark:bg-[var(--bg-card)]/25"
            aria-hidden
          >
            <motion.span
              className="mt-2 block size-1.5 rounded-full bg-[var(--accent)]"
              animate={{
                y: [0, 14, 0],
                opacity: [1, 0.25, 1],
                scaleY: [1, 1.15, 1],
              }}
              transition={{
                duration: 1.85,
                repeat: Infinity,
                ease: [0.45, 0, 0.55, 1],
              }}
            />
          </span>
          <motion.span
            className="flex flex-col items-center gap-0.5"
            aria-hidden
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-0.5 w-4 rounded-full bg-[color-mix(in_srgb,var(--accent)_40%,transparent)]"
                style={{ opacity: 1 - i * 0.28 }}
              />
            ))}
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}

function SocialLink({
  href,
  ariaLabel,
  icon,
}: {
  href: string;
  ariaLabel: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="focus-ring rounded-full border border-transparent p-2 transition-colors hover:border-[var(--accent)] hover:text-accent"
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {icon}
    </motion.a>
  );
}
