# SCAR AI — Design System & Redesign Blueprint (`DESIGN.md`)

> **Product:** **SCAR AI** (*Version 2.7*, `scar-ai-zeta.vercel.app`) — *Research with a paper trail*  
> **Architecture Reference:** Adapted from the **ATLAS** (*EquiQueue*) studio design system (`globals.css`, `layout.tsx`, `DashboardShell.tsx`)  
> **Document Scope:** Separates the **Current Baseline** (observed across `current/carbon/`, `current/dusk/`, and `current/frost/`) from the **Target Redesign Spec** (planned tokens, layout shells, typography, motion, and brand assets).

---

## 1. Design Philosophy & Brand Evolution

### 1.1 Core Identity: *"Research with a paper trail"*
SCAR AI turns open-ended questions into verifiable, structured syntheses backed by **Key Claims**, **Inline Citations**, **Source Inspection**, and **Knowledge Graphs**. Every design decision must reinforce epistemic trust: users should be able to trace any synthesized claim back to its primary source without visual clutter or guesswork.

### 1.2 Adopting ATLAS Architectural Studio Precision
To elevate SCAR AI from a functional research prototype to a studio-grade intelligence workspace, the target redesign adopts ATLAS's core visual discipline:
* **3-Second Comprehension:** On landing, a first-time visitor immediately grasps what SCAR does (*question → live multi-source research → verifiable synthesis with citations & graph*), backed by an interactive above-the-fold preview.
* **Architectural Grid Canvas (`.site-grid`):** A subtle `56px × 56px` hairline grid masked radially (`radial-gradient(ellipse 80% 70% at 50% 30%, #000 35%, transparent 100%)`) with a slow ambient glow (`::after`) that gives the workspace spatial depth without competing with dense research prose.
* **Crisp `1px` Hairline Borders:** Primary separation relies on `1px` `--border-hairline` strokes rather than heavy drop shadows, keeping multi-column research views crisp across Frost (light), Dusk, and Carbon (dark) themes.
* **Frosted Glass Chrome (`.glass`):** Sticky navigation and workspace top bars use `background: color-mix(in srgb, var(--card) 78%, transparent)` with `backdrop-filter: blur(14px)` so scrolling research feeds glide cleanly underneath.
* **Deliberate Motion:** Motion communicates state transitions (streaming progress, tab switching, drawer opening, research completion) and respects user reduced-motion preferences unconditionally.

### 1.3 Current Baseline vs. Target Redesign Spec

| Dimension | Current Baseline (Observed in `current/`) | Target Redesign Spec (Adapted from ATLAS) |
| :--- | :--- | :--- |
| **Landing & Hero** | Static hero illustration (blue leaf graphic reused across `frost`, `dusk`, and `carbon` themes). | Theme-adaptive `FIG. 01` architectural diagram + interactive workbench preview (`LandingWorkbench` / `DemoTour` pattern). |
| **App Workspace Shell** | Sidebar exhibits scrollbar clipping in `current/carbon/`; long user prompts push `h1` down and shove `Summary` below the fold (`current/carbon/screencapture-scar-ai-zeta-vercel-app-app-2026-12-26-21_33_20.png`). | Sticky `h-dvh` `260px` desktop sidebar (`lg:grid-cols-[260px_1fr]`), `max-w-7xl` main canvas, clamped/expandable query `h1` keeping `Summary` above the fold, and mobile fixed bottom tab bar. |
| **Typography & Telemetry** | Generic sans hierarchy without dedicated tabular telemetry styling. | `Plus Jakarta Sans` (`--font-display`) + optional editorial serif italic accent, `Inter` (`--font-sans`), and `JetBrains Mono` (`--font-mono`, `tabular-nums`) for timers, counts, credits, and citation IDs. |
| **Surface & Theme Tokens** | 3 themes present (`frost`, `dusk`, `carbon`), but brand graphics and surface contrast are not unified under a single semantic token contract. | Semantic CSS custom properties (`--bg`, `--card`, `--sunken`, `--fg`, `--muted`, `--border-hairline`, `--accent`, `--status-*`) mapped across Frost, Dusk, and Carbon surfaces. |
| **Accessibility & Motion** | Standard browser defaults. | Full `prefers-reduced-motion` + `html[data-reduce-motion="true"]`, `data-underline`, `data-spacing`, `data-contrast="high"`, and `:focus-visible` ring tokens. |

---

## 2. Typography System

### 2.1 Font Stack
Adapted from ATLAS `src/app/layout.tsx` (`next/font/google`) and `src/app/globals.css` (`@theme inline`) with SCAR's editorial voice:

