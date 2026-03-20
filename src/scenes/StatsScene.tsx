// Scene 4: Stats (22-28s, frames 780-960)
// Countup: 654 gates, 24 bugs, 18 minutes
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CountUp } from "../components/CountUp";
import { ACCENT, ACCENT_SECONDARY } from "../brand";

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Glow pulse (sine wave 0.10→0.18)
  const glowOpacity = 0.14 + 0.04 * Math.sin((frame / fps) * Math.PI * 0.5);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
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

      {/* Animated radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 900px 500px at 50% 40%, rgba(91,119,245,${glowOpacity}), transparent)`,
          pointerEvents: "none",
        }}
      />

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: 80,
          zIndex: 1,
        }}
      >
        {/* 654 gates - cyan (starts frame 790) */}
        <CountUp
          from={0}
          to={654}
          duration={2}
          startFrame={frame - 790}
          fontSize={72}
          color={ACCENT_SECONDARY}
          suffix=" gates on sky130"
          label="SYNTHESIZED"
        />

        {/* 24 bugs - blue (starts frame 820) */}
        <CountUp
          from={0}
          to={24}
          duration={2}
          startFrame={frame - 820}
          fontSize={72}
          color={ACCENT}
          suffix=" bugs caught"
          label="PRE-SIMULATION"
        />

        {/* 18 minutes - green (starts frame 850) */}
        <CountUp
          from={0}
          to={18}
          duration={2}
          startFrame={frame - 850}
          fontSize={72}
          color="#10b981"
          suffix=" minutes"
          label="TO VERIFIED RTL"
        />
      </div>
    </AbsoluteFill>
  );
};
