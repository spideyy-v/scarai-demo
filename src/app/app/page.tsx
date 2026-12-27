"use client";

import { useRouter } from "next/navigation";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookMarked,
  Brain,
  CreditCard,
  Info,
  LayoutGrid,
  Loader2,
  Plus,
  Search,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import { ScarLogo } from "@/components/ui/Logo";
import { Overview } from "@/components/workspace/Overview";
import { ReportView } from "@/components/workspace/ReportView";
import { type Investigation, type ResearchDepth } from "@/lib/mock-data";
import { usePrefs, type ScarTheme } from "@/lib/prefs";
import { useSession } from "@/lib/session";
import { AboutExtras, AccountExtras, MemoryExtras, NotesExtras, OverviewExtras, SettingsExtras } from "@/components/workspace/Extras";

type ViewId =
  | "new"
  | "report"
  | "workspace"
  | "memory"
  | "notes"
  | "settings"
  | "account"
  | "about";

const NAV_ITEMS: { id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "workspace", label: "Overview", icon: LayoutGrid },
  { id: "memory", label: "Memory", icon: Brain },
  { id: "notes", label: "Notes", icon: BookMarked },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "account", label: "Account", icon: User },
  { id: "about", label: "About", icon: Info },
];

const THEMES: { id: ScarTheme; label: string }[] = [
  { id: "frost", label: "Frost" },
  { id: "carbon", label: "Carbon" },
  { id: "dusk", label: "Dusk" },
];

