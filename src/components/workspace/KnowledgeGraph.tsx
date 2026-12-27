"use client";

import React, { useState } from "react";
import type { GraphEdge, GraphNode } from "@/lib/mock-data";

const GROUP_COLOR: Record<GraphNode["group"], string> = {
  core: "var(--accent-text)",
  claim: "var(--semantic-verified)",
  source: "var(--semantic-graph)",
  risk: "var(--semantic-danger)",
};

export function KnowledgeGraph({
  nodes,
  edges,
}: {
  nodes: GraphNode[];
  edges: GraphEdge[];
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-2">
        <svg
          viewBox="0 0 600 300"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive concept knowledge graph"
        >
          {edges.map((e, i) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const active =
              selected && (e.from === selected.id || e.to === selected.id);
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? "var(--accent-text)" : "var(--border-hairline)"}
                strokeWidth={active ? 3 : 2}
                strokeOpacity={active ? 0.9 : 0.7}
                strokeDasharray={active ? undefined : "5 5"}
              />
            );
          })}

          {nodes.map((node) => {
            const isSel = selected?.id === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                {isSel && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={28}
                    fill={GROUP_COLOR[node.group]}
                    fillOpacity={0.18}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.group === "core" ? 18 : 13}
                  fill={GROUP_COLOR[node.group]}
                  stroke="var(--card)"
                  strokeWidth={3}
                />
                <text
                  x={node.x}
                  y={node.y + (node.group === "core" ? 36 : 30)}
                  textAnchor="middle"
                  fill="var(--fg)"
                  fontSize="12"
                  fontWeight={isSel ? "700" : "600"}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {selected && (
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--card-2)] p-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
              {selected.group}
            </span>
            <h4 className="mt-2 font-display text-lg font-bold text-[var(--fg)]">
              {selected.label}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              {selected.summary}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs">
            <span className="text-[var(--muted)]">Supporting evidence</span>
            <span className="font-mono font-bold tabular-nums text-[var(--fg)]">
              {selected.evidenceCount} snippets
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
