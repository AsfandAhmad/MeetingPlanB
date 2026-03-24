import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import MeetingForm from "../components/MeetingForm";
import StudentConfigForm from "../components/StudentConfigForm";
import MeetingList from "../components/MeetingList";
import LivePanels from "../components/LivePanels";
import SystemStatusBar from "../components/SystemStatusBar";

const socket = io(import.meta.env.VITE_SOCKET_URL, { autoConnect: false });

const DashboardPage = () => {
  const { user, logout, setUser } = useAuth();
  const [meetings, setMeetings] = useState([]);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [transcripts, setTranscripts] = useState([]);
  const [notes, setNotes] = useState(null);
  const [attendanceLogs, setAttendanceLogs] = useState([]);
  const [systemStatus, setSystemStatus] = useState(null);
  const [feedback, setFeedback] = useState("");

  const selectedMeetingId = useMemo(() => selectedMeeting?._id, [selectedMeeting]);

  const loadMeetings = async () => {
    const { data } = await api.get("/meetings");
    setMeetings(data);
  };

  const loadArtifacts = async (meetingId) => {
    const { data } = await api.get(`/meetings/${meetingId}/artifacts`);
    setTranscripts(data.transcripts || []);
    setNotes(data.notes || null);
    setAttendanceLogs(data.attendanceLogs || []);
  };

  const loadSystemStatus = async () => {
    const { data } = await api.get("/system/status");
    setSystemStatus(data);
  };

  const handleCreateMeeting = async (payload) => {
    await api.post("/meetings", payload);
    await loadMeetings();
  };

  const handleStudentConfigSave = async (payload) => {
    const { data } = await api.put("/users/student-config", payload);
    setUser(data);
  };

  const handleStart = async (meeting) => {
    try {
      setFeedback("");
      const { data } = await api.patch(`/meetings/${meeting._id}/status`, { status: "running" });
      if (selectedMeetingId && selectedMeetingId !== meeting._id) {
        socket.emit("meeting:leave", { meetingId: selectedMeetingId });
      }
      setSelectedMeeting(data);
      socket.emit("meeting:join", { meetingId: meeting._id });
      await Promise.all([loadMeetings(), loadArtifacts(meeting._id), loadSystemStatus()]);
      setFeedback("Meeting started and agent command sent.");
    } catch (error) {
      setFeedback(error?.response?.data?.message || "Failed to start meeting.");
      await loadSystemStatus();
    }
  };

  const handleStop = async (meeting) => {
    try {
      setFeedback("");
      const { data } = await api.patch(`/meetings/${meeting._id}/status`, { status: "ended" });
      await Promise.all([loadMeetings(), loadArtifacts(meeting._id), loadSystemStatus()]);
      setSelectedMeeting(data);
      socket.emit("meeting:join", { meetingId: meeting._id });
      setFeedback("Meeting stopped and agent command sent.");
    } catch (error) {
      setFeedback(error?.response?.data?.message || "Failed to stop meeting.");
    }
  };

  const handleSelectMeeting = async (meeting) => {
    if (selectedMeetingId) {
      socket.emit("meeting:leave", { meetingId: selectedMeetingId });
    }

    setSelectedMeeting(meeting);
    socket.emit("meeting:join", { meetingId: meeting._id });
    await loadArtifacts(meeting._id);
  };

  const handleDownloadSummary = async () => {
    if (!selectedMeetingId) return;

    const response = await api.get(`/meetings/${selectedMeetingId}/summary`, {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/json" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `meeting-${selectedMeetingId}-summary.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  useEffect(() => {
    socket.connect();

    socket.on("transcript:new", (item) => {
      setTranscripts((prev) => [...prev, item]);
    });

    socket.on("attendance:new", (item) => {
      setAttendanceLogs((prev) => [item, ...prev]);
    });

    socket.on("notes:update", (item) => {
      setNotes(item);
    });

    socket.on("meeting:status", (event) => {
      setMeetings((prev) =>
        prev.map((meeting) => (meeting._id === event.meetingId ? { ...meeting, status: event.status } : meeting))
      );
    });

    socket.on("agent:presence", (status) => {
      setSystemStatus((prev) => ({ ...prev, agent: status }));
    });

    socket.on("agent:meeting-status", (event) => {
      setFeedback(`Agent status: ${event.status}`);
    });

    return () => {
      socket.off("transcript:new");
      socket.off("attendance:new");
      socket.off("notes:update");
      socket.off("meeting:status");
      socket.off("agent:presence");
      socket.off("agent:meeting-status");
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    loadMeetings();
    loadSystemStatus();
  }, []);

  return (
    <div className="dashboard">
      <header className="header card">
        <div>
          <h2>AI Online Class Assistant</h2>
          <p>{user?.name}</p>
        </div>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </header>

      <SystemStatusBar systemStatus={systemStatus} feedback={feedback} />

      <div className="top-grid">
        <MeetingForm onCreate={handleCreateMeeting} />
        <StudentConfigForm user={user} onSave={handleStudentConfigSave} />
      </div>

      <MeetingList
        meetings={meetings}
        onStart={handleStart}
        onStop={handleStop}
        onSelect={handleSelectMeeting}
        selectedMeetingId={selectedMeetingId}
        agentOnline={(systemStatus?.agent?.connectedAgents || 0) > 0}
      />

      <LivePanels
        transcripts={transcripts}
        notes={notes}
        attendanceLogs={attendanceLogs}
        selectedMeetingId={selectedMeetingId}
        onDownloadSummary={handleDownloadSummary}
      />
    </div>
  );
};

export default DashboardPage;
