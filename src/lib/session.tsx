"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEMO_USER,
  INITIAL_INVESTIGATIONS,
  type Investigation,
  type ResearchDepth,
} from "./mock-data";

export interface Credits {
  basic: number;
  standard: number;
  deep: number;
}

export interface SavedNote {
  id: string;
  investigationId: string;
  text: string;
  createdAt: string;
}

interface SessionState {
  signedIn: boolean;
  email: string;
  credits: Credits;
  investigations: Investigation[];
  notes: SavedNote[];
}

const DEFAULT_SESSION: SessionState = {
  signedIn: false,
  email: DEMO_USER.email,
  credits: { basic: 3, standard: 1, deep: 1 },
  investigations: INITIAL_INVESTIGATIONS,
  notes: [],
};

const STORAGE_KEY = "scar-session-v2";

interface SessionContextValue {
  state: SessionState;
  ready: boolean;
  totalCredits: number;
  signIn: (email?: string) => void;
  signOut: () => void;
  addCredits: (add: Credits) => void;
  spendCredit: (depth: ResearchDepth) => boolean;
  addInvestigation: (inv: Investigation) => void;
  updateInvestigation: (id: string, patch: Partial<Investigation>) => void;
  addNote: (investigationId: string, text: string) => void;
  removeNote: (noteId: string) => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SessionState>(DEFAULT_SESSION);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SessionState>;
        setState({
          ...DEFAULT_SESSION,
          ...parsed,
          credits: { ...DEFAULT_SESSION.credits, ...(parsed.credits ?? {}) },
          investigations:
            Array.isArray(parsed.investigations) && parsed.investigations.length > 0
              ? parsed.investigations
              : INITIAL_INVESTIGATIONS,
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        });
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state, hydrated]);

  const totalCredits =
    state.credits.basic + state.credits.standard + state.credits.deep;

  const signIn = (email?: string) =>
    setState((s) => ({
      ...s,
      signedIn: true,
      email: email?.trim() || DEMO_USER.email,
    }));

  const signOut = () =>
    setState((s) => ({
      ...s,
      signedIn: false,
    }));

  const addCredits = (add: Credits) =>
    setState((s) => ({
      ...s,
      credits: {
        basic: s.credits.basic + add.basic,
        standard: s.credits.standard + add.standard,
        deep: s.credits.deep + add.deep,
      },
    }));

  const spendCredit = (depth: ResearchDepth): boolean => {
    let ok = false;
    setState((s) => {
      if (s.credits[depth] <= 0) return s;
      ok = true;
      return {
        ...s,
        credits: {
          ...s.credits,
          [depth]: s.credits[depth] - 1,
        },
      };
    });
    return ok;
  };

  const addInvestigation = (inv: Investigation) =>
    setState((s) => ({
      ...s,
      investigations: [inv, ...s.investigations],
    }));

  const updateInvestigation = (id: string, patch: Partial<Investigation>) =>
    setState((s) => ({
      ...s,
      investigations: s.investigations.map((inv) =>
        inv.id === id ? { ...inv, ...patch } : inv
      ),
    }));

  const addNote = (investigationId: string, text: string) =>
    setState((s) => ({
      ...s,
      notes: [
        {
          id: `note-${Date.now()}`,
          investigationId,
          text,
          createdAt: "Just now",
        },
        ...s.notes,
      ],
    }));

  const removeNote = (noteId: string) =>
    setState((s) => ({
      ...s,
      notes: s.notes.filter((n) => n.id !== noteId),
    }));

  return (
    <SessionContext.Provider
      value={{
        state,
        ready: hydrated,
        totalCredits,
        signIn,
        signOut,
        addCredits,
        spendCredit,
        addInvestigation,
        updateInvestigation,
        addNote,
        removeNote,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
