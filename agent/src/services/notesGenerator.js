const stopWords = new Set([
  "the",
  "is",
  "a",
  "an",
  "of",
  "to",
  "and",
  "in",
  "for",
  "on",
  "with",
  "this",
  "that",
  "it",
  "are",
]);

export const generateLectureNotes = (transcriptLines) => {
  const combined = transcriptLines.join(" ").trim();
  if (!combined) {
    return {
      summarizedNotes: "No lecture content available yet.",
      keyConcepts: [],
      examTopics: [],
    };
  }

  const tokens = combined
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((token) => token && !stopWords.has(token) && token.length > 3);

  const frequency = tokens.reduce((acc, token) => {
    acc[token] = (acc[token] || 0) + 1;
    return acc;
  }, {});

  const sortedKeywords = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([keyword]) => keyword);

  return {
    summarizedNotes: combined.slice(0, 600),
    keyConcepts: sortedKeywords.slice(0, 3),
    examTopics: sortedKeywords.slice(3, 6),
  };
};
