import React from "react";
import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { LaunchVideo } from "./LaunchVideo";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--semantic-verified)]" />
            Research with a paper trail · v2.7
          </span>

          <h1 className="mt-6 font-display text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--fg)] sm:text-6xl xl:text-[4.25rem]">
            Find the answer.
            <span className="mt-1 block font-serif text-[3.1rem] font-normal italic tracking-[-0.01em] text-gradient sm:text-6xl xl:text-[4.65rem]">
              Follow the evidence.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Ask a question. SCAR reads across primary sources, pulls out every
            verifiable claim, maps the knowledge graph, and exports a clean
            paper-trail PDF.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/app"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--btn)] px-6 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-black/15 hover:bg-[var(--btn-hover)]"
            >
              Start researching
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="#launch-video"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] px-6 text-sm font-semibold text-[var(--fg)] hover:bg-[var(--card-2)]"
            >
              <PlayCircle className="h-4 w-4 text-[var(--accent-text)]" />
              Watch launch demo
            </a>
          </div>

          <p className="mt-5 font-mono text-xs text-[var(--muted)]">
            Starter Pack free · 3 Basic · 1 Standard · 1 Deep credit included
          </p>
        </div>

        <div id="launch-video" className="relative isolate">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[var(--glow)] via-emerald-400/20 to-transparent blur-2xl" />
          <LaunchVideo />
        </div>
      </div>
    </section>
  );
}
