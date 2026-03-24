const MeetingList = ({ meetings, onStart, onStop, onSelect, selectedMeetingId, agentOnline }) => {
  return (
    <div className="card">
      <h3>Meetings</h3>
      <div className="list">
        {meetings.map((meeting) => (
          <div
            key={meeting._id}
            className={`meeting-item ${selectedMeetingId === meeting._id ? "active" : ""}`}
            onClick={() => onSelect(meeting)}
          >
            <div>
              <strong>{meeting.meetingTitle}</strong>
              <p>{new Date(meeting.scheduledTime).toLocaleString()}</p>
              <small>{meeting.status}</small>
            </div>
            <div className="actions">
              <button
                type="button"
                disabled={!agentOnline || meeting.status === "running"}
                onClick={(event) => {
                  event.stopPropagation();
                  onStart(meeting);
                }}
              >
                Start
              </button>
              <button
                type="button"
                disabled={meeting.status !== "running"}
                onClick={(event) => {
                  event.stopPropagation();
                  onStop(meeting);
                }}
              >
                Stop
              </button>
            </div>
          </div>
        ))}
        {meetings.length === 0 && <p>No meetings scheduled yet.</p>}
      </div>
    </div>
  );
};

export default MeetingList;
