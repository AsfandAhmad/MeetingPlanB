import mongoose from "mongoose";
import { getAgentSystemStatus } from "../services/agentRegistry.js";

export const getSystemStatus = (req, res) => {
  const agentStatus = getAgentSystemStatus();

  return res.json({
    ok: true,
    mongodb: {
      readyState: mongoose.connection.readyState,
      connected: mongoose.connection.readyState === 1,
    },
    agent: agentStatus,
    serverTime: new Date().toISOString(),
  });
};
