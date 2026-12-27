"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Crown, Gem, Loader2, Rocket, Sparkles, X, Zap } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { SuccessBurst } from "@/components/ui/SuccessBurst";
import { CREDIT_PACKS, DEPTH_META, type CreditPack } from "@/lib/mock-data";
import { useSession } from "@/lib/session";

export default function PricingPage() {
  const { state, addCredits } = useSession();
  const [selected, setSelected] = useState<CreditPack | null>(null);
  const [stage, setStage] = useState<"confirm" | "processing" | "done">("confirm");

  const starter = CREDIT_PACKS.find((p) => p.isStarter)!;
  const paidPacks = CREDIT_PACKS.filter((p) => !p.isStarter);

  const openCheckout = (pack: CreditPack) => {
    setSelected(pack);
    setStage("confirm");
  };

  const confirmPurchase = () => {
    if (!selected) return;
    setStage("processing");
    window.setTimeout(() => {
      addCredits({
        basic: selected.basic,
        standard: selected.standard,
        deep: selected.deep,
      });
      setStage("done");
    }, 900);
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
            Credits &amp; Checkout
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] text-[var(--fg)] sm:text-6xl">
            Pay only for the depth you run.
          </h1>
          <p className="mt-3 text-base text-[var(--muted)]">
            Credits never expire and are only deducted when an investigation starts.
            Larger packs always deliver more credits per rupee.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-emerald-500/35 bg-gradient-to-r from-emerald-500/15 via-[var(--card)] to-[var(--accent-soft)] p-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[var(--accent-text)]">
                <Sparkles className="h-3 w-3" />
                {starter.name}
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--fg)]">
                Free one-time
              </span>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">
              <strong className="text-[var(--fg)]">
                {starter.basic} Basic · {starter.standard} Standard · {starter.deep} Deep
              </strong>{" "}
              — {starter.description}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {state.signedIn && (
              <span className="rounded-full bg-[var(--card-2)] px-3 py-1.5 font-mono text-xs tabular-nums text-[var(--muted)]">
                Balance: {state.credits.basic}B · {state.credits.standard}S · {state.credits.deep}D
              </span>
            )}
            <Link
              href="/app"
              className="inline-flex min-h-[42px] items-center rounded-full border border-[var(--border-hairline)] px-4 text-xs font-semibold text-[var(--fg)] hover:bg-[var(--card-2)]"
            >
              Open Workspace
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {paidPacks.map((pack, i) => {
            const Icon = [Rocket, Zap, Crown, Gem][i % 4];
            const totalUnits = pack.basic + pack.standard * 2 + pack.deep * 3;
            const unitCost = (pack.priceInr / totalUnits).toFixed(2);
            const isHighlighted = pack.badge === "Most popular";

            return (
              <div
                key={pack.id}
                className={`relative flex flex-col justify-between rounded-3xl border bg-[var(--card)] p-6 shadow-sm transition-transform hover:-translate-y-1 ${
                  isHighlighted
                    ? "border-[var(--accent-text)] shadow-xl shadow-black/10"
                    : "border-[var(--border-hairline)]"
                }`}
              >
                <div>
                  {pack.badge && (
                    <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[var(--btn)] px-3 py-1 text-xs font-bold text-[var(--accent-fg)]">
                      <Sparkles className="h-3 w-3" />
                      {pack.badge}
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-[var(--fg)]">{pack.name}</span>
                  </div>

                  <p className="mt-5 font-display text-5xl font-extrabold tracking-[-0.05em] text-[var(--fg)] tabular-nums">
                    ₹{pack.priceInr}
                    <span className="ml-1.5 text-sm font-medium text-[var(--muted)]">
                      one-time
                    </span>
                  </p>

                  <p className="mt-2 font-mono text-xs font-semibold text-[var(--status-verified-fg)] tabular-nums">
                    ₹{unitCost} per weighted credit
                  </p>

                  <p className="mt-3 text-sm text-[var(--muted)]">
                    {pack.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-sm text-[var(--fg)]">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[var(--semantic-verified)]" />
                      <span className="tabular-nums">{pack.basic} Basic credits</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[var(--semantic-verified)]" />
                      <span className="tabular-nums">{pack.standard} Standard credits</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[var(--semantic-verified)]" />
                      <span className="tabular-nums">{pack.deep} Deep credits</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openCheckout(pack)}
                  className={`mt-6 min-h-[44px] w-full rounded-full text-sm font-semibold ${
                    isHighlighted
                      ? "bg-[var(--btn)] text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
                      : "border border-[var(--accent-text)] text-[var(--accent-text)] hover:bg-[var(--accent-soft)]"
                  }`}
                >
                  Buy for ₹{pack.priceInr}
                </button>
              </div>
            );
          })}
        </div>

        <h2 className="mt-16 text-center font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--fg)]">Compare depth tiers</h2>
        <div className="mt-6 overflow-x-auto rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-[var(--border-hairline)] bg-[var(--card-2)] text-xs uppercase tracking-wider text-[var(--muted)]">
              <tr>
                <th className="px-6 py-4">Depth Tier</th>
                <th className="px-6 py-4">Sources Read</th>
                <th className="px-6 py-4">Avg. Runtime</th>
                <th className="px-6 py-4">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {(["basic", "standard", "deep"] as const).map((k) => {
                const d = DEPTH_META[k];
                return (
                  <tr key={k}>
                    <td className="px-6 py-4 font-display font-bold text-[var(--fg)]">
                      {d.label}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs tabular-nums text-[var(--accent-text)]">
                      {d.sources}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs tabular-nums text-[var(--muted)]">
                      {d.avgTime}
                    </td>
                    <td className="px-6 py-4 text-[var(--muted)]">{d.bestFor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Checkout ${selected.name}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center"
        >
          <div className="w-full max-w-md rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                Demo Checkout
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close checkout"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--card-2)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {stage === "confirm" && (
              <div className="mt-4">
                <h2 className="font-display text-2xl font-extrabold text-[var(--fg)]">
                  {selected.name} — ₹{selected.priceInr}
                </h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Adds{" "}
                  <strong className="text-[var(--fg)]">
                    {selected.basic} Basic · {selected.standard} Standard ·{" "}
                    {selected.deep} Deep
                  </strong>{" "}
                  to your demo balance. No real payment is charged.
                </p>
                <div className="mt-6 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="min-h-[44px] flex-1 rounded-full border border-[var(--border-hairline)] text-sm font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmPurchase}
                    className="min-h-[44px] flex-1 rounded-full bg-[var(--btn)] text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
                  >
                    Confirm ₹{selected.priceInr}
                  </button>
                </div>
              </div>
            )}

            {stage === "processing" && (
              <div className="flex flex-col items-center py-10">
                <Loader2 className="h-10 w-10 animate-spin text-[var(--accent-text)]" />
                <p className="mt-3 text-sm font-semibold text-[var(--fg)]">
                  Crediting your demo workspace…
                </p>
              </div>
            )}

            {stage === "done" && (
              <div className="flex flex-col items-center py-6 text-center">
                <SuccessBurst label={`${selected.name} added!`} />
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Updated balance: {state.credits.basic}B ·{" "}
                  {state.credits.standard}S · {state.credits.deep}D
                </p>
                <div className="mt-6 flex w-full gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="min-h-[44px] flex-1 rounded-full border border-[var(--border-hairline)] text-sm font-semibold"
                  >
                    Done
                  </button>
                  <Link
                    href="/app"
                    className="flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--btn)] text-sm font-semibold text-[var(--accent-fg)]"
                  >
                    Open App
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </PageShell>
  );
}