```css
@theme inline {
  --font-display: var(--font-plus-jakarta), "Plus Jakarta Sans", system-ui, sans-serif;
  --font-sans: var(--font-inter), "Inter", system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), "JetBrains Mono", monospace;
}
```

* **Display (`--font-display`):** `Plus Jakarta Sans` (`weights: 600, 700, 800`, `display: "swap"`). Tight tracking (`-0.045em` to `-0.06em`) for hero headlines, section titles, and workspace KPI headers.
  * *Editorial Serif Accent (Planned):* Optional italic serif contrast for key hero phrases (e.g., *"Research with a paper trail. **Follow the evidence.**"*), paired cleanly with `Plus Jakarta Sans` display headings.
* **Body / UI (`--font-sans`):** `Inter` (`display: "swap"`). Used for synthesis prose, key claims, navigation labels, form controls, and drawers.
* **Monospace / Telemetry (`--font-mono`):** `JetBrains Mono` (`display: "swap"`, `font-variant-numeric: tabular-nums`). Dedicated to:
  * Source counts (e.g., `24 sources`)
  * Live & completed run timers (`0:17`, `2:07`, `13:15`)
  * Credit balances and usage quotas
  * Inline citation indices (`[1]`, `[12]`) and run IDs

### 2.2 Type Scale & Responsive Rules

| Role | Token / Classes | Tracking / Line Height | Usage |
| :--- | :--- | :--- | :--- |
| **Marketing Hero `h1`** | `font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold` | `tracking-[-0.05em] leading-[1.05]` | Landing page primary value proposition. |
| **Section Title `h2`** | `font-display text-2xl sm:text-3xl font-extrabold` | `tracking-[-0.04em] leading-tight` | Marketing sections & subpage headers (`max-w-3xl`). |
| **Workspace Query `h1`** | `font-display text-xl sm:text-2xl font-bold` | `tracking-[-0.03em] leading-snug` | Active research prompt header in `/app`. |
| **Body / Synthesis Prose** | `font-sans text-sm sm:text-base` | `leading-relaxed` (`1.65`) | Executive summaries, Key Claims, and source excerpts. |
| **UI Label / Nav** | `font-sans text-sm font-semibold` | `tracking-normal` | Sidebar links, buttons, tabs, and form labels. |
| **Telemetry / Badge** | `font-mono text-xs font-bold tabular-nums` | `tracking-tight` | Run timers (`0:17`), source counts, credit pills, citations. |

### 2.3 Fixing the Long-Prompt `h1` Overflow (Observed in `current/carbon/`)
* **Current Baseline Defect:** In `current/carbon/screencapture-scar-ai-zeta-vercel-app-app-2026-12-26-21_33_20.png`, long user research prompts render at full display scale without line clamping, causing the `h1` block to expand vertically and push the `Summary` synthesis below the fold.
* **Target Redesign Spec:**
  1. Cap workspace query `h1` at `text-xl sm:text-2xl` (`20px–24px`) instead of marketing-scale display sizes.
  2. Apply `line-clamp-2` (or `line-clamp-3` on mobile) by default with a lightweight inline **"Show full prompt"** / **"Collapse"** toggle (`min-h-[32px]` or accessible button) when the prompt exceeds 2 lines.
  3. Guarantee that the run telemetry bar (timer, source count, status) and the opening lines of `Summary` remain visible above the fold on `1280×720` and `1440×900` viewports.

---

## 3. Layout, Grid, Spacing & Elevation

### 3.1 Marketing & Public Shell
* **Container Width:** `max-w-6xl mx-auto px-4 sm:px-6` for all landing sections and marketing pages (`/`, `/features`, `/pricing`, `/login`, `/privacy`, `/terms`).
* **Subpage Headers:** Centered or left-aligned editorial headers constrained to `max-w-3xl` for comfortable reading measure.
* **Sticky Glass Navbar:** `sticky top-0 z-30 h-16 border-b border-[var(--border-hairline)] glass` (`64px` height, respecting `env(safe-area-inset-top)`).
* **Section Rhythm:** Generous vertical breathing room (`py-16 sm:py-24`) separated by `1px` `--border-hairline` dividers or subtle `.bg-studio-grid` bands.

