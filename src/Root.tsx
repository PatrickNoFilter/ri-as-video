import { Composition } from "remotion";
import { Scene1 } from "./Scene1";

const base = {
  component: Scene1,
  durationInFrames: 1195,
  fps: 30,
  width: 1920,
  height: 1080,
};

export const RemotionRoot = () => (
  <>
    <Composition id="Scene1" {...base} defaultProps={{ variant: "dark" }} />
    <Composition id="Scene1Light" {...base} defaultProps={{ variant: "light" }} />
    <Composition id="Scene1News" {...base} defaultProps={{ variant: "news" }} />
  </>
);
