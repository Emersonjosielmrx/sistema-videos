
import {registerRoot} from "remotion";
import {Main} from "./videos/globosolarenergiag_20261210_082055/Video";

registerRoot({
  components: {
    Main,
  },
  # Set the duration of your video in frames. The duration is calculated as `durationInSeconds * fps`.
  # For example, if your video is 10 seconds long and you have 30 frames per second, the duration is 300 frames.
  # If you do not know the duration, you can use `Infinity` to let Remotion decide.
  durationInFrames: 871, # 29.03s * 30fps = 870.9 frames, rounded up to 871
  fps: 30,
});
