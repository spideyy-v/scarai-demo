# SCAR AI — Color System & Token Specification

> **Document Scope:** Defines the color architecture, dual-layer CSS custom property system, theme palettes (`Carbon`, `Dusk`, `Frost`), semantic research telemetry tokens, glassmorphism/gradient utilities, and WCAG AA accessibility targets for SCAR AI.
>
> **Status Distinction:** Every section explicitly separates **Current State** (verified from `current/carbon`, `current/dusk`, and `current/frost` audits) from the **Target Redesign Spec** (adapted from the ATLAS design system).

---

## 1. Color Architecture & Token Principles

### Current State (Observed in `current/`)
- **Ad-hoc theme styling:** `current/carbon`, `current/dusk`, and `current/frost` rely on scattered per-page styles rather than a unified semantic-to-component token contract.
- **Cross-route CTA inconsistency:** In `Dusk` and `Frost`, primary CTAs on `/login` and `/pricing` use gradient fills, whereas primary CTAs inside `/app` fall back to flat solid buttons, creating visual drift between marketing/auth surfaces and the core workspace.

### Target Redesign Spec (Adapted from ATLAS)
SCAR AI adopts a **dual-layer CSS custom property architecture** scoped to `html[data-theme="carbon" | "dusk" | "frost"]`, eliminating ad-hoc color overrides and CSS `filter` hacks (such as `brightness()` or `invert()` for hover/theme states).

1. **Layer 1 — Semantic Tokens (Intent & Surface Role):**
   - Surfaces: `--surface-canvas`, `--surface-card`, `--surface-sunken`, `--surface-panel`
   - Typography: `--text-primary`, `--text-muted`
   - Brand & Interactive: `--brand-primary`, `--brand-soft`, `--brand-fg`
   - Telemetry & Status: `--semantic-verified`, `--semantic-progress`, `--semantic-danger`, `--semantic-graph` (plus `-soft` and `-fg` pairs)
   - Structural Chrome: `--border-hairline`, `--grid-line`, `--glow`

2. **Layer 2 — Component Shorthand Tokens (Ergonomic Consumption):**
   - Components consume short, stable aliases mapped directly to Layer 1:
     - `--bg` -> `var(--surface-canvas)`
     - `--card` -> `var(--surface-card)`
     - `--card-2` -> `var(--surface-sunken)`
     - `--panel` -> `var(--surface-panel)`
     - `--fg` -> `var(--text-primary)`
     - `--muted` -> `var(--text-muted)`
     - `--accent` -> `var(--brand-primary)`
     - `--accent-soft` -> `var(--brand-soft)`
     - `--accent-fg` -> `var(--brand-fg)`
     - `--btn` / `--btn-hover` -> Standardized primary CTA fill and hover fill
     - `--status-*` -> Mapped from `--semantic-*` tokens

3. **Standardized Primary CTA Treatment Across `/login`, `/pricing`, and `/app`:**
   - All primary CTAs across `/login`, `/pricing`, and `/app` MUST consume `--btn`, `--btn-hover`, and `--accent-fg` from the active theme.
   - **Carbon (EquiQueue Studio Light):** Solid deep ink (`#111315` -> `#27272A` on hover) with `#F7F6F2` text everywhere, paired with `#D4F25A` lime highlights.
   - **Dusk (EquiQueue Dark Ink-Lime):** Solid deep forest-lime (`#3F6212` -> `#4D7C0F` on hover) with `#F7F6F2` text across `/login`, `/pricing`, and `/app`, paired with `#D4F25A` lime accents.
   - **Frost (Studio Ice-Light):** Unified deep teal/forest solid (`#0F5C4D` -> `#115E59` on hover) with crisp `#FFFFFF` text across `/login`, `/pricing`, and `/app`.
   - Hover states use explicit `--btn-hover` tokens rather than `filter: brightness(...)` hacks.

---

## 2. Theme Palettes (`Carbon`, `Dusk`, `Frost`)

### Theme Character Overview

