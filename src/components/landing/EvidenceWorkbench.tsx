"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import SectionAura from "./SectionAura";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { LANDING_SAMPLE_REPORT } from "@/lib/mock-data";

export function EvidenceWorkbench() {
  const [mode, setMode] = useState<"unverified" | "scar">("scar");

  return (
    <section id="workbench" className="bg-dark-grid relative mx-4 my-16 overflow-hidden rounded-[2rem] bg-[var(--btn)] text-white sm:mx-6">
      <SectionAura variant="indigo" className="!z-0" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-10 sm:py-24">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4F25A]">Interactive Evidence Workbench</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-6xl">A confident answer isn&rsquo;t a proven one.</h2>
        <p className="mt-5 max-w-xl text-base text-white/70">Flip the switch. Same question, with and without the sources behind each claim.</p>
      <div className="mt-12 rounded-3xl border border-white/10 bg-[#16181B] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{LANDING_SAMPLE_REPORT.question}</h3>
          <div
            role="tablist"
            aria-label="Compare AI answer modes"
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "unverified"}
              onClick={() => setMode("unverified")}
              className={`relative min-h-[40px] rounded-full px-4 font-mono text-xs font-semibold ${mode === "unverified" ? "text-[#111315]" : "text-white/60 hover:text-white"}`}
            >
              {mode === "unverified" && <motion.span layoutId="workbench-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-[#D4F25A]" />}
              <span className="relative z-10">Typical AI Answer</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "scar"}
              onClick={() => setMode("scar")}
              className={`relative min-h-[40px] rounded-full px-4 font-mono text-xs font-semibold ${mode === "scar" ? "text-[#111315]" : "text-white/60 hover:text-white"}`}
            >
              {mode === "scar" && <motion.span layoutId="workbench-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-[#D4F25A]" />}
              <span className="relative z-10">With SCAR Paper Trail</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-[#1B1D1F] p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                {mode === "scar" ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#6EE7B7]" />
                    <span className="text-[#6EE7B7]">Verified Synthesis</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-[#FDA4AF]" />
                    <span className="text-[#FDA4AF]">Unsourced Summary</span>
                  </>
                )}
              </span>
              <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                {mode === "scar" ? "3 sources · 93% avg confidence" : "0 sources linked"}
              </span>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#F7F6F2]">
              {mode === "scar"
                ? LANDING_SAMPLE_REPORT.verifiedSummary
                : LANDING_SAMPLE_REPORT.unverifiedAnswer}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono text-xs text-[#A1A1AA]">
                {mode === "scar"
                  ? "Every claim traces back to a verifiable publication."
                  : "Missing photoperiod mechanism and pigment citations."}
              </span>
              <Link
                href="/app"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white/10 px-4 text-xs font-semibold text-white hover:bg-white/20"
              >
                Try in workspace
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {LANDING_SAMPLE_REPORT.claims.map((claim, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border p-4 transition-all ${
                  mode === "scar"
                    ? "border-white/10 bg-[#1B1D1F]"
                    : "border-white/5 bg-[#1B1D1F]/40 opacity-50"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium leading-snug text-[#F7F6F2]">
                    {claim.text}
                  </p>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                      mode === "scar"
                        ? "bg-[#10B981]/20 text-[#6EE7B7]"
                        : "bg-white/10 text-[#A1A1AA]"
                    }`}
                  >
                    {mode === "scar" ? `${claim.confidence}%` : "—"}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  <FileText className="h-3.5 w-3.5 text-[#D4F25A]" />
                  <span>{mode === "scar" ? claim.source : "Citation hidden"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
