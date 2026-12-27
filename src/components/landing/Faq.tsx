"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import SectionAura from "./SectionAura";

const FAQS = [
  {
    q: "How do research credits work across Basic, Standard, and Deep?",
    a: "Each investigation consumes one credit at your selected depth. Credits never expire and are only spent when a run starts.",
  },
  {
    q: "What makes SCAR different from a standard chatbot?",
    a: "Instead of returning a single unsourced paragraph, SCAR extracts individual claims, links each one to a verifiable source excerpt, maps concepts in a knowledge graph, and exports a print-ready paper trail.",
  },
  {
    q: "Does the PDF export work properly in dark themes?",
    a: "Yes. Even when browsing in Dusk dark mode, pressing Download PDF triggers a dedicated light-paper @media print layout that strips sidebars and preserves crisp black-on-white typography.",
  },
  {
    q: "Can I add my own launch video MP4 to the homepage player?",
    a: "Yes. Simply drop a file at public/launch-video.mp4 and the homepage player automatically plays it; otherwise it displays the interactive 4-scene animated storyboard.",
  },
];

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative mx-auto max-w-3xl overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
      <SectionAura variant="amber" />
      <div className="text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
          FAQ
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.045em] text-[var(--fg)] sm:text-4xl">
          Common questions
        </h2>
      </div>

      <div className="mt-10 divide-y divide-[var(--border-hairline)] rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)]">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-[var(--fg)] sm:text-base"
              >
                <span>{item.q}</span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] transition-all duration-300 ${isOpen ? "rotate-45 bg-[var(--btn)] text-[var(--accent-fg)]" : ""}`}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
