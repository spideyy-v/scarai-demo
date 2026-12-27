<div align="center">

# SCAR AI

**Research with a paper trail.**

*Find the answer. Follow the evidence.*

[![Version](https://img.shields.io/badge/Version-2.7-111115?style=for-the-badge)](https://scar-ai-zeta.vercel.app)
[![Status](https://img.shields.io/badge/Status-Redesign%20Spec-D4A853?style=for-the-badge)](#current-snapshot--identified-redesign-goals)
[![Next.js](https://img.shields.io/badge/Next.js-App%20Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](#target-tech-stack--brand-asset-structure)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#target-tech-stack--brand-asset-structure)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#target-tech-stack--brand-asset-structure)

[Overview](#what-is-scar-ai) · [Redesign Docs](#documentation-index) · [Themes](#current-snapshot--identified-redesign-goals) · [Architecture](#target-tech-stack--brand-asset-structure)

</div>

---

## What is SCAR AI?

**SCAR AI** (`scar-ai-zeta.vercel.app`, Version `2.7`) is an evidence-first AI research workspace. Instead of returning opaque, unverified summaries, SCAR reads across primary and secondary sources, extracts discrete **key claims**, maps each claim directly to its **originating citation**, and lets researchers save findings to **Notes**, explore connections in a **Knowledge Graph / Workspace**, and export a **paper-trail PDF**.

| Capability | Traditional AI Search | SCAR AI |
| :--- | :--- | :--- |
| **Citations** | Generic footnotes or unlinked summaries | Claim-level attribution linking every finding directly to its source URL |
| **Depth Tiers** | Single-pass answer generation | Selectable **`Basic` / `Standard` / `Deep`** investigation tiers powered by per-run credits |
| **Knowledge Graph** | Linear chat history | Persistent `Workspace`, `Memory`, `Notes`, and `Past investigations` with source connections |
| **Paper-Trail PDF Export** | Plain text copy-paste or raw browser print | Structured report export with summary, key claims, and full citation trail |

---

## Research & Redesign Flow

The core SCAR AI investigation pipeline moves from an open-ended question to an auditable, exportable research artifact:

```mermaid
flowchart LR
    A["Question & Depth<br/>(Basic / Standard / Deep)"] --> B["Source Reading<br/>(Cross-Source Retrieval)"]
    B --> C["Claim Extraction<br/>(Verifiable Findings)"]
    C --> D["Synthesis & Knowledge Graph<br/>(Summary + Workspace + Memory)"]
    D --> E["PDF / Notes<br/>(Paper-Trail Export & Saved Claims)"]
```

---

## Current Snapshot & Identified Redesign Goals

### Current State (`current/`)

The `current/` directory captures the live `scar-ai-zeta.vercel.app` (v2.7) interface across three built-in themes and a 17-page exported report:

| Directory / Artifact | Contents | Observed Coverage |
| :--- | :--- | :--- |
| [`current/carbon/`](./current/carbon) | 11 PNG screenshots + 1 PDF (`17` pages) | Landing, Pricing, Login, App (`New research`, `Workspace`, `Memory`, `Notes`, `Settings`, `Account`, `About`), and exported Deep Research PDF |
| [`current/dusk/`](./current/dusk) | 7 PNG screenshots | Warm dark-amber theme across Landing, Pricing, Login, and App views |
| [`current/frost/`](./current/frost) | 7 PNG screenshots | Cool light-slate theme across Landing, Pricing, Login, and App views |

### Target Redesign Goals

Based on the audit of `current/` and adaptation of the **ATLAS** design system architecture:

1. **Design System Unification**: Consolidate `Frost` (Studio Ice-Light, default), `Carbon` (EquiQueue Warm Studio Light & Ink-Lime), and `Dusk` (EquiQueue Dark Ink-Lime) into a strict dual-layer token architecture with consistent contrast, surface elevation, and focus states.
2. **Brand Assets & Visual Identity**: Replace the generic indigo rounded-square header mark and static leaf placeholder with the **Open-Aperture Slash Lens** mark (no squircle), theme-specific SVG variants (`logo-frost.svg`, `logo-carbon.svg`, `logo-dusk.svg`), social/OG cards, and editorial evidence-graph illustrations.
3. **Pricing Grid & Tier Math Fix**: Resolve the 5-card grid orphan in `Credit Packs & Checkout` (where `RESEARCH PACK 80` wraps alone onto a second row) and normalize discount percentages (currently `RESEARCH PACK` at ₹11 shows `Save 38.9%` / `Best value` while `RESEARCH PACK 25`, `45`, and `80` show `16.7%`, `25%`, and `33.3%`).
4. **Report Typography & Print PDF Fix**: Replace dark-mode UI print captures (currently 17 pages including the app sidebar and uncollapsed citation lists in `screencapture-scar-ai-zeta-vercel-app-app-2026-12-26-20_57_04.pdf`) with a dedicated light-paper `@media print` report layout featuring clean editorial typography and structured citation tables.
5. **Interactive Landing Workbench**: Upgrade the landing page's static sample report card (*"Why do leaves change color in autumn?"*) into an interactive evidence preview demonstrating depth tiers, claim-to-source highlighting, and paper-trail export.

---

## Documentation Index

| Document | Scope |
| :--- | :--- |
| [**DESIGN.md**](./DESIGN.md) | Master design specification, layout architecture, typography scale, motion principles, and component contracts |
| [**COLOR.md**](./COLOR.md) | Tokenized color architecture across `Carbon`, `Dusk`, and `Frost` themes, semantic roles, and WCAG contrast targets |
| [**UI_UX.md**](./UI_UX.md) | UX audit of `current/`, user flows, pricing & PDF remediation specs, and accessibility/interaction guidelines |

---

## Target Tech Stack & Brand Asset Structure

### Target Tech Stack

- **Framework**: Next.js (App Router) + React + TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first `@theme` tokens & theme-scoped CSS variables)
- **Motion**: Motion (`motion/react`) for purposeful, reduced-motion-safe transitions
- **Icons**: Lucide React (`lucide-react`)

### Planned Brand & Public Asset Structure

> [!NOTE]
> The directory structure below represents the **Target Redesign Spec** to be created during implementation; these asset files do not yet exist in the repository.

```text
├── public/
│   ├── favicon.ico
│   ├── icon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   └── site.webmanifest
└── assets/
    └── brand/
        ├── scar-mark.svg
        ├── scar-wordmark-dark.svg
        ├── scar-wordmark-light.svg
        └── scar-evidence-diagram.svg
```