export default function AppWorkspacePage() {
  const { prefs, setTheme } = usePrefs();
  const {
    state,
    totalCredits,
    spendCredit,
    addInvestigation,
    removeNote,
    signOut,
    ready,
  } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (ready && !state.signedIn) router.replace("/login");
  }, [ready, state.signedIn, router]);

  const [view, setView] = useState<ViewId>("new");
  const [activeReportId, setActiveReportId] = useState<string>(
    state.investigations[0]?.id ?? ""
  );
  const [prompt, setPrompt] = useState("");
  const [depth, setDepth] = useState<ResearchDepth>("basic");
  const [runPhase, setRunPhase] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!runPhase) return;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [runPhase]);

  const startResearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = prompt.trim();
    if (cleaned.length < 8) {
      setError("Enter a research question (at least 8 characters).");
      return;
    }
    if (state.credits[depth] <= 0) {
      setError(`No ${depth} credits left. Add credits on Pricing.`);
      return;
    }
    setError("");
    spendCredit(depth);
    setElapsed(0);
    setRunPhase("Starting investigation…");

    window.setTimeout(() => setRunPhase("Reading across published sources…"), 900);
    window.setTimeout(() => setRunPhase("Extracting & verifying claims…"), 1800);
    window.setTimeout(() => {
      const id = `inv-${Date.now()}`;
      const newInv: Investigation = {
        id,
        prompt: cleaned,
        depth,
        status: "done",
        duration: "0:03 (demo)",
        createdAt: "Just now",
        sourceCount: depth === "deep" ? 48 : depth === "standard" ? 34 : 21,
        summary: `Simulated ${depth} synthesis for “${cleaned}”. SCAR cross-checked multiple sources, isolated primary claims, and structured citations into a verifiable paper trail.`,
        keyClaims: [
          "Primary sources converge on measurable evidence rather than anecdotal summaries.",
          "Cross-checking conflicting claims highlights boundary conditions and open questions.",
          "All claims below are linked to structured citations ready for light-paper PDF export.",
        ],
        citations: [
          {
            id: `c-${id}-1`,
            label: "01",
            sourceTitle: "Primary Literature Index (Demo Source)",
            url: "https://example.com/primary-source",
            excerpt: "Verified excerpt supporting the central claim of the investigation.",
            verified: true,
          },
          {
            id: `c-${id}-2`,
            label: "02",
            sourceTitle: "Secondary Technical Review (Demo Source)",
            url: "https://example.com/technical-review",
            excerpt: "Corroborates key findings and documents methodology constraints.",
            verified: true,
          },
        ],
        openQuestions: [
          "Which edge cases or regional constraints require follow-up empirical testing?",
        ],
        nodes: [
          { id: "rn1", label: "Core Question", x: 300, y: 150, group: "core", summary: cleaned, evidenceCount: 14 },
          { id: "rn2", label: "Key Claim", x: 140, y: 95, group: "claim", summary: "Synthesized primary evidence claim.", evidenceCount: 9 },
          { id: "rn3", label: "Primary Source", x: 460, y: 95, group: "source", summary: "Reference literature & technical docs.", evidenceCount: 7 },
          { id: "rn4", label: "Open Risk", x: 300, y: 245, group: "risk", summary: "Boundary conditions requiring verification.", evidenceCount: 4 },
        ],
        edges: [
          { from: "rn1", to: "rn2", strength: 0.9 },
          { from: "rn1", to: "rn3", strength: 0.85 },
          { from: "rn1", to: "rn4", strength: 0.7 },
        ],
      };
      addInvestigation(newInv);
      setActiveReportId(id);
      setRunPhase(null);
      setPrompt("");
      setView("report");
    }, 2600);
  };

  const activeReport =
    state.investigations.find((i) => i.id === activeReportId) ??
    state.investigations[0];

  if (!ready || !state.signedIn) {
    return <p role="status" className="p-10 text-center text-sm text-[var(--muted)]">Checking your session…</p>;
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="no-print hidden h-dvh flex-col border-r border-[var(--border-hairline)] bg-[var(--card)]/90 backdrop-blur lg:sticky lg:top-0 lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-hairline)] px-4">
          <Link href="/" className="flex items-center">
            <ScarLogo size={26} />
          </Link>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden p-3">
          <button
            type="button"
            onClick={() => setView("new")}
            className="mb-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl shadow-lg shadow-black/15 bg-[var(--btn)] px-4 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
          >
            <Plus className="h-4 w-4" />
            New investigation
          </button>

          <nav aria-label="Workspace" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-3.5 text-sm font-semibold ${
                    active
                      ? "bg-[var(--btn)] text-[var(--accent-fg)] font-semibold shadow-lg shadow-black/15"
                      : "text-[var(--muted)] hover:bg-[var(--card-2)] hover:text-[var(--fg)]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
            <Link
              href="/pricing"
              className="flex min-h-[44px] w-full items-center justify-between rounded-2xl px-3.5 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--card-2)] hover:text-[var(--fg)]"
            >
              <span className="inline-flex items-center gap-2.5">
                <CreditCard className="h-4 w-4" />
                Add credits
              </span>
              <span className="font-mono text-xs tabular-nums text-[var(--accent-text)]">
                {totalCredits} left
              </span>
            </Link>
          </nav>

          <div className="mt-5 flex min-h-0 flex-1 flex-col border-t border-[var(--border-hairline)] pt-4">
            <p className="mb-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
              Past investigations
            </p>
            <div className="flex-1 space-y-1.5 overflow-y-auto pr-1 mb-16 [scrollbar-width:thin] [scrollbar-color:var(--track)_transparent]">
              {state.investigations.map((inv) => (
                <button
                  key={inv.id}
                  type="button"
                  onClick={() => {
                    setActiveReportId(inv.id);
                    setView("report");
                  }}
                  className={`w-full rounded-2xl border p-2.5 text-left text-xs ${
                    view === "report" && activeReportId === inv.id
                      ? "border-[var(--accent-text)] bg-[var(--accent-soft)] text-[var(--fg)]"
                      : "border-transparent hover:bg-[var(--card-2)] text-[var(--fg)]"
                  }`}
                >
                  <p className="line-clamp-2 font-semibold leading-snug">
                    {inv.prompt}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[var(--muted)]">
                    {inv.depth.toUpperCase()} · {inv.duration}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-h-dvh flex-col pb-20 lg:pb-0">
        <header className="print-hide sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-hairline)] px-4 glass sm:px-6">
          <div className="flex items-center gap-3">
            <span className="lg:hidden">
              <Link href="/">
                <ScarLogo size={24} />
              </Link>
            </span>
            <form role="search" className="relative hidden sm:block" onSubmit={(e) => { e.preventDefault(); setView("workspace"); }}>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" aria-hidden="true" />
              <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setView("workspace"); }} placeholder="Search investigations" aria-label="Search investigations"
                className="h-11 w-64 rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] pl-10 pr-4 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]" />
            </form>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/pricing"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] px-3 font-mono text-xs font-semibold tabular-nums text-[var(--accent-text)]"
            >
              {totalCredits} credits
            </Link>
            <button type="button" onClick={() => setView("account")} aria-label="Account" className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#111315] to-[#3F6212] text-sm font-bold uppercase text-white ring-2 ring-[var(--border-hairline)]">
              {state.email.slice(0, 2)}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
          {view === "new" && (
            <div className="mx-auto max-w-2xl rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 shadow-sm sm:p-10">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-text)]">
                New Research
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--fg)] sm:text-4xl">
                What would you like to find out?
              </h1>

              {runPhase ? (
                <div
                  aria-live="polite"
                  className="mt-8 flex flex-col items-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] py-12 text-center"
                >
                  <Loader2 className="h-9 w-9 animate-spin text-[var(--accent-text)]" />
                  <p className="mt-4 font-display text-lg font-bold text-[var(--fg)]">
                    {runPhase}
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[var(--muted)]">
                    Elapsed: 0:0{elapsed} · Depth: {depth.toUpperCase()}
                  </p>
                </div>
              ) : (
                <form onSubmit={startResearch} className="mt-6 space-y-4">
                  <textarea
                    rows={4}
                    value={prompt}
                    onChange={(e) => {
                      setPrompt(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="How do urban trees affect summer temperatures?"
                    className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-4 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]"
                  />

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[var(--semantic-danger)]/40 bg-[var(--semantic-danger-soft)] px-3 py-2 text-xs font-medium text-[var(--status-danger-fg)]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="depth-select"
                        className="text-xs font-semibold text-[var(--muted)]"
                      >
                        Depth
                      </label>
                      <select
                        id="depth-select"
                        value={depth}
                        onChange={(e) => setDepth(e.target.value as ResearchDepth)}
                        className="min-h-[42px] rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] px-4 text-sm font-semibold text-[var(--fg)]"
                      >
                        <option value="basic">Basic ({state.credits.basic} left)</option>
                        <option value="standard">Standard ({state.credits.standard} left)</option>
                        <option value="deep">Deep ({state.credits.deep} left)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--btn)] px-6 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
                    >
                      Start research
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--muted)]">
                    Uses one credit at the selected depth. Demo run completes in ~3 seconds.
                  </p>
                </form>
              )}
            </div>
          )}

          {view === "report" && activeReport && <ReportView inv={activeReport} />}

          {view === "workspace" && (
            <>
            <Overview
              query={query}
              credits={totalCredits}
              notes={state.notes.length}
              investigations={state.investigations}
              onNew={() => setView("new")}
              onOpen={(id) => { setActiveReportId(id); setView("report"); }}
            />
            <OverviewExtras />
            </>
          )}

          {view === "memory" && (
            <>
            <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 sm:p-8">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                Memory
              </h1>
              <p className="mt-2 text-sm text-[var(--muted)]">
                SCAR retains cross-session topics so follow-up investigations reuse verified context ({state.investigations.length} indexed investigations, {state.notes.length} pinned claims).
              </p>
            </div>
            <div className="mt-5"><MemoryExtras /></div>
            </>
          )}

          {view === "notes" && (
            <>
            <div className="space-y-4">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                Saved Notes
              </h1>
              {state.notes.length === 0 ? (
                <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-8 text-sm text-[var(--muted)]">
                  No saved notes yet. Open any investigation report and click “Save note” on a claim.
                </div>
              ) : (
                state.notes.map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--card)] p-4"
                  >
                    <div>
                      <p className="text-sm text-[var(--fg)]">{n.text}</p>
                      <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
                        {n.createdAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeNote(n.id)}
                      aria-label="Delete note"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--card-2)] hover:text-[var(--status-danger-fg)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="mt-5"><NotesExtras /></div>
            </>
          )}

          {view === "settings" && (
            <>
            <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 sm:p-8">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                Settings
              </h1>
              <div className="mt-6">
                <h2 className="text-sm font-bold text-[var(--fg)]">Appearance</h2>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Choose a theme for every page on this device.
                </p>
                <div className="mt-3 inline-flex gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] p-1">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      aria-pressed={prefs.theme === t.id}
                      className={`min-h-[38px] rounded-full px-5 text-sm font-semibold ${
                        prefs.theme === t.id
                          ? "bg-[var(--btn)] text-[var(--accent-fg)]"
                          : "text-[var(--muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5"><SettingsExtras /></div>
            </>
          )}

          {view === "account" && (
            <>
            <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 sm:p-8">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                Account
              </h1>
              <p className="mt-1 font-mono text-sm text-[var(--muted)]">
                {state.email}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-4 text-center">
                  <p className="font-display text-2xl font-extrabold tabular-nums">
                    {state.credits.basic}
                  </p>
                  <p className="text-xs text-[var(--muted)]">Basic</p>
                </div>
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-4 text-center">
                  <p className="font-display text-2xl font-extrabold tabular-nums">
                    {state.credits.standard}
                  </p>
                  <p className="text-xs text-[var(--muted)]">Standard</p>
                </div>
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-4 text-center">
                  <p className="font-display text-2xl font-extrabold tabular-nums">
                    {state.credits.deep}
                  </p>
                  <p className="text-xs text-[var(--muted)]">Deep</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--btn)] px-5 text-sm font-semibold text-[var(--accent-fg)]"
                >
                  Add credits
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-hairline)] px-5 text-sm font-semibold"
                >
                  Sign out
                </button>
              </div>
            </div>
            <div className="mt-5"><AccountExtras /></div>
            </>
          )}

          {view === "about" && (
            <>
            <div className="space-y-4 rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 sm:p-8">
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.04em]">
                About SCAR · Version 2.7
              </h1>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                SCAR helps you answer questions using published sources. Every report
                leads with a concise summary, pairs key claims with verifiable excerpts,
                maps concepts in an interactive knowledge graph, and exports a clean
                light-paper PDF.
              </p>
            </div>
            <div className="mt-5"><AboutExtras /></div>
            </>
          )}
        </main>
      </div>

      <nav
        aria-label="Mobile workspace navigation"
        className="no-print safe-b fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-[var(--border-hairline)] bg-[var(--card)]/95 backdrop-blur lg:hidden"
      >
        <button
          type="button"
          onClick={() => setView("new")}
          className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
            view === "new" ? "text-[var(--accent-text)]" : "text-[var(--muted)]"
          }`}
        >
          <Plus className="h-4 w-4" />
          New
        </button>
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
                active ? "text-[var(--accent-text)]" : "text-[var(--muted)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
