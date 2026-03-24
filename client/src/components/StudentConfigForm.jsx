import { useEffect, useState } from "react";

const StudentConfigForm = ({ user, onSave }) => {
  const [form, setForm] = useState({ studentName: "", rollNumber: "", responseMessage: "" });

  useEffect(() => {
    if (user) {
      setForm({
        studentName: user.studentName || "",
        rollNumber: user.rollNumber || "",
        responseMessage: user.responseMessage || "Yes miss, present.",
      });
    }
  }, [user]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>Student Configuration</h3>
      <input
        placeholder="Student name"
        value={form.studentName}
        onChange={(event) => setForm((prev) => ({ ...prev, studentName: event.target.value }))}
        required
      />
      <input
        placeholder="Roll number"
        value={form.rollNumber}
        onChange={(event) => setForm((prev) => ({ ...prev, rollNumber: event.target.value }))}
        required
      />
      <input
        placeholder="Auto response message"
        value={form.responseMessage}
        onChange={(event) => setForm((prev) => ({ ...prev, responseMessage: event.target.value }))}
        required
      />
      <button type="submit">Save Config</button>
    </form>
  );
};

export default StudentConfigForm;
