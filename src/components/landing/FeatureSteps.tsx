"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionAura from "./SectionAura";
import { FileCheck2, Layers, MessageSquareText } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Ask your question",
    body: "Choose Basic for a rapid brief, Standard for deeper synthesis, or Deep to cross-check 45+ sources.",
    icon: MessageSquareText,
    bg: "from-[#111315] to-[#3F6212]",
  },
  {
    num: "02",
    title: "Verify every claim",
    body: "Inspect the concise summary first, then expand Key Claims and inline Citations to verify original excerpts.",
    icon: Layers,
    bg: "from-rose-600 to-pink-700",
  },
  {
    num: "03",
    title: "Export the trail",
    body: "Explore connections in the interactive Knowledge Graph, save key notes, and print a clean light-paper PDF.",
    icon: FileCheck2,
    bg: "from-emerald-600 to-teal-700",
  },
];

export function FeatureSteps() {
  const reduce = useReducedMotion();
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-4 py-12 sm:px-6 lg:py-20">
      <SectionAura variant="emerald" />
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
          How it works
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.045em] text-[var(--fg)] sm:text-5xl">
          Three steps from curiosity to defensible proof.
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.article
              key={step.num}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative min-h-[320px] overflow-hidden rounded-3xl bg-gradient-to-br ${step.bg} p-7 text-white shadow-xl shadow-black/15`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-3 font-display text-8xl font-extrabold leading-none tracking-[-0.06em] text-white/[0.12]"
              >
                {step.num}
              </span>
              <motion.div
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-6, -2, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
                className="pointer-events-none absolute -bottom-4 -right-4 text-white opacity-[0.14] group-hover:opacity-[0.22]"
              >
                <Icon className="h-36 w-36" strokeWidth={1.25} />
              </motion.div>
              <h3 className="relative mt-24 font-display text-2xl font-bold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/80">
                {step.body}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
