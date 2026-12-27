"use client";

import React from "react";
import { usePrefs, type Prefs } from "@/lib/prefs";

type Row = [title: string, detail: string, tag?: string];

export function Panel({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-5 sm:p-6">
      <h2 className="font-display text-base font-extrabold text-[var(--fg)]">{title}</h2>
      <ul className="mt-2 divide-y divide-[var(--border-hairline)]">
        {rows.map(([t, d, tag]) => (
          <li key={t} className="flex items-center justify-between gap-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-[var(--fg)]">{t}</span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">{d}</span>
            </span>
            {tag && <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-text)]">{tag}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => <div className="mt-5 grid items-start gap-5 xl:grid-cols-2">{children}</div>;

export const OverviewExtras = () => (
  <Grid>
    <Panel title="Recent activity" rows={[["Report exported", "Campus phishing checklist · 2 hours ago", "PDF"], ["Claim pinned", "Upfront fees signal fraud · Yesterday", "Note"], ["Research finished", "Phone UI comparison · 2 days ago", "Deep"]]} />
    <Panel title="Suggested next questions" rows={[["How do fake scholarship portals collect data?", "Follows your scam research"], ["Which gestures differ between ColorOS and iOS?", "Follows your UI research"], ["What makes students trust a job message?", "New angle"]]} />
  </Grid>
);

export const MemoryExtras = () => (
  <Grid>
    <Panel title="Remembered topics (sample)" rows={[["Student safety and phishing", "6 investigations · 41 claims", "Active"], ["Mobile interface design", "3 investigations · 18 claims", "Active"], ["Personal finance basics", "2 investigations · 9 claims", "Idle"]]} />
    <Panel title="Your preferences (sample)" rows={[["Plain-language summaries", "Short answer first, detail after"], ["Prefer official sources", "Government and university pages ranked higher"], ["Region", "India · rupee examples"]]} />
  </Grid>
);

export const NotesExtras = () => (
  <Panel title="Sample notes" rows={[["Never pay for an internship certificate", "Campus safety · 24 Dec", "Verified"], ["Check the sender's domain letter by letter", "Phishing · 22 Dec", "Verified"], ["Test one-handed reach on large phones", "UI research · 19 Dec", "Idea"], ["Ask the college cell before sharing ID documents", "Campus safety · 15 Dec", "To do"]]} />
);

const TOGGLES: [keyof Prefs, string][] = [["reduceMotion", "Reduce motion"], ["highContrast", "High contrast"], ["underlineLinks", "Underline links"], ["readableSpacing", "Readable spacing"], ["customCursor", "Custom cursor"]];

export function SettingsExtras() {
  const { prefs, updatePrefs } = usePrefs();
  return (
    <Grid>
      <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-5 sm:p-6">
        <h2 className="font-display text-base font-extrabold text-[var(--fg)]">Accessibility</h2>
        {TOGGLES.map(([key, label]) => (
          <label key={key} className="flex min-h-[44px] items-center justify-between gap-4 text-sm text-[var(--fg)]">
            {label}
            <input type="checkbox" checked={Boolean(prefs[key])} onChange={(e) => updatePrefs({ [key]: e.target.checked })} className="h-5 w-5 accent-[var(--btn)]" />
          </label>
        ))}
      </section>
      <Panel title="Research defaults (sample)" rows={[["Depth", "Used for new investigations", "Basic"], ["Citation style", "Shown in exported reports", "Numbered"], ["Email alerts", "When a long run finishes", "Off"]]} />
    </Grid>
  );
}

export const AccountExtras = () => (
  <Grid>
    <Panel title="Plan and billing (sample)" rows={[["Student plan", "Renews 12 Jan 2027", "Active"], ["Invoice SC-1042", "12 Dec 2026 · ₹199", "Paid"], ["Invoice SC-0987", "12 Nov 2026 · ₹199", "Paid"]]} />
    <Panel title="Sign-in activity (sample)" rows={[["Chrome on Windows", "Today", "This device"], ["Safari on iPhone", "3 days ago"], ["Edge on Windows", "Last week"]]} />
  </Grid>
);

export const AboutExtras = () => (
  <Grid>
    <Panel title="What’s new (sample)" rows={[["Unified sign-in", "One session across the site and workspace", "2.7"], ["Knowledge graph", "Tap a node to see its evidence", "2.6"], ["Three themes", "Frost, Carbon and Dusk", "2.5"]]} />
    <Panel title="Common questions" rows={[["What uses a credit?", "Each new investigation uses one of its depth."], ["Are these reports real?", "No. This demo generates sample results."], ["Where is my data?", "In this browser’s local storage."]]} />
  </Grid>
);
