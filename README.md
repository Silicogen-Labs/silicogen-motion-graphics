# Silicogen Motion Graphics

Programmatic video generation for SilicogenAI using [Remotion](https://remotion.dev).

---

## Quick Start

### Prerequisites
- **Node.js 18+**
- **Google Chrome** (for rendering)

### Install & Run

```bash
# Install dependencies
npm install

# Start Studio (browser preview)
npm start

# Open http://localhost:3002
```

---

## Available Compositions

| Composition | Duration | Description |
|-------------|----------|-------------|
| `OriginStory` | 30s | Silicogen origin story — hook, problem, demo, stats, close |
| `BrandIntro` | 30s | Full brand intro with logo, TUI, tagline, outro |
| `LogoReveal` | 5s | Pixel SILICOGEN logo animation |
| `TUIHome` | 9s | TUI home screen recreation |
| `Outro` | 8s | Logo + URL + CTA |

---

## Render Commands

### Preview Quality (fast)
```bash
npx remotion render src/index.ts OriginStory out/preview.mp4 \
  --crf=23 --image-format=jpeg --x264-preset=fast
```

### High Quality (recommended)
```bash
npx remotion render src/index.ts OriginStory out/origin-story.mp4 \
  --crf=1 --image-format=png --x264-preset=veryslow --color-space=bt709
```

### Max Quality (4K scale)
```bash
npx remotion render src/index.ts OriginStory out/master.mov \
  --codec=prores --prores-profile=4444-xq \
  --image-format=png --scale=2 --color-space=bt709
```

### Using npm scripts
```bash
npm run build        # Brand intro (default)
npm run build:origin # Origin story video
npm run render:logo  # Logo reveal only
```

---

## Project Structure

```
silicogen-videos/
├── src/
│   ├── components/          # Shared components
│   │   ├── TypewriterText.tsx
│   │   ├── CountUp.tsx
│   │   ├── SilicogenLogo.tsx
│   │   └── TerminalWindow.tsx
│   ├── scenes/              # Scene components
│   │   ├── HookScene.tsx
│   │   ├── ProblemScene.tsx
│   │   ├── TerminalDemoScene.tsx
│   │   ├── StatsScene.tsx
│   │   └── LogoCloseScene.tsx
│   ├── brand.ts             # Brand colors & tokens
│   ├── OriginStory.tsx      # Main composition
│   ├── Root.tsx             # Composition registry
│   └── index.ts             # Entry point
├── silicogen-story/         # Content-Agent workflow
│   ├── 01-scripts/          # Finalized scripts
│   ├── 02-specs/            # Animation blueprints
│   ├── 03-builds/           # Build tracking
│   └── 04-renders/          # Rendered output
├── out/                     # Rendered videos (gitignored)
├── package.json
└── README.md
```

---

## Origin Story Video

Follows the Content-Agent 4-stage workflow:

1. **Scripts** (`01-scripts/`) — Narrative in "honest take" format
2. **Specs** (`02-specs/`) — Frame-accurate blueprints with BEATS constants
3. **Builds** (`03-builds/`) — React/Remotion component implementation
4. **Renders** (`04-renders/`) — Final MP4 output

### Scene Breakdown

| Scene | Time | Frames | Content |
|-------|------|--------|---------|
| Hook | 0-5s | 0-150 | Typewriter: "Every AI coding tool ignores hardware engineers." |
| Problem | 5-12s | 150-360 | 4 bullet points on RTL engineering pain |
| Demo | 12-22s | 360-660 | TUI recreation with typing prompt |
| Stats | 22-28s | 660-840 | Countup: 654 gates, 24 bugs, 18 minutes |
| Close | 28-30s | 840-900 | Pixel logo + URL |

---

## Brand Colors

```typescript
"#6b7af5"  // Pixel SILICOGEN logo
"#5b77f5"  // Blue accent (buttons, tags)
"#22d9ee"  // Cyan accent (highlights)
"#00c96d"  // Terminal green (typewriter)
"#000000"  // OLED black background
```

## Fonts

- **Press Start 2P** — Pixel logo
- **JetBrains Mono** — All terminal/code text

Both loaded via Google Fonts inline `@import`.

---

## Troubleshooting

### Chrome crashes during render
```bash
# Close all Chrome windows and retry
# Or reduce concurrency:
npx remotion render ... --concurrency=1
```

### Permission errors on node_modules
```bash
sudo chown -R $(whoami) node_modules/.cache
```

### Missing system dependencies (Linux/WSL)
```bash
sudo apt-get install libnspr4 libnss3 libatk-bridge2.0-0 libcups2 libdrm2
```

---

## License

Internal use — SilicogenAI
