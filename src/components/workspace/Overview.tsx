"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Investigation } from "@/lib/mock-data";

const card = "rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-5 sm:p-6";
const heading = "font-display text-base font-extrabold tracking-[-0.02em] text-[var(--fg)]";

interface Props {
  query: string;
  credits: number;
  notes: number;
  investigations: Investigation[];
  onNew: () => void;
  onOpen: (id: string) => void;
}

export function Overview({ query, credits, notes, investigations, onNew, onOpen }: Props) {
  const sources = investigations.reduce((n, i) => n + i.sourceCount, 0);
  const citations = investigations.flatMap((i) => i.citations);
  const verified = citations.length ? Math.round((citations.filter((c) => c.verified).length / citations.length) * 100) : 0;
  const recent = investigations.slice(0, 7);
  const max = Math.max(1, ...recent.map((i) => i.sourceCount));
  const shown = investigations.filter((i) => i.prompt.toLowerCase().includes(query.trim().toLowerCase()));
  const stats = [
    ["Investigations", investigations.length, "Saved in this browser"],
    ["Sources read", sources, "Across all investigations"],
    ["Credits left", credits, "Basic, Standard and Deep"],
    ["Saved notes", notes, "Pinned claims"],
  ] as const;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--fg)]">Overview</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{investigations.length} investigations · {sources} sources</p>
        </div>
        <button type="button" onClick={onNew} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]">
          New investigation <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, sub]) => (
          <div key={label} className={card}>
            <p className="text-sm font-semibold text-[var(--muted)]">{label}</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums tracking-[-0.04em] text-[var(--fg)]">{value}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <div className={card}>
          <h2 className={heading}>Sources per investigation</h2>
          <div className="mt-6 flex h-52 items-end justify-around gap-3">
            {recent.map((inv, i) => (
              <button key={inv.id} type="button" onClick={() => onOpen(inv.id)} aria-label={`${inv.prompt}: ${inv.sourceCount} sources`} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="font-mono text-[11px] text-[var(--muted)]">{inv.sourceCount}</span>
                <motion.span initial={{ height: 0 }} animate={{ height: `${(inv.sourceCount / max) * 80}%` }} transition={{ delay: i * 0.06, duration: 0.6 }} className="block w-6 rounded-t-lg bg-[#10B981]" />
              </button>
            ))}
          </div>
        </div>
        <div className={card}>
          <h2 className={heading}>Verified citations</h2>
          <div className="mt-6 flex items-center gap-5">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(#10B981 ${verified}%, var(--track) 0)` }}>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--card)] font-display text-xl font-extrabold text-[var(--fg)]">{verified}%</div>
            </div>
            <p className="text-sm text-[var(--muted)]">{citations.length} citations across your reports</p>
          </div>
        </div>
      </div>

      <div className={card}>
        <h2 className={heading}>Investigations</h2>
        {shown.length === 0 && <p className="mt-4 text-sm text-[var(--muted)]">No investigations match your search.</p>}
        <ul className="mt-2 divide-y divide-[var(--border-hairline)]">
          {shown.map((inv) => (
            <li key={inv.id}>
              <button type="button" onClick={() => onOpen(inv.id)} className="flex w-full items-center justify-between gap-4 py-4 text-left">
                <span>
                  <span className="block text-sm font-bold text-[var(--fg)]">{inv.prompt}</span>
                  <span className="mt-0.5 block text-xs text-[var(--muted)]">{inv.sourceCount} sources · {inv.duration}</span>
                </span>
                <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--accent-text)]">{inv.depth}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
