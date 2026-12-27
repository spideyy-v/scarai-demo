import React from "react";

const ITEMS = [
  "Inline Citations",
  "Verified Claims",
  "Knowledge Graphs",
  "Print-Ready PDFs",
  "Basic · Standard · Deep",
  "Multi-Source Synthesis",
  "Frost · Carbon · Dusk",
  "Zero Hallucination Trail",
];

export function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-hidden="true"
      className="mask-fade-x overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--card)]/60 py-4"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--semantic-verified)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
