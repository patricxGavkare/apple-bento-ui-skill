# Design Tokens Reference

All visual styling is driven by CSS custom properties scoped to `:root, [data-theme="light"]` and `[data-theme="dark"]`.

## 1. Color Palette

### Surfaces & Canvas

| Token | Light Mode (`[data-theme="light"]`) | Dark Mode (`[data-theme="dark"]`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-main` | `#fbfbfd` | `#000000` | Page canvas background |
| `--bg-surface` | `rgba(251, 251, 253, 0.80)` | `rgba(22, 22, 23, 0.80)` | Frosted sticky header background |
| `--bg-card` | `#ffffff` | `#161617` | Bento card, chart card, table card |
| `--bg-card-solid` | `#ffffff` | `#161617` | Popovers, modals, toasts, ring center |
| `--bg-card-alt` | `#f5f5f7` | `#1d1d1f` | Alternate card surface |
| `--bg-raised` | `#f5f5f7` | `#1d1d1f` | Nav pill track, secondary buttons, nested panels |
| `--bg-raised-hover` | `#ebebf0` | `#2c2c2e` | Hover state on raised pills/tiles |
| `--bg-input` | `#ffffff` | `#1d1d1f` | Text inputs, selects, numeric fields |
| `--action-strip-bg` | `#f5f5f7` | `#161617` | Quick action callout strip |
| `--nav-active-bg` | `#ffffff` | `#2c2c2e` | Active segmented control pill |
| `--hero-gradient` | `linear-gradient(180deg, #ffffff 0%, #f5f5f7 100%)` | `linear-gradient(180deg, #1d1d1f 0%, #121213 100%)` | Hero banner background |

### Hairline Borders & Shadows

| Token | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `--border-hairline` | `rgba(0, 0, 0, 0.08)` | `rgba(255, 255, 255, 0.10)` |
| `--border-hover` | `rgba(0, 0, 0, 0.16)` | `rgba(255, 255, 255, 0.22)` |
| `--border-focus` | `#0071e3` | `#2997ff` |
| `--border-dashed` | `rgba(0, 0, 0, 0.15)` | `rgba(255, 255, 255, 0.16)` |
| `--shadow-sm` | `0 2px 12px rgba(0, 0, 0, 0.04)` | `0 2px 12px rgba(0, 0, 0, 0.35)` |
| `--shadow-md` | `0 8px 28px rgba(0, 0, 0, 0.06)` | `0 10px 32px rgba(0, 0, 0, 0.50)` |
| `--shadow-lg` | `0 24px 64px rgba(0, 0, 0, 0.16)` | `0 24px 64px rgba(0, 0, 0, 0.80)` |

### Typography & System Accents

| Token | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| `--text-primary` | `#1d1d1f` | `#f5f5f7` |
| `--text-secondary` | `#424245` | `#a1a1a6` |
| `--text-muted` | `#6e6e73` | `#86868b` |
| `--text-inverse` | `#ffffff` | `#ffffff` |
| `--accent` | `#0071e3` | `#0071e3` |
| `--accent-hover` | `#0077ed` | `#2997ff` |
| `--accent-green` / `--accent-mint` | `#248a3d` | `#30d158` |
| `--accent-ring` | `#34c759` | `#30d158` |
| `--accent-teal` | `#007aff` | `#64d2ff` |
| `--accent-amber` | `#c96a00` | `#ff9f0a` |
| `--accent-blue` | `#0071e3` | `#2997ff` |
| `--accent-cyan` | `#008299` | `#5ac8fa` |
| `--accent-purple` | `#8944ab` | `#bf5af2` |
| `--accent-pink` | `#d30f45` | `#ff375f` |
| `--accent-danger` | `#d70015` | `#ff453a` |
| `--accent-gradient` | `linear-gradient(135deg, #1d1d1f 0%, #248a3d 55%, #0071e3 100%)` | `linear-gradient(135deg, #30d158 0%, #2997ff 100%)` |

## 2. Typography Stack & Scale

Include Google Fonts `Inter` (`400;500;600;700`) in `<head>` so non-Apple platforms match Apple SF Pro proportions:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

- `--font-display`: `"SF Pro Display", -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif`
- `--font-body`: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Inter", "Helvetica Neue", Arial, sans-serif`
- `--font-mono`: `"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

Key typographic rules:
- `body`: `15px`, `line-height: 1.47059`, `letter-spacing: -0.022em`, `-webkit-font-smoothing: antialiased`.
- `h1–h6`: `--font-display`, `font-weight: 600`, `letter-spacing: -0.028em`.
- `.banner-title`: `2.3rem` (`1.75rem` on mobile), `font-weight: 700`, `line-height: 1.1`, `letter-spacing: -0.036em`.
- `.kpi-value`: `2.25rem`, `font-weight: 700`, `letter-spacing: -0.035em`, `line-height: 1`.
- Apply `.tabular-num` (`font-variant-numeric: tabular-nums`) to all numbers that update or align vertically.

## 3. Radii & Motion

| Token | Value | Typical Use |
| :--- | :--- | :--- |
| `--radius-xs` | `8px` | Dropdown menu items |
| `--radius-sm` | `12px` | Inputs, scenario items, mini log rows |
| `--radius-md` | `18px` | Stat boxes, MCQ tiles, badge/challenge cards, receipt |
| `--radius-lg` | `22px` | KPI cards, chart cards, panel cards, quick action strip |
| `--radius-xl` | `28px` | Hero banner, modals, leaderboard rank hero |
| `--radius-full` | `980px` | Nav segmented track, pill buttons, filter pills, badges, toasts |

Motion curves:
- `--transition-fast`: `0.18s cubic-bezier(0.25, 0.1, 0.25, 1)`
- `--transition-normal`: `0.28s cubic-bezier(0.25, 0.1, 0.25, 1)`
- Animations: `tabFadeIn` (`0.24s` vertical `6px` fade-in on tab switch) and `popIn` (`0.18s–0.2s` scale `0.98 -> 1` on popovers/modals).
