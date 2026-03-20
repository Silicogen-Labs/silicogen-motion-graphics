// SilicogenAI Brand Intro — 30s @ 30fps = 900 frames
//
// Scene timeline:
//   0–5s   (0–150f)   LogoReveal      — boot sequence + SILICOGEN pixel logo slams in
//   5–14s  (150–420f) TUIHomeScene    — the real TUI home screen, faithfully animated
//   14–22s (420–660f) TaglineScene    — "Design silicon faster with AI" + features
//   22–30s (660–900f) OutroScene      — pixel logo + URL + CTA → fade to black
import { AbsoluteFill, Series } from "remotion";
import { LogoRevealScene } from "./scenes/LogoReveal";
import { TUIHomeScene } from "./scenes/TUIHomeScene";
import { TaglineScene } from "./scenes/TaglineScene";
import { OutroScene } from "./scenes/OutroScene";

export const BrandIntro: React.FC = () => {
  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={150} premountFor={30}>
          <LogoRevealScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={270} premountFor={30}>
          <TUIHomeScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240} premountFor={30}>
          <TaglineScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={240} premountFor={30}>
          <OutroScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
