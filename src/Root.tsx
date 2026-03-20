import { Composition } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { OriginStory } from "./OriginStory";
import { LogoRevealScene } from "./scenes/LogoReveal";
import { TUIHomeScene } from "./scenes/TUIHomeScene";
import { OutroScene } from "./scenes/OutroScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full 30s brand intro */}
      <Composition
        id="BrandIntro"
        component={BrandIntro}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Origin Story — 60s honest take */}
      <Composition
        id="OriginStory"
        component={OriginStory}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Standalone 5s logo reveal */}
      <Composition
        id="LogoReveal"
        component={LogoRevealScene}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* TUI home screen only — 9s */}
      <Composition
        id="TUIHome"
        component={TUIHomeScene}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Outro only — reusable */}
      <Composition
        id="Outro"
        component={OutroScene}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
