// Scene 5: Close (28-30s, frames 840-900 for 30s cut)
// Pixel logo + URL typewriter
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BG, TUI_TITLE_COLOR, ACCENT } from "../brand";

const URL_TEXT = "silicogenai.netlify.app";

export const LogoCloseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo fades in (frames 0-30 local = 840-870 global)
  const logoOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // URL types in (starts frame 30 local = 870 global)
  const urlFrame = frame - 30;
  const urlChars = Math.max(0, Math.floor(urlFrame / 3));
  const urlTyped = URL_TEXT.slice(0, urlChars);
  const cursorVisible = Math.floor(urlFrame / 16) % 2 === 0;

  // Fade to black at end (frames 870-900)
  const fadeOut = interpolate(frame, [870, 900], [0, 1], {
    extrapolateLeft: "clamp",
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

      {/* Center content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        {/* Pixel logo */}
        <div
          style={{
            opacity: logoOpacity,
            fontFamily: "'Press Start 2P', cursive",
            fontSize: 68,
            color: TUI_TITLE_COLOR,
            letterSpacing: "0.06em",
            textShadow: `
              4px 4px 0px #1a1a6a,
              0 0 50px rgba(91,119,245,0.4)
            `,
          }}
        >
          SILICOGEN
        </div>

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
          {urlChars < URL_TEXT.length && cursorVisible && (
            <span style={{ color: ACCENT }}>▌</span>
          )}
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
