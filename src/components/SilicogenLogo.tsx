import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";

// Animated robot mascot — strokes draw on over `drawDuration` seconds
export const SilicogenLogo: React.FC<{
  size?: number;
  drawDuration?: number; // seconds to fully draw
  glowIntensity?: number; // 0-1
}> = ({ size = 280, drawDuration = 1.8, glowIntensity = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [0, drawDuration * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Each path gets a staggered draw-on
  const dashFor = (start: number, end: number) => {
    const p = interpolate(progress, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    // strokeDashoffset trick: total length 200, offset from 200→0
    return 200 - p * 200;
  };

  const glow = glowIntensity;
  const filter = `drop-shadow(0 0 ${8 * glow}px ${BRAND.green}) drop-shadow(0 0 ${20 * glow}px ${BRAND.greenGlow})`;

  // Scale from the 56x40 viewBox to desired pixel size
  const scale = size / 56;

  return (
    <div
      style={{
        width: size * (56 / 40),
        height: size,
        filter,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 56 40"
        fill="none"
        width={size * (56 / 40)}
        height={size}
      >
        {/* Outer head */}
        <rect
          x="6" y="2" width="44" height="26" rx="3" ry="3"
          stroke={BRAND.green}
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0, 0.35)}
        />
        {/* Inner screen */}
        <rect
          x="9" y="5" width="38" height="20" rx="1.5" ry="1.5"
          stroke={BRAND.green}
          strokeWidth="0.8"
          fill={interpolate(progress, [0.2, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) > 0.01 ? BRAND.greenDim : "none"}
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.15, 0.45)}
        />
        {/* Left eye < */}
        <line
          x1="18" y1="11" x2="23" y2="15"
          stroke={BRAND.green} strokeWidth="1.8" strokeLinecap="square"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.35, 0.55)}
        />
        <line
          x1="23" y1="15" x2="18" y2="19"
          stroke={BRAND.green} strokeWidth="1.8" strokeLinecap="square"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.45, 0.62)}
        />
        {/* Right eye circle */}
        <circle
          cx="36" cy="15" r="3"
          fill={BRAND.green}
          opacity={interpolate(progress, [0.5, 0.65], [0, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
        {/* Smile */}
        <path
          d="M24 21 Q28 24 32 21"
          stroke={BRAND.green} strokeWidth="1.2" fill="none" strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.6, 0.75)}
        />
        {/* Body */}
        <rect
          x="16" y="29" width="24" height="8" rx="1"
          fill={BRAND.greenDim}
          stroke={BRAND.green} strokeWidth="0.8"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.65, 0.8)}
        />
        {/* Left arm */}
        <rect
          x="8" y="30" width="8" height="5" rx="1"
          fill="rgba(0,201,109,0.1)"
          stroke={BRAND.green} strokeWidth="0.6"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.75, 0.88)}
        />
        {/* Right arm */}
        <rect
          x="40" y="30" width="8" height="5" rx="1"
          fill="rgba(0,201,109,0.1)"
          stroke={BRAND.green} strokeWidth="0.6"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.75, 0.88)}
        />
        {/* Legs */}
        <rect
          x="19" y="37" width="6" height="3" rx="0.5"
          fill="rgba(0,201,109,0.1)"
          stroke={BRAND.green} strokeWidth="0.5"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.85, 1.0)}
        />
        <rect
          x="31" y="37" width="6" height="3" rx="0.5"
          fill="rgba(0,201,109,0.1)"
          stroke={BRAND.green} strokeWidth="0.5"
          strokeDasharray="200"
          strokeDashoffset={dashFor(0.85, 1.0)}
        />
      </svg>
    </div>
  );
};
