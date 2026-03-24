import { Router } from "express";
import {
  createMeeting,
  downloadMeetingSummary,
  getMeetingArtifacts,
  ingestTranscript,
  listMeetings,
  saveAttendanceLog,
  saveNotes,
  updateMeetingStatus,
  getMeetingWithUserCredentials,
} from "../controllers/meetingController.js";
import { authMiddleware } from "../middleware/auth.js";
import { agentAuthMiddleware } from "../middleware/agentAuth.js";

const router = Router();

router.post("/", authMiddleware, createMeeting);
router.get("/", authMiddleware, listMeetings);
router.patch("/:meetingId/status", authMiddleware, updateMeetingStatus);
router.get("/:meetingId/artifacts", authMiddleware, getMeetingArtifacts);
router.get("/:meetingId/summary", authMiddleware, downloadMeetingSummary);

// Get meeting with user's Google credentials (for agent to use)
router.get("/:meetingId/agent-credentials", agentAuthMiddleware, getMeetingWithUserCredentials);

router.post("/ingest/transcript", agentAuthMiddleware, ingestTranscript);
router.post("/ingest/attendance", agentAuthMiddleware, saveAttendanceLog);
router.post("/ingest/notes", agentAuthMiddleware, saveNotes);

export default router;
