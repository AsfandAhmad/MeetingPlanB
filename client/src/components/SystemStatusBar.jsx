const SystemStatusBar = ({ systemStatus, feedback }) => {
  const connectedAgents = systemStatus?.agent?.connectedAgents || 0;
  const mongodbConnected = systemStatus?.mongodb?.connected;

  return (
    <div className="card status-bar">
      <div className="status-pill-group">
        <span className={`status-pill ${mongodbConnected ? "ok" : "warn"}`}>
          DB: {mongodbConnected ? "Connected" : "Unavailable"}
        </span>
        <span className={`status-pill ${connectedAgents > 0 ? "ok" : "warn"}`}>
          Agent: {connectedAgents > 0 ? `${connectedAgents} online` : "Offline"}
        </span>
      </div>
      <p>{feedback || "Use Start only when the local agent is online."}</p>
    </div>
  );
};

export default SystemStatusBar;
