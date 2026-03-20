// Typewriter text component with blinking cursor
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const TypewriterText: React.FC<{
  text: string;
  fontSize?: number;
  color?: string;
  charFrames?: number;
  startFrame?: number;
  cursorColor?: string;
  cursorBlink?: number;
  fontFamily?: string;
}> = ({
  text,
  fontSize = 48,
  color = "#00c96d",
  charFrames = 3,
  startFrame = 0,
  cursorColor = "#00c96d",
  cursorBlink = 16,
  fontFamily = "'JetBrains Mono', monospace",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = frame - startFrame;
  const charsToShow = Math.max(0, Math.floor(adjustedFrame / charFrames));
  const typedText = text.slice(0, charsToShow);
  const isComplete = charsToShow >= text.length;

  const cursorOpacity = interpolate(
    frame % cursorBlink,
    [0, cursorBlink / 2, cursorBlink],
    [1, 0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showCursor = !isComplete || Math.floor(frame / cursorBlink) % 2 === 0;

  return (
    <div
      style={{
        fontFamily,
        fontSize,
        color,
        letterSpacing: "0.02em",
        display: "flex",
        alignItems: "center",
      }}
    >
      {typedText}
      {showCursor && (
        <span style={{ opacity: cursorOpacity, color: cursorColor }}>▌</span>
      )}
    </div>
  );
};
