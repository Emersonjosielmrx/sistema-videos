import {registerRoot, Composition} from "remotion";
import {Main} from "./videos/advance_novoestrela_20261224_060046/Video";

export const Root = () => React.createElement(Composition, {
  id: "Main",
  component: Main,
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 742
});
registerRoot(Root);
