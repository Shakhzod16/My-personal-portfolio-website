"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  CheckSquare,
  Cloud,
  ExternalLink,
  Palette,
  PenTool,
  ShoppingCart,
} from "lucide-react";

import { AnimatedSection } from "@/components/common/AnimatedSection";
import { Badge } from "@/components/ui/badge";
import type { Locale, Project } from "@/types";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "React", "Next.js", "Python", "UI/UX"] as const;

/** Light + dark uchun juft klasslar */
const TAG_LOOKUP: Record<string, string> = {
  "Next.js":
    "bg-stone-700/14 text-stone-800 dark:bg-stone-500/22 dark:text-stone-100",
  TypeScript:
    "bg-stone-600/12 text-stone-800 dark:bg-stone-400/18 dark:text-stone-100",
  Tailwind:
    "bg-teal-900/12 text-teal-900 dark:bg-teal-800/22 dark:text-teal-50",
  React: "bg-amber-900/12 text-stone-800 dark:bg-stone-500/22 dark:text-stone-100",
  JavaScript:
    "bg-amber-800/14 text-stone-900 dark:bg-amber-900/25 dark:text-amber-50",
  API:
    "bg-slate-600/14 text-slate-800 dark:bg-slate-500/20 dark:text-slate-50",
  Figma:
    "bg-orange-900/12 text-orange-950 dark:bg-orange-900/28 dark:text-orange-50",
  CSS:
    "bg-orange-950/14 text-orange-950 dark:bg-orange-900/26 dark:text-orange-50",
  "UI/UX":
    "bg-[#a67c52]/16 text-[#4a3828] dark:bg-[#c4a574]/22 dark:text-stone-100",
  Python:
    "bg-lime-950/14 text-stone-800 dark:bg-[#6b7160]/30 dark:text-lime-50",
  FastAPI:
    "bg-emerald-950/14 text-emerald-950 dark:bg-emerald-900/26 dark:text-emerald-50",
  MDX:
    "bg-stone-700/14 text-stone-800 dark:bg-stone-500/22 dark:text-stone-100",
};

function Projects() {
  const t = useTranslations("projects");

  const filterLabels = useMemo(
    () => ({
      All: t("filter_all"),
      React: t("filter_react"),
      "Next.js": t("filter_next"),
      Python: t("filter_python"),
      "UI/UX": t("filter_uiux"),
    }),
    [t],
  );

  const [category, setCategory] =
    useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(
    () =>
      category === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === category),
    [category],
  );

  return (
    <AnimatedSection
      id="projects"
      className="relative overflow-hidden bg-[var(--bg-secondary)] px-4 py-24 sm:px-6 lg:py-28"
      aria-labelledby="projects-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--text-muted) 22%, transparent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-14">
        <div className="space-y-3">
          <h2
            id="projects-heading"
            className="font-heading text-3xl font-bold text-[var(--text-primary)] sm:text-4xl"
          >
            {t("title")}
          </h2>
          <p className="max-w-xl text-[var(--text-muted)]">{t("subtitle")}</p>
        </div>

        <motion.div layout className="mb-1 flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const selected = category === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setCategory(filter)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                  selected
                    ? "text-white"
                    : "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent)]/40 hover:text-[var(--accent)]",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="projectsFilterHighlight"
                    className="absolute inset-0 rounded-full organic-bar-gradient"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  {(filterLabels as Record<string, string>)[filter] ?? filter}
                </span>
              </button>
            );
          })}
        </motion.div>

        <div className="grid min-h-[120px] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="sync" initial={false}>
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                index={index}
                project={project}
              />
            ))}
          </AnimatePresence>
        </div>

        {!filtered.length ? (
          <p className="text-center text-[var(--text-muted)]">
            {t("empty")}
          </p>
        ) : null}
      </div>
    </AnimatedSection>
  );
}

export default Projects;

export function ProjectsSectionLoader() {
  const t = useTranslations("projects");

  return (
    <div className="flex min-h-[200px] items-center justify-center text-[var(--text-muted)]">
      {t("loading")}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;

  const icon = getProjectIcon(project.id);

  return (
    <motion.article
      layout={false}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.96 }}
      transition={{ duration: 0.22, delay: Math.min(index, 8) * 0.035 }}
      whileHover={{ y: -6 }}
      className={cn(
        "group overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] shadow-sm",
        "transition-shadow duration-200 ease-out hover:shadow-[0_20px_48px_-8px_color-mix(in_srgb,var(--accent)_18%,transparent)] dark:hover:shadow-[0_24px_56px_-8px_color-mix(in_srgb,var(--accent-olive)_20%,transparent)]",
      )}
    >
      <div className={cn("relative h-[180px] bg-gradient-to-br", project.color)}>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.22), transparent 62%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[18px] bg-black/25 backdrop-blur-md dark:bg-black/35">
            {icon}
          </div>
        </div>
      </div>

      <div className="flex flex-col p-[18px] px-5 pb-5">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            return (
              <Badge
                key={tag}
                className={cn(
                  "rounded-full border-0 px-2.5 py-1 text-[11px] font-semibold",
                  TAG_LOOKUP[tag] ??
                    "bg-[var(--bg-secondary)] text-[var(--text-secondary)]",
                )}
              >
                {tag}
              </Badge>
            );
          })}
        </div>

        <div>
          <h3 className="mb-1.5 text-[16px] font-semibold tracking-tight text-[var(--text-primary)]">
            {t(`items.${project.id}.title`)}
          </h3>
          <p className="mb-4 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
            {project.description[locale]}
          </p>
        </div>

        <div className="mt-auto border-t border-[var(--border)] pt-3.5">
          <div className="flex gap-4">
            {project.github ? (
              <a
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)] transition-all hover:gap-2.5 hover:text-accent-hover"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t(`items.${project.id}.title`)} ${t("view_code")}`}
              >
                {t("view_code")}
                <ExternalLink className="size-[13px]" />
              </a>
            ) : null}
            {project.demo ? (
              <a
                className="inline-flex items-center gap-1.5 text-[13px] text-[var(--text-muted)] transition-all hover:gap-2.5 hover:text-[var(--accent)]"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t(`items.${project.id}.title`)} ${t("view_demo")}`}
              >
                {t("view_demo")}
                <ExternalLink className="size-[13px]" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function getProjectIcon(projectId: number) {
  const className = "size-9 text-white";
  if (projectId === 1) return <ShoppingCart className={className} />;
  if (projectId === 2) return <Cloud className={className} />;
  if (projectId === 3) return <Palette className={className} />;
  if (projectId === 4) return <CheckSquare className={className} />;
  return <PenTool className={className} />;
}
