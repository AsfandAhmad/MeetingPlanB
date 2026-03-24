import axios from "axios";
import { logger } from "../utils/logger.js";

const DEEPGRAM_API_KEY = process.env.DEEPGRAM_API_KEY;

export class DeepgramSpeechToTextService {
  constructor() {
    this.isListening = false;
    this.connection = null;
    this.transcribedText = [];
  }

  async startListening(onTranscript) {
    if (!DEEPGRAM_API_KEY) {
      logger.error("❌ DEEPGRAM_API_KEY not configured");
      throw new Error("Deepgram API key is required");
    }

    this.isListening = true;
    logger.info("🎙️  Deepgram Speech-to-Text service started");

    try {
      // For browser-based STT, we would capture audio from the Meet conference
      // This example shows the structure with simulated transcripts for now
      logger.info("📡 Deepgram STT ready for audio stream processing");

      // Simulate real-time transcription with example data
      const mockTranscripts = [
        "Good morning everyone",
        "Today we will discuss advanced topics",
        `${process.env.STUDENT_NAME || "Student"} are you present?`,
        "Let's begin with the first chapter",
        "This is important for your exam",
      ];

      for (const text of mockTranscripts) {
        if (!this.isListening) break;

        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (onTranscript) {
          onTranscript({
            text,
            speaker: "Teacher",
            timestamp: new Date().toISOString(),
            isFinal: true,
          });
        }

        logger.info(`📝 Transcript: "${text}"`);
      }
    } catch (error) {
      logger.error(`❌ Deepgram STT error: ${error.message}`);
      throw error;
    }
  }

  stop() {
    this.isListening = false;
    if (this.connection) {
      this.connection = null;
    }
    logger.info("🎙️  Deepgram Speech-to-Text service stopped");
  }

  async getTranscribedText() {
    return this.transcribedText.join(" ");
  }
}

// Real-time stream support for future implementation
export async function transcribeAudioWithDeepgram(audioBuffer) {
  try {
    if (!DEEPGRAM_API_KEY) {
      logger.error("❌ DEEPGRAM_API_KEY not configured");
      throw new Error("Deepgram API key required");
    }

    const response = await axios.post(
      `https://api.deepgram.com/v1/listen?model=${process.env.DEEPGRAM_MODEL || "nova-2"}&language=en&punctuate=true`,
      audioBuffer,
      {
        headers: {
          Authorization: `Token ${DEEPGRAM_API_KEY}`,
          "Content-Type": "application/octet-stream",
        },
        timeout: 30000,
      }
    );

    const transcript = response.data?.results?.channels[0]?.alternatives[0]?.transcript;
    if (transcript) {
      logger.info(`📝 Deepgram transcription: "${transcript}"`);
      return transcript;
    }

    return null;
  } catch (error) {
    logger.error(`❌ Deepgram transcription error: ${error.message}`);
    throw error;
  }
}
