"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionAura from "./SectionAura";
import { SuccessBurst } from "@/components/ui/SuccessBurst";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    try {
      localStorage.setItem("scar-newsletter-v1", email.trim());
    } catch {
      // Ignore storage errors
    }
    setDone(true);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--card)] p-8 shadow-sm sm:p-12">
        <SectionAura variant="violet" className="!z-0" />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-text)]">
              Release Notes
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.04em] text-[var(--fg)] sm:text-3xl">
              Get SCAR updates when new research depths ship.
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Occasional product notes. No spam, unsubscribe anytime.
            </p>
          </div>

          <div className="flex justify-start lg:justify-end">
            {done ? (
              <SuccessBurst label="You're on the list!" />
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
              >
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@domain.com"
                    aria-label="Email address"
                    className={`min-h-[46px] w-full rounded-full border bg-[var(--card-2)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--muted)] ${
                      error
                        ? "animate-shake border-[var(--semantic-danger)]"
                        : "border-[var(--border-hairline)]"
                    }`}
                  />
                  {error && (
                    <p
                      role="alert"
                      className="mt-1.5 px-3 text-xs font-medium text-[var(--status-danger-fg)]"
                    >
                      {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--btn)] px-5 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
                >
                  Notify me
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
