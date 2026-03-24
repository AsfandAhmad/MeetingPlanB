import mongoose from "mongoose";

const attendanceLogSchema = new mongoose.Schema(
  {
    meetingId: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting", required: true, index: true },
    responseTriggered: { type: Boolean, default: false },
    responseTime: { type: Date, default: Date.now },
    matchedKeyword: { type: String, default: "" },
    transcriptText: { type: String, default: "" },
  },
  { timestamps: true }
);

export const AttendanceLog = mongoose.model("AttendanceLog", attendanceLogSchema);
