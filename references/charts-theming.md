# Chart.js Theming Guide

All charts use **Chart.js 4.x** inside `.chart-card` containers with `.chart-container-wrap` (`height: 265px`, or `290px` for `.history-chart-wrap`).

## 1. Apple System Series Palette

Use these exact colors so charts harmonize with CSS accents in both Light and Dark modes:

```js
const AppleChartColors = {
  green:  '#34c759',
  orange: '#ff9f0a',
  blue:   '#0071e3',
  teal:   '#5ac8fa',
  purple: '#af52de',
  pink:   '#ff2d55',
  red:    '#ff3b30',
};
```

## 2. Dynamic Theme Token Helper

Always read `document.documentElement.getAttribute('data-theme') !== 'dark'` before instantiating or updating charts, and re-render all active charts when the user toggles the theme:

```js
function getChartThemeTokens() {
  const isLight = document.documentElement.getAttribute('data-theme') !== 'dark';
  return {
    isLight,
    textPrimary:   isLight ? '#1d1d1f' : '#f5f5f7',
    textMuted:     isLight ? '#6e6e73' : '#86868b',
    gridLines:     isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)',
    donutBorder:   isLight ? '#ffffff' : '#161617',
    tooltipBg:     isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(29, 29, 31, 0.96)',
    tooltipTitle:  isLight ? '#1d1d1f' : '#f5f5f7',
    tooltipBody:   isLight ? '#424245' : '#a1a1a6',
    tooltipBorder: isLight ? 'rgba(0, 0, 0, 0.10)' : 'rgba(255, 255, 255, 0.14)',
    fontFamily:    "'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif"
  };
}
```

## 3. Chart Presets

### Doughnut Distribution
- `cutout: '72%'`
- `borderColor: t.donutBorder`, `borderWidth: 3`, `hoverOffset: 10`
- Legend on `'right'` with `usePointStyle: true`, `pointStyle: 'circle'`, `boxWidth: 10`, `padding: 14`.

### Daily Bar + Dashed Benchmark Line
- Bars: `borderRadius: 8`, `borderSkipped: false`, `barPercentage: 0.62`
- Threshold coloring: Emerald `rgba(16, 185, 129, 0.85)`, Amber `rgba(245, 158, 11, 0.85)`, Red `rgba(239, 68, 68, 0.85)`.
- Reference lines: `type: 'line'`, `borderDash: [5, 5]`, `pointRadius: 0`, `fill: false`, `order: 1`.
- Scales: `grid: { color: t.gridLines, drawBorder: false }`.

### Forecast Area Curve
- Baseline series: `#f59e0b`, `borderDash: [6, 4]`, `tension: 0.35`, `pointRadius: 4`.
- Optimized/target series: `#10b981`, `borderWidth: 3`, `tension: 0.35`, vertical canvas linear gradient (`rgba(16, 185, 129, 0.34)` fading to `0.0`).

### Tooltips (Shared Style)
```js
tooltip: {
  backgroundColor: t.tooltipBg,
  titleColor: t.tooltipTitle,
  bodyColor: t.tooltipBody,
  borderColor: t.tooltipBorder,
  borderWidth: 1,
  padding: 12,
  cornerRadius: 10
}
```

## 4. Tab Resize Handling

When switching `.tab-view` panels, call `.resize()` on any visible Chart.js instances so hidden-tab canvases compute their exact width immediately.
