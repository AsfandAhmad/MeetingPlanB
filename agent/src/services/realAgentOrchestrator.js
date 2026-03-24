import axios from "axios";
import { joinGoogleMeet, closeMeeting, setMicrophoneState } from "./realMeetingAutomation.js";
import { DeepgramSpeechToTextService } from "./deepgramSTT.js";
import { triggerVoiceResponseDeepgram } from "./deepgramTTS.js";
import { detectAttendanceCall } from "./keywordDetector.js";
import { generateLectureNotes } from "./notesGenerator.js";
import { sendAttendance, sendNotes, sendTranscript } from "./apiClient.js";
import { logger } from "../utils/logger.js";

// Fallback to mock if real doesn't work
import { SpeechToTextService as MockSpeechToText } from "./speechToText.js";

export class RealAgentOrchestrator {
  constructor() {
    this.session = null;
    this.stt = null;
    this.page = null; // Store page reference for mic control
    this.buffer = [];
    this.notesTimer = null;
    this.lastResponseAt = 0;
    this.useMockData = false;
    this.micState = {
      enabled: false,
      lastToggled: null,
    };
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

    try {
      // Try to join Google Meet
      logger.info("🚀 Starting real agent session...");

      // Fetch user's Google credentials from server
      let googleEmail = process.env.GOOGLE_EMAIL; // Fallback to env var
      let googlePassword = process.env.GOOGLE_PASSWORD;

      try {
        logger.info("📡 Fetching user credentials from server...");
        const credentialsResponse = await axios.get(
          `${process.env.SERVER_API_URL}/meetings/${payload.meetingId}/agent-credentials`,
          {
            headers: {
              "x-agent-key": process.env.AGENT_API_KEY,
            },
          }
        );

        googleEmail = credentialsResponse.data.googleEmail;
        googlePassword = credentialsResponse.data.googlePassword || googlePassword;
        logger.info(`✓ Using user's Gmail: ${googleEmail}`);
      } catch (error) {
        logger.warn(`Failed to fetch user credentials: ${error.message}`);
        logger.info("Falling back to environment variables");
      }

      const meetingResult = await joinGoogleMeet({
        meetingLink: payload.meetingLink,
        studentName: payload.studentName,
        responseMessage: payload.responseMessage,
        googleEmail,
        googlePassword,
      });

      if (!meetingResult.connectedToMeeting) {
        const modeMessage = meetingResult.joinState?.pendingApproval
          ? "Meeting join is pending host approval or join button was not found"
          : "Meeting was not connected";
        throw new Error(`MEETING_NOT_CONNECTED: ${modeMessage}`);
      }

      logger.info("✅ Meeting connected successfully");

      // Store page reference for mic control
      this.page = meetingResult.page;

      const hasDeepgramKey = !!process.env.DEEPGRAM_API_KEY;

      if (hasDeepgramKey) {
        logger.info("✓ Deepgram API configured; initializing STT...");
        this.stt = new DeepgramSpeechToTextService();

        try {
          await this.stt.startListening(async (transcript) => {
            await this.processTranscript(transcript);
          });
          logger.info("✓ Deepgram real services initialized");
        } catch (error) {
          logger.warn(`⚠️  Deepgram STT failed: ${error.message}; falling back to mock`);
          this.useMockData = true;
          this.stt = new MockSpeechToText();
          this.stt.setMockStream([
            "Good morning everyone",
            "Today we will discuss advanced topics",
            `${payload.studentName} are you present?`,
            "Let's begin with the first chapter",
            "This is important for your exam",
          ]);
          this.stt.start(async (transcript) => {
            await this.processTranscript(transcript);
          });
          logger.info("✓ Fallback to mock speech processing initialized");
        }
      } else {
        logger.warn("⚠️  DEEPGRAM_API_KEY not configured; using mock speech stream");
        this.useMockData = true;
        this.stt = new MockSpeechToText();
        this.stt.setMockStream([
          "Good morning everyone",
          "Today we will discuss advanced topics",
          `${payload.studentName} are you present?`,
          "Let's begin with the first chapter",
          "This is important for your exam",
        ]);
        this.stt.start(async (transcript) => {
          await this.processTranscript(transcript);
        });
        logger.info("✓ Meeting joined with mock speech processing fallback");
      }
    } catch (error) {
      logger.error(`Failed to start real services: ${error.message}`);

      const allowMockFallback = process.env.ALLOW_MOCK_FALLBACK === "true";
      if (!allowMockFallback) {
        logger.error("❌ Mock fallback disabled; reporting real failure");
        await closeMeeting().catch(() => null);
        throw error;
      }

      logger.warn("⏸️  Falling back to mock data (ALLOW_MOCK_FALLBACK=true)...");
      this.useMockData = true;
      this.stt = new MockSpeechToText();
      this.stt.setMockStream([
        "Good morning everyone",
        "Today we will discuss advanced topics",
        `${payload.studentName} are you present?`,
        "Let's begin with the first chapter",
        "This is important for your exam",
      ]);
      this.stt.start(async (transcript) => {
        await this.processTranscript(transcript);
      });
      logger.info("✓ Fallback to mock data initialized");
    }

    // Generate notes periodically
    this.notesTimer = setInterval(async () => {
      await this.flushNotes();
    }, 15000);

    logger.info("✓ Agent session started successfully");
  }

