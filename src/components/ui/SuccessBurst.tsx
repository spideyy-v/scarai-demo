"use client";

import React from "react";

export function SuccessBurst({ label = "Confirmed" }: { label?: string }) {
  const sparks = [
    { dx: "0px", dy: "-30px" },
    { dx: "21px", dy: "-21px" },
    { dx: "30px", dy: "0px" },
    { dx: "21px", dy: "21px" },
    { dx: "0px", dy: "30px" },
    { dx: "-21px", dy: "21px" },
    { dx: "-30px", dy: "0px" },
    { dx: "-21px", dy: "-21px" },
  ];

  return (
    <div className="inline-flex flex-col items-center gap-2" aria-live="polite">
      <div className="relative flex h-14 w-14 items-center justify-center">
        {sparks.map((s, i) => (
          <span
            key={i}
            style={
              {
                "--dx": s.dx,
                "--dy": s.dy,
                animation: `spark-pop 650ms ease-out ${i * 30}ms forwards`,
              } as React.CSSProperties
            }
            className="absolute h-1.5 w-1.5 rounded-full bg-[var(--semantic-verified)] opacity-0"
          />
        ))}
        <svg viewBox="0 0 56 56" className="h-14 w-14" fill="none">
          <circle
            cx="28"
            cy="28"
            r="24"
            stroke="var(--semantic-verified)"
            strokeWidth="3.5"
            strokeDasharray="151"
            strokeDashoffset="151"
            style={{ animation: "ring-draw 480ms ease-out forwards" }}
          />
          <path
            d="M17 29L25 36L39 20"
            stroke="var(--semantic-verified)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="36"
            strokeDashoffset="36"
            style={{ animation: "check-draw 380ms ease-out 260ms forwards" }}
          />
        </svg>
      </div>
      <span className="text-sm font-semibold text-[var(--status-verified-fg)]">
        {label}
      </span>
    </div>
  );
}
