# Apple Bento UI Skill

<p align="left">
  <a href="https://patricxgavkare.github.io/apple-bento-ui-skill/"><img src="https://img.shields.io/badge/Live_Demo-Open_Preview-0071e3?style=flat-square&logo=googlechrome&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Agent_Skill-Compatible-0071e3?style=flat-square" alt="Agent Skill" />
  <img src="https://img.shields.io/badge/Themes-Light_%26_Pro_Dark-1d1d1f?style=flat-square" alt="Light & Pro Dark" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg?style=flat-square" alt="MIT License" /></a>
</p>

A downloadable agent skill that captures an **Apple.com-inspired Bento frontend design system** — complete with Light & Pro Dark themes, SF Pro / Inter typography, frosted glass sticky navigation, segmented pill controls, Bento KPI cards, fitness-style conic rings, multi-step interactive wizards, audit tables, leaderboards, and theme-reactive Chart.js visualizations.

When installed in Antigravity, Claude Code, Cursor, or any Agent Skills-compatible environment, your AI assistant can generate new websites and dashboards with this exact look, typography, spacing, and component behavior.

> **[Launch Live Interactive Demo](https://patricxgavkare.github.io/apple-bento-ui-skill/)** *(Try the Light & Pro Dark theme toggle and Chart.js visualizations directly in your browser.)*

## Preview: Light & Pro Dark Themes

| Light Mode (`#fbfbfd`) | Pro Dark Mode (`#000000`) |
| :---: | :---: |
| ![Apple Bento UI Light Mode](docs/preview-light.png) | ![Apple Bento UI Pro Dark Mode](docs/preview-dark.png) |

## Used In Production

- **[AquaSync](https://github.com/patricxGavkare/AquaSync)** — Smart-city predictive municipal irrigation dashboard
- **[EcoTrack-AI](https://github.com/patricxGavkare/EcoTrack-AI)** — Personal carbon footprint & green impact tracker

## What's Inside

```text
apple-bento-ui-skill/
├── SKILL.md                        # Core skill instructions & workflow
├── README.md                       # Installation & usage guide
├── LICENSE                         # MIT License
├── references/
│   ├── design-tokens.md            # Full Light & Dark color palette, fonts, radii, shadows
│   ├── components.md               # HTML + CSS blueprints for every UI pattern
│   └── charts-theming.md           # Chart.js 4.x theme-reactive setup & chart presets
└── resources/
    ├── design-system.css           # Complete, production-ready stylesheet
    ├── starter-template.html       # Working multi-tab starter page
    └── theme-and-nav.js            # Theme toggle, segmented tabs, dropdown, modal & toast JS
```

## Installation (Just Like Any Downloadable Skill)

### Option 1: Download ZIP from GitHub
1. Click **Code -> Download ZIP** on GitHub and extract the folder.
2. Copy the extracted folder into your project's skills directory (or global skills folder):
   - **Project-level (Antigravity)**: `<your-project>/.agents/skills/apple-bento-ui/`
   - **Global (Antigravity)**: `~/.gemini/config/skills/apple-bento-ui/`
   - **Claude Code / Other Agents**: `.claude/skills/apple-bento-ui/`

### Option 2: Clone Directly with Git
```bash
git clone https://github.com/patricxGavkare/apple-bento-ui-skill.git .agents/skills/apple-bento-ui
```

## How to Use

Once installed, ask your AI agent something like:
> *"Use the `apple-bento-ui` skill to build the frontend for my fitness / finance / analytics web app."*

Or open [`resources/starter-template.html`](./resources/starter-template.html) directly in a browser to preview the live design system immediately.

## Design System Highlights

- **Themes**: Light-first (`#fbfbfd` canvas, `#ffffff` cards, `#f5f5f7` surfaces) + Pro Dark (`#000000` canvas, `#161617` cards, `#1d1d1f` surfaces), pre-initialized synchronously in `<head>` to prevent flash of unstyled theme.
- **Typography**: `"SF Pro Display"` / `"SF Pro Text"` with Google Fonts `Inter` (`400–700`) fallback, `"SF Mono"` for telemetry/code, tight Apple letter-spacing, and `tabular-nums` on numeric readouts.
- **Navigation**: Sticky frosted glass header (`backdrop-filter: saturate(180%) blur(20px)`) with a centered `.apple-nav-segmented` pill control and floating profile popover.
- **Components**: Hero banner with gradient headline & floating stat tiles, 4-column Bento KPI grid with conic-gradient progress ring, quick action strip, 4-step MCQ wizard with dashed receipt card, filterable audit table, gamification badges/challenges, community leaderboard, and Chart.js 4.x presets.

## License

MIT — see [LICENSE](LICENSE) for details. Built by [Pratik Gavkare](https://github.com/patricxGavkare).
