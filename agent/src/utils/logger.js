export const logger = {
  info: (...args) => console.log("[AGENT][INFO]", ...args),
  warn: (...args) => console.warn("[AGENT][WARN]", ...args),
  error: (...args) => console.error("[AGENT][ERROR]", ...args),
};
