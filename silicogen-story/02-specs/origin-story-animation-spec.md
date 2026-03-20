# Silicogen Origin Story — Animation Spec

**Format:** 1920x1080 @ 30fps (900 frames = 30s cut, 1800 frames = 60s full)
**Style:** Terminal OLED dark, green/cyan accents, pixel art logo

---

## Beat Map

| Beat | Time | Frames | Content |
|------|------|--------|---------|
| 1 | 0:00–0:05 | 0–150 | Black screen + typewriter hook |
| 2 | 0:05–0:12 | 150–360 | Problem statement (3 bullets) |
| 3 | 0:12–0:22 | 360–660 | Terminal demo (CLI session) |
| 4 | 0:22–0:28 | 660–840 | Stats countup (3 metrics) |
| 5 | 0:28–0:30 | 840–900 | Logo + URL close |

---

## Scene 1: Hook (0:00–0:05)

```tsx
// Full black background
background: "#000000"

// Typewriter text, JetBrains Mono, 48px
text: "Every AI coding tool ignores hardware engineers."
color: "#00c96d"  // terminal green
cursor: true
cursorColor: "#00c96d"
cursorBlink: 16 frames
charFrames: 3  // 3 frames per character
startFrame: 0

// After text lands, 1 second pause
pauseFrames: 30
```

**Audio:** Single keyclicks per character, low hum underneath

---

## Scene 2: Problem (0:05–0:12)

```tsx
background: "#0a0f0a"  // very dark green-tinted black

// Title fades in at frame 150
title: {
  text: "RTL engineering hasn't changed in 20 years"
  font: "JetBrains Mono"
  size: 42
  color: "#e2e8f0"
  entrance: "fade"
  startFrame: 150
}

// 4 bullet points, staggered slide-in
bullets: [
  {
    text: "Write 500 lines of SystemVerilog"
    startFrame: 210  // 7s
    slideFrom: "left"
    bulletColor: "#3b82f6"  // blue
  },
  {
    text: "Write 1000 lines of testbench"
    startFrame: 240  // 8s
    slideFrom: "left"
    bulletColor: "#3b82f6"
  },
  {
    text: "Simulate for 4 hours"
    startFrame: 270  // 9s
    slideFrom: "left"
    bulletColor: "#f59e0b"  // amber
  },
  {
    text: "Find one bug. Repeat."
    startFrame: 300  // 10s
    slideFrom: "left"
    bulletColor: "#ef4444"  // red
  }
]
```

**Transition:** Cut to black at frame 360

---

## Scene 3: Terminal Demo (0:12–0:22)

```tsx
// Exact TUI recreation from screenshot
background: "#000000"

// Pixel SILICOGEN logo drops in
logo: {
  text: "SILICOGEN"
  font: "Press Start 2P"
  size: 88
  color: "#6b7af5"
  shadowColor: "#1a1a6a"
  shadowOffset: { x: 4, y: 4 }
  glow: "0 0 40px rgba(91,119,245,0.3)"
  entrance: "spring"
  springConfig: { damping: 14, stiffness: 120 }
  startFrame: 360
  startY: -200
  endY: 0
}

// "recent" label
recentLabel: {
  text: "recent"
  font: "JetBrains Mono"
  size: 18
  color: "#22d9ee"  // cyan
  startFrame: 420  // 14s
}

// Session list (3 items, staggered)
sessions: [
  {
    label: "Empty message - no context provided"
    time: "10:25 AM"
    startFrame: 450
  },
  {
    label: "New session - 2026-03-15T09:48:21.053Z"
    time: "10:20 AM"
    startFrame: 480
  },
  {
    label: "New session - 2026-03-15T09:48:20.979Z"
    time: "9:48 AM"
    startFrame: 510
  }
]

// Input box scales in
inputBox: {
  x: "center"
  y: 440
  width: 760
  background: "#0a0f1a"
  border: "1px solid #2d3562"
  borderRadius: 4
  scaleIn: {
    startFrame: 540  // 18s
    springConfig: { damping: 200 }
  }
}

// Prompt types in
prompt: {
  text: "design an I2C master controller with UVM testbench"
  font: "JetBrains Mono"
  size: 18
  color: "#8090cc"
  cursor: true
  cursorColor: "#5b77f5"
  charFrames: 3
  startFrame: 600  // 20s
}

// Tags appear
tags: [
  { label: "Build", bg: "rgba(255,255,255,0.06)", color: "#e2e8f0" },
  { label: "Qwen3.5 Plus", bg: "rgba(91,119,245,0.12)", color: "#5b77f5" },
  { label: "Hardware Design", bg: "rgba(34,217,238,0.1)", color: "#22d9ee" }
]
tagsStartFrame: 660  // 22s

// Status bar slides up
statusBar: {
  items: [
    { key: "tab", label: "switch agent" },
    { key: "ctrl+p", label: "commands" },
    { key: "alt+i", label: "improve" }
  ]
  font: "JetBrains Mono"
  size: 16
  color: "#3a4060"
  keyColor: "#5b77f5"
  slideFrom: "bottom"
  startFrame: 720  // 24s
}
```

