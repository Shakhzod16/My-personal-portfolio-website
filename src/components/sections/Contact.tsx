"use client";

import { ArrowRight, Github, Instagram, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { PERSONAL } from "@/data/personal";
import { AnimatedSection } from "@/components/common/AnimatedSection";

const LINKS = [
  {
    id: "telegram",
    icon: Send,
    title: "Telegram",
    value: PERSONAL.telegramHandle,
    href: PERSONAL.telegramUrl,
    accent: "#0088cc",
  },
  {
    id: "github",
    icon: Github,
    title: "GitHub",
    value: PERSONAL.githubHandle,
    href: PERSONAL.githubUrl,
    accent: "#57534e",
  },
  {
    id: "instagram",
    icon: Instagram,
    title: "Instagram",
    value: PERSONAL.instagramHandle,
    href: PERSONAL.instagramUrl,
    accent: "#e1306c",
  },
] as const;

export function Contact() {
  const t = useTranslations("contact");

  return (
    <AnimatedSection
      id="contact"
      className="dot-grid dot-grid-accent relative overflow-hidden bg-[var(--bg-secondary)] px-4 py-24 sm:px-6 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10">
        <div className="max-w-[700px] space-y-3 text-center">
          <h2 id="contact-heading" className="font-heading text-3xl font-bold sm:text-4xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-[var(--text-muted)]">{t("subtitle")}</p>
        </div>

        <div className="grid w-full gap-6 md:grid-cols-3">
          {LINKS.map((link, index) => (
            <ContactCard key={link.id} delay={index * 0.14} link={link} />
          ))}
        </div>
      </div>

    </AnimatedSection>
  );
}

function ContactCard({ link, delay }: { delay: number; link: (typeof LINKS)[number] }) {
  const Icon = link.icon;
  const accent = link.accent;

  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ rotateY: 30, opacity: 0, scale: 0.96 }}
      whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      viewport={{ once: true, margin: "-120px" }}
      aria-label={`${link.title} · ${link.value}`}
      style={{ perspective: "1000px" }}
      className="group relative block overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-8 shadow-xl transition-colors duration-300"
    >
      <div
        className="absolute inset-px rounded-[calc(24px_-_2px)] border opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ borderColor: accent }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:to-[rgba(255,255,255,0)]" />

      <div
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundColor: `${accent}1A` }}
      />

      <div className="relative flex flex-col gap-5">
        <motion.span
          className="inline-flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-transform duration-300 group-hover:scale-[1.2]"
        >
          <Icon className="size-7" aria-hidden />
        </motion.span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--text-muted)]">
            {link.title}
          </p>
          <p className="mt-3 font-grotesk text-xl font-semibold text-[var(--text-primary)]">{link.value}</p>
        </div>
      </div>

      <div className="relative mt-6 flex items-center gap-2 overflow-hidden font-semibold" style={{ color: accent }}>
        <motion.span
          className="-translate-x-6 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        >
          <ArrowRight aria-hidden className="size-5" />
        </motion.span>
        <span className="-translate-x-6 transition duration-300 group-hover:translate-x-0">
          Visit {link.title}
        </span>
      </div>
    </motion.a>
  );
}
