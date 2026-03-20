// Scene 2: Terminal Scene (0–12s local, global 6–18s)
// Shows silicogen CLI in action — RTL analysis, testbench gen, verification
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../brand";
import { TerminalWindow } from "../components/TerminalWindow";

const TERMINAL_LINES = [
  { text: "silicogen init --project risc-v-core", type: "cmd" as const, startSec: 0.3 },
  { text: "Initializing SilicogenAI workspace...", type: "dim" as const, startSec: 1.6, charFrames: 1 },
  { text: "silicogen analyze src/cpu.sv", type: "cmd" as const, startSec: 2.8 },
  { text: "Parsing SystemVerilog AST...", type: "out" as const, startSec: 4.0, charFrames: 1 },
  { text: "Detected: RV32I base ISA  +M +Zicsr extensions", type: "out" as const, startSec: 4.8, charFrames: 1 },
  { text: "silicogen verify --timing --formal", type: "cmd" as const, startSec: 6.0 },
  { text: "Running formal verification passes...", type: "out" as const, startSec: 7.2, charFrames: 1 },
  { text: "3 timing violations fixed automatically", type: "success" as const, startSec: 8.4, charFrames: 1 },
  { text: "RTL ready to synthesize.", type: "success" as const, startSec: 9.4, charFrames: 1 },
];

export const TerminalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // Slide in from right
  const slideX = interpolate(frame, [0, 0.6 * fps], [120, 0], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Background glow pulse
  const glowSize = interpolate(
    Math.sin((frame / fps) * 0.8),
    [-1, 1],
    [300, 480]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse ${glowSize}px ${glowSize * 0.6}px at 50% 50%, rgba(0,201,109,0.06), transparent)`,
          pointerEvents: "none",
        }}
      />

      {/* Scene label top-left */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 72,
          fontFamily: BRAND.fontMono,
          fontSize: 16,
          color: BRAND.textDim,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          opacity: interpolate(frame, [0, fps], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        silicogen cli · live session
      </div>

      {/* Terminal */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${slideX}px)`,
          opacity,
        }}
      >
        <TerminalWindow lines={TERMINAL_LINES} width={1200} height={580} />
      </AbsoluteFill>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          width: "100%",
          textAlign: "center",
          fontFamily: BRAND.fontMono,
          fontSize: 20,
          color: BRAND.textMuted,
          letterSpacing: "0.15em",
          opacity: interpolate(frame, [5 * fps, 6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        From RTL design to verified silicon — in minutes.
      </div>
    </AbsoluteFill>
  );
};
