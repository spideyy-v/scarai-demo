"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { ScarLogo } from "@/components/ui/Logo";
import { DEMO_USER } from "@/lib/mock-data";
import { useSession } from "@/lib/session";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useSession();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError("");
    signIn(email.trim());
    router.push("/app");
  };

  const handleDemo = () => {
    signIn(DEMO_USER.email);
    router.push("/app");
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-center px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] px-4 text-sm font-medium text-[var(--fg)] hover:bg-[var(--card-2)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <ScarLogo size={26} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] p-6 shadow-xl shadow-black/10 sm:p-8">
          <div className="flex items-center gap-2 text-[var(--accent-text)]">
            <ShieldCheck className="h-5 w-5" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">
              SCAR Workspace Auth
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--fg)]">
            {mode === "signin" ? "Sign in to SCAR" : "Create your account"}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Access your research sessions, knowledge graphs, and saved notes.
          </p>

          <div
            role="tablist"
            className="mt-6 grid grid-cols-2 gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--card-2)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signin"}
              onClick={() => {
                setMode("signin");
                setError("");
              }}
              className={`min-h-[40px] rounded-full text-sm font-semibold ${
                mode === "signin"
                  ? "bg-[var(--btn)] text-[var(--accent-fg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              onClick={() => {
                setMode("signup");
                setError("");
              }}
              className={`min-h-[40px] rounded-full text-sm font-semibold ${
                mode === "signup"
                  ? "bg-[var(--btn)] text-[var(--accent-fg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="min-h-[46px] w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-semibold text-[var(--fg)]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="min-h-[46px] w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] pl-4 pr-12 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--muted)] hover:bg-[var(--card)]"
                >
                  {showPw ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="animate-shake rounded-2xl border border-[var(--semantic-danger)]/40 bg-[var(--semantic-danger-soft)] px-4 py-2.5 text-xs font-medium text-[var(--status-danger-fg)]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="min-h-[48px] w-full rounded-full bg-[var(--btn)] text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-black/15 hover:bg-[var(--btn-hover)]"
            >
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>

        <aside className="flex flex-col justify-between rounded-3xl border border-dashed border-[var(--border-hairline)] bg-[var(--card-2)]/60 p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Instant Demo Access
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[var(--fg)]">
              Try the full workspace without signing up.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Pre-loaded with two completed investigations, credit balances, and
              interactive knowledge graphs.
            </p>

            <dl className="mt-6 space-y-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--card)] p-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--muted)]">Demo email</dt>
                <dd className="font-mono font-semibold text-[var(--fg)]">
                  {DEMO_USER.email}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--muted)]">Starter balance</dt>
                <dd className="font-mono font-semibold text-[var(--accent-text)]">
                  3 Basic · 1 Standard · 1 Deep
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-2">
            <button
              type="button"
              onClick={handleDemo}
              className="min-h-[48px] w-full rounded-full bg-[var(--btn)] text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]"
            >
              Enter Demo Workspace
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail(DEMO_USER.email);
                setPassword("scar-demo-2026");
                setError("");
              }}
              className="min-h-[42px] w-full rounded-full border border-[var(--border-hairline)] bg-[var(--card)] text-xs font-semibold text-[var(--fg)] hover:bg-[var(--card-2)]"
            >
              Fill demo credentials
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
