import { logger } from "../utils/logger.js";

export class SpeechToTextService {
  constructor() {
    this.intervalRef = null;
    this.mockStream = [];
  }

  setMockStream(lines) {
    this.mockStream = lines;
  }

  start(onTranscript) {
    logger.info("Speech recognition started (Whisper integration point)");
    let index = 0;

    this.intervalRef = setInterval(() => {
      if (index >= this.mockStream.length) {
        index = 0;
      }

      if (this.mockStream.length > 0) {
        onTranscript({
          text: this.mockStream[index],
          speaker: "Teacher",
          timestamp: new Date().toISOString(),
        });
        index += 1;
      }
    }, 4000);
  }

  stop() {
    if (this.intervalRef) {
      clearInterval(this.intervalRef);
      this.intervalRef = null;
    }
    logger.info("Speech recognition stopped");
  }
}
