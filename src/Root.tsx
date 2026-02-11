import { Composition, Still } from "remotion";
import { ZingaroIntro } from "./ZingaroIntro";
import { BannerVariant1 } from "./components/BannerVariant1";
import { BannerVariant2 } from "./components/BannerVariant2";
import { BannerVariant3 } from "./components/BannerVariant3";
import { BannerVariant4 } from "./components/BannerVariant4";
import { BannerVariant5 } from "./components/BannerVariant5";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main intro video - 4K for TV display */}
      <Composition
        id="ZingaroIntro"
        component={ZingaroIntro}
        durationInFrames={1800}
        fps={30}
        width={3840}
        height={2160}
      />

      {/* Banner Variant 1: Centered with vertical divider */}
      <Still
        id="Banner1"
        component={BannerVariant1}
        width={4000}
        height={1200}
      />

      {/* Banner Variant 2: Left-aligned with stats on right */}
      <Still
        id="Banner2"
        component={BannerVariant2}
        width={4000}
        height={1200}
      />

      {/* Banner Variant 3: Centered minimal with feature pills */}
      <Still
        id="Banner3"
        component={BannerVariant3}
        width={4000}
        height={1200}
      />

      {/* Banner Variant 4: Bold split design with orange panel */}
      <Still
        id="Banner4"
        component={BannerVariant4}
        width={4000}
        height={1200}
      />

      {/* Banner Variant 5: Clean modern with wave pattern */}
      <Still
        id="Banner5"
        component={BannerVariant5}
        width={4000}
        height={1200}
      />
    </>
  );
};
