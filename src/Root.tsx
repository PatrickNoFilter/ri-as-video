import { Composition } from "remotion";
import { Scene1 } from "./Scene1";

export const RemotionRoot = () => (
  <Composition
    id="Scene1"
    component={Scene1}
    durationInFrames={1195}
    fps={30}
    width={1920}
    height={1080}
  />
);
