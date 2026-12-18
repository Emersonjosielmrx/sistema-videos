import {registerRoot} from "remotion";
import {MainVideo} from "./videos/globosolarenergiag_20261218_000047/Video";

registerRoot({
  components: {
    Main: MainVideo,
  },
  durationInFrames: 943, // 31.43s * 30fps
  fps: 30,
});