---

## Scene 4: Stats (0:22–0:28)

```tsx
background: "radial-gradient(ellipse 900px 500px at 50% 40%, rgba(91,119,245,0.14), transparent)"

// 3 stats in a row, staggered countup
stats: [
  {
    value: 654
    suffix: " gates on sky130"
    label: "SYNTHESIZED"
    startFrame: 780  // 26s
    duration: 60 frames
    color: "#22d9ee"  // cyan
  },
  {
    value: 24
    suffix: " bugs caught"
    label: "PRE-SIMULATION"
    startFrame: 810  // 27s
    duration: 60 frames
    color: "#5b77f5"  // blue
  },
  {
    value: 18
    suffix: " minutes"
    label: "TO VERIFIED RTL"
    startFrame: 840  // 28s
    duration: 60 frames
    color: "#10b981"  // green
  }
]

// CountUp config for all
countUp: {
  from: 0
  useSpring: true
  springConfig: { damping: 20, stiffness: 200 }
  separator: ","
  decimals: 0
}
```

---

## Scene 5: Close (0:28–0:30)

```tsx
background: "#000000"

// Pixel logo center
logo: {
  text: "SILICOGEN"
  font: "Press Start 2P"
  size: 68
  color: "#6b7af5"
  glow: "0 0 50px rgba(91,119,245,0.4)"
  startFrame: 900  // 30s (for 30s cut)
}

// URL types in
url: {
  text: "silicogenai.netlify.app"
  font: "JetBrains Mono"
  size: 26
  color: "#5b77f5"
  cursor: true
  charFrames: 3
  startFrame: 930
}

// Fade to black
fadeToBlack: {
  startFrame: 1740  // 58s (for 60s full)
  duration: 60 frames
}
```

---

## Component List

| Component | Source |
|-----------|--------|
| `TypewriterText` | Custom (string slicing) |
| `BulletedList` | Custom (staggered slide) |
| `TerminalWindow` | Existing (silicogen-videos/src/components/) |
| `CountUp` | Existing (silicogen-videos/src/components/ or remotion) |
| `PixelLogo` | Custom (Press Start 2P font) |

---

## Assets Needed

| Asset | Type | Source |
|-------|------|--------|
| SILICOGEN pixel art | SVG/PNG | Recreate from favicon.svg |
| Terminal screenshot reference | PNG | /slicogen-starting-page.PNG |
| Background scanlines | CSS pattern | Existing |
| Glow effects | CSS shadow | Existing |

---

## Audio Cues

| Time | Sound |
|------|-------|
| 0:00–0:05 | Keyboard clicks (per character) |
| 0:12–0:22 | Subtle terminal ambience |
| 0:22–0:28 | Rising synth for countup |
| 0:28–0:30 | Resolving chord for close |

**Music bed:** Minimal synth, -18dB LUFS, loopable
