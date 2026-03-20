// Silicogen Origin Story — 30 seconds @ 30fps = 900 frames
//
// Scene timeline (from spec):
//   0:00-0:05  (0-150f)    HookScene       — "Every AI coding tool ignores hardware engineers."
//   0:05-0:12  (150-360f)  ProblemScene    — RTL engineering problem bullets
//   0:12-0:22  (360-660f)  TerminalDemo    — TUI interaction demo
//   0:22-0:28  (660-840f)  StatsScene      — Countup metrics (654 gates, 24 bugs, 18 min)
//   0:28-0:30  (840-900f)  LogoClose       — Pixel logo + URL
//
// Spec: silicogen-story/02-specs/short-form/P5-honest-take/origin-story-spec.md
import { AbsoluteFill, Series } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { TerminalDemoScene } from "./scenes/TerminalDemoScene";
import { StatsScene } from "./scenes/StatsScene";
import { LogoCloseScene } from "./scenes/LogoCloseScene";

export const OriginStory: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={150} premountFor={30}>
          <HookScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210} premountFor={30}>
          <ProblemScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={300} premountFor={30}>
          <TerminalDemoScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={180} premountFor={30}>
          <StatsScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={60} premountFor={30}>
          <LogoCloseScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
