import { Meeting } from "../models/Meeting.js";
import { Transcript } from "../models/Transcript.js";
import { Note } from "../models/Note.js";
import { AttendanceLog } from "../models/AttendanceLog.js";
import { emitToMeetingRoom } from "../services/socket.js";
import { User } from "../models/User.js";
import { getConnectedAgentCount } from "../services/agentRegistry.js";

export const createMeeting = async (req, res) => {
  try {
    const { meetingLink, meetingTitle, scheduledTime } = req.body;
    const meeting = await Meeting.create({
      userId: req.user.id,
      meetingLink,
      meetingTitle,
      scheduledTime,
    });
    return res.status(201).json(meeting);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create meeting", error: error.message });
  }
};

export const listMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find({ userId: req.user.id }).sort({ scheduledTime: 1 });
    return res.json(meetings);
  } catch (error) {
    return res.status(500).json({ message: "Failed to list meetings", error: error.message });
  }
};

export const updateMeetingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const io = req.app.get("io");

    if (status === "running" && getConnectedAgentCount() === 0) {
      return res.status(409).json({
        message: "No local AI agent connected. Start the agent service before starting a meeting.",
      });
    }

    const meeting = await Meeting.findOneAndUpdate(
      { _id: req.params.meetingId, userId: req.user.id },
      { status },
      { new: true }
    );

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    emitToMeetingRoom(meeting._id.toString(), "meeting:status", {
      meetingId: meeting._id.toString(),
      status: meeting.status,
    });

    if (status === "running") {
      const user = await User.findById(req.user.id).select("studentName rollNumber responseMessage");
      io.to("agents").emit("agent:start", {
        meetingId: meeting._id.toString(),
        meetingLink: meeting.meetingLink,
        meetingTitle: meeting.meetingTitle,
        scheduledTime: meeting.scheduledTime,
        studentName: user?.studentName || "",
        rollNumber: user?.rollNumber || "",
        responseMessage: user?.responseMessage || "Yes miss, present.",
        platform: meeting.meetingLink.includes("meet.google.com")
          ? "Google Meet"
          : meeting.meetingLink.includes("zoom")
            ? "Zoom"
            : meeting.meetingLink.includes("teams")
              ? "Microsoft Teams"
              : "Browser",
      });
    }

    if (status === "ended") {
      io.to("agents").emit("agent:stop", {
        meetingId: meeting._id.toString(),
      });
    }

    return res.json(meeting);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update meeting status", error: error.message });
  }
};

export const ingestTranscript = async (req, res) => {
  try {
    const { meetingId, text, speaker, timestamp } = req.body;

    const transcript = await Transcript.create({
      meetingId,
      text,
      speaker,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
    });

    emitToMeetingRoom(meetingId, "transcript:new", transcript);

    return res.status(201).json(transcript);
  } catch (error) {
    return res.status(500).json({ message: "Failed to save transcript", error: error.message });
  }
};

export const saveAttendanceLog = async (req, res) => {
  try {
    const { meetingId, responseTriggered, responseTime, matchedKeyword, transcriptText } = req.body;
    const log = await AttendanceLog.create({
      meetingId,
      responseTriggered,
      responseTime,
      matchedKeyword,
      transcriptText,
    });

    emitToMeetingRoom(meetingId, "attendance:new", log);

    return res.status(201).json(log);
  } catch (error) {
    return res.status(500).json({ message: "Failed to save attendance log", error: error.message });
  }
};

export const saveNotes = async (req, res) => {
  try {
    const { meetingId, summarizedNotes, keyConcepts = [], examTopics = [] } = req.body;

    const note = await Note.findOneAndUpdate(
      { meetingId },
      { summarizedNotes, keyConcepts, examTopics },
      { upsert: true, new: true }
    );

    emitToMeetingRoom(meetingId, "notes:update", note);

    return res.json(note);
  } catch (error) {
    return res.status(500).json({ message: "Failed to save notes", error: error.message });
  }
};

export const getMeetingArtifacts = async (req, res) => {
  try {
    const { meetingId } = req.params;

    const [transcripts, notes, attendanceLogs] = await Promise.all([
      Transcript.find({ meetingId }).sort({ timestamp: 1 }),
      Note.findOne({ meetingId }),
      AttendanceLog.find({ meetingId }).sort({ responseTime: -1 }),
    ]);

    return res.json({ transcripts, notes, attendanceLogs });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch meeting artifacts", error: error.message });
  }
};

export const downloadMeetingSummary = async (req, res) => {
  try {
    const { meetingId } = req.params;

    const meeting = await Meeting.findById(meetingId);
    const transcripts = await Transcript.find({ meetingId }).sort({ timestamp: 1 });
    const notes = await Note.findOne({ meetingId });
    const attendanceLogs = await AttendanceLog.find({ meetingId }).sort({ responseTime: 1 });

    const summary = {
      meeting,
      notes,
      attendanceLogs,
      transcripts,
      generatedAt: new Date().toISOString(),
    };

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", `attachment; filename=meeting-${meetingId}-summary.json`);
    return res.send(JSON.stringify(summary, null, 2));
  } catch (error) {
    return res.status(500).json({ message: "Failed to download summary", error: error.message });
  }
};

// Get meeting with user's Google credentials (for agent to auto-login)
export const getMeetingWithUserCredentials = async (req, res) => {
  try {
    const { meetingId } = req.params;

    // Find the meeting
    const meeting = await Meeting.findById(meetingId);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    // Get the user who created this meeting
    const user = await User.findById(meeting.userId).select("email googleEmail googleId authProvider googlePassword");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Only return credentials if user logged in with Google
    if (user.authProvider !== "google") {
      return res.status(400).json({
        message: "User must be logged in with Google to auto-join meetings",
        authProvider: user.authProvider,
      });
    }

    // Check if app password is set
    if (!user.googlePassword) {
      return res.status(400).json({
        message: "Google app password not set. Go to your profile to add it.",
        missingAppPassword: true,
      });
    }

    // Return user's Google credentials for agent to use
    return res.json({
      meetingId: meeting._id.toString(),
      googleEmail: user.googleEmail || user.email,
      googlePassword: user.googlePassword,
      studentName: user.studentName,
      rollNumber: user.rollNumber,
      responseMessage: user.responseMessage,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch credentials", error: error.message });
  }
};
