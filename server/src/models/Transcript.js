import mongoose from "mongoose";

const transcriptSchema = new mongoose.Schema(
  {
    meetingId: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting", required: true, index: true },
    timestamp: { type: Date, default: Date.now, index: true },
    speaker: { type: String, default: "Unknown" },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

export const Transcript = mongoose.model("Transcript", transcriptSchema);
