// Scene 2: The actual Silicogen TUI home screen — faithfully recreated
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ACCENT,
  ACCENT_SECONDARY,
  BG,
  TEXT_MUTED,
  TUI_BULLET,
  TUI_INPUT_BG,
  TUI_INPUT_BORDER,
  TUI_INPUT_TEXT,
  TUI_ITEM,
  TUI_STATUS,
  TUI_TAG_BUILD,
  TUI_TAG_CONTEXT,
  TUI_TAG_MODEL,
  TUI_TIMESTAMP,
  TUI_TITLE_COLOR,
} from "../brand";

const RECENT_SESSIONS = [
  { label: "Empty message - no context provided", time: "10:25 AM" },
  { label: "New session - 2026-03-15T09:48:21.053Z", time: "10:20 AM" },
  { label: "New session - 2026-03-15T09:48:20.979Z", time: "9:48 AM" },
];

const PROMPT_TEXT = "design an I2C master controller with UVM testbench";
const CHAR_FRAMES = 3;
const CURSOR_BLINK = 16;

export const TUIHomeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoY = interpolate(
    spring({ frame: frame - 0.3 * fps, fps, config: { damping: 14, stiffness: 120 } }),
    [0, 1],
    [-200, 0]
  );
  const logoOpacity = interpolate(frame, [0.3 * fps, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const recentOpacity = interpolate(frame, [1.1 * fps, 1.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rowOpacity = (i: number) =>
    interpolate(frame, [(1.5 + i * 0.2) * fps, (1.8 + i * 0.2) * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const rowX = (i: number) =>
    interpolate(frame, [(1.5 + i * 0.2) * fps, (1.8 + i * 0.2) * fps], [-30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const inputScale = spring({ frame: frame - 2.4 * fps, fps, config: { damping: 200 } });
  const inputOpacity = interpolate(frame, [2.4 * fps, 2.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tagsOpacity = interpolate(frame, [2.9 * fps, 3.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statusY = interpolate(frame, [3.2 * fps, 3.6 * fps], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statusOpacity = interpolate(frame, [3.2 * fps, 3.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const typingStart = 4.0 * fps;
  const charsToShow = Math.max(0, Math.floor((frame - typingStart) / CHAR_FRAMES));
  const typedPrompt = PROMPT_TEXT.slice(0, charsToShow);

  const cursorOpacity = interpolate(frame % CURSOR_BLINK, [0, 8, 16], [1, 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pathOpacity = interpolate(frame, [3.5 * fps, 4.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=JetBrains+Mono:wght@400;500;700&display=swap');
      `}</style>

      {/* Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 4px)",
          pointerEvents: "none",
        }}
      />

      {/* SILICOGEN pixel-art title */}
      <div
        style={{
          position: "absolute",
          top: 220,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: logoOpacity,
          transform: `translateY(${logoY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "'Press Start 2P', cursive",
            fontSize: 88,
            color: TUI_TITLE_COLOR,
            letterSpacing: "0.06em",
            textShadow: `
              4px 4px 0px #1a1a6a,
              8px 8px 0px rgba(26,26,106,0.4),
              0 0 40px rgba(91,119,245,0.3)
            `,
          }}
        >
          SILICOGEN
        </div>
      </div>

      {/* Center content column */}
      <div
        style={{
          position: "absolute",
          top: 440,
          left: "50%",
          transform: "translateX(-50%)",
          width: 760,
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* "recent" label */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 18,
            color: ACCENT_SECONDARY,
            opacity: recentOpacity,
            marginBottom: 10,
            letterSpacing: "0.04em",
          }}
        >
          recent
        </div>

        {/* Session list */}
        {RECENT_SESSIONS.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 17,
              color: TUI_ITEM,
              opacity: rowOpacity(i),
              transform: `translateX(${rowX(i)}px)`,
              paddingTop: 4,
              paddingBottom: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: TUI_BULLET, fontSize: 10 }}>▶</span>
              <span>{s.label}</span>
            </div>
            <span style={{ color: TUI_TIMESTAMP, fontSize: 15 }}>{s.time}</span>
          </div>
        ))}

        {/* Input box */}
        <div
          style={{
            marginTop: 32,
            opacity: inputOpacity,
            transform: `scale(${inputScale})`,
            background: TUI_INPUT_BG,
            border: `1px solid ${TUI_INPUT_BORDER}`,
            borderRadius: 4,
            padding: "18px 20px",
          }}
        >
          {/* Prompt input line */}
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              color: typedPrompt ? TEXT_MUTED : TUI_INPUT_TEXT,
              minHeight: 24,
              letterSpacing: "0.02em",
            }}
          >
            {typedPrompt || (
              <span style={{ color: TUI_INPUT_TEXT }}>
                Ask anything... "What can you help me build today?"
              </span>
            )}
            {frame >= typingStart && (
              <span style={{ opacity: cursorOpacity, color: ACCENT }}>▌</span>
            )}
          </div>

          {/* Tags row */}
          <div
            style={{
              marginTop: 12,
              display: "flex",
              gap: 8,
              opacity: tagsOpacity,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: TUI_TAG_BUILD,
                background: "rgba(255,255,255,0.06)",
                borderRadius: 3,
                padding: "3px 10px",
              }}
            >
              Build
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: TUI_TAG_MODEL,
                background: "rgba(91,119,245,0.12)",
                borderRadius: 3,
                padding: "3px 10px",
              }}
            >
              Qwen3.5 Plus
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: TUI_TAG_CONTEXT,
                background: "rgba(34,217,238,0.1)",
                borderRadius: 3,
                padding: "3px 10px",
              }}
            >
              Hardware Design
            </span>
          </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          paddingBottom: 22,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 16,
          color: TUI_STATUS,
          opacity: statusOpacity,
          transform: `translateY(${statusY}px)`,
        }}
      >
        {[
          ["tab", "switch agent"],
          ["ctrl+p", "commands"],
          ["alt+i", "improve"],
        ].map(([key, label]) => (
          <span key={key} style={{ display: "flex", gap: 8 }}>
            <span style={{ color: ACCENT, fontWeight: 600 }}>{key}</span>
            <span>{label}</span>
          </span>
        ))}
      </div>

      {/* Bottom corner paths */}
      <div
        style={{
          position: "absolute",
          bottom: 22,
          left: 40,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          color: TUI_STATUS,
          opacity: pathOpacity,
        }}
      >
        /silicogenplayground
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 22,
          right: 40,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          color: TUI_STATUS,
          opacity: pathOpacity,
        }}
      >
        0.1.0-silicogen
      </div>
    </AbsoluteFill>
  );
};
