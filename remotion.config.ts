import {Config} from '@remotion/cli/config';

// The Remotion entry lives alongside the rest of the video code in ./remotion,
// separate from the Vite game app in ./src.
Config.setEntryPoint('./remotion/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
