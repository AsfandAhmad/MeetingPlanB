import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="landing-wrap cta-card">
        <div>
          <h2>Start using your AI Class Assistant today</h2>
          <p>Automate attendance responses and keep lecture notes organized in one place.</p>
        </div>
        <Link className="btn primary big" to="/signup">
          Start Free Trial
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
