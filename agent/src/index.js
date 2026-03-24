import "dotenv/config";
import { io } from "socket.io-client";
import { RealAgentOrchestrator as AgentOrchestrator } from "./services/realAgentOrchestrator.js";
import { logger } from "./utils/logger.js";

const orchestrator = new AgentOrchestrator();

const socket = io(process.env.SERVER_SOCKET_URL, {
  transports: ["websocket"],
  autoConnect: true,
  auth: { apiKey: process.env.AGENT_API_KEY, role: "agent" },
});

socket.on("connect", () => {
  logger.info("Connected to server socket", socket.id);
});

socket.on("disconnect", () => {
  logger.warn("Disconnected from server socket");
});

socket.on("agent:start", async (payload) => {
  try {
    socket.emit("agent:session-status", {
      meetingId: payload?.meetingId,
      status: "starting",
    });

    await orchestrator.startSession(payload);

    socket.emit("agent:session-status", {
      meetingId: payload?.meetingId,
      status: "running",
    });
  } catch (error) {
    socket.emit("agent:session-status", {
      meetingId: payload?.meetingId,
      status: "error",
      message: error.message,
    });
    logger.error("Failed to start session", error.message);
  }
});

socket.on("agent:stop", async (payload) => {
  try {
    await orchestrator.stopSession();

    socket.emit("agent:session-status", {
      meetingId: payload?.meetingId,
      status: "stopped",
    });
  } catch (error) {
    logger.error("Failed to stop session", error.message);
  }
});

process.on("SIGINT", async () => {
  await orchestrator.stopSession();
  process.exit(0);
});