### 3.2 App Workspace Shell (`DashboardShell` Pattern)
Adapted from ATLAS `src/components/dashboard/DashboardShell.tsx`:
* **Desktop Grid:** `min-h-dvh lg:grid lg:grid-cols-[260px_1fr]`
  * **Left Sidebar (`aside`):** `sticky top-0 hidden h-dvh flex-col border-r border-[var(--border-hairline)] bg-[var(--card)]/90 p-4 backdrop-blur lg:flex`.
  * **Scrollbar Clipping Fix (Observed in `current/carbon/`):** Use `h-dvh` with an internal `flex-1 overflow-y-auto` nav/history container and proper bottom padding so sidebar items and history lists never clip against the viewport edge or trap a double scrollbar.
  * **Main Workspace Column:** `min-w-0 pb-20 lg:pb-0` (prevents horizontal flex/grid blowout from wide tables, knowledge graphs, or long URLs).
  * **Sticky Workspace Top Bar:** `h-16` (`64px`) `.glass` header with `1px` bottom hairline, search input, run/credit telemetry pills, and account/theme menu.
  * **Main Canvas:** `mx-auto max-w-7xl px-4 py-6 sm:px-6`.
* **Mobile Navigation:** Fixed bottom tab bar (`safe-b fixed inset-x-0 bottom-0 z-40 grid border-t border-[var(--border-hairline)] bg-[var(--card)]/95 backdrop-blur lg:hidden`) with `min-h-[56px]` touch targets and `.safe-b` (`padding-bottom: max(env(safe-area-inset-bottom), 0px)`).

### 3.3 Radii, Touch Targets & Elevation Tokens
* **Primary CTAs & Pills:** `rounded-full` with `min-h-[44px]` touch target compliance for all interactive buttons and search inputs.
* **Navigation Items, Inputs & Menus:** `rounded-2xl` (`16px`) for sidebar nav links (`min-h-[44px]`), dropdown menus, and compact cards.
* **Showcase & Synthesis Cards:** `rounded-3xl` (`24px`) or `rounded-[2rem]` (`32px`) for hero workbench frames, pricing tiers, and feature showcases.
* **Elevation & Borders:**
  * Primary separation: `border border-[var(--border-hairline)]` (`1px` solid).
  * Interactive focus: `:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }`.
  * Floating layers (popovers, command menus, hero browser frame): `shadow-2xl shadow-black/20` paired with `1px` hairline border.

---

## 4. Motion, Choreography & Reduced Motion

### 4.1 `motion/react` Choreography
* **`Reveal` Entrance (Blur-to-Visible):** Section headings and synthesis cards enter with subtle opacity + Y-offset + blur-to-crisp transition (`cubic-bezier(0.22, 1, 0.36, 1)`), staggered cleanly for lists of Key Claims and Sources.
* **`layoutId` Spring Tabs:** Workspace view switches (*Summary*, *Key Claims*, *Sources*, *Knowledge Graph*) use shared `layoutId` pill indicators with crisp spring physics.
* **`AnimatePresence` Drawers & Accordions:** Citation inspection drawers, profile/theme menus (`initial={{ opacity: 0, y: -6, scale: 0.97 }}`, `transition={{ duration: 0.12 }}`), and FAQ/prompt-expand accordions mount and unmount smoothly without layout jumps.

### 4.2 CSS Keyframes & Micro-Feedback
Adopted from ATLAS `src/app/globals.css` and `SuccessBurst.tsx`:
* **Ambient Canvas:**
  * `grid-drift`: `24s linear infinite` subtle translation of the `56px` `.site-grid`.
  * `glow-orbit`: `18s ease-in-out infinite alternate` ambient radial glow drift.
  * `cell-pulse`: `6s ease-in-out infinite` subtle accent cell highlight (`.grid-pulse i`).
* **Interactive & Feedback States:**
  * Button press: `button:not(:disabled):active { transform: scale(0.97); }` with `180ms ease` transitions.
  * `SuccessBurst`: Animated SVG completion ring (`ring-path`) + checkmark (`check-path`) + radial sparks (`spark`) for completed deep-research runs or export confirmations.
  * `animate-shake`: `0.4s ease` horizontal shake for invalid prompt submissions, auth errors, or rate-limit alerts.

### 4.3 Reduced Motion & Accessibility Overrides
* **System Preference (`@media (prefers-reduced-motion: reduce)`):** Disables `.site-grid`, `.site-grid::after`, `.grid-pulse i`, `.net-line`, `.animate-marquee`, `.animate-float-soft`, `.animate-pulse-ring`, `.animate-slide-up`, `.animate-slide-down`, and sets `html { scroll-behavior: auto; }`.
* **User Toggle (`html[data-reduce-motion="true"]`):**
  * Collapses all animation and transition durations to `0.001ms !important` and `animation-iteration-count: 1 !important`.
  * Hides `.site-grid` and `.grid-pulse` (`display: none`) for zero visual distraction.
