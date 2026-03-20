# Silicogen Origin Story Video

**Duration:** 60 seconds (30s cut available)
**Format:** 1920x1080 @ 30fps
**Style:** Terminal OLED dark, green/cyan accents, pixel art aesthetic

---

## Story Flow

| Time | Scene | Description |
|------|-------|-------------|
| 0:00-0:05 | Hook | Typewriter text: "Every AI coding tool ignores hardware engineers." |
| 0:05-0:12 | Problem | 4 bullet points on RTL engineering pain |
| 0:12-0:22 | Demo | TUI interaction with terminal demo |
| 0:22-0:28 | Stats | Countup: 654 gates, 24 bugs, 18 minutes |
| 0:28-0:30 | Close | Pixel SILICOGEN logo + URL |

---

## Render Commands

### Full 60s Origin Story
```bash
npm run build
# or
npx remotion render src/index.ts OriginStory out/origin-story.mp4
```

### Individual Scenes (for editing)
```bash
# Hook scene only (5s)
npx remotion render src/index.ts HookScene out/hook.mp4

# Problem scene only (7s)
npx remotion render src/index.ts ProblemScene out/problem.mp4

# Terminal demo (10s)
npx remotion render src/index.ts TerminalDemoScene out/terminal-demo.mp4

# Stats scene (6s)
npx remotion render src/index.ts StatsScene out/stats.mp4

# Logo close (2s)
npx remotion render src/index.ts LogoCloseScene out/logo-close.mp4
```

---

## Components Used

| Component | File | Purpose |
|-----------|------|---------|
| `TypewriterText` | `src/components/TypewriterText.tsx` | String slicing with blinking cursor |
| `CountUp` | `src/components/CountUp.tsx` | Spring-based number animation |
| `HookScene` | `src/scenes/HookScene.tsx` | Opening hook |
| `ProblemScene` | `src/scenes/ProblemScene.tsx` | Problem bullets |
| `TerminalDemoScene` | `src/scenes/TerminalDemoScene.tsx` | TUI recreation |
| `StatsScene` | `src/scenes/StatsScene.tsx` | Metrics countup |
| `LogoCloseScene` | `src/scenes/LogoCloseScene.tsx` | Closing logo + URL |

---

## Brand Colors

```typescript
"#5b77f5"  // Blue-purple accent
"#22d9ee"  // Cyan secondary
"#6b7af5"  // Pixel logo
"#00c96d"  // Terminal green (hook text)
"#000000"  // OLED black background
```

---

## Fonts

- **Press Start 2P** - Pixel logo (Google Fonts)
- **JetBrains Mono** - All terminal text (Google Fonts)

---

## Audio Notes

For final edit:
- Keyboard clicks during typewriter scenes
- Subtle terminal ambience during demo
- Rising synth for stats countup
- Resolving chord for logo close

Music bed: Minimal synth / lo-fi at -18dB LUFS