| Theme | Attribute Selector | Canvas & Surface Character | Primary Accent | Target Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Frost** | `html[data-theme="frost"]` | Studio ice-light slate canvas (`#F4F7FA`) & crisp white cards (`#FFFFFF`) | Deep teal/forest-green (`#0F5C4D` / `#115E59`) | **Default** daylight studio with `rgba(17, 19, 21, 0.12)` hairlines |
| **Carbon** | `html[data-theme="carbon"]` | **EquiQueue Warm Studio Light**: warm off-white canvas (`#F7F6F2`), pure white cards (`#FFFFFF`), sunken (`#F0EFE9`), ink (`#111315`) | Ink-Lime (`#D4F25A`, deep `#4A5E00`) | High-clarity warm paper studio for long reading sessions |
| **Dusk** | `html[data-theme="dusk"]` | **EquiQueue Dark Ink-Lime**: deep ink canvas (`#111315`), charcoal cards (`#1B1D1F`), sunken (`#24272B`) | Electric Lime (`#D4F25A`, CTA `#3F6212`) | Low-light dark studio with crisp lime telemetry |

### Complete CSS Custom Property Table

| Token Role | Layer 1 (Semantic) | Layer 2 (Shorthand) | Carbon (`data-theme="carbon"`, EquiQueue Light) | Dusk (`data-theme="dusk"`, EquiQueue Dark) | Frost (`data-theme="frost"`, Default) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Canvas** | `--surface-canvas` | `--bg` | `#F7F6F2` | `#111315` | `#F4F7FA` |
| **Card** | `--surface-card` | `--card` | `#FFFFFF` | `#1B1D1F` | `#FFFFFF` |
| **Sunken / Card 2** | `--surface-sunken` | `--card-2` | `#F0EFE9` | `#24272B` | `#EBF0F5` |
| **Panel** | `--surface-panel` | `--panel` | `#111315` | `#16181B` | `#111315` |
| **Text Primary** | `--text-primary` | `--fg` | `#111315` | `#F7F6F2` | `#111315` |
| **Text Muted** | `--text-muted` | `--muted` | `#52525B` | `#A1A1AA` | `#475569` |
| **Accent** | `--brand-primary` | `--accent` | `#D4F25A` | `#D4F25A` | `#0F5C4D` |
| **Accent Text** | `--brand-lime-deep` | `--accent-text` | `#4A5E00` | `#D4F25A` | `#0F5C4D` |
| **Accent Soft** | `--brand-soft` | `--accent-soft` | `#F0FAC8` | `rgba(212, 242, 90, 0.16)` | `rgba(15, 92, 77, 0.10)` |
| **Accent Foreground** | `--brand-fg` | `--accent-fg` | `#F7F6F2` | `#F7F6F2` | `#FFFFFF` |
| **Primary CTA Fill** | `--brand-cta` | `--btn` | `#111315` | `#3F6212` | `#0F5C4D` |
| **Primary CTA Hover** | `--brand-cta-hover` | `--btn-hover` | `#27272A` | `#4D7C0F` | `#115E59` |
| **Border Hairline** | `--border-hairline` | `--border-hairline` | `rgba(17, 19, 21, 0.12)` | `rgba(247, 246, 242, 0.12)` | `rgba(17, 19, 21, 0.12)` |
| **Grid Line** | `--grid-line` | `--grid-line` | `rgba(17, 19, 21, 0.06)` | `rgba(212, 242, 90, 0.07)` | `rgba(17, 19, 21, 0.05)` |
| **Ambient Glow** | `--glow` | `--glow` | `rgba(212, 242, 90, 0.24)` | `rgba(212, 242, 90, 0.18)` | `rgba(15, 92, 77, 0.12)` |

### Reference CSS Token Definitions

