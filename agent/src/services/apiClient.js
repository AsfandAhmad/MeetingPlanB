import axios from "axios";

const client = axios.create({
  baseURL: process.env.SERVER_API_URL,
  timeout: 10000,
  headers: {
    "x-agent-key": process.env.AGENT_API_KEY,
  },
});

export const sendTranscript = async ({ meetingId, text, speaker = "Teacher", timestamp }) => {
  await client.post("/meetings/ingest/transcript", { meetingId, text, speaker, timestamp });
};

export const sendAttendance = async ({
  meetingId,
  responseTriggered,
  responseTime,
  matchedKeyword,
  transcriptText,
}) => {
  await client.post("/meetings/ingest/attendance", {
    meetingId,
    responseTriggered,
    responseTime,
    matchedKeyword,
    transcriptText,
  });
};

export const sendNotes = async ({ meetingId, summarizedNotes, keyConcepts, examTopics }) => {
  await client.post("/meetings/ingest/notes", {
    meetingId,
    summarizedNotes,
    keyConcepts,
    examTopics,
  });
};
