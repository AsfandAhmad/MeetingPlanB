export const detectAttendanceCall = ({ text, studentName, rollNumber }) => {
  const normalizedText = (text || "").toLowerCase();
  const normalizedName = (studentName || "").toLowerCase().trim();
  const normalizedRoll = (rollNumber || "").toLowerCase().trim();

  if (normalizedName && normalizedText.includes(normalizedName)) {
    return { detected: true, keyword: studentName };
  }

  if (normalizedRoll && normalizedText.includes(normalizedRoll)) {
    return { detected: true, keyword: rollNumber };
  }

  return { detected: false, keyword: "" };
};
