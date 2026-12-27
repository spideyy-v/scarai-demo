"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import SectionAura from "@/components/landing/SectionAura";
import { ScarLogo } from "@/components/ui/Logo";
import { usePrefs, type ScarTheme } from "@/lib/prefs";
import { useSession } from "@/lib/session";

const LINKS = [
  { href: "/#workbench", label: "Workbench" },
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/app", label: "Workspace" },
];

const THEMES: { id: ScarTheme; label: string }[] = [
  { id: "frost", label: "Frost" },
  { id: "carbon", label: "Carbon" },
  { id: "dusk", label: "Dusk" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { prefs, setTheme } = usePrefs();
  const { state, totalCredits, signOut } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="print-hide sticky top-0 z-40 border-b border-[var(--border-hairline)] glass">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden"><SectionAura variant="indigo" className="!z-0 opacity-60" /></div>
      <div className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-h-[44px] items-center">
          <ScarLogo size={28} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active =
              link.href !== "/" &&
              !link.href.startsWith("/#") &&
              pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[40px] items-center rounded-full px-4 text-sm font-medium ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <div
            role="group"
            aria-label="Switch theme"
            className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] p-0.5"
          >
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={prefs.theme === t.id}
                className={`min-h-[30px] rounded-full px-2.5 text-[11px] font-semibold ${
                  prefs.theme === t.id
                    ? "bg-[var(--btn)] text-[var(--accent-fg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {state.signedIn ? (
            <>
            <button type="button" onClick={signOut} className="min-h-[40px] rounded-full px-3 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)]">Sign out</button>
            <Link
              href="/app"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--btn)] px-4 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
            >
              <span>Open App</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px] tabular-nums">
                {totalCredits}
              </span>
            </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="flex min-h-[40px] items-center rounded-full px-3 text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)]"
              >
                Sign in
              </Link>
              <Link
                href="/app"
                className="inline-flex min-h-[40px] items-center rounded-full bg-[var(--btn)] px-4 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
              >
                Start researching
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--card)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="relative z-10 overflow-hidden"><div className="border-t border-[var(--border-hairline)] bg-[var(--card)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-3 text-sm font-medium text-[var(--fg)] hover:bg-[var(--card-2)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] p-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`min-h-[36px] rounded-full text-xs font-semibold ${
                  prefs.theme === t.id
                    ? "bg-[var(--btn)] text-[var(--accent-fg)]"
                    : "text-[var(--muted)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            {state.signedIn ? (
            <button type="button" onClick={() => { signOut(); setOpen(false); }} className="min-h-[44px] flex-1 rounded-full border border-[var(--border-hairline)] text-sm font-semibold">Sign out</button>
            ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[var(--border-hairline)] text-sm font-semibold"
            >
              Sign in
            </Link>
            )}
            <Link
              href="/app"
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[var(--btn)] text-sm font-semibold text-[var(--accent-fg)]"
            >
              Open App
            </Link>
          </div>
        </div></motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
