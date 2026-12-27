"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, KeyRound, Play } from "lucide-react";
import { ScarLogo } from "@/components/ui/Logo";
import { DEMO_USER } from "@/lib/mock-data";
import { useSession } from "@/lib/session";
import { openOverlay, usePrefs, type ScarTheme } from "@/lib/prefs";

const THEMES: ScarTheme[] = ["frost", "carbon", "dusk"];
const DEMO_PASSWORD = "scar-demo-2026";
const INPUT =
  "min-h-[52px] w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--card-2)] px-4 text-base text-[var(--fg)] placeholder:text-[var(--muted)]";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useSession();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const { prefs, setTheme } = usePrefs();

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

  const fillDemo = () => {
    setMode("signin");
    setEmail(DEMO_USER.email);
    setPassword(DEMO_PASSWORD);
    setError("");
  };

  return (
    <div className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center gap-6 px-4 py-10 sm:px-6">
      <div role="group" aria-label="Theme" className="flex gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--card)] p-1">
        {THEMES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={prefs.theme === t}
            onClick={() => setTheme(t)}
            className={`min-h-[36px] rounded-full px-4 text-xs font-semibold capitalize ${
              prefs.theme === t ? "bg-[var(--btn)] text-[var(--accent-fg)]" : "text-[var(--muted)]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid w-full items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div className="rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--card)] p-6 shadow-2xl shadow-black/10 sm:p-11">
          <ScarLogo size={40} />

          <div role="group" aria-label="Account" className="mt-10 grid grid-cols-2 gap-1 rounded-full bg-[var(--card-2)] p-1">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`min-h-[52px] rounded-full text-base font-semibold ${
                  mode === m ? "bg-[var(--btn)] text-[var(--accent-fg)]" : "text-[var(--muted)]"
                }`}
              >
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <h1 className="mt-9 font-display text-4xl font-extrabold tracking-[-0.04em] text-[var(--fg)]">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1 text-base text-[var(--muted)]">
            {mode === "signin" ? "Sign in to your research workspace." : "Start your research workspace."}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-5">
            <div>
              <label htmlFor="login-email" className="mb-2 block text-base font-semibold text-[var(--fg)]">Email</label>
              <input id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" className={INPUT} />
            </div>
            <div>
              <label htmlFor="login-password" className="mb-2 block text-base font-semibold text-[var(--fg)]">Password</label>
              <div className="relative">
                <input id="login-password" type={showPw ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" className={`${INPUT} pr-14`} />
                <button type="button" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--muted)]">
                  {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            {error && (
              <div role="alert" className="animate-shake rounded-xl bg-[var(--semantic-danger-soft)] px-4 py-3 text-sm font-medium text-[var(--semantic-danger-fg)]">
                {error}
              </div>
            )}
            <button type="submit" className="min-h-[62px] w-full rounded-full bg-[var(--btn)] text-lg font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]">
              {mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            By continuing you agree to the{" "}
            <button type="button" onClick={() => openOverlay("terms")} className="underline">Terms</button> and{" "}
            <button type="button" onClick={() => openOverlay("privacy")} className="underline">Privacy Policy</button>.
          </p>
        </div>

        <aside className="rounded-[2rem] border border-dashed border-[var(--accent)] bg-[var(--accent-soft)] p-6 sm:p-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-[var(--btn)] px-4 py-1.5 text-sm font-bold text-[var(--accent-fg)]">
            <KeyRound className="h-4 w-4" /> Demo login
          </p>
          <h2 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--fg)]">Just looking around?</h2>
          <p className="mt-2 text-base text-[var(--accent-text)]">
            Use the demo account. It’s fictional sample data and nothing leaves your browser.
          </p>
          <dl className="mt-6 space-y-2 rounded-2xl bg-[var(--card)] p-5 font-mono text-sm">
            {[["Email", DEMO_USER.email], ["Password", DEMO_PASSWORD]].map(([k, v]) => (
              <div key={k} className="flex flex-wrap justify-between gap-2">
                <dt className="text-[var(--muted)]">{k}</dt>
                <dd className="break-all text-[var(--fg)]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={handleDemo} className="inline-flex min-h-[62px] items-center justify-center gap-2 rounded-full bg-[var(--btn)] font-semibold text-[var(--accent-fg)] hover:bg-[var(--btn-hover)]">
              <Play className="h-4 w-4" /> Log in as demo
            </button>
            <button type="button" onClick={fillDemo} className="min-h-[62px] rounded-full border border-[var(--accent)] font-semibold text-[var(--accent-text)]">
              Fill the form
            </button>
          </div>
          <Link href="/" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-[var(--accent-text)] underline">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </aside>
      </div>
    </div>
  );
}
