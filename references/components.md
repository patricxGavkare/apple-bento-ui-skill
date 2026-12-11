# Component Blueprints

Use these semantic HTML + CSS patterns from `resources/design-system.css` to recreate the exact Apple Bento interface.

## 1. Frosted Sticky Header & Segmented Navigation

```html
<header class="site-header">
  <div class="header-container">
    <div class="brand-wrapper">
      <div class="brand-logo-icon" aria-hidden="true"><!-- 19x19 SVG --></div>
      <div class="brand-text">
        <h1>BrandName</h1>
        <p class="brand-subtext">Concise product subtitle</p>
      </div>
    </div>

    <nav class="apple-nav-segmented" id="mainTabNav" aria-label="Main Section Navigation">
      <button class="nav-segment-btn active" data-tab="dashboard"><span>Dashboard</span></button>
      <button class="nav-segment-btn" data-tab="logger"><span>Quick Input</span></button>
      <button class="nav-segment-btn" data-tab="ai-simulator"><span>Forecast</span></button>
      <button class="nav-segment-btn" data-tab="history"><span>History</span></button>
      <button class="nav-segment-btn" data-tab="leaderboard"><span>Leaderboard</span></button>
    </nav>

    <div class="header-actions">
      <button class="theme-toggle-btn" id="btnThemeToggle" aria-label="Switch color theme">
        <!-- .icon-sun and .icon-moon SVGs -->
      </button>
      <button class="profile-avatar-btn" id="btnProfileMenu" aria-label="Open profile menu">
        <span class="avatar-circle">A</span>
        <span class="online-indicator"></span>
      </button>
      <!-- Optional .profile-dropdown-card -->
    </div>
  </div>
</header>
```

- At `<= 1120px`, `.apple-nav-segmented` moves to `order: 3; width: 100%; justify-content: center;` so mobile/tablet headers never clip.

## 2. Hero Banner (`.project-banner`)

Split left headline + gradient phrase + right 3-stat mini Bento row:

```html
<section class="project-banner">
  <div class="banner-content">
    <h2 class="banner-title">Headline verb. Second phrase. <span class="gradient-text">Highlighted outcome.</span></h2>
    <p class="banner-desc">Clear two-line description of what the platform measures and predicts.</p>
  </div>
  <div class="banner-stats">
    <div class="banner-stat-box">
      <div class="banner-stat-num">7</div>
      <div class="banner-stat-lbl">Categories</div>
    </div>
    <!-- 2 more .banner-stat-box items -->
  </div>
</section>
```

## 3. 4-Column KPI Bento Grid & Conic Activity Ring

```html
<section class="kpi-grid">
  <div class="kpi-card">
    <div class="kpi-card-header">
      <span class="kpi-title">Score Metric</span>
      <span class="kpi-icon-badge emerald"><!-- 14x14 SVG --></span>
    </div>
    <div class="score-meter-wrap">
      <div class="score-circle" style="--score-pct: 82;">
        <div class="score-circle-inner">82</div>
      </div>
      <div>
        <div class="kpi-value" style="font-size: 1.15rem; color: var(--accent-mint);">Strong</div>
        <div class="kpi-footer">Good Standing</div>
      </div>
    </div>
    <div class="kpi-footer">Summary context line</div>
  </div>

  <div class="kpi-card">
    <div class="kpi-card-header">
      <span class="kpi-title">Primary Metric</span>
      <span class="kpi-icon-badge blue"><!-- 14x14 SVG --></span>
    </div>
    <div>
      <div class="kpi-value-row">
        <span class="kpi-value">5.8</span>
        <span class="kpi-unit">unit</span>
      </div>
      <div class="kpi-footer">
        <span class="trend-badge positive">-18.2%</span>
        <span>vs baseline</span>
      </div>
    </div>
  </div>
</section>
```

Icon badge variants: default emerald, `.teal`, `.blue`, `.amber`. Trend badge variants: `.positive`, `.negative`.

## 4. Quick Action Strip & Buttons

- `.quick-action-strip`: full-width rounded-22px banner with `.quick-action-icon` (`38px` circle), bold title + muted subcopy, and `.btn-primary` pill CTA (`border-radius: 980px`).
- Secondary actions use `.btn-secondary` (`background: var(--bg-raised)`, `1px solid var(--border-hairline)`).
- Destructive table row actions use `.btn-delete-activity` (transparent pill that turns crimson on hover).

## 5. Multi-Step Interactive Wizard (`.ql-card`)

Pair a `.ql-card` (`1.15fr`) with a `.logger-right-col` (`0.85fr`) via `.logger-two-col`:
- **Progress Header**: `.ql-progress-bar` alternating `.ql-progress-step` (`30px` circles: default, `.active` blue, `.done` green) and `.ql-progress-line` (`2px` connectors).
- **Step Content**: `.ql-step.active` containing `.ql-step-label` (uppercase blue eyebrow), `.ql-question`, `.ql-hint`, and `.ql-mcq-grid` (3 columns, or `.two-col`).
- **Selectable Cards & Pills**: `.ql-mcq-btn` cards toggle `.selected` (tinted blue background `rgba(0, 113, 227, 0.08)` + `var(--accent)` border). Inline pill choices use `.ql-pill-row` + `.ql-pill-btn`.
- **Custom Inline Toggle**: `.ql-custom-toggle` text button reveals `.ql-custom-input-wrap`.
- **Receipt Summary**: `.carbon-receipt` uses `1px dashed var(--border-dashed)` dividers, `.receipt-item-row` key/value lines, `.receipt-total-row` with large green `.receipt-total-val`, and `.receipt-actions`.

## 6. Analytics, Audit Table & Leaderboard

- **Summary Strip**: `.history-summary-grid` (4-col `.history-stat-card`).
- **Search + Filter Bar**: `.history-toolbar` (pill `.history-search-input` + export button) paired with `.history-filter-pills` (`.history-filter-pill.active` turns solid `--accent`).
- **Audit Table**: `.history-table-wrap` > `table.history-table` with uppercase `0.76rem` headers, hairline row borders, `.cat-pill` with colored `.cat-dot`, and tabular numeric alignment.
- **Leaderboard**:
  - `.leaderboard-rank-hero`: soft emerald-tinted gradient card (`border-radius: 28px`) with `.leaderboard-trophy-badge` (`52px` rounded square) and pill badges.
  - `.leaderboard-list` > `.leaderboard-row` (`border-radius: 18px`); add `.is-user` to highlight the current user row in emerald and `.rank-top-1` for top rank emphasis.

## 7. Modals & Toasts

- **Modals**: `.viva-modal-overlay` or `.login-modal-overlay` (`backdrop-filter: blur(12px)`, `rgba(0,0,0,0.45)`) centering a `28px`-radius card with `.viva-modal-header` and scrollable body.
- **Toasts**: Fixed bottom-right `.toast-container` rendering `.toast` pills (`border-radius: 980px`, `--shadow-md`) with a `.status-dot`.
