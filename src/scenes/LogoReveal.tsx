// Scene 1: Boot sequence → SILICOGEN logo slams in (0–5s)
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ACCENT, ACCENT_SECONDARY, BG, TEXT_MUTED, TUI_STATUS, TUI_TITLE_COLOR } from "../brand";

const BOOT_LINES = [
  "SilicogenAI v0.1.0",
  "loading RTL analysis engine...",
  "loading formal verification...",
  "loading synthesis pipeline...",
  "ready.",
];
const LINE_FRAMES = 14;

export const LogoRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bootLinesToShow = Math.min(BOOT_LINES.length, Math.floor(frame / LINE_FRAMES) + 1);
  const bootOpacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const bootFadeOut = interpolate(frame, [1.8 * fps, 2.2 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoScale = spring({
    frame: frame - 2.3 * fps,
    fps,
    config: { damping: 10, stiffness: 140 },
  });
  const logoOpacity = interpolate(frame, [2.3 * fps, 2.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [3.4 * fps, 4.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = 0.6 + 0.4 * Math.sin((frame / fps) * Math.PI * 1.5);

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      {/* Inline style for fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=JetBrains+Mono:wght@400;500;700&display=swap');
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

      {/* Boot text */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 80,
          opacity: bootOpacity * bootFadeOut,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {BOOT_LINES.slice(0, bootLinesToShow).map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 16,
              color: i === BOOT_LINES.length - 1 ? ACCENT_SECONDARY : TUI_STATUS,
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ color: ACCENT, marginRight: 10 }}>›</span>
            {line}
          </div>
        ))}
      </div>

      {/* Center logo */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            fontFamily: "'Press Start 2P', cursive",
            fontSize: 104,
            color: TUI_TITLE_COLOR,
            letterSpacing: "0.06em",
            textShadow: `
              4px 4px 0px #1a1a6a,
              8px 8px 0px rgba(26,26,106,0.35),
              0 0 ${60 * glowPulse}px rgba(91,119,245,0.4),
              0 0 ${120 * glowPulse}px rgba(91,119,245,0.15)
            `,
          }}
        >
          SILICOGEN
        </div>

        <div
          style={{
            opacity: taglineOpacity,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            color: TEXT_MUTED,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          AI-Assisted Hardware Engineering
        </div>

        <div
          style={{
            opacity: taglineOpacity,
            width: interpolate(frame, [3.4 * fps, 4.5 * fps], [0, 500], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            height: 1,
            background: `linear-gradient(90deg, transparent, ${ACCENT}, ${ACCENT_SECONDARY}, transparent)`,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
