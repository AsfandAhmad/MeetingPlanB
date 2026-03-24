import { useState } from "react";

const MeetingForm = ({ onCreate }) => {
  const [form, setForm] = useState({ meetingTitle: "", meetingLink: "", scheduledTime: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    onCreate(form);
    setForm({ meetingTitle: "", meetingLink: "", scheduledTime: "" });
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>Schedule Meeting</h3>
      <input
        placeholder="Meeting title"
        value={form.meetingTitle}
        onChange={(event) => setForm((prev) => ({ ...prev, meetingTitle: event.target.value }))}
        required
      />
      <input
        placeholder="Meeting link"
        value={form.meetingLink}
        onChange={(event) => setForm((prev) => ({ ...prev, meetingLink: event.target.value }))}
        required
      />
      <input
        type="datetime-local"
        value={form.scheduledTime}
        onChange={(event) => setForm((prev) => ({ ...prev, scheduledTime: event.target.value }))}
        required
      />
      <button type="submit">Add Meeting</button>
    </form>
  );
};

export default MeetingForm;
