// Scene 2: Problem (5-12s, frames 150-360)
// "RTL engineering hasn't changed in 20 years..."
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const TITLE = "RTL engineering hasn't changed in 20 years";

const BULLETS = [
  { text: "Write 500 lines of SystemVerilog", color: "#3b82f6", start: 180 },
  { text: "Write 1000 lines of testbench", color: "#3b82f6", start: 210 },
  { text: "Simulate for 4 hours", color: "#f59e0b", start: 240 },
  { text: "Find one bug. Repeat.", color: "#ef4444", start: 270 },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title fade in (frames 150-160)
  const titleOpacity = interpolate(frame, [150, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulse animation (frames 300-330)
  const pulseScale = interpolate(
    frame,
    [300, 315, 330],
    [1.0, 1.02, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Dim at end (frames 330-360)
  const bulletsOpacity = interpolate(frame, [330, 360], [1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0f0a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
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

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 42,
          color: "#e2e8f0",
          fontWeight: 500,
        }}
      >
        {TITLE}
      </div>

      {/* Bullets */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          marginTop: 16,
          opacity: bulletsOpacity,
          transform: `scale(${pulseScale})`,
        }}
      >
        {BULLETS.map((bullet, i) => {
          const bulletOpacity = interpolate(frame, [bullet.start, bullet.start + 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const translateX = interpolate(frame, [bullet.start, bullet.start + 30], [-30, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                opacity: bulletOpacity,
                transform: `translateX(${translateX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{ color: bullet.color, fontSize: 24 }}>▶</span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 28,
                  color: "#e2e8f0",
                }}
              >
                {bullet.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
