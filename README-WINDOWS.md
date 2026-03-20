# SilicogenAI Video Builder - Windows

Quick start: **Double-click `build-video.bat`**

## What this does

Renders a 30-second brand intro video for SilicogenAI using Remotion:
- **Scene 1 (0-5s):** Boot sequence + SILICOGEN pixel logo
- **Scene 2 (5-14s):** TUI home screen animation (faithful recreation)
- **Scene 3 (14-22s):** Tagline "Design silicon faster with AI" + features
- **Scene 4 (22-30s):** Outro with URL + CTA

## Requirements

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Chrome/Edge** - For rendering (installed on most Windows machines)

## Manual build (if batch file doesn't work)

```powershell
# Open PowerShell in this folder
npm install
npm run build
```

## Output

Video saved to: `out\brand-intro.mp4`

## Other renders

```powershell
# Logo reveal only (5s)
npx remotion render src/index.ts LogoReveal out\logo-reveal.mp4

# TUI home scene (9s)
npx remotion render src/index.ts TUIHome out\tui-home.mp4

# Outro only (8s)
npx remotion render src/index.ts Outro out\outro.mp4
```

## Troubleshooting

**"Chrome not found"** - Install Google Chrome or Edge
**"npm not recognized"** - Install Node.js from nodejs.org
**"Render failed"** - Close Chrome and try again

---

**Studio mode** (preview in browser):
```powershell
npm start
```
Then open http://localhost:3002