  async stopSession() {
    if (!this.session?.active) return;

    this.session.active = false;

    if (this.stt) {
      this.stt.stop();
    }

    if (this.notesTimer) {
      clearInterval(this.notesTimer);
      this.notesTimer = null;
    }

    await this.flushNotes();

    // Close meeting
    try {
      if (!this.useMockData) {
        await closeMeeting();
      }
    } catch (error) {
      logger.error(`Error closing meeting: ${error.message}`);
    }

    // Clear page reference
    this.page = null;
    this.micState.enabled = false;

    this.session = null;
    this.buffer = [];

    logger.info("✓ Agent session stopped");
  }

  async processTranscript({ text, speaker, timestamp }) {
    if (!this.session?.active) return;

    const { meetingId, studentName, rollNumber, responseMessage } =
      this.session;

    this.buffer.push(text);

    try {
      await sendTranscript({ meetingId, text, speaker, timestamp });
    } catch (error) {
      logger.error(`Failed to send transcript: ${error.message}`);
    }

    // Detect attendance
    const detection = detectAttendanceCall({ text, studentName, rollNumber });
    const now = Date.now();

    if (detection.detected && now - this.lastResponseAt > 10000) {
      this.lastResponseAt = now;

      logger.info(`✓ Detected: "${detection.keyword}"`);
      logger.info(`📢 Responding with: "${responseMessage}"`);

      // Step 1: Enable microphone 300ms before response
      if (this.page && !this.useMockData) {
        await setMicrophoneState(this.page, true);
        this.micState.enabled = true;
        this.micState.lastToggled = Date.now();
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      // Step 2: Speak response via Deepgram
      try {
        const voiceResult = await triggerVoiceResponseDeepgram(responseMessage);
        if (voiceResult.success) {
          logger.info("✓ Voice response completed via Deepgram");
        } else {
          logger.warn(`Voice response warning: ${voiceResult.error}`);
        }
      } catch (error) {
        logger.error(`Failed to trigger voice response: ${error.message}`);
      }

      // Step 3: Wait for response to complete (estimate 3 seconds)
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Step 4: Disable microphone after response
      if (this.page && !this.useMockData) {
        await setMicrophoneState(this.page, false);
        this.micState.enabled = false;
        this.micState.lastToggled = Date.now();
      }

      // Step 5: Log attendance
      try {
        await sendAttendance({
          meetingId,
          responseTriggered: true,
          responseTime: new Date().toISOString(),
          matchedKeyword: detection.keyword,
          transcriptText: text,
        });

        logger.info("✓ Attendance logged");
      } catch (error) {
        logger.error(`Failed to send attendance: ${error.message}`);
      }
    }
  }

  async flushNotes() {
    if (!this.session?.meetingId) return;

    const notes = generateLectureNotes(this.buffer);

    try {
      await sendNotes({
        meetingId: this.session.meetingId,
        summarizedNotes: notes.summarizedNotes,
        keyConcepts: notes.keyConcepts,
        examTopics: notes.examTopics,
      });
    } catch (error) {
      logger.error(`Failed to send notes: ${error.message}`);
    }
  }
}
