import { openAndJoinMeeting } from "./meetingAutomation.js";
import { SpeechToTextService } from "./speechToText.js";
import { detectAttendanceCall } from "./keywordDetector.js";
import { triggerVoiceResponse } from "./voiceResponder.js";
import { generateLectureNotes } from "./notesGenerator.js";
import { sendAttendance, sendNotes, sendTranscript } from "./apiClient.js";
import { logger } from "../utils/logger.js";

export class AgentOrchestrator {
  constructor() {
    this.session = null;
    this.stt = new SpeechToTextService();
    this.buffer = [];
    this.notesTimer = null;
    this.lastResponseAt = 0;
  }

  async startSession(payload) {
    if (this.session?.active) {
      logger.warn("Session already active");
      return;
    }

    this.session = {
      ...payload,
      active: true,
      startedAt: Date.now(),
    };
    this.buffer = [];
    this.lastResponseAt = 0;

    await openAndJoinMeeting(payload);

    this.stt.setMockStream([
      "Today we are discussing computer architecture and instruction sets.",
      "Please focus on addressing modes and register design.",
      `${payload.studentName} roll number ${payload.rollNumber}?`,
      "Next class we cover RISC V and control unit operations.",
    ]);

    this.stt.start(async (transcript) => {
      await this.processTranscript(transcript);
    });

    this.notesTimer = setInterval(async () => {
      await this.flushNotes();
    }, 15000);

    logger.info("Agent session started");
  }

  async stopSession() {
    if (!this.session?.active) return;

    this.session.active = false;
    this.stt.stop();

    if (this.notesTimer) {
      clearInterval(this.notesTimer);
      this.notesTimer = null;
    }

    await this.flushNotes();
    this.session = null;
    this.buffer = [];
    logger.info("Agent session stopped");
  }

  async processTranscript({ text, speaker, timestamp }) {
    if (!this.session?.active) return;

    const { meetingId, studentName, rollNumber, responseMessage } = this.session;

    this.buffer.push(text);
    await sendTranscript({ meetingId, text, speaker, timestamp });

    const detection = detectAttendanceCall({ text, studentName, rollNumber });
    const now = Date.now();

    if (detection.detected && now - this.lastResponseAt > 10000) {
      this.lastResponseAt = now;
      await triggerVoiceResponse(responseMessage);

      await sendAttendance({
        meetingId,
        responseTriggered: true,
        responseTime: new Date().toISOString(),
        matchedKeyword: detection.keyword,
        transcriptText: text,
      });
    }
  }

  async flushNotes() {
    if (!this.session?.meetingId) return;

    const notes = generateLectureNotes(this.buffer);
    await sendNotes({
      meetingId: this.session.meetingId,
      summarizedNotes: notes.summarizedNotes,
      keyConcepts: notes.keyConcepts,
      examTopics: notes.examTopics,
    });
  }
}
