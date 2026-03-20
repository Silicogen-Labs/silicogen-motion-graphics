# Silicogen Origin Story — Animation Spec

## Overview
- **ID**: T-01
- **Slug**: origin-story
- **Pillar**: P5-honest-take
- **Format**: long-form
- **Duration**: 30s / 900 frames @ 30fps
- **Resolution**: 1920x1080 (16:9)
- **Source script**: ../01-scripts/short-form/P5-honest-take/origin-story-honest-take.md
- **Accent colors**: terminalGreen (#00c96d), pixelBlue (#6b7af5), cyan (#22d9ee), blue (#5b77f5)
- **Core metaphor**: The terminal is the engineer's natural habitat — AI should speak this language
- **Key visual**: Pixel SILICOGEN logo slamming onto the terminal screen with glow

---

## Color Flow
| Scene | Dominant Color | Mood |
|-------|---------------|------|
| Hook | terminalGreen | Punchy statement |
| Problem | errorRed → warningAmber | Frustration building |
| Demo | pixelBlue | Solution arrives |
| Stats | cyan → blue → green | Progress payoff |
| Close | pixelBlue | Brand anchor |

---

## Project-Specific Components

### TypewriterText
Terminal-style typewriter reveal with blinking block cursor.
- **Props**: `text: string`, `fontSize: number`, `color: string`, `charFrames: number`, `startFrame: number`, `cursorColor: string`, `cursorBlink: number`
- **Chrome**: None — pure text + cursor
- **Animation**: Each character reveals at `charFrames` intervals. Cursor opacity toggles via `Math.floor(frame / cursorBlink) % 2`
- **Entrance**: Opacity 0→1 over 10 frames before typing starts

### TerminalPanel
Terminal-style container with top bar and content area.
- **Props**: `title: string`, `children: ReactNode`, `startFrame: number`
- **Chrome**: 900w, `#0a0f1a` bg, `#2d3562` border, 12px radius. Top row: three 10px circles (red `#ef4444`, amber `#f59e0b`, green `#10b981`) with 8px gap
- **Entrance**: Scale 0.95→1.0 + opacity 0→1 (spring: snappy)

### PixelLogo
Press Start 2P pixel-art style logo with multi-layer shadow.
- **Props**: `size: number`, `color: string`, `startFrame: number`, `entrance: 'drop' | 'fade'`
- **Chrome**: textShadow with 3 layers — 4px offset `#1a1a6a`, 8px offset rgba, glow `0 0 40px rgba(91,119,245,0.3)`
- **Entrance (drop)**: Y: -200 → 0 with spring { damping: 14, stiffness: 120 }

---

## Scene 1: Hook (0-5s, frames 0-150)

**Narration:** > "Every AI coding tool ignores hardware engineers."

**Visuals:**
- **Frames 0-0**: Pure black background `#000000`. Scanlines overlay: repeating gradient, 1px line every 4px, `rgba(255,255,255,0.012)`
- **Frames 0-10**: Background fade in from opacity 0→1
- **Frames 10-130**: TypewriterText types "Every AI coding tool ignores hardware engineers." at 3 frames/char. Font: JetBrains Mono 48px, color `#00c96d` (terminal green). Cursor blinks every 16 frames, color `#00c96d`
- **Frames 130-150**: Hold on complete text, cursor continues blinking

**BEATS:**
```typescript
const BEATS = {
  SCENE_START: 0,
  BG_FADE_IN: 0,
  TYPEWRITER_START: 10,
  TYPEWRITER_END: 130,  // 49 chars × 3 frames ≈ 147 frames from start
  SCENE_HOLD: 130,
  SCENE_END: 150,
};
```

**Components:** TypewriterText
**Background:** dark (`#000000`)

---

## Scene 2: Problem (5-12s, frames 150-360)

**Narration:** > "RTL engineering hasn't changed in 20 years..."

**Visuals:**
- **Frames 150-160**: Background crossfade from `#000000` to `#0a0f0a` (dark green-tinted). Title fades in: "RTL engineering hasn't changed in 20 years" — JetBrains Mono 42px, `#e2e8f0`, opacity 0→1
- **Frames 180-210**: Bullet 1 slides in from left: "Write 500 lines of SystemVerilog" — translateX -30→0, opacity 0→1. Bullet color `#3b82f6` (blue), text `#e2e8f0` 28px
- **Frames 210-240**: Bullet 2 slides in: "Write 1000 lines of testbench" — same animation, staggered 30 frames
- **Frames 240-270**: Bullet 3 slides in: "Simulate for 4 hours" — amber bullet `#f59e0b`
- **Frames 270-300**: Bullet 4 slides in: "Find one bug. Repeat." — red bullet `#ef4444`
- **Frames 300-330**: All 4 bullets pulse subtly — scale 1.0→1.02→1.0 over 30 frames (sine wave)
- **Frames 330-360**: Bullets dim to opacity 0.3, prepare for cut

**BEATS:**
```typescript
const BEATS = {
  SCENE_START: 150,
  TITLE_FADE_IN: 150,
  BULLET_1_IN: 180,
  BULLET_2_IN: 210,
  BULLET_3_IN: 240,
  BULLET_4_IN: 270,
  BULLETS_PULSE_START: 300,
  BULLETS_PULSE_PEAK: 315,
  BULLETS_DIM: 330,
  SCENE_END: 360,
};
```

**Components:** AnimatedText (title), BulletedList (custom — staggered slide)
**Background:** dark (`#0a0f0a`)

---

## Scene 3: Terminal Demo (12-22s, frames 360-660)

**Narration:** > "Silicogen is a TUI agent that speaks hardware, not JavaScript."

**Visuals:**
- **Frames 360-370**: Cut to black `#000000`. Radial gradient glow appears: `rgba(91,119,245,0.08)` at center, 700px × 400px ellipse
- **Frames 370-450**: PixelLogo "SILICOGEN" drops in from Y: -200 → 0. Size 88px, color `#6b7af5`, textShadow 3-layer. Spring: { damping: 14, stiffness: 120 }
- **Frames 450-470**: "recent" label fades in below logo: JetBrains Mono 18px, `#22d9ee` (cyan), aligned left at x: 280
- **Frames 480-510**: Session 1 slides in: "Empty message - no context provided" + timestamp "10:25 AM" — translateY -20→0, opacity 0→1. Card bg `rgba(255,255,255,0.03)`, border `rgba(255,255,255,0.06)`, 12px radius
- **Frames 510-540**: Session 2 slides in: "New session - 2026-03-15T09:48:21.053Z" + "10:20 AM"
- **Frames 540-570**: Session 3 slides in: "New session - 2026-03-15T09:48:20.979Z" + "9:48 AM"
- **Frames 570-600**: Input box scales in: 760w × 80h, bg `#0a0f1a`, border `#2d3562`, 4px radius. Scale 0.8→1.0 (spring: smooth, damping: 200)
- **Frames 600-720**: Prompt types character-by-character: "design an I2C master controller with UVM testbench" — JetBrains Mono 18px, `#8090cc`. Cursor `#5b77f5`, blinks every 16 frames
- **Frames 720-750**: Tags pop in staggered: [Build] [Qwen3.5 Plus] [Hardware Design] — scale 0→1 (spring: bouncy). Tag backgrounds: rgba with respective colors
- **Frames 750-780**: Status bar slides up from bottom: [tab] switch agent, [ctrl+p] commands, [alt+i] improve. Keys `#5b77f5`, labels `#3a4060`, 14px

**BEATS:**
```typescript
const BEATS = {
  SCENE_START: 360,
  BG_CUT: 360,
  RADIAL_GLOW_IN: 370,
  LOGO_DROP_START: 370,
  LOGO_DROP_LAND: 450,
  RECENT_LABEL_IN: 450,
  SESSION_1_IN: 480,
  SESSION_2_IN: 510,
  SESSION_3_IN: 540,
  INPUT_BOX_SCALE: 570,
  PROMPT_TYPE_START: 600,
  PROMPT_TYPE_END: 720,
  TAGS_POP_IN: 720,
  STATUS_BAR_SLIDE: 750,
  SCENE_END: 780,
};
```

**Components:** PixelLogo, TerminalPanel (for sessions), TypewriterText (for prompt), TagBadge (custom), StatusBar
**Background:** dark (`#000000`) + radial glow

---

## Scene 4: Stats (22-28s, frames 780-960)

**Narration:** > "What used to take 4 hours now takes 18 minutes."

**Visuals:**
- **Frames 780-790**: Background: `#000000` with animated radial glow — `rgba(91,119,245, opacity)` where opacity pulses 0.10→0.18 over 60 frames via sine wave
- **Frames 790-850**: Stat 1 countup: 0→654, suffix " gates on sky130", label "SYNTHESIZED". Color `#22d9ee` (cyan), 72px bold. Duration 60 frames, spring easing
- **Frames 820-880**: Stat 2 countup: 0→24, suffix " bugs caught", label "PRE-SIMULATION". Color `#5b77f5` (blue), staggered 30 frames
- **Frames 850-910**: Stat 3 countup: 0→18, suffix " minutes", label "TO VERIFIED RTL". Color `#10b981` (green), staggered 30 frames
- **Frames 910-960**: All 3 stats hold, glow continues pulsing

**BEATS:**
```typescript
const BEATS = {
  SCENE_START: 780,
  GLOW_PULSE_START: 780,
  STAT_1_COUNTUP: 790,
  STAT_1_LAND: 850,
  STAT_2_COUNTUP: 820,
  STAT_2_LAND: 880,
  STAT_3_COUNTUP: 850,
  STAT_3_LAND: 910,
  STATS_HOLD: 910,
  SCENE_END: 960,
};
```

**Components:** CountUp (withLabel), StatGrid
**Background:** dark (`#000000`) + animated radial glow

---

## Scene 5: Close (28-30s, frames 960-1020)

**Narration:** > "Hardware engineers don't need another chatbot. We need tools that understand timing constraints."

**Visuals:**
- **Frames 960-970**: Cut to black `#000000`. PixelLogo fades in center: "SILICOGEN" 68px, `#6b7af5`, glow `0 0 50px rgba(91,119,245,0.4)`
- **Frames 990-1080**: URL types in: "silicogenai.netlify.app" — JetBrains Mono 26px, `#5b77f5`, 3 frames/char. Cursor blinks
- **Frames 1080-1020**: Hold on logo + URL, then fade to black over final 30 frames

**BEATS:**
```typescript
const BEATS = {
  SCENE_START: 960,
  LOGO_FADE_IN: 960,
  URL_TYPE_START: 990,
  URL_TYPE_END: 1080,  // 27 chars × 3 frames
  HOLD: 1080,
  FADE_OUT_START: 1090,
  SCENE_END: 1020,  // Note: For 30s cut, adjust to 900
};
```

**Components:** PixelLogo, TypewriterText
**Background:** dark (`#000000`)

---

## Build Notes

1. **Frame budget adjustment**: The spec totals ~1020 frames (34s). For 30s cut (900 frames), compress Scene 3 (Terminal Demo) from 300 frames to 240 frames by reducing hold times.

2. **TUI accuracy**: Reference screenshot at `/silicogen-videos/slicogen-starting-page.PNG` for exact layout of sessions list, input box positioning, and status bar.

3. **Color matching**: All hex values pulled from actual Silicogen TUI:
   - Logo: `#6b7af5` (from favicon.svg pixel art)
   - Cyan accent: `#22d9ee` (from TUI highlights)
   - Blue accent: `#5b77f5` (from buttons/tags)

4. **Reusable components**: TypewriterText, CountUp, and PixelLogo should be built as shared components in `src/components/` for use across future Silicogen videos.
