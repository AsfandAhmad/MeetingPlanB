import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";

const DashboardPreview = ({ preview }) => {
  const [streamedTranscripts, setStreamedTranscripts] = useState(preview?.transcripts || []);

  useEffect(() => {
    setStreamedTranscripts(preview?.transcripts || []);
  }, [preview]);

  useEffect(() => {
    if (!preview?.transcripts?.length) return;

    const interval = setInterval(() => {
      setStreamedTranscripts((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [preview]);

  return (
    <section id="dashboard-preview" className="landing-section">
      <div className="landing-wrap">
        <SectionTitle
          overline="Live Dashboard"
          title="Real-time transcript, notes, and attendance logs"
          subtitle="Sample data is loaded from backend and animated to simulate live updates."
        />

        <div className="preview-grid">
          <article className="preview-card reveal">
            <h3>Transcript Preview</h3>
            {streamedTranscripts.map((item, index) => (
              <p key={`${item.text}-${index}`}>
                <strong>{item.speaker || "Teacher"}:</strong> {item.text}
              </p>
            ))}
          </article>

          <article className="preview-card reveal">
            <h3>Notes Panel</h3>
            <p>{preview?.notes?.summarizedNotes || "No notes yet."}</p>
            <ul>
              {(preview?.notes?.keyConcepts || []).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>

          <article className="preview-card reveal">
            <h3>Attendance Logs</h3>
            {(preview?.attendanceLogs || []).map((log, index) => (
              <p key={`${log.responseTime}-${index}`}>
                {log.responseTriggered ? "✅ Triggered" : "⏳ Waiting"}
                {log.matchedKeyword ? ` • ${log.matchedKeyword}` : ""}
              </p>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
