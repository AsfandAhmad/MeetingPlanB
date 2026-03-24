const LivePanels = ({ transcripts, notes, attendanceLogs, onDownloadSummary, selectedMeetingId }) => {
  return (
    <div className="panels-grid">
      <div className="card">
        <div className="panel-header">
          <h3>Live Transcript</h3>
        </div>
        <div className="scrollbox">
          {transcripts.map((item) => (
            <p key={item._id || `${item.timestamp}-${item.text}`}>
              <strong>{item.speaker || "Speaker"}:</strong> {item.text}
            </p>
          ))}
          {transcripts.length === 0 && <p>No transcript yet.</p>}
        </div>
      </div>

      <div className="card">
        <div className="panel-header">
          <h3>Lecture Notes</h3>
        </div>
        <div className="scrollbox">
          <p>{notes?.summarizedNotes || "No notes generated yet."}</p>
          {!!notes?.keyConcepts?.length && (
            <>
              <h4>Key Concepts</h4>
              <ul>
                {notes.keyConcepts.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {!!notes?.examTopics?.length && (
            <>
              <h4>Exam Topics</h4>
              <ul>
                {notes.examTopics.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="card">
        <div className="panel-header">
          <h3>Attendance Logs</h3>
          <button type="button" disabled={!selectedMeetingId} onClick={onDownloadSummary}>
            Download Summary
          </button>
        </div>
        <div className="scrollbox">
          {attendanceLogs.map((item) => (
            <p key={item._id || item.responseTime}>
              {new Date(item.responseTime).toLocaleTimeString()} - {item.responseTriggered ? "Triggered" : "Not triggered"}
              {item.matchedKeyword ? ` (${item.matchedKeyword})` : ""}
            </p>
          ))}
          {attendanceLogs.length === 0 && <p>No attendance logs yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default LivePanels;
