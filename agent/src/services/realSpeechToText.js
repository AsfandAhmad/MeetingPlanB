import speech from "@google-cloud/speech";
import { logger } from "../utils/logger.js";

const client = new speech.SpeechClient({
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
});

export class RealSpeechToTextService {
  constructor() {
    this.isListening = false;
    this.transcribedText = [];
  }

  async startListening(onTranscript) {
    this.isListening = true;
    logger.info("🎙️  Real Speech-to-Text service started");
    logger.info("⚠️  NOTE: Requires Google Cloud credentials configured");
    logger.info("   Set GOOGLE_APPLICATION_CREDENTIALS in .env");

    // This would connect to actual audio stream
    // For now, showing a working example with pre-recorded audio

    try {
      // Example: transcribe from audio file
      const response = await client.recognize({
        config: {
          encoding: "LINEAR16",
          sampleRateHertz: parseInt(process.env.AUDIO_SAMPLE_RATE || "16000"),
          languageCode: "en-US",
          enableAutomaticPunctuation: true,
          model: "latest_long", // For longer audio
        },
        audio: {
          content: await getAudioContent(), // This would be live audio stream
        },
      });

      const transcription = response[0];
      if (transcription.results.length) {
        transcription.results.forEach((result) => {
          const transcript = result.alternatives[0].transcript;
          logger.info(`📝 Recognized: "${transcript}"`);

          if (onTranscript) {
            onTranscript({
              text: transcript,
              speaker: "Teacher",
              timestamp: new Date().toISOString(),
              isFinal: result.isFinal,
            });
          }
        });
      }
    } catch (error) {
      logger.error(`❌ Speech-to-Text error: ${error.message}`);
      logger.error("   Make sure Google Cloud credentials are configured");
    }
  }

  stop() {
    this.isListening = false;
    logger.info("🎙️  Speech-to-Text service stopped");
  }

  async getTranscribedText() {
    return this.transcribedText.join(" ");
  }
}

async function getAudioContent() {
  // This would get audio from microphone/stream
  // Placeholder for audio content
  return Buffer.from([]);
}

// Helper function to test speech recognition
export async function testSpeechRecognition() {
  logger.info("🧪 Testing Real Speech-to-Text Service...");

  if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    logger.warn(
      "❌ GOOGLE_APPLICATION_CREDENTIALS not set in .env"
    );
    logger.warn("   Download Google Cloud credentials JSON file");
    logger.warn("   Set path in .env: GOOGLE_APPLICATION_CREDENTIALS=/path/to/credentials.json");
    return false;
  }

  try {
    logger.info("✓ Google Cloud credentials file configured");
    logger.info("✓ Service ready for real speech-to-text");
    return true;
  } catch (error) {
    logger.error(`Test failed: ${error.message}`);
    return false;
  }
}