* **Additional A11y Hooks (ATLAS Pattern):**
  * `html[data-underline="true"] a` — forces `text-decoration: underline` with `3px` offset.
  * `html[data-spacing="true"] body` — increases `letter-spacing: 0.04em`, `word-spacing: 0.12em`, `line-height: 1.75`.
  * `html[data-contrast="high"]` — boosts `--border-hairline` (`60%` foreground mix) and `--muted` to full `--fg`.

---

## 5. Brand Assets & Redesign Roadmap

### 5.1 Current SCAR Assets vs. Planned Brand Assets

| Asset | Current Baseline (`current/`) | Target Redesign Spec (Planned) |
| :--- | :--- | :--- |
| **Primary Mark & Favicon** | Existing Version 2.7 mark | **Open-Aperture Slash Lens** mark (no squircle): broken-rim research lens with 3 tapered scar slashes and AI nodes (`public/logo.svg`, `public/icon.svg`, `public/logo.png`, plus `assets/brand/logo-frost.svg`, `logo-carbon.svg`, `logo-dusk.svg`). |
| **Social & Share Preview** | Default/minimal metadata | Dedicated `banner.png` and Open Graph (`og:image`) card featuring SCAR's `56px` grid, typography, and *"Research with a paper trail"* tagline. |
| **Landing Hero Visual** | Static blue leaf illustration reused identically across `frost`, `dusk`, and `carbon` themes | Theme-adaptive `FIG. 01` architectural diagram (live-styled SVG/HTML figure showing *Query → Multi-Source Retrieval → Verified Claims & Knowledge Graph*) that adapts to Frost, Dusk, and Carbon tokens. |
| **Export & Print Output** | Screen-captured or unstyled export | Print-clean PDF export template (`@media print`) stripping `.site-grid`, glass chrome, and sidebars while preserving citations, claim hierarchy, and paper-trail metadata. |

### 5.2 Implementation Checklist

#### Tokens & Typography
- [ ] Configure `Plus Jakarta Sans` (`600, 700, 800`), `Inter`, and `JetBrains Mono` in `layout.tsx` and map `--font-display`, `--font-sans`, `--font-mono` in `globals.css`.
- [ ] Define semantic surface, border, and status CSS variables (`--bg`, `--card`, `--sunken`, `--fg`, `--muted`, `--border-hairline`, `--accent`, `--status-*`) across Frost, Dusk, and Carbon themes.
- [ ] Enforce `font-mono tabular-nums` on all run timers (`0:17`, `2:07`, `13:15`), source counts, credit balances, and inline citation badges.

#### Brand Assets
- [ ] Create and wire refactored `logo.svg`, `icon.svg`, `logo.png`, `banner.png`, and OG share image.
- [ ] Replace the static blue leaf hero illustration with a theme-adaptive `FIG. 01` architectural research pipeline diagram.
- [ ] Build a print-clean `@media print` / PDF export template for research reports with full citation paper trail.

#### Landing Page (`/`)
- [ ] Implement `.site-grid` (`56px` grid + radial mask + ambient glow) and sticky `h-16` `.glass` navbar inside `max-w-6xl mx-auto px-4 sm:px-6`.
- [ ] Build 3-second comprehension hero with `Reveal` choreography and interactive workbench/report preview.
- [ ] Standardize subpage headers (`/features`, `/pricing`, `/login`) to `max-w-3xl` with `rounded-3xl` / `rounded-[2rem]` feature cards.

#### App Workspace (`/app`)
- [ ] Adopt `DashboardShell` `lg:grid-cols-[260px_1fr]` layout with sticky `h-dvh` sidebar and internal scroll container to eliminate scrollbar clipping observed in `current/carbon/`.
- [ ] Fix long-prompt `h1` overflow in `/app` by clamping to 2–3 lines with an expand/collapse toggle so `Summary` and run telemetry stay above the fold.
- [ ] Implement `layoutId` spring tabs for *Summary*, *Key Claims*, *Sources*, and *Knowledge Graph*, plus `AnimatePresence` citation drawers and `SuccessBurst` completion feedback.
- [ ] Add mobile fixed bottom tab bar (`min-h-[56px]`, `.safe-b`) for viewports `< lg`.

#### Pricing, Login & Accessibility
- [ ] Align `/pricing` and `/login` cards to `1px` `--border-hairline`, `rounded-3xl` containers, `rounded-full` `min-h-[44px]` CTAs, and `animate-shake` validation feedback.
- [ ] Wire `prefers-reduced-motion` and `html[data-reduce-motion="true"]`, `data-underline`, `data-spacing`, `data-contrast="high"`, and `:focus-visible` outlines across all routes.
