"use client";

import React, { useState } from "react";
import {
  BookmarkPlus,
  CheckCircle2,
  ExternalLink,
  Network,
  Printer,
} from "lucide-react";
import type { Investigation } from "@/lib/mock-data";
import { useSession } from "@/lib/session";
import { KnowledgeGraph } from "./KnowledgeGraph";

const CARD = "rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-5 sm:p-6";
const HEADING = "font-display text-base font-extrabold text-[var(--fg)]";
const PILL = "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--card-2)]";

export function ReportView({ inv }: { inv: Investigation }) {
  const { state, addNote } = useSession();
  const [expandPrompt, setExpandPrompt] = useState(false);
  const isLongPrompt = inv.prompt.length > 130;
  const savedForInv = state.notes.filter((n) => n.investigationId === inv.id);

  return (
    <article className="print-card mx-auto max-w-6xl">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--muted)]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--semantic-verified-soft)] px-2.5 py-1 font-bold text-[var(--status-verified-fg)]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Done
          </span>
          <span className="font-semibold capitalize text-[var(--accent-text)]">{inv.depth} research</span>
          <span>{inv.sourceCount} sources</span>
          <span>Duration {inv.duration}</span>
          <span>Updated {inv.createdAt}</span>
        </div>
        <h1 className={`mt-3 max-w-4xl font-display text-2xl font-extrabold leading-tight tracking-[-0.035em] text-[var(--fg)] ${!expandPrompt && isLongPrompt ? "line-clamp-2" : ""}`}>
          {inv.prompt}
        </h1>
        {isLongPrompt && (
          <button type="button" onClick={() => setExpandPrompt((e) => !e)} className="no-print mt-1.5 text-xs font-semibold text-[var(--accent-text)] hover:underline">
            {expandPrompt ? "Show less" : "Read full prompt"}
          </button>
        )}
        <div className="no-print mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]">
            <Printer className="h-4 w-4" /> Download PDF
          </button>
          <button type="button" onClick={() => document.getElementById("report-graph")?.scrollIntoView({ block: "start" })} className={PILL}>
            <Network className="h-4 w-4" /> View graph
          </button>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <section className={`${CARD} border-l-4 !border-l-[var(--accent)]`}>
            <h2 className={HEADING}>Summary</h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--fg)]">{inv.summary}</p>
          </section>

          <section className={CARD}>
            <h2 className={HEADING}>Key claims ({inv.keyClaims.length})</h2>
            <ul className="mt-2 divide-y divide-[var(--border-hairline)]">
              {inv.keyClaims.map((claim) => {
                const saved = savedForInv.some((n) => n.text === claim);
                return (
                  <li key={claim} className="flex flex-col gap-3 py-4 text-sm leading-relaxed text-[var(--fg)] sm:flex-row sm:items-center sm:justify-between">
                    <span>{claim}</span>
                    <button type="button" disabled={saved} onClick={() => addNote(inv.id, claim)} className={`no-print shrink-0 self-start sm:self-auto ${PILL} !min-h-[36px] !px-3 !text-xs`}>
                      {saved ? <CheckCircle2 className="h-3.5 w-3.5" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
                      {saved ? "Saved" : "Save note"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="report-graph" className={`${CARD} scroll-mt-20`}>
            <h2 className={`${HEADING} mb-3`}>Knowledge graph</h2>
            <KnowledgeGraph nodes={inv.nodes} edges={inv.edges} />
          </section>
        </div>

        <aside className="space-y-5">
          <section className={CARD}>
            <h2 className={HEADING}>Sources cited ({inv.citations.length})</h2>
            <ul className="mt-2 divide-y divide-[var(--border-hairline)]">
              {inv.citations.map((c) => (
                <li key={c.id} className="py-3">
                  <a href={c.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[var(--accent-text)] hover:underline">
                    [{c.label}] {c.sourceTitle} <ExternalLink className="inline h-3.5 w-3.5" />
                  </a>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">“{c.excerpt}”</p>
                  {c.verified && <p className="mt-1 text-xs font-semibold text-[var(--status-verified-fg)]">Verified</p>}
                </li>
              ))}
            </ul>
          </section>

          <section className={CARD}>
            <h2 className={HEADING}>Open questions ({inv.openQuestions.length})</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
              {inv.openQuestions.map((q) => <li key={q}>{q}</li>)}
            </ul>
          </section>

          <section className={CARD}>
            <h2 className={HEADING}>My notes ({savedForInv.length})</h2>
            {savedForInv.length === 0 ? (
              <p className="mt-2 text-sm text-[var(--muted)]">Save a key claim to keep it here.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {savedForInv.map((n) => <li key={n.id} className="rounded-xl bg-[var(--card-2)] p-3 text-sm text-[var(--fg)]">{n.text}</li>)}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </article>
  );
}
