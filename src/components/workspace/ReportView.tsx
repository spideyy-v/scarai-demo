"use client";

import React, { useState } from "react";
import {
  BookmarkPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Printer,
  RefreshCw,
} from "lucide-react";
import type { Investigation } from "@/lib/mock-data";
import { useSession } from "@/lib/session";
import { KnowledgeGraph } from "./KnowledgeGraph";

export function ReportView({ inv }: { inv: Investigation }) {
  const { state, addNote } = useSession();
  const [expandPrompt, setExpandPrompt] = useState(false);
  const [openSection, setOpenSection] = useState<string>("claims");

  const isLongPrompt = inv.prompt.length > 130;
  const savedForInv = state.notes.filter((n) => n.investigationId === inv.id);

  const toggle = (key: string) =>
    setOpenSection((prev) => (prev === key ? "" : key));

  return (
    <article className="print-card mx-auto max-w-4xl rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
      {/* Header metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
            {inv.depth} research
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--semantic-verified-soft)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--status-verified-fg)]">
            <CheckCircle2 className="h-3 w-3" />
            Done
          </span>
        </div>
        <span className="font-mono text-xs tabular-nums text-[var(--muted)]">
          {inv.duration} · {inv.sourceCount} sources
        </span>
      </div>

      {/* Clamped/scalable report title so Summary always stays above the fold */}
      <div className="mt-4">
        <h1
          className={`font-display font-extrabold tracking-[-0.035em] text-[var(--fg)] ${
            isLongPrompt ? "text-xl leading-snug sm:text-2xl" : "text-2xl leading-tight sm:text-3xl"
          } ${!expandPrompt && isLongPrompt ? "line-clamp-2" : ""}`}
        >
          {inv.prompt}
        </h1>
        {isLongPrompt && (
          <button
            type="button"
            onClick={() => setExpandPrompt((e) => !e)}
            className="no-print mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
          >
            {expandPrompt ? (
              <>
                Show less <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Read full prompt <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      {/* Executive Summary (visible above the fold) */}
      <section className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--fg)] sm:text-base">
          {inv.summary}
        </p>
      </section>

      {/* Collapsible sections */}
      <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {/* Key Claims */}
        <div>
          <button
            type="button"
            onClick={() => toggle("claims")}
            className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-sm font-bold text-[var(--fg)]"
          >
            <span>Key claims · {inv.keyClaims.length}</span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                openSection === "claims" ? "rotate-180" : ""
              }`}
            />
          </button>
          {(openSection === "claims" || false) && (
            <ul className="space-y-2.5 pb-4">
              {inv.keyClaims.map((claim, i) => (
                <li
                  key={i}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)]/70 p-3.5 text-sm text-[var(--fg)] sm:flex-row sm:items-center"
                >
                  <span>{claim}</span>
                  <button
                    type="button"
                    onClick={() => addNote(inv.id, claim)}
                    className="no-print inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] px-3 text-xs font-semibold text-[var(--fg)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)]"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    Save note
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Citations */}
        <div>
          <button
            type="button"
            onClick={() => toggle("citations")}
            className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-sm font-bold text-[var(--fg)]"
          >
            <span>Citations · {inv.citations.length}</span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                openSection === "citations" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openSection === "citations" && (
            <ul className="space-y-2.5 pb-4">
              {inv.citations.map((c) => (
                <li
                  key={c.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)]/70 p-3.5 text-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] hover:underline"
                    >
                      <span className="font-mono text-xs">[{c.label}]</span>
                      {c.sourceTitle}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <span className="rounded-full bg-[var(--semantic-verified-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--status-verified-fg)]">
                      Verified
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    “{c.excerpt}”
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Saved Notes */}
        <div>
          <button
            type="button"
            onClick={() => toggle("notes")}
            className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-sm font-bold text-[var(--fg)]"
          >
            <span>My notes · {savedForInv.length}</span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                openSection === "notes" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openSection === "notes" && (
            <div className="pb-4 text-sm text-[var(--muted)]">
              {savedForInv.length === 0 ? (
                <p>No notes saved yet. Click “Save note” on any key claim above.</p>
              ) : (
                <ul className="space-y-2">
                  {savedForInv.map((n) => (
                    <li
                      key={n.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-3 text-[var(--fg)]"
                    >
                      {n.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Open Questions */}
        <div>
          <button
            type="button"
            onClick={() => toggle("questions")}
            className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-sm font-bold text-[var(--fg)]"
          >
            <span>Open questions · {inv.openQuestions.length}</span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                openSection === "questions" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openSection === "questions" && (
            <ul className="list-disc space-y-1.5 pb-4 pl-5 text-sm text-[var(--muted)]">
              {inv.openQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Knowledge Graph */}
        <div>
          <button
            type="button"
            onClick={() => toggle("graph")}
            className="flex min-h-[52px] w-full items-center justify-between text-left font-display text-sm font-bold text-[var(--fg)]"
          >
            <span>Knowledge graph · {inv.nodes.length} nodes</span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                openSection === "graph" ? "rotate-180" : ""
              }`}
            />
          </button>
          {openSection === "graph" && (
            <div className="pb-4">
              <KnowledgeGraph nodes={inv.nodes} edges={inv.edges} />
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
          >
            <Printer className="h-4 w-4" />
            Download PDF (Print Layout)
          </button>
          <button
            type="button"
            onClick={() => toggle("graph")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--card-2)]"
          >
            <RefreshCw className="h-4 w-4" />
            Inspect Graph
          </button>
        </div>
        <span className="font-mono text-xs text-[var(--muted)]">
          Updated · {inv.createdAt}
        </span>
      </div>
    </article>
  );
}
