"use client";

import React from "react";
import Link from "next/link";
import { ScarLogo } from "@/components/ui/Logo";
import SectionAura from "@/components/landing/SectionAura";
import { openOverlay } from "@/lib/prefs";

export function SiteFooter() {
  return (
    <footer className="print-hide relative mt-20 overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--panel)] text-[#F7F6F2]">
      <SectionAura variant="indigo" className="!z-0 opacity-75" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <div data-logo-on-dark className="inline-flex">
              <ScarLogo size={32} />
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Research with a paper trail. Multi-source synthesis, verifiable
              inline citations, interactive knowledge graphs, and print-ready
              PDF exports.
            </p>
            <p className="mt-4 font-mono text-xs text-[#71717A]">
              SCAR · Version 2.7
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Product
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#workbench" className="text-[#E4E4E7] hover:text-white">
                  Evidence Workbench
                </Link>
              </li>
              <li>
                <Link href="/#how" className="text-[#E4E4E7] hover:text-white">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#E4E4E7] hover:text-white">
                  Credit Packs
                </Link>
              </li>
              <li>
                <Link href="/app" className="text-[#E4E4E7] hover:text-white">
                  Workspace
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/login" className="text-[#E4E4E7] hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/login?mode=signup" className="text-[#E4E4E7] hover:text-white">
                  Create account
                </Link>
              </li>
              <li>
                <Link href="/app?view=settings" className="text-[#E4E4E7] hover:text-white">
                  Theme Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#E4E4E7]">
              <li>
                <Link href="/app?view=about" className="hover:text-white">
                  About SCAR
                </Link>
              </li>
              <li><button type="button" onClick={() => openOverlay("terms")} className="hover:text-white">Terms &amp; Conditions</button></li>
              <li><button type="button" onClick={() => openOverlay("cookies")} className="hover:text-white">Cookie Preferences</button></li>
              <li><button type="button" onClick={() => openOverlay("privacy")} className="hover:text-white">Privacy Policy</button></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <span>Demo prototype with simulated research sessions and mock citations.</span>
          <span className="font-mono">Frost · Carbon · Dusk</span>
        </div>
      </div>
    </footer>
  );
}
