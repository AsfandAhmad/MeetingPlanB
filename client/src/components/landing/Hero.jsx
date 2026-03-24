const Hero = () => {
  return (
    <section className="hero-section hero-dark meeting-hero">
      <div className="landing-wrap hero-content">
        <div className="hero-text-block">
          <h1 className="hero-heading">AI Meeting Attendance Assistant</h1>
          <p className="hero-description">
            Attend your online classes automatically. Intelligent note-taking. Automatic attendance marking. Never miss a lecture again.
          </p>

          <div className="hero-features-grid">
            <div className="feature-item">
              <div className="feature-icon">✅</div>
              <h3>Auto Attendance</h3>
              <p>Detects when your name is called in class and marks attendance automatically</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📝</div>
              <h3>Smart Notes</h3>
              <p>AI generates comprehensive lecture notes with key concepts and exam topics</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <h3>Live Transcripts</h3>
              <p>Real-time transcript capture of all classroom discussions</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📥</div>
              <h3>Download Reports</h3>
              <p>Export complete meeting summaries with attendance logs and notes</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="meeting-dashboard-preview">
            <div className="preview-header">
              <span className="status-dot online"></span>
              <span className="preview-title">Meeting in Progress</span>
            </div>
            <div className="preview-content">
              <div className="preview-transcript">
                <div className="transcript-item teacher">
                  <span className="speaker">Teacher:</span> John Doe, are you present?
                </div>
                <div className="transcript-item student">
                  <span className="speaker">System:</span> Attendance marked ✓
                </div>
                <div className="transcript-item teacher">
                  <span className="speaker">Teacher:</span> Today we'll cover binary trees and their traversal methods...
                </div>
              </div>
              <div className="preview-notes">
                <div className="notes-header">📋 Generated Notes</div>
                <div className="notes-content">
                  <p className="notes-summary">Binary trees are fundamental data structures used in computer science for efficient data organization and retrieval...</p>
                  <div className="concepts">
                    <span className="concept-tag">Binary Tree</span>
                    <span className="concept-tag">Tree Traversal</span>
                    <span className="concept-tag">Data Structure</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
