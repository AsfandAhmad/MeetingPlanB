import axios from "axios";
import { logger } from "../utils/logger.js";

const DEEPGRAM_API_KEY = process.env.DEEPGRAM_API_KEY;

export const triggerVoiceResponseDeepgram = async (message) => {
  try {
    if (!DEEPGRAM_API_KEY) {
      logger.error("❌ DEEPGRAM_API_KEY not configured");
      return {
        success: false,
        message,
        error: "Deepgram API key missing",
      };
    }

    logger.info(`🎤 Speaking (Deepgram TTS): "${message}"`);

    const model = process.env.DEEPGRAM_TTS_MODEL || "aura-2-thalia-en";

    const response = await axios.post(
      `https://api.deepgram.com/v1/speak?model=${model}`,
      message,
      {
        headers: {
          Authorization: `Token ${DEEPGRAM_API_KEY}`,
          "Content-Type": "text/plain",
        },
        responseType: "arraybuffer",
        timeout: 15000,
      }
    );

    logger.info("✓ Deepgram TTS audio generated successfully");
    logger.info("✓ Audio would be played through speakers");

    return {
      success: true,
      message,
      audioGenerated: true,
      provider: "deepgram",
      audioBuffer: response.data,
    };
  } catch (error) {
    logger.error(`❌ Deepgram TTS error: ${error.message}`);
    return {
      success: false,
      message,
      error: error.message,
      fallback: true,
    };
  }
};

// Optional: Save audio to file if needed for debugging
export async function saveDeepgramAudio(audioBuffer, filename = "response.mp3") {
  try {
    const fs = await import("fs");
    const path = `/tmp/${filename}`;
    fs.writeFileSync(path, audioBuffer);
    logger.info(`📁 Audio saved to: ${path}`);
    return path;
  } catch (error) {
    logger.error(`Error saving audio: ${error.message}`);
    return null;
  }
}

// Test function to verify Deepgram TTS is working
export async function testDeepgramTTS() {
  logger.info("🧪 Testing Deepgram TTS Service...");

  if (!DEEPGRAM_API_KEY) {
    logger.error("❌ DEEPGRAM_API_KEY not set in .env");
    return false;
  }

  try {
    const result = await triggerVoiceResponseDeepgram("Testing Deepgram text to speech");
    
    if (result.success) {
      logger.info("✓ Deepgram TTS service operational");
      return true;
    } else {
      logger.error(`Test failed: ${result.error}`);
      return false;
    }
  } catch (error) {
    logger.error(`Test error: ${error.message}`);
    return false;
  }
}
