// Scene 3: Tagline (0–8s local) — "Design silicon faster with AI"
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ACCENT, ACCENT_SECONDARY, BG, BG_SURFACE, TEXT, TEXT_MUTED } from "../brand";

const WORDS = [
  { text: "Design", color: TEXT },
  { text: "silicon", color: TEXT },
  { text: "faster", color: ACCENT },
  { text: "with", color: TEXT },
  { text: "AI", color: ACCENT_SECONDARY },
];

const FEATURES = [
  { icon: "◈", label: "RTL Generation", color: ACCENT },
  { icon: "◈", label: "Formal Verification", color: ACCENT_SECONDARY },
  { icon: "◈", label: "EDA Scripts", color: ACCENT },
];

export const TaglineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const wordScale = (i: number) =>
    spring({ frame: frame - (0.3 + i * 0.18) * fps, fps, config: { damping: 20, stiffness: 200 } });
  const wordOpacity = (i: number) =>
    interpolate(frame, [(0.3 + i * 0.18) * fps, (0.5 + i * 0.18) * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const subOpacity = interpolate(frame, [2.2 * fps, 3.0 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillOpacity = (i: number) =>
    interpolate(frame, [(3.0 + i * 0.25) * fps, (3.4 + i * 0.25) * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const pillY = (i: number) =>
    interpolate(frame, [(3.0 + i * 0.25) * fps, (3.4 + i * 0.25) * fps], [20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const statsOpacity = interpolate(frame, [5.0 * fps, 5.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG_SURFACE,
        opacity: bgOpacity,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&display=swap');
      `}</style>

      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse 900px 500px at 50% 40%, rgba(91,119,245,0.14), transparent),
            radial-gradient(ellipse 600px 300px at 70% 20%, rgba(34,217,238,0.07), transparent)
          `,
          pointerEvents: "none",
        }}
      />

      {/* Hero grid */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 80%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          paddingTop: 40,
        }}
      >
        {/* Main headline */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0 18px",
            fontSize: 120,
            fontWeight: 800,
            letterSpacing: "-0.055em",
            lineHeight: 1.0,
            textAlign: "center",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {WORDS.map((w, i) => (
            <span
              key={w.text}
              style={{
                color: w.color,
                opacity: wordOpacity(i),
                transform: `scale(${wordScale(i)})`,
                display: "inline-block",
                textShadow:
                  w.color !== TEXT
                    ? `0 0 40px ${w.color}66, 0 0 80px ${w.color}22`
                    : "none",
              }}
            >
              {w.text}
            </span>
          ))}
        </div>

        {/* Subline */}
        <div
          style={{
            opacity: subOpacity,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 26,
            color: TEXT_MUTED,
            letterSpacing: "0.04em",
            textAlign: "center",
            maxWidth: 860,
            lineHeight: 1.7,
          }}
        >
          Silicogen generates production-ready RTL, testbenches, and EDA scripts
          <br />
          from natural language. Built for hardware engineers.
        </div>

        {/* Feature pills */}
        <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
          {FEATURES.map((f, i) => (
            <div
              key={f.label}
              style={{
                opacity: pillOpacity(i),
                transform: `translateY(${pillY(i)}px)`,
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${f.color}30`,
                borderRadius: 100,
                padding: "10px 24px",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 16,
                color: f.color,
                letterSpacing: "0.06em",
              }}
            >
              <span style={{ fontSize: 12 }}>{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div
          style={{
            opacity: statsOpacity,
            display: "flex",
            gap: 64,
            marginTop: 16,
          }}
        >
          {[
            ["654", "gates on sky130"],
            ["24", "bugs auto-fixed"],
            ["18min", "to verified RTL"],
          ].map(([num, label]) => (
            <div
              key={label}
              style={{ textAlign: "center", fontFamily: "'JetBrains Mono', monospace" }}
            >
              <div style={{ fontSize: 52, fontWeight: 700, color: ACCENT_SECONDARY, lineHeight: 1 }}>
                {num}
              </div>
              <div style={{ fontSize: 15, color: TEXT_MUTED, marginTop: 6, letterSpacing: "0.1em" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
