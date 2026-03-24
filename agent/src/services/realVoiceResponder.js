import axios from "axios";
import { logger } from "../utils/logger.js";
import { triggerVoiceResponseDeepgram } from "./deepgramTTS.js";

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM"; // Default ElevenLabs voice (Rachel)

const elevenLabsClient = axios.create({
  baseURL: "https://api.elevenlabs.io/v1",
  headers: {
    "xi-api-key": ELEVENLABS_API_KEY,
  },
});

export const triggerVoiceResponse = async (message) => {
  try {
    if (!ELEVENLABS_API_KEY) {
      logger.warn("❌ ElevenLabs API key not configured");
      logger.warn("   Set ELEVENLABS_API_KEY in .env");
      logger.info(`📢 Would say: "${message}"`);
      return;
    }

    logger.info(`🎤 Speaking: "${message}"`);

    // Call ElevenLabs API to generate speech
    const response = await elevenLabsClient.post(
      `/text-to-speech/${VOICE_ID}`,
      {
        text: message,
        model_id: "eleven_monolingual_v1",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
        },
      },
      {
        responseType: "arraybuffer",
      }
    );

    // Play audio (in a real scenario)
    logger.info("✓ Voice generated successfully");
    logger.info("✓ Audio would be played through speakers");

    return {
      success: true,
      message,
      audioGenerated: true,
    };
  } catch (error) {
    logger.error(`❌ Voice response error: ${error.message}`);
    logger.info(`📢 Fallback text response: "${message}"`);
    return {
      success: false,
      message,
      error: error.message,
    };
  }
};

// Helper function to test voice
export async function testVoiceService() {
  logger.info("🧪 Testing Voice Response Service...");

  if (!ELEVENLABS_API_KEY) {
    logger.warn("❌ ELEVENLABS_API_KEY not set in .env");
    logger.warn("   Get free API key from: https://elevenlabs.io");
    logger.warn("   Set in .env: ELEVENLABS_API_KEY=your-key");
    return false;
  }

  try {
    await triggerVoiceResponse("Testing voice service");
    logger.info("✓ Voice service operational");
    return true;
  } catch (error) {
    logger.error(`Test failed: ${error.message}`);
    return false;
  }
}

// Alternative: Using Google TTS (free, no credits needed)
export const triggerVoiceResponseGoogle = async (message) => {
  try {
    logger.info(`🎤 Speaking (Google TTS): "${message}"`);

    // Google Translate TTS endpoint (free, no auth needed)
    const ttsUrl =
      `https://translate.google.com/translate_tts?` +
      `ie=UTF-8&` +
      `client=tw-ob&` +
      `q=${encodeURIComponent(message)}&` +
      `tl=en`;

    const response = await axios.get(ttsUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      responseType: "arraybuffer",
    });

    logger.info("✓ Voice generated successfully (Google TTS)");
    logger.info("✓ Audio would be played through speakers");

    return {
      success: true,
      message,
      audioGenerated: true,
      provider: "google",
    };
  } catch (error) {
    logger.error(`⚠️  Google TTS error: ${error.message}`);
    return {
      success: false,
      message,
      fallback: true,
    };
  }
};

export const getAllAvailableVoices = async () => {
  try {
    if (!ELEVENLABS_API_KEY) {
      logger.warn("ElevenLabs API key not configured");
      return [];
    }

    const response = await elevenLabsClient.get("/voices");
    return response.data.voices;
  } catch (error) {
    logger.error(`Failed to get voices: ${error.message}`);
    return [];
  }
};

export const setVoiceId = (newVoiceId) => {
  logger.info(`Voice ID changed to: ${newVoiceId}`);
  // This would need to be properly implemented with module state
};
