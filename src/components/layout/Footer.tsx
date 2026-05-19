"use client";

import { motion } from "framer-motion";
import { Github, Heart, Instagram, Mail, MapPin, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useCallback } from "react";

import { PERSONAL } from "@/data/personal";

const NAV_LINKS = [
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#projects", key: "projects" },
  { href: "#contact", key: "contact" },
] as const;

const CONTACT_ITEMS = [
  { icon: Mail, value: "shahzodqosimov@example.com" },
  { icon: Send, value: "@Shahzod_Qosimov" },
  { icon: MapPin, value: "Buxoro, O'zbekiston" },
] as const;

const SOCIAL_LINKS = [
  { icon: Github, href: PERSONAL.githubUrl, label: "GitHub" },
  { icon: Instagram, href: PERSONAL.instagramUrl, label: "Instagram" },
  { icon: Send, href: PERSONAL.telegramUrl, label: "Telegram" },
] as const;

export function Footer() {
  const tf = useTranslations("footer");
  const locale = useLocale();

  const scrollTo = useCallback((href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <footer className="mt-20 border-t border-[var(--footer-border)] bg-[var(--footer-bg)] py-16 text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Heart className="size-5 text-[var(--accent-olive)]" fill="currentColor" />
              <span className="font-grotesk text-lg font-semibold">{PERSONAL.name}</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {tf("description")}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {tf("pages_title")}
            </h3>
            <nav className="space-y-2" aria-label={tf("pages_title")}>
              {NAV_LINKS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className="block text-sm text-[var(--text-muted)] transition hover:text-[var(--accent-olive)]"
                >
                  {tf(`link_${item.key}`)}
                </button>
              ))}
              <Link
                href={`/${locale}/cv`}
                className="block text-sm text-[var(--text-muted)] transition hover:text-[var(--accent-olive)]"
              >
                {tf("link_cv")}
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {tf("contact_title")}
            </h3>
            <ul className="space-y-3 text-sm text-[var(--text-muted)]">
              {CONTACT_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.value} className="flex items-center gap-2">
                    <Icon className="size-4 text-[var(--accent-olive)]" />
                    <span>{item.value}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--footer-border)] pt-6 sm:flex-row">
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="text-[var(--text-muted)] transition hover:text-[var(--accent-olive)]"
                >
                  <Icon className="size-5" />
                </motion.a>
              );
            })}
          </div>
          <p className="text-sm text-[var(--text-muted)]">{tf("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
