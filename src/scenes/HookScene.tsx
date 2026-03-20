// Scene 1: Hook (0-5s, frames 0-150)
// "Every AI coding tool ignores hardware engineers."
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BG } from "../brand";

const HOOK_TEXT = "Every AI coding tool ignores hardware engineers.";
const CHAR_FRAMES = 3;
const CURSOR_BLINK = 16;

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background fade in (frames 0-10)
  const bgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typewriter timing (starts frame 10)
  const adjustedFrame = frame - 10;
  const charsTyped = Math.max(0, Math.floor(adjustedFrame / CHAR_FRAMES));
  const typedText = HOOK_TEXT.slice(0, charsTyped);
  const isComplete = charsTyped >= HOOK_TEXT.length;

  // Cursor blink
  const cursorVisible = !isComplete || Math.floor((frame - 10) / CURSOR_BLINK) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: bgOpacity }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Scanlines overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)",
          pointerEvents: "none",
        }}
      />

      {/* Centered typewriter text */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 48,
            color: "#00c96d",
            letterSpacing: "0.02em",
          }}
        >
          {typedText}
          {charsTyped < HOOK_TEXT.length && cursorVisible && (
            <span style={{ color: "#00c96d" }}>▌</span>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
