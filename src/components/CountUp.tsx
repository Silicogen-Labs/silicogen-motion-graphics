// CountUp animation component with spring
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const CountUp: React.FC<{
  from: number;
  to: number;
  duration?: number; // in seconds
  startFrame?: number; // global frame number
  fontSize?: number;
  color?: string;
  suffix?: string;
  label?: string;
  fontFamily?: string;
  useSpring?: boolean;
}> = ({
  from,
  to,
  duration = 2,
  startFrame = 0,
  fontSize = 72,
  color = "#22d9ee",
  suffix = "",
  label = "",
  fontFamily = "'JetBrains Mono', monospace",
  useSpring = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // If startFrame is negative or zero, we're already past it
  const adjustedFrame = Math.max(0, frame - startFrame);
  const durationFrames = duration * fps;

  let value: number;
  if (adjustedFrame > durationFrames) {
    value = to;
  } else if (useSpring) {
    const progress = interpolate(adjustedFrame, [0, durationFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    // Spring-like easing: fast start, slow end
    const eased = 1 - Math.pow(1 - progress, 3);
    value = from + (to - from) * eased;
  } else {
    const progress = interpolate(adjustedFrame, [0, durationFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    value = from + (to - from) * progress;
  }

  const displayValue = Math.round(value);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          fontWeight: 700,
          color,
          letterSpacing: "-0.02em",
        }}
      >
        {displayValue.toLocaleString()}{suffix}
      </div>
      {label && (
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
