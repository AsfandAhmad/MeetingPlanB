import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./SetupGooglePassword.css";

const SetupGooglePassword = () => {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [appPassword, setAppPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/users/google-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ googlePassword: appPassword }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to save app password");
      }

      setSuccess(true);
      setTimeout(() => navigate("/app"), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.authProvider !== "google") {
    return (
      <div className="setup-container">
        <div className="setup-error">
          <h2>⚠️ Google Login Required</h2>
          <p>This page is only for users who logged in with Google.</p>
          <button onClick={() => navigate("/login")}>Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="setup-container">
      <div className="setup-card">
        <div className="setup-header">
          <h1>🔐 Setup Google App Password</h1>
          <p className="subtitle">
            Required for the AI agent to auto-join meetings on your behalf
          </p>
        </div>

        {success ? (
          <div className="success-message">
            ✅ App password saved successfully! Redirecting...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="setup-form">
            <div className="form-group">
              <label htmlFor="appPassword">Google App Password</label>
              <input
                id="appPassword"
                type="password"
                placeholder="Enter your 16-character app password"
                value={appPassword}
                onChange={(e) => setAppPassword(e.target.value)}
                disabled={loading}
                required
              />
              <p className="hint">
                💡 <strong>How to get it:</strong>
                <br />
                1. Go to <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">
                  myaccount.google.com
                </a>
                <br />
                2. Click "Security" → "App passwords"
                <br />
                3. Select "Mail" and "Windows Computer"
                <br />
                4. Copy the 16-character password (without spaces)
              </p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              type="submit"
              disabled={loading || !appPassword}
              className="submit-btn"
            >
              {loading ? "Saving..." : "Save App Password"}
            </button>

            <p className="security-note">
              🔒 Your app password is stored securely and only used by the AI agent
              to auto-join meetings on your behalf.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default SetupGooglePassword;
