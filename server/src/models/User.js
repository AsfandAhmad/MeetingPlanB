import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, default: null }, // Optional for OAuth users

    // OAuth Fields
    googleId: { type: String, unique: true, sparse: true },
    authProvider: { type: String, enum: ["email", "google"], default: "email" },
    profilePicture: { type: String, default: null },
    googleEmail: { type: String, unique: true, sparse: true }, // Email from Google if different
    googlePassword: { type: String, default: null }, // Encrypted app password

    // Student Fields
    studentName: { type: String, default: "" },
    rollNumber: { type: String, default: "" },
    responseMessage: { type: String, default: "Yes miss, present." },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
