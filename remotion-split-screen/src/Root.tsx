import { Composition } from "remotion";
import { SplitScreen } from "./SplitScreen";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SplitScreen"
      component={SplitScreen}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{
        accentColor: "#22d3ee",
        revealFrame: 90,
      }}
    />
  );
};
