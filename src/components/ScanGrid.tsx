// Animated scan-line grid background — silicon chip aesthetic
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";

export const ScanGrid: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Grid reveals top-to-bottom over 1.2s
  const revealProgress = interpolate(frame, [0, 1.2 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const cols = 24;
  const rows = 14;
  const cellW = width / cols;
  const cellH = height / rows;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: opacity * 0.55,
        pointerEvents: "none",
      }}
    >
      <svg width={width} height={height}>
        {/* Vertical lines */}
        {Array.from({ length: cols + 1 }).map((_, i) => {
          const x = i * cellW;
          const lineOpacity = interpolate(
            revealProgress,
            [i / (cols + 1) - 0.05, i / (cols + 1) + 0.05],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <line
              key={`v${i}`}
              x1={x} y1={0} x2={x} y2={height}
              stroke={BRAND.green}
              strokeWidth={0.4}
              opacity={lineOpacity}
            />
          );
        })}
        {/* Horizontal lines */}
        {Array.from({ length: rows + 1 }).map((_, i) => {
          const y = i * cellH;
          const lineOpacity = interpolate(
            revealProgress,
            [i / (rows + 1) - 0.05, i / (rows + 1) + 0.05],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <line
              key={`h${i}`}
              x1={0} y1={y} x2={width} y2={y}
              stroke={BRAND.green}
              strokeWidth={0.4}
              opacity={lineOpacity}
            />
          );
        })}
        {/* Corner dots at intersections */}
        {Array.from({ length: Math.min(cols + 1, 8) }).map((_, ci) =>
          Array.from({ length: Math.min(rows + 1, 5) }).map((_, ri) => {
            const x = ci * (cellW * (cols / 7));
            const y = ri * (cellH * (rows / 4));
            const dotOpacity = interpolate(
              revealProgress,
              [0.4, 0.9],
              [0, 0.6],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <circle key={`d${ci}${ri}`} cx={x} cy={y} r={2} fill={BRAND.green} opacity={dotOpacity} />
            );
          })
        )}
      </svg>
    </div>
  );
};
