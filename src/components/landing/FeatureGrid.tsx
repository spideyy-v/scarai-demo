"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionAura from "./SectionAura";
import {
  Bookmark,
  Eye,
  GitGraph,
  Palette,
  Printer,
  ShieldCheck,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Citation-first synthesis",
    body: "Every summary claim maps directly to numbered source excerpts with verification badges.",
  },
  {
    icon: GitGraph,
    title: "Interactive knowledge graph",
    body: "Click any concept node to inspect connected ideas, evidence counts, and open questions.",
  },
  {
    icon: Printer,
    title: "Clean @media print PDF",
    body: "Export bright, ink-friendly paper-trail reports without sidebars or dark backgrounds.",
  },
  {
    icon: Palette,
    title: "Frost · Carbon · Dusk",
    body: "Switch effortlessly between Ice-Light, Warm Studio Light, and Dark Ink-Lime.",
  },
  {
    icon: Bookmark,
    title: "Notes & long-term memory",
    body: "Save individual claims from any report directly into your searchable research workspace.",
  },
  {
    icon: Eye,
    title: "Built-in A11y panel",
    body: "Adjust text scale up to 140%, high contrast, link underlines, spacing, and reduced motion.",
  },
];

const TONES = [
  ["from-[#D4F25A]/20 border-[#D4F25A]/30", "text-[var(--accent-text)]"],
  ["from-rose-500/15 border-rose-500/30", "text-rose-400"],
  ["from-sky-500/15 border-sky-500/30", "text-sky-400"],
  ["from-emerald-500/15 border-emerald-500/30", "text-emerald-500"],
  ["from-emerald-500/15 border-emerald-500/30", "text-emerald-400"],
  ["from-amber-500/15 border-amber-500/30", "text-amber-400"],
];

export function FeatureGrid() {
  const reduce = useReducedMotion();
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-4 py-12 sm:px-6 lg:py-20">
      <SectionAura variant="rose" />
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
          Capabilities
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.045em] text-[var(--fg)] sm:text-4xl">
          Built for researchers, builders, and skeptics.
        </h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-br via-[var(--card)] to-[var(--card)] ${TONES[i][0]} p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-lg`}
            >
              <motion.div
                aria-hidden="true"
                animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-6, -2, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.45 }}
                className={`pointer-events-none absolute -bottom-4 -right-4 opacity-[0.12] group-hover:opacity-[0.22] ${TONES[i][1]}`}
              >
                <Icon className="h-32 w-32" strokeWidth={1.25} />
              </motion.div>
              <h3 className="relative font-display text-xl font-bold text-[var(--fg)]">
                {f.title}
              </h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {f.body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
