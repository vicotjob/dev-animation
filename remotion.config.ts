import {Config} from '@remotion/cli/config';

// H.264 con color bt709 y pista de audio (aunque sea silencio): lo que mejor aceptan las redes.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(18);
Config.setColorSpace('bt709');
Config.setEnforceAudioTrack(true);
Config.setOverwriteOutput(true);
