import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    meetingLink: { type: String, required: true, trim: true },
    meetingTitle: { type: String, required: true, trim: true },
    scheduledTime: { type: Date, required: true },
    status: { type: String, enum: ["scheduled", "running", "ended"], default: "scheduled" },
  },
  { timestamps: true }
);

export const Meeting = mongoose.model("Meeting", meetingSchema);
