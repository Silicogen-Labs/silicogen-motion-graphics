// Scene 3: Terminal Demo (12-22s, frames 360-660)
// TUI recreation with pixel logo, sessions, typing prompt
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, ACCENT, ACCENT_SECONDARY, TUI_TITLE_COLOR } from "../brand";

const SESSIONS = [
  { label: "Empty message - no context provided", time: "10:25 AM" },
  { label: "New session - 2026-03-15T09:48:21.053Z", time: "10:20 AM" },
  { label: "New session - 2026-03-15T09:48:20.979Z", time: "9:48 AM" },
];

const PROMPT_TEXT = "design an I2C master controller with UVM testbench";

export const TerminalDemoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Radial glow pulse
  const glowOpacity = 0.08 + 0.04 * Math.sin((frame / fps) * Math.PI * 0.5);

  // Logo drops in (frames 370-450)
  const logoProgress = spring({
    frame: frame - 370,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const logoY = interpolate(frame, [370, 450], [-200, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(frame, [370, 450], [0, logoProgress], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "recent" label (frame 450)
  const recentOpacity = interpolate(frame, [450, 470], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Sessions staggered (480, 510, 540)
  const sessionsOpacity = interpolate(frame, [480, 570], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Input box scales in (frames 570-600)
  const inputScale = interpolate(frame, [570, 600], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inputOpacity = interpolate(frame, [570, 600], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Prompt typing (frames 600-720)
  const promptFrame = frame - 600;
  const promptChars = Math.max(0, Math.floor(promptFrame / 3));
  const promptTyped = PROMPT_TEXT.slice(0, promptChars);
  const cursorVisible = Math.floor(promptFrame / 16) % 2 === 0;

  // Tags pop in (frame 720)
  const tagsScale = interpolate(frame, [720, 750], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Status bar slides up (frames 750-780)
  const statusBarY = interpolate(frame, [750, 780], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statusBarOpacity = interpolate(frame, [750, 780], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)",
          pointerEvents: "none",
        }}
      />

      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 700px 400px at 50% 30%, rgba(91,119,245,${glowOpacity}), transparent)`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 100,
        }}
      >
        {/* Pixel Logo */}
        <div
          style={{
            transform: `translateY(${logoY}px) scale(${logoScale})`,
            fontFamily: "'Press Start 2P', cursive",
            fontSize: 88,
            color: TUI_TITLE_COLOR,
            letterSpacing: "0.06em",
            textShadow: `
              4px 4px 0px #1a1a6a,
              6px 6px 0px rgba(26,26,106,0.3),
              0 0 40px rgba(91,119,245,0.3)
            `,
          }}
        >
          SILICOGEN
        </div>

        {/* Recent label */}
        <div
          style={{
            opacity: recentOpacity,
            alignSelf: "flex-start",
            marginLeft: 280,
            marginTop: 24,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 18,
            color: ACCENT_SECONDARY,
          }}
        >
          recent
        </div>

        {/* Sessions list */}
        <div
          style={{
            opacity: sessionsOpacity,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 16,
            width: 760,
          }}
        >
          {SESSIONS.map((session, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  color: "#7080ee",
                }}
              >
                {session.label}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  color: "#4a5568",
                }}
              >
                {session.time}
              </span>
            </div>
          ))}
        </div>

        {/* Input box */}
        <div
          style={{
            opacity: inputOpacity,
            transform: `scale(${inputScale})`,
            marginTop: 32,
            width: 760,
            background: "#0a0f1a",
            border: "1px solid #2d3562",
            borderRadius: 4,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              color: "#8090cc",
            }}
          >
            {promptTyped}
            {promptChars < PROMPT_TEXT.length && cursorVisible && (
              <span style={{ color: ACCENT }}>▌</span>
            )}
          </div>
        </div>

        {/* Tags */}
        <div
          style={{
            transform: `scale(${tagsScale})`,
            display: "flex",
            gap: 12,
            marginTop: 16,
          }}
        >
          {[
            { label: "Build", bg: "rgba(255,255,255,0.06)", color: "#e2e8f0" },
            { label: "Qwen3.5 Plus", bg: "rgba(91,119,245,0.12)", color: ACCENT },
            { label: "Hardware Design", bg: "rgba(34,217,238,0.1)", color: ACCENT_SECONDARY },
          ].map((tag) => (
            <div
              key={tag.label}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: tag.color,
                background: tag.bg,
                borderRadius: 100,
                padding: "6px 14px",
              }}
            >
              {tag.label}
            </div>
          ))}
        </div>
      </AbsoluteFill>

      {/* Status bar */}
      <div
        style={{
          opacity: statusBarOpacity,
          transform: `translateY(${statusBarY}px)`,
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 48,
          padding: "12px 0",
          background: "rgba(0,0,0,0.8)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {[
          { key: "tab", label: "switch agent" },
          { key: "ctrl+p", label: "commands" },
          { key: "alt+i", label: "improve" },
        ].map((item) => (
          <div
            key={item.key}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              color: "#3a4060",
            }}
          >
            <span style={{ color: ACCENT, fontWeight: 500 }}>{item.key}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
