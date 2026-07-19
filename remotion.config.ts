import {Config} from '@remotion/cli/config';

// Video renders use JPEG frames; the article stays on a clean white stage.
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