```css
/* ==========================================================================
   SCAR AI — Dual-Layer Theme Tokens (EquiQueue-Aligned Redesign Spec)
   ========================================================================== */

html[data-theme="carbon"] {
  /* EquiQueue Warm Studio Light & Ink-Lime */
  --surface-canvas: #F7F6F2;
  --surface-card: #FFFFFF;
  --surface-sunken: #F0EFE9;
  --surface-panel: #111315;
  --text-primary: #111315;
  --text-muted: #52525B;
  --brand-primary: #D4F25A;
  --brand-lime-deep: #4A5E00;
  --brand-soft: #F0FAC8;
  --brand-fg: #F7F6F2;
  --brand-cta: #111315;
  --brand-cta-hover: #27272A;
  --border-hairline: rgba(17, 19, 21, 0.12);
  --grid-line: rgba(17, 19, 21, 0.06);
  --glow: rgba(212, 242, 90, 0.24);
}

html[data-theme="dusk"] {
  /* EquiQueue Dark Ink-Lime */
  --surface-canvas: #111315;
  --surface-card: #1B1D1F;
  --surface-sunken: #24272B;
  --surface-panel: #16181B;
  --text-primary: #F7F6F2;
  --text-muted: #A1A1AA;
  --brand-primary: #D4F25A;
  --brand-lime-deep: #D4F25A;
  --brand-soft: rgba(212, 242, 90, 0.16);
  --brand-fg: #F7F6F2;
  --brand-cta: #3F6212;
  --brand-cta-hover: #4D7C0F;
  --border-hairline: rgba(247, 246, 242, 0.12);
  --grid-line: rgba(212, 242, 90, 0.07);
  --glow: rgba(212, 242, 90, 0.18);
}

:root,
html[data-theme="frost"] {
  /* Studio Ice-Light & Deep Teal (Default) */
  --surface-canvas: #F4F7FA;
  --surface-card: #FFFFFF;
  --surface-sunken: #EBF0F5;
  --surface-panel: #111315;
  --text-primary: #111315;
  --text-muted: #475569;
  --brand-primary: #0F5C4D;
  --brand-lime-deep: #0F5C4D;
  --brand-soft: rgba(15, 92, 77, 0.10);
  --brand-fg: #FFFFFF;
  --brand-cta: #0F5C4D;
  --brand-cta-hover: #115E59;
  --border-hairline: rgba(17, 19, 21, 0.12);
  --grid-line: rgba(17, 19, 21, 0.05);
  --glow: rgba(15, 92, 77, 0.12);
}

/* Layer 2: Component Shorthand Aliases */
:root {
  --bg: var(--surface-canvas);
  --card: var(--surface-card);
  --card-2: var(--surface-sunken);
  --panel: var(--surface-panel);
  --fg: var(--text-primary);
  --muted: var(--text-muted);
  --accent: var(--brand-primary);
  --accent-text: var(--brand-lime-deep);
  --accent-soft: var(--brand-soft);
  --accent-fg: var(--brand-fg);
  --btn: var(--brand-cta);
  --btn-hover: var(--brand-cta-hover);
}
```

---

## 3. Semantic Status & Research Telemetry Tokens

Adapted directly from ATLAS's semantic telemetry palette, SCAR AI defines four invariant status families for citation verification, agent reading states, contradiction detection, and knowledge-graph edges.

| Research Telemetry State | Semantic Base | Light Theme Text (`Frost` / `Carbon`) | Dark Theme Text (`Dusk`) | Soft Badge Surface (12%–14% Alpha) | Shorthand Alias |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Verified / Done** | `#10B981` (Emerald) | `#047857` | `#6EE7B7` | `rgba(16, 185, 129, 0.14)` | `--status-verified` / `--status-verified-fg` |
| **Reading / In Progress** | `#F59E0B` (Amber) | `#B45309` | `#FCD34D` | `rgba(245, 158, 11, 0.14)` | `--status-progress` / `--status-progress-fg` |
| **Failed / Contradiction / Blocker** | `#F43F5E` (Rose) | `#BE123C` | `#FDA4AF` | `rgba(244, 63, 94, 0.14)` | `--status-danger` / `--status-danger-fg` |
| **AI / Graph Edges** | `#6366F1` (Indigo) | `#4338CA` | `#A5B4FC` | `rgba(99, 102, 241, 0.14)` | `--status-graph` / `--status-graph-fg` |

### Theme-Scoped Status Mapping

