"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useTranslations } from "next-intl";
import type { Skill } from "@/types";

import { AnimatedSection } from "@/components/common/AnimatedSection";
import { CIRCULAR_SKILLS, LINEAR_SKILLS } from "@/data/personal";
import { cn } from "@/lib/utils";

const BADGES = [
  { name: "HTML", emoji: "🧱", bg: "#b4530920" },
  { name: "CSS", emoji: "🎨", bg: "#a67c5222" },
  { name: "SCSS", emoji: "🧶", bg: "#c4915e26" },
  { name: "JS", emoji: "⚙️", bg: "#d4c4b028" },
  { name: "React", emoji: "⚛️", bg: "#57534e24" },
  { name: "Next.js", emoji: "▲", bg: "#44403c22" },
  { name: "Python", emoji: "🐍", bg: "#5f665428" },
  { name: "Figma", emoji: "📐", bg: "#8b796826" },
  { name: "Git", emoji: "🌿", bg: "#6b716028" },
  { name: "GitHub", emoji: "💻", bg: "#57534e24" },
  { name: "VS Code", emoji: "📝", bg: "#64748b24" },
  { name: "Tailwind", emoji: "🌊", bg: "#5f716426" },
] as const;

export function Skills() {
  const t = useTranslations("skills");

  return (
    <AnimatedSection
      id="skills"
      className="bg-[var(--bg-secondary)] px-4 py-24 sm:px-6 lg:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-xl space-y-3">
          <h2 id="skills-heading" className="font-heading text-3xl font-bold sm:text-4xl">
            {t("title")}
          </h2>
          <motion.span
            className="organic-bar-gradient block h-1 rounded-full sm:h-1.5"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              width: "clamp(200px, 55%, 420px)",
              transformOrigin: "left center",
            }}
          />
          <p className="text-[var(--text-muted)]">{t("subtitle")}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-8 shadow-md">
            <div className="space-y-5">
              {LINEAR_SKILLS.map((skill, index) => (
                <LinearSkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="grid gap-6 sm:grid-cols-2">
              {CIRCULAR_SKILLS.map((skill, index) => (
                <CircularSkillRing key={skill.name} skill={skill} ringIndex={index} />
              ))}
            </div>

            <div>
              <h3 className="mb-4 font-grotesk text-lg font-semibold text-[var(--text-primary)]">
                {t("tools")}
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {BADGES.map((badge) => (
                  <motion.div
                    key={badge.name}
                    whileHover={{
                      scale: 1.1,
                      rotate: -3,
                      boxShadow:
                        "0 10px 36px color-mix(in srgb, var(--accent) 26%, transparent)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 20 }}
                    className={cn(
                      "cursor-default rounded-2xl border border-[var(--border)]/40 p-4 text-sm font-semibold text-[var(--text-primary)]",
                      "shadow-sm transition-shadow",
                    )}
                    style={{ backgroundColor: badge.bg }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg" aria-hidden>
                        {badge.emoji}
                      </span>
                      <span>{badge.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function LinearSkillBar({ skill, index }: { skill: Skill; index: number }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div ref={ref} className="space-y-2.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-[var(--text-primary)]">{skill.name}</span>
        <span className="tabular-nums text-[var(--text-muted)]">{skill.level}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-bg-secondary ring-1 ring-[var(--border)]/60">
        <motion.div
          className="organic-bar-gradient h-full rounded-full"
          initial={false}
          animate={inView ? { width: `${skill.level}%` } : { width: "0%" }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
            delay: index * 0.1,
          }}
        />
      </div>
    </div>
  );
}

function safeId(skill: Skill) {
  return skill.name.replace(/[^a-zA-Z]+/g, "-").toLowerCase();
}

function CircularSkillRing({
  skill,
  ringIndex,
}: {
  skill: Skill;
  ringIndex: number;
}) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - skill.level / 100);

  return (
    <motion.div
      ref={ref}
      layout
      className="flex flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-lg"
      whileHover={{
        translateY: -6,
        boxShadow:
          "0 16px 50px color-mix(in srgb, var(--accent) 22%, transparent)",
      }}
    >
      <div className="relative h-36 w-36">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden>
          <defs>
            <linearGradient id={`ring-${safeId(skill)}`} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#57534e" />
              <stop offset="100%" stopColor="#8b9578" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r={radius}
            className="stroke-[var(--border)]"
            strokeWidth="12"
            fill="transparent"
          />
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            stroke={`url(#ring-${safeId(skill)})`}
            strokeWidth="12"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={false}
            animate={{
              strokeDashoffset: inView ? offset : circumference,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
              delay: ringIndex * 0.1,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">
          <span className="font-grotesk text-3xl font-bold text-[var(--text-primary)]">
            {skill.level}%
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {skill.name}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
