// SilicogenAI brand tokens — matched exactly to the real TUI + landing page

// Accent from CSS var --accent: hsl(234, 85%, 66%)
export const ACCENT = "#5b77f5";
// Accent secondary from --accent-secondary: hsl(191, 96%, 58%)
export const ACCENT_SECONDARY = "#22d9ee";
// Background from TUI: pure black
export const BG = "#000000";
// Dark navy (landing page dark mode)
export const BG_SURFACE = "#080b18";
// Text
export const TEXT = "#e2e8f0";
export const TEXT_MUTED = "#64748b";
export const TEXT_DIM = "rgba(100,116,139,0.5)";

// TUI specific
export const TUI_TITLE_COLOR = "#6b7af5";      // the chunky SILICOGEN pixel logo
export const TUI_TITLE_SHADOW = "#2a2a8a";      // darker shadow/outline on the logo
export const TUI_BULLET = "#5b77f5";            // ▶ bullets
export const TUI_ITEM = "#7080ee";              // session list text
export const TUI_TIMESTAMP = "#4a5568";         // right-aligned timestamps
export const TUI_INPUT_BG = "#0a0f1a";          // input box background
export const TUI_INPUT_BORDER = "#2d3562";      // input border
export const TUI_INPUT_TEXT = "#8090cc";        // placeholder text
export const TUI_STATUS = "#3a4060";            // status bar text
export const TUI_TAG_BUILD = "#e2e8f0";         // "Build" tag
export const TUI_TAG_MODEL = "#5b77f5";         // "Qwen3.5 Plus"
export const TUI_TAG_CONTEXT = "#22d9ee";       // "Alibaba Coding Plan"

export const BRAND = {
  bg: BG,
  bgSurface: BG_SURFACE,
  accent: ACCENT,
  accentSecondary: ACCENT_SECONDARY,
  text: TEXT,
  textMuted: TEXT_MUTED,
  fontMono: "'JetBrains Mono', 'Courier New', monospace",
  fontPixel: "'Press Start 2P', monospace",
  w: 1920,
  h: 1080,
} as const;
