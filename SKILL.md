---
name: apple-bento-ui
description: >-
  Design system and frontend architecture skill for building Apple.com-inspired
  Bento web applications with light-first (#fbfbfd) and Pro Dark (#000000) themes,
  SF Pro / Inter typography, frosted glass sticky headers, segmented pill navigation,
  activity rings, interactive step wizards, and theme-aware Chart.js visualizations.
  Use when creating or restyling a web dashboard, telemetry portal, SaaS app, or
  interactive multi-tab frontend to match this exact visual language.
---

# Apple Bento UI — Frontend Design Skill

Build clean, high-craft web interfaces modeled on an Apple.com-inspired Bento design system: crisp light surfaces (`#fbfbfd`) with seamless Pro Dark mode (`#000000`), SF Pro / Inter typography with tight display tracking and tabular numbers, frosted translucent navigation, pill-shaped CTAs, Bento KPI cards, and theme-reactive Chart.js charts.

## Skill Contents

- [Design Tokens Reference](./references/design-tokens.md) — Exact Light & Dark CSS variables, font stack, radii, shadows, and easing curves.
- [Component Blueprints](./references/components.md) — HTML + CSS class patterns for the frosted header, segmented nav, hero banner, KPI rings, quick action strip, multi-step wizard, receipt summary, audit table, leaderboard, modals, and toasts.
- [Chart.js Theming Guide](./references/charts-theming.md) — Theme-aware token switching and styling for Donut, Bar+Target, Gradient Line, Stacked Bar, and Horizontal Rank charts.
- [Complete Stylesheet](./resources/design-system.css) — Production-ready CSS with all tokens, components, animations, and responsive breakpoints.
- [Starter Template](./resources/starter-template.html) & [Starter JS](./resources/theme-and-nav.js) — Working multi-tab HTML/JS skeleton with instant `<head>` theme initialization, segmented tabs, profile popover, modal, and toast notifications.

## Core Design Principles

1. **Light-First with Instant Theme Hydration**:
   - Default to `[data-theme="light"]` (`#fbfbfd` canvas, `#ffffff` cards, `#f5f5f7` raised surfaces, `#1d1d1f` ink).
   - Always include the synchronous `<head>` pre-initializer script before CSS loads so `[data-theme="dark"]` (`#000000` canvas, `#161617` cards, `#1d1d1f` raised surfaces, `#f5f5f7` ink) never flashes on reload.
2. **Apple Typography & Tabular Numerals**:
   - Load `Inter` (`400;500;600;700`) from Google Fonts as the cross-platform fallback behind `"SF Pro Display"` (headings) and `"SF Pro Text"` (body), plus `"SF Mono"` / `ui-monospace` for formulas and code snippets.
   - Apply tight negative tracking (`-0.022em` body, `-0.028em` headings, `-0.036em` hero title) and `-webkit-font-smoothing: antialiased`.
   - Enforce `font-variant-numeric: tabular-nums` on every KPI value, stat counter, slider tag, receipt amount, and table numeric cell.
3. **Frosted Glass Header & Segmented Pill Dock**:
   - Sticky top bar using `backdrop-filter: saturate(180%) blur(20px)` over `rgba(..., 0.80)` surface and `1px solid var(--border-hairline)`.
   - Centered `.apple-nav-segmented` pill track (`border-radius: 980px`) with elevated `.nav-segment-btn.active` pill.
   - Right-aligned circular `34px` utility buttons (theme toggle, status pill, profile avatar with online dot and floating `.profile-dropdown-card`).
4. **Bento Geometry & Elevation**:
   - Consistent border-radius hierarchy: `28px` hero banners/modals, `22px` primary Bento cards, `18px` sub-cards, `12px` form items/tiles, `980px` pills/buttons/badges.
   - Subtle `1px solid var(--border-hairline)` borders paired with soft shadows (`--shadow-sm`, `--shadow-md`) and gentle `translateY(-2px)` hover lift.
5. **Restrained System Accents**:
   - Primary action color: Apple Blue (`#0071e3` light / `#2997ff` dark hover).
   - Positive / eco / completion state: Apple Green (`#248a3d` light, `#34c759` ring / `#30d158` dark).
   - Semantic chart & badge palette: Orange (`#ff9f0a`), Teal (`#5ac8fa`), Purple (`#af52de`), Pink (`#ff2d55`), Red (`#ff3b30`).

## Implementation Workflow

1. **Scaffold Base Files**:
   - Copy [design-system.css](./resources/design-system.css) into the target project's CSS folder.
   - Use [starter-template.html](./resources/starter-template.html) and [theme-and-nav.js](./resources/theme-and-nav.js) as the structural starting point.
2. **Customize Brand & Navigation**:
   - Update `.brand-logo-icon` (clean `19px` SVG stroke icon inside a `34px` rounded-10px monochrome badge), `.brand-text h1`, and `.brand-subtext`.
   - Map `.apple-nav-segmented` `.nav-segment-btn[data-tab="..."]` buttons 1:1 with `.tab-view` panels.
3. **Assemble Page Sections**:
   - Pick the required layouts from [components.md](./references/components.md):
     - **Overview Tab**: `.project-banner` + 4-column `.kpi-grid` (including `.score-circle` conic ring) + `.quick-action-strip` + 2-column `.dashboard-charts-grid`.
     - **Input / Wizard Tab**: `.logger-two-col` pairing `.ql-card` (4-step progress bar + `.ql-mcq-grid` + pill selectors + dashed `.carbon-receipt`) with right-column summary cards.
     - **Analytics / History Tab**: `.history-summary-grid` + 2-column `.dashboard-charts-grid` + `.gamification-grid` + `.history-table` with search input and `.history-filter-pills`.
     - **Community / Ranking Tab**: `.leaderboard-rank-hero` + `.leaderboard-list` rows with `.is-user` emerald highlight.
4. **Wire Theme-Reactive Charts**:
   - Implement Chart.js `4.4.1` instances following [charts-theming.md](./references/charts-theming.md), calling `refreshTheme()` whenever `[data-theme]` toggles so gridlines, borders, and tooltips update immediately.
5. **Verify Visual & Responsive Quality**:
   - Test both `light` and `dark` themes for legible contrast and crisp `1px` hairlines.
   - Check responsive behavior at `1120px` (segmented nav wraps cleanly below header), `1024px` (grids collapse to 2-col or 1-col), and `640px` (single-column KPIs, full-width search, compact banner stats).
