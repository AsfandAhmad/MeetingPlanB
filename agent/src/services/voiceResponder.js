import { setMicrophoneState } from "./meetingAutomation.js";
import { logger } from "../utils/logger.js";

export const triggerVoiceResponse = async (message) => {
  await setMicrophoneState(false);
  logger.info(`Speaking response: ${message}`);
  logger.info("TTS hook ready (integrate ElevenLabs/Coqui in this module)");
  await new Promise((resolve) => setTimeout(resolve, 1200));
  await setMicrophoneState(true);
};
