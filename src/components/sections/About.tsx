"use client";

import { motion, animate } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { AnimatedSection } from "@/components/common/AnimatedSection";

const STATS = [
  { id: "stat1" as const, value: 2, suffix: "+" },
  { id: "stat2" as const, value: 10, suffix: "+" },
  { id: "stat3" as const, value: 3, suffix: "+" },
];

export function About() {
  const t = useTranslations("about");

  const statLabels = useMemo(
    () => STATS.map(({ id }) => ({ id, label: t(id) })),
    [t],
  );

  return (
    <AnimatedSection
      id="about"
      className="relative overflow-hidden bg-[var(--bg-primary)] px-4 py-24 sm:px-6 lg:py-28"
      aria-labelledby="about-title"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
        <motion.div
          className="min-w-0 lg:sticky lg:top-28 lg:self-start"
          initial={{ opacity: 0, x: -64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-12% 0px -18% 0px" }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div id="about-title" className="mb-10 space-y-4">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">{t("title")}</h2>
            <motion.div
              className="relative h-1.5 w-full max-w-md overflow-hidden rounded-full bg-[color:color-mix(in_oklab,var(--border)_85%,transparent)] sm:h-[7px]"
              initial={{ opacity: 0.9 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.span
                className="organic-bar-gradient absolute inset-y-0 left-0 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-80px 0px -120px 0px" }}
                transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.06 }}
                style={{ transformOrigin: "left center", width: "100%" }}
              />
            </motion.div>
          </div>

          <div className="space-y-4 leading-relaxed text-[var(--text-muted)]">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {STATS.map(({ id, value, suffix }, index) => (
              <StatCard
                key={id}
                label={statLabels[index]?.label ?? id}
                value={value}
                suffix={suffix}
                delay={index * 0.12}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 64 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-12% 0px -18% 0px" }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="min-w-0 lg:sticky lg:top-28"
        >
          <TerminalCard />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

function StatCard({
  label,
  value,
  suffix,
  delay,
}: {
  label: string;
  value: number;
  suffix: string;
  delay: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let controls: ReturnType<typeof animate> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;

            controls = animate(0, value, {
              duration: 1.2,
              ease: "easeOut",
              delay,
              onUpdate(val) {
                setDisplay(Number(val.toFixed(0)));
              },
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      controls?.stop();
    };
  }, [delay, value]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-md"
    >
      <div className="font-grotesk text-4xl font-bold text-accent">
        {display}
        {suffix}
      </div>
      <p className="mt-2 text-[13px] font-semibold leading-snug tracking-wide text-[var(--text-muted)] sm:text-sm">
        {label}
      </p>
    </div>
  );
}

function TerminalCard() {
  const k = "text-[#bea896]";
  const punc = "text-stone-500";
  const strGreen = "text-[#8b9578]";
  const strOrange = "text-[#d6a974]";
  const comment = "text-stone-500";
  const kw = "text-stone-400";

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-800 bg-[#1c1917] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-stone-800/90 bg-[#292524] px-4 py-2.5 text-[11px] text-stone-400">
        <span className="flex gap-2" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-red-400/85" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/85" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
        </span>
        <span className="ml-auto inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide text-white/55">
          <span className="rounded bg-stone-600/95 px-1.5 py-0.5 text-[9px] font-bold text-stone-100">
            TS
          </span>
          shahzod.ts
        </span>
      </div>

      <pre
        className="max-h-[min(560px,70vh)] overflow-x-auto overscroll-contain bg-[#1c1917] p-5 pb-8 text-left text-[13px] font-mono leading-[1.75] text-stone-200 sm:text-sm"
        tabIndex={0}
      >
        <span className={kw}>const </span>
        <span className={`${k} font-semibold`}>shahzod</span>
        <span className={punc}>{`: `}</span>
        <span className={punc}>{"{\n"}</span>
        <span className={punc}>{"  "}</span>
        <span className={k}>location</span>
        <span className={punc}>: </span>
        <span className={strOrange}>{`"Toshkent, O'zbekiston 🇺🇿"`}</span>
        <span className={punc}>{",\n  "}</span>
        <span className={k}>passion</span>
        <span className={punc}>: </span>
        <span className={strGreen}>{"\"Building beautiful UIs\""}</span>
        <span className={punc}>{",\n  "}</span>
        <span className={k}>learning</span>
        <span className={punc}>: </span>
        <span className={punc}>{"["}</span>
        <span className={punc}>{'"'}</span>
        <span className={strGreen}>Next.js</span>
        <span className={punc}>{'"'}</span>
        <span className={punc}>{", "}</span>
        <span className={punc}>{'"'}</span>
        <span className={strGreen}>TypeScript</span>
        <span className={punc}>{'"'}</span>
        <span className={punc}>{"],"}</span>
        <span className={punc}>{"\n  "}</span>
        <span className={k}>hobbies</span>
        <span className={punc}>: </span>
        <span className={punc}>{"["}</span>
        <span className={punc}>{'"'}</span>
        <span className={strGreen}>Coding</span>
        <span className={punc}>{'"'}</span>
        <span className={punc}>{", "}</span>
        <span className={punc}>{'"'}</span>
        <span className={strGreen}>Design</span>
        <span className={punc}>{'"'}</span>
        <span className={punc}>{", "}</span>
        <span className={punc}>{'"'}</span>
        <span className={strGreen}>Music</span>
        <span className={punc}>{'"'}</span>
        <span className={punc}>{"],"}</span>
        <span className={punc}>{"\n  "}</span>
        <span className={k}>available</span>
        <span className={punc}>: </span>
        <span className="text-amber-300 font-semibold">{"true"}</span>
        <span className={punc}>{",\n"}</span>
        <span className={punc}>{"};"}</span>
        {"\n\n"}
        <span className={comment}>{"// open to collaborations"}</span>
        <motion.span
          aria-hidden
          animate={{ opacity: [1, 0.15, 1] }}
          transition={{ duration: 0.92, repeat: Infinity, repeatDelay: 0.05 }}
          className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] rounded-[1px] bg-accent align-middle"
        />
      </pre>
    </div>
  );
}
