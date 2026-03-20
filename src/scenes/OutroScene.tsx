// Scene 4: Outro (0–5s local) — pixel logo + URL + CTA → fade to black
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ACCENT, ACCENT_SECONDARY, BG, TEXT_MUTED, TUI_STATUS, TUI_TITLE_COLOR } from "../brand";

const URL_TEXT = "silicogenai.netlify.app";
const CHAR_FRAMES = 3;
const CURSOR_BLINK = 16;

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, config: { damping: 200 } });
  const opacity = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const glowPulse = 0.5 + 0.5 * Math.sin((frame / fps) * Math.PI * 1.2);

  const urlStart = 1.5 * fps;
  const urlChars = Math.max(0, Math.floor((frame - urlStart) / CHAR_FRAMES));
  const urlTyped = URL_TEXT.slice(0, urlChars);

  const cursorOpacity = interpolate(frame % CURSOR_BLINK, [0, 8, 16], [1, 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [2.8 * fps, 3.5 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [3.5 * fps, 4.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [4.3 * fps, 5.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity }}>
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
          background: `radial-gradient(ellipse 700px 400px at 50% 50%, rgba(91,119,245,${0.08 * glowPulse}), transparent)`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          transform: `scale(${scale})`,
        }}
      >
        {/* Pixel logo */}
        <div
          style={{
            fontFamily: "'Press Start 2P', cursive",
            fontSize: 68,
            color: TUI_TITLE_COLOR,
            letterSpacing: "0.06em",
            textShadow: `
              3px 3px 0px #1a1a6a,
              6px 6px 0px rgba(26,26,106,0.3),
              0 0 ${50 * glowPulse}px rgba(91,119,245,0.4)
            `,
          }}
        >
          SILICOGEN
        </div>

        {/* Accent rule */}
        <div
          style={{
            width: 480,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${ACCENT}, ${ACCENT_SECONDARY}, transparent)`,
          }}
        />

        {/* URL */}
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 26,
            color: ACCENT,
            letterSpacing: "0.08em",
            minHeight: 36,
          }}
        >
          {urlTyped}
          {urlChars < URL_TEXT.length && (
            <span style={{ opacity: cursorOpacity, color: ACCENT }}>▌</span>
          )}
        </div>

        {/* CTA box */}
        <div
          style={{
            opacity: ctaOpacity,
            display: "flex",
            gap: 16,
            marginTop: 4,
          }}
        >
          {[
            { label: "Join the Waitlist", bg: ACCENT, color: "#fff" },
            { label: "Read the Blog", bg: "transparent", color: ACCENT_SECONDARY },
          ].map(({ label, bg, color }) => (
            <div
              key={label}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                color,
                background: bg === "transparent" ? "transparent" : bg,
                border: bg === "transparent" ? `1px solid ${ACCENT_SECONDARY}40` : "none",
                borderRadius: 100,
                padding: "12px 32px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* YouTube line */}
        <div
          style={{
            opacity: subOpacity,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 15,
            color: TUI_STATUS,
            letterSpacing: "0.1em",
          }}
        >
          ▶ subscribe for hardware engineering builds
        </div>
      </AbsoluteFill>

      {/* Fade to black */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#000",
          opacity: fadeOut,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
