import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    meetingId: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting", required: true, unique: true },
    summarizedNotes: { type: String, default: "" },
    keyConcepts: [{ type: String }],
    examTopics: [{ type: String }],
  },
  { timestamps: true }
);

export const Note = mongoose.model("Note", noteSchema);
