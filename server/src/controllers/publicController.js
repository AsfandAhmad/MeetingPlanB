import { Meeting } from "../models/Meeting.js";
import { Transcript } from "../models/Transcript.js";
import { Note } from "../models/Note.js";
import { AttendanceLog } from "../models/AttendanceLog.js";

const defaultLandingData = {
  navLinks: [
    { id: "features", label: "Features" },
    { id: "how-it-works", label: "How It Works" },
    { id: "pricing", label: "Pricing" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    headline: "Your AI Assistant for Online Classes",
    subheadline:
      "Automatically attend meetings, respond to attendance calls, and generate lecture notes in real time.",
  },
  features: [
    {
      title: "Auto Attendance",
      description: "AI detects your name or roll number and responds automatically with your configured message.",
      icon: "🎯",
    },
    {
      title: "Lecture Notes",
      description: "Generate concise class notes, key concepts, and exam-focused highlights while class is running.",
      icon: "📝",
    },
    {
      title: "Attendance Logs",
      description: "Track every attendance trigger with timestamped logs and transcript context for verification.",
      icon: "📊",
    },
    {
      title: "Meeting Summaries",
      description: "Export daily and weekly meeting summaries with transcript and notes snapshots.",
      icon: "📦",
    },
  ],
  howItWorks: [
    {
      step: 1,
      title: "Connect meeting link",
      description: "Add your Google Meet, Zoom, or Teams class link from the dashboard.",
    },
    {
      step: 2,
      title: "AI joins and listens",
      description: "Local AI agent opens the meeting, captures audio, and streams transcript events.",
    },
    {
      step: 3,
      title: "AI responds and summarizes",
      description: "On attendance call detection, AI replies and updates notes and logs in real time.",
    },
  ],
  pricing: [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      cta: "Get Started",
      highlights: ["1 active class bot", "Basic transcript", "Daily summary export"],
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      cta: "Start Pro Trial",
      highlights: ["Unlimited classes", "Live notes + key concepts", "Priority response detection"],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      cta: "Contact Sales",
      highlights: ["Team management", "Compliance controls", "Dedicated support"],
    },
  ],
  testimonials: [
    {
      name: "Areeba Khan",
      role: "CS Student",
      quote: "It catches attendance calls reliably and the lecture summaries save me hours every week.",
    },
    {
      name: "Hamza Ali",
      role: "Final Year Student",
      quote: "The transcript + notes combo is like having an always-on class companion.",
    },
    {
      name: "Nimra Ahmed",
      role: "Pre-Med Student",
      quote: "Simple setup, clean dashboard, and very useful for back-to-back online classes.",
    },
  ],
};

export const getLandingData = async (req, res) => {
  try {
    const latestMeeting = await Meeting.findOne().sort({ createdAt: -1 });

    let preview = {
      transcripts: [
        { speaker: "Teacher", text: "Ahmed Khan roll number 42?", timestamp: new Date().toISOString() },
        { speaker: "Teacher", text: "Today we cover addressing modes and RISC-V basics.", timestamp: new Date().toISOString() },
      ],
      notes: {
        summarizedNotes: "Topic: Computer Architecture. Focus on ISA, addressing modes, and register-based execution.",
        keyConcepts: ["Instruction Set Architecture", "Addressing Modes", "RISC-V Registers"],
      },
      attendanceLogs: [{ responseTriggered: true, matchedKeyword: "roll number 42", responseTime: new Date().toISOString() }],
    };

    if (latestMeeting) {
      const [transcripts, note, attendanceLogs] = await Promise.all([
        Transcript.find({ meetingId: latestMeeting._id }).sort({ timestamp: -1 }).limit(6),
        Note.findOne({ meetingId: latestMeeting._id }),
        AttendanceLog.find({ meetingId: latestMeeting._id }).sort({ responseTime: -1 }).limit(6),
      ]);

      preview = {
        transcripts: transcripts.reverse(),
        notes: note || preview.notes,
        attendanceLogs,
      };
    }

    return res.json({ ...defaultLandingData, dashboardPreview: preview });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch landing data", error: error.message });
  }
};

export const submitContact = async (req, res) => {
  const { name, email, message } = req.body || {};
  return res.status(200).json({
    message: "Contact request received",
    submitted: { name, email, message, submittedAt: new Date().toISOString() },
  });
};
