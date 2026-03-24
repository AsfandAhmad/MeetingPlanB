import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import meetingRoutes from "./routes/meetingRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";
import systemRoutes from "./routes/systemRoutes.js";
import { setSocketServer } from "./services/socket.js";
import {
  registerAgentConnection,
  unregisterAgentConnection,
  updateAgentState,
  getAgentSystemStatus,
} from "./services/agentRegistry.js";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

setSocketServer(io);
app.set("io", io);

io.use((socket, next) => {
  const role = socket.handshake.auth?.role || "client";
  const apiKey = socket.handshake.auth?.apiKey;

  if (role === "agent" && apiKey !== process.env.AGENT_API_KEY) {
    return next(new Error("Unauthorized agent socket"));
  }

  return next();
});

io.on("connection", (socket) => {
  const role = socket.handshake.auth?.role || "client";
  if (role === "agent") {
    socket.join("agents");
    registerAgentConnection(socket.id);
    io.emit("agent:presence", getAgentSystemStatus());
  }

  socket.on("meeting:join", ({ meetingId }) => {
    socket.join(`meeting:${meetingId}`);
  });

  socket.on("meeting:leave", ({ meetingId }) => {
    socket.leave(`meeting:${meetingId}`);
  });

  socket.on("agent:session-status", (payload) => {
    if (role !== "agent") return;

    updateAgentState(socket.id, {
      status: payload?.status || "idle",
      activeMeetingId: payload?.meetingId || null,
    });

    io.emit("agent:presence", getAgentSystemStatus());

    if (payload?.meetingId) {
      io.to(`meeting:${payload.meetingId}`).emit("agent:meeting-status", payload);
    }
  });

  socket.on("disconnect", () => {
    if (role === "agent") {
      unregisterAgentConnection(socket.id);
      io.emit("agent:presence", getAgentSystemStatus());
    }
  });
});

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests from localhost on any port in development
    if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins for development
    }
  }
}));
app.use(express.json({ limit: "5mb" }));

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "ai-class-assistant-server" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/system", systemRoutes);

const port = Number(process.env.PORT || 5000);

const start = async () => {
  await connectDB(process.env.MONGO_URI);
  httpServer.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
};

start();
