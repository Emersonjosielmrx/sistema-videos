import {
  Config
} from '@remotion/cli';

Config.setVideoConfiguration({
  fps: 30,
  width: 1080,
  height: 1920,
});

Config.setEntryPoint(`src/index.ts`);
