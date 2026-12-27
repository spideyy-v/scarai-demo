# SCAR AI — UI/UX Audit & Target Redesign Specification

> **Document Scope**: This specification documents (1) verified UI/UX issues observed in the current SCAR AI application (`c:\Users\testt\Desktop\Scar-Ai\current\`) and (2) the target information architecture, page flows, accessibility controls, and micro-interaction patterns adapted from ATLAS (`C:\Users\testt\Desktop\HACKATHONS\ATLAS Hackathon 2026 Prompt to Product`).  
> **Status**: Current State = Observed in `current/` | Target Redesign Spec = Planned architecture (no target source files implemented yet).

---

## 1. Current UI/UX Audit (Observed Issues in `current/`)

The following six issues were directly observed in the current SCAR AI screenshots and exports in `c:\Users\testt\Desktop\Scar-Ai\current\`:

| # | Area | Observed Issue (Current State) | Impact | Target Resolution |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Pricing Grid Imbalance** (`/pricing`) | A 4-column grid with 5 total packs leaves `RESEARCH PACK 80` orphaned alone on row 2. | Breaks visual symmetry and makes the highest-tier pack feel like an afterthought. | Use a **Starter Pack banner + 4-column paid packs** layout, or a balanced **3-tier** grid with zero orphaned cards. |
| **2** | **Pricing Tier Value Inversion** (`/pricing`) | The `₹11` pack (`5 Basic · 3 Standard · 2 Deep`) yields more Standard and Deep credits per rupee than the `₹25`, `₹45`, and `₹80` packs. Specifically, `2× ₹11 = ₹22` gives `10 Basic · 6 Standard · 4 Deep`, outperforming `₹25` (`10 Basic · 5 Standard · 3 Deep`). | Penalizes higher-tier buyers and undermines upgrade incentives. | Re-index credit allocations so Basic, Standard, and Deep credits-per-rupee scale monotonically upward with pack price. |
| **3** | **Report Header Overflow** (`/app`, `21_33_20.png`) | Long multi-sentence investigation prompts render in full `h1` serif size, pushing the `Summary` section below the fold. | Forces immediate scrolling before the user can read the first line of synthesis. | Clamp or dynamically scale long report titles (e.g., 2–3 line clamp with expand-on-click or responsive `clamp()` sizing) so `Summary` remains above the fold. |
| **4** | **Inconsistent Button Language** (`/login`, `/pricing`, `/app`) | `/login` and `/pricing` use gradient primary buttons (`Dusk`, `Frost`), whereas `/app` uses flat buttons. | Creates a disconnected visual transition between marketing/auth surfaces and the core workspace. | Unify primary, secondary, and ghost button variants across all routes using shared semantic surface and accent tokens. |
| **5** | **Sidebar Scrollbar & PDF Export** (`/app`, `20_57_04.pdf`) | Tight sidebar height triggers an internal scrollbar with only 2 past investigations. Additionally, PDF export (`20_57_04.pdf`) captures the dark UI chrome and sidebar rather than a clean print layout. | Cramped navigation in the workspace and unreadable, ink-heavy exported reports. | Allocate a sticky `260px` full-height sidebar with clean vertical breathing room, and add dedicated `@media print` / print-styled PDF export rules that hide app chrome and render light-background, high-contrast report typography. |
| **6** | **Static Landing Diagram** (`/`) | `FIG. 01 / THE COLORS OF AUTUMN` remains hardcoded blue across all 3 themes. | Clashes with non-blue themes and breaks theme-switching cohesion. | Replace the static blue graphic with a theme-aware `SystemDiagram` SVG whose strokes, fills, and accents bind to active theme CSS variables. |

---

## 2. Target Information Architecture & Page Flows (Adapted from ATLAS)

### 2.1 Route Map

| Route | Purpose | Primary Layout |
| :--- | :--- | :--- |
| `/` | Marketing landing page & interactive proof | Sticky `SiteNav` + full-bleed sections + dark `SiteFooter` |
| `/login` | Authentication & quick-access demo entry | 2-column split (Auth card + Demo/Quick-access aside) |
| `/pricing` | Credit packs, depth comparison, & checkout | Starter banner + balanced paid grid + comparison table + modal |
| `/app` | Core investigation workspace & report reader | Sticky `260px` sidebar (desktop) / 6-tab bottom bar (mobile) + main canvas |

---

### 2.2 Landing Page (`/`)

**Target Redesign Spec** — Structured to prove SCAR AI's evidence-first synthesis before asking the user to sign up:

1. **`SiteNav` (Sticky Glass Header)**
   - Translucent glass background with backdrop blur, brand mark, primary route links (`/pricing`, `/login`, `/app`), active-route indicator (`aria-current="page"`), and theme/a11y trigger.
2. **Split Hero + Interactive Research Paper-Trail Workbench**
   - **Left Column**: Value proposition headline, concise subcopy, primary CTA (`/app` or `/login`), and secondary CTA (`/pricing`).
   - **Right Column**: Live interactive **Research Paper-Trail Workbench** (adapted from ATLAS `FairnessWorkbench`). Allows visitors to toggle **Before / After** (unverified AI summary vs. SCAR citation-backed trail) or switch between **Sample Questions** to inspect live evidence snippets, claim-to-source links, and depth indicators without leaving `/`.
3. **`MarqueeStrip`**
   - Continuous horizontal strip highlighting research capabilities, source types, and verification guarantees (pauses when `reduceMotion` is enabled).
4. **`SystemDiagram` (3-Zone Theme-Aware SVG Flow)**
   - Replaces the static `FIG. 01 / THE COLORS OF AUTUMN` diagram.
   - Renders a 3-zone SVG architecture diagram bound to active theme tokens:
     1. **Question & Depth** (Basic / Standard / Deep query framing)
     2. **SCAR Multi-Source Synthesis** (parallel retrieval, claim extraction, cross-verification)
     3. **Verified Report + Knowledge Graph** (structured claims, inline citations, interactive entity graph)
5. **`FeatureSteps` (3-Step Progression with Numeral Watermarks)**
   - Three numbered steps (`01`, `02`, `03`) with large background numeral watermarks explaining how a prompt becomes an auditable report.
6. **`FeatureGrid`**
   - Structured capability cards covering multi-source synthesis, inline citations, personal notes, open-question tracking, knowledge graph exploration, and print-ready PDF export.
7. **`DemoTour` (4-Scene Auto-Advancing Tour)**
   - Interactive 4-scene product walkthrough with play/pause, manual scene tabs, progress indicator, and `reduceMotion` fallback (disables auto-advance when reduced motion is active).
8. **`Faq` Accordion**
   - Keyboard-accessible disclosure items (`aria-expanded`, `aria-controls`) covering credit depths, source verification, data privacy, and PDF exports.
9. **`Newsletter` with `SuccessBurst`**
   - Email input with inline validation and `SuccessBurst` micro-interaction upon submission.
10. **`SiteFooter` (Dark Footer)**
    - High-contrast dark footer with navigation columns, legal/status links, and theme-consistent branding.

---

### 2.3 Authentication (`/login`)

**Target Redesign Spec**:

- **2-Column Split Layout**:
  - **Left / Primary Column (Auth Card)**:
    - Accessible `tablist` switching between **Sign in** and **Create account**.
    - Email and password fields with clear labels, inline validation errors, and `animate-shake` feedback on invalid submit.
    - Consistent primary CTA button matching the unified button system.
  - **Right / Secondary Column (Demo / Quick-Access Aside)**:
    - Explains workspace capabilities and offers a one-click demo/quick-access entry path for evaluators.

---

### 2.4 Pricing (`/pricing`)

**Target Redesign Spec**:

- **Balanced Pack Layout** (fixes Current State Issues #1 & #2):
  - **Starter Pack Banner**: Full-width featured banner for the entry-level pack (e.g., `₹11` starter tier) above the main grid, **followed by a 4-column paid packs grid** (or a **3-tier layout** if consolidated), eliminating the orphaned `RESEARCH PACK 80` card.
  - **Monotonic Credit-per-Rupee Scaling**: Every higher-priced pack must deliver strictly better or equal value per rupee across `Basic`, `Standard`, and `Deep` credits than all lower-priced packs.
- **Depth Comparison Table**:
  - Side-by-side matrix comparing **Basic**, **Standard**, and **Deep** investigations (source count, synthesis depth, knowledge graph detail, and credit cost).
- **3-Stage Checkout Modal**:
  - `confirm` (pack summary, credit breakdown, total) → `processing` (disabled controls, `aria-live="polite"` status) → `SuccessBurst` (confirmation state with direct CTA to `/app`).

---

### 2.5 Workspace (`/app`)

**Target Redesign Spec**:

- **Navigation Shell**:
  - **Desktop**: Sticky `260px` sidebar with generous vertical spacing so 2+ past investigations display cleanly without triggering an unnecessary scrollbar (fixes Current State Issue #5). Includes New Investigation trigger, Past Investigations list, and bottom utility links (**Settings**, **Account**, **About**).
  - **Mobile**: 6-tab bottom navigation bar (`New`, `History`, `Report`, `Settings`, `Account`, `About`) with `44px` minimum tap targets.
- **New Investigation (Prompt Composer)**:
  - Multi-line prompt input, depth selector (**Basic / Standard / Deep**) showing remaining credit balance, and unified primary submit button.
- **Live Run Progress**:
  - Stepwise status pipeline: `Starting... → Reading sources... → Done`, paired with a `tabular-nums` elapsed timer and `aria-live="polite"` announcements for screen readers.
- **Report View**:
  - **Header**: Clamped/scalable report title (`h1`) so long multi-sentence prompts never push `Summary` below the fold (fixes Current State Issue #3).
  - **Above-the-Fold `Summary`**: Immediately visible below the header.
  - **Expandable / Tabbed Sections**:
    - `Key claims`
    - `Citations`
    - `My notes`
    - `Open questions`
    - `Sources`
    - Interactive `Knowledge graph`
  - **Print-Styled PDF Export**: Dedicated `@media print` / print layout that strips the dark app shell and sidebar, rendering clean light-surface typography, page-break-safe sections, and legible citations (fixes Current State Issue #5).
- **Secondary Workspace Views**:
  - **Settings**: Default investigation depth, citation format, and workspace preferences.
  - **Account**: Active credit balances (`Basic`, `Standard`, `Deep`), purchase history, and link to `/pricing`.
  - **About**: SCAR AI methodology, source verification standards, and version info.

---

## 3. Accessibility & Micro-Interactions (ATLAS `GlobalChrome` & `A11yPanel`)

### 3.1 Floating `A11yPanel` (`GlobalChrome`)

Accessible from every route via a persistent floating trigger (`44px × 44px` minimum):

| Control | Options / Behavior | Implementation Notes |
| :--- | :--- | :--- |
| **Theme Switcher** | `Frost` (Default) · `Carbon` (EquiQueue Light) · `Dusk` (EquiQueue Dark) | Updates root `data-theme` attribute/CSS variables across all routes, including `ScarLogo`, `SystemDiagram`, and workspace surfaces. |
| **Text Scale** | 4 steps: `100%` · `112%` · `125%` · `140%` | Scales root font-size/rem tokens without breaking layout or clipping buttons. |
| **Reduce Motion** | Toggle (`reduceMotion`) | Disables `DemoTour` auto-advance, pauses `MarqueeStrip`, and replaces `Reveal` / `SuccessBurst` motion with instant opacity/state transitions. |
| **High Contrast** | Toggle (`highContrast`) | Boosts foreground/background contrast ratios and border visibility across cards, inputs, and diagrams. |
| **Underline Links** | Toggle (`underlineLinks`) | Forces persistent text underlines on all inline and navigation links. |
| **Readable Spacing** | Toggle (`readableSpacing`) | Increases line-height and letter/word spacing in report body copy and cards. |

### 3.2 Interaction & Accessibility Baseline

- **Minimum Tap Targets**: All interactive controls (buttons, tabs, accordion headers, sidebar items, `A11yPanel` toggles, mobile bottom-bar tabs) must meet a minimum `44px × 44px` hit area.
- **Semantic State & Landmarks**:
  - Active navigation items in `SiteNav`, desktop sidebar, and mobile 6-tab bar use `aria-current="page"`.
  - Live run progress (`Starting... → Reading sources... → Done`), form validation errors, and checkout transitions announce via `aria-live="polite"`.
- **Keyboard Navigation**:
  - Full `Tab` / `Shift+Tab` focus order with visible focus rings.
  - Arrow-key navigation for `Sign in / Create account` tablist, `DemoTour` scene tabs, and mobile bottom bar; `Escape` closes modals and `A11yPanel`.
- **Micro-Interactions**:
  - `Reveal`: Subtle scroll-triggered entrance for landing sections (respects `reduceMotion`).
  - `SuccessBurst`: Celebratory confirmation feedback on `Newsletter` signup and 3-stage `/pricing` checkout completion.
  - `animate-shake`: Inline error feedback on `/login` form validation failures.
  - `tabular-nums`: Prevents horizontal layout jitter on the `/app` live run timer and credit counters.
