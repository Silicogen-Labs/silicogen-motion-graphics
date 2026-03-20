import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "../brand";

interface TerminalLine {
  text: string;
  type: "cmd" | "out" | "success" | "dim";
  startSec: number; // when this line starts typing
  charFrames?: number; // frames per char (default 2)
}

const CURSOR_BLINK = 16;

const Cursor: React.FC<{ frame: number; color?: string }> = ({
  frame,
  color = BRAND.green,
}) => {
  const opacity = interpolate(frame % CURSOR_BLINK, [0, 8, 16], [1, 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <span style={{ opacity, color }}>▌</span>;
};

const getTyped = (frame: number, text: string, charFrames: number) =>
  text.slice(0, Math.min(text.length, Math.floor(frame / charFrames)));

export const TerminalWindow: React.FC<{
  lines: TerminalLine[];
  width?: number;
  height?: number;
}> = ({ lines, width = 1100, height = 520 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowOpacity = interpolate(frame, [0, 0.4 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const lineColor = (type: TerminalLine["type"]) => {
    if (type === "cmd") return BRAND.green;
    if (type === "success") return BRAND.green;
    if (type === "dim") return BRAND.textMuted;
    return BRAND.textPrimary;
  };

  const prefix = (type: TerminalLine["type"]) => {
    if (type === "cmd") return "$ ";
    if (type === "out") return "  ";
    if (type === "success") return "✓ ";
    return "  ";
  };

  return (
    <div
      style={{
        width,
        height,
        opacity: windowOpacity,
        background: "rgba(0,15,5,0.92)",
        border: `1px solid ${BRAND.border}`,
        borderRadius: 8,
        boxShadow: `0 0 40px rgba(0,201,109,0.12), 0 0 80px rgba(0,201,109,0.06)`,
        overflow: "hidden",
        fontFamily: BRAND.fontMono,
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 16px",
          background: "rgba(0,201,109,0.06)",
          borderBottom: `1px solid ${BRAND.border}`,
        }}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
          <div
            key={i}
            style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.8 }}
          />
        ))}
        <span
          style={{
            marginLeft: 12,
            fontSize: 13,
            color: BRAND.textMuted,
            letterSpacing: "0.08em",
          }}
        >
          silicogen — bash
        </span>
      </div>

      {/* Lines */}
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
        {lines.map((line, i) => {
          const lineFrame = frame - line.startSec * fps;
          if (lineFrame < 0) return null;

          const charFrames = line.charFrames ?? 2;
          const typed = getTyped(lineFrame, line.text, charFrames);
          const isTyping = typed.length < line.text.length;
          const isLastVisible = lines
            .slice(i + 1)
            .every((l) => frame < l.startSec * fps);

          return (
            <div
              key={i}
              style={{
                fontSize: 22,
                lineHeight: 1.6,
                color: lineColor(line.type),
                whiteSpace: "pre",
                letterSpacing: "0.02em",
              }}
            >
              <span style={{ opacity: 0.5 }}>{prefix(line.type)}</span>
              {typed}
              {(isTyping || isLastVisible) && (
                <Cursor frame={lineFrame} color={lineColor(line.type)} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
