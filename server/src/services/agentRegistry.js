const connectedAgents = new Map();
const meetingSessions = new Map();

export const registerAgentConnection = (socketId) => {
  connectedAgents.set(socketId, {
    socketId,
    connectedAt: new Date().toISOString(),
    status: "idle",
    activeMeetingId: null,
    lastHeartbeatAt: new Date().toISOString(),
  });
};

export const unregisterAgentConnection = (socketId) => {
  const agent = connectedAgents.get(socketId);
  if (agent?.activeMeetingId) {
    meetingSessions.delete(agent.activeMeetingId);
  }
  connectedAgents.delete(socketId);
};

export const updateAgentState = (socketId, patch) => {
  const current = connectedAgents.get(socketId);
  if (!current) return null;

  const next = {
    ...current,
    ...patch,
    lastHeartbeatAt: new Date().toISOString(),
  };

  connectedAgents.set(socketId, next);

  if (next.activeMeetingId) {
    meetingSessions.set(next.activeMeetingId, {
      socketId,
      status: next.status,
      lastHeartbeatAt: next.lastHeartbeatAt,
    });
  }

  if (!next.activeMeetingId && current.activeMeetingId) {
    meetingSessions.delete(current.activeMeetingId);
  }

  return next;
};

export const getConnectedAgentCount = () => connectedAgents.size;

export const getAgentSystemStatus = () => ({
  connectedAgents: connectedAgents.size,
  agents: Array.from(connectedAgents.values()),
  activeMeetings: Array.from(meetingSessions.entries()).map(([meetingId, state]) => ({
    meetingId,
    ...state,
  })),
});