```css
/* Dark theme (Dusk) */
html[data-theme="dusk"] {
  --semantic-verified: #10B981;
  --semantic-verified-fg: #6EE7B7;
  --semantic-verified-soft: rgba(16, 185, 129, 0.14);

  --semantic-progress: #F59E0B;
  --semantic-progress-fg: #FCD34D;
  --semantic-progress-soft: rgba(245, 158, 11, 0.14);

  --semantic-danger: #F43F5E;
  --semantic-danger-fg: #FDA4AF;
  --semantic-danger-soft: rgba(244, 63, 94, 0.14);

  --semantic-graph: #6366F1;
  --semantic-graph-fg: #A5B4FC;
  --semantic-graph-soft: rgba(99, 102, 241, 0.14);
}

/* Light themes (Frost & Carbon) */
:root,
html[data-theme="frost"],
html[data-theme="carbon"] {
  --semantic-verified: #10B981;
  --semantic-verified-fg: #047857;
  --semantic-verified-soft: rgba(16, 185, 129, 0.12);

  --semantic-progress: #F59E0B;
  --semantic-progress-fg: #B45309;
  --semantic-progress-soft: rgba(245, 158, 11, 0.12);

  --semantic-danger: #F43F5E;
  --semantic-danger-fg: #BE123C;
  --semantic-danger-soft: rgba(244, 63, 94, 0.12);

  --semantic-graph: #6366F1;
  --semantic-graph-fg: #4338CA;
  --semantic-graph-soft: rgba(99, 102, 241, 0.12);
}

/* Layer 2: Status Shorthand */
:root {
  --status-verified: var(--semantic-verified);
  --status-verified-fg: var(--semantic-verified-fg);
  --status-verified-soft: var(--semantic-verified-soft);
  --status-progress: var(--semantic-progress);
  --status-progress-fg: var(--semantic-progress-fg);
  --status-progress-soft: var(--semantic-progress-soft);
  --status-danger: var(--semantic-danger);
  --status-danger-fg: var(--semantic-danger-fg);
  --status-danger-soft: var(--semantic-danger-soft);
  --status-graph: var(--semantic-graph);
  --status-graph-fg: var(--semantic-graph-fg);
  --status-graph-soft: var(--semantic-graph-soft);
}
```

---

## 4. Gradients, Glassmorphism & Accessibility Contrast

### Glassmorphism (`.glass`)
All floating toolbars, command palettes, and sticky headers use `color-mix()` against `--card` so frosted surfaces automatically inherit the active theme's hue without hardcoded RGBA values:

```css
.glass {
  background: color-mix(in srgb, var(--card) 78%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border-hairline);
}
```

### Theme-Aware Text Gradients (`.text-gradient`)
Used sparingly for hero headlines and key metric callouts on `/login` and `/pricing`:

```css
html[data-theme="carbon"] .text-gradient {
  background: linear-gradient(100deg, #111315, #4A5E00 55%, #059669);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

html[data-theme="dusk"] .text-gradient {
  background: linear-gradient(100deg, #D4F25A, #ECFCCB 50%, #6EE7B7);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

html[data-theme="frost"] .text-gradient {
  background: linear-gradient(135deg, #111315 0%, #0F5C4D 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### Architectural Grid & Ambient Glow Orbs (`.site-grid`)
The `.site-grid` background pairs 1px `--grid-line` hairlines with subtle radial `--glow` orbs positioned behind hero or empty-state canvases:

```css
.site-grid {
  background-color: var(--bg);
  background-image:
    radial-gradient(640px circle at 50% 0%, var(--glow), transparent 70%),
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 100% 100%, 48px 48px, 48px 48px;
}
```

### High-Contrast Mode (`html[data-contrast="high"]`) & WCAG AA Targets

All three themes are designed to meet **WCAG 2.1 Level AA** minimums out of the box:
- **Normal text (`--fg`, `--muted`, `--status-*-fg`):** >= **4.5:1** contrast against `--bg` and `--card`.
- **Large text, icons, and interactive borders:** >= **3.0:1** contrast.
- **Primary CTA text (`--accent-fg` on `--btn`):** >= **4.5:1** across all three themes (`#F7F6F2` on `#111315` in Carbon; `#F7F6F2` on `#3F6212` in Dusk; `#FFFFFF` on `#0F5C4D` in Frost).

For users requiring maximum legibility, `html[data-contrast="high"]` overrides muted text, hairline borders, and glass opacity to eliminate translucency-induced contrast loss:

```css
html[data-contrast="high"][data-theme="carbon"] {
  --text-primary: #000000;
  --text-muted: #111315;
  --border-hairline: rgba(17, 19, 21, 0.35);
}

html[data-contrast="high"][data-theme="dusk"] {
  --text-primary: #FFFFFF;
  --text-muted: #E4E4E7;
  --border-hairline: rgba(247, 246, 242, 0.35);
}

html[data-contrast="high"][data-theme="frost"] {
  --text-primary: #000000;
  --text-muted: #1E293B;
  --border-hairline: rgba(17, 19, 21, 0.35);
}

html[data-contrast="high"] .glass {
  background: var(--card);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
```
