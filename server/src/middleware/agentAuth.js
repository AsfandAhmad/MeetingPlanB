export const agentAuthMiddleware = (req, res, next) => {
  const incomingKey = req.headers["x-agent-key"];
  if (!incomingKey || incomingKey !== process.env.AGENT_API_KEY) {
    return res.status(401).json({ message: "Unauthorized agent" });
  }
  return next();
};
