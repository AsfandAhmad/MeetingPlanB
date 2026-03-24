import SectionTitle from "./SectionTitle";

const HowItWorks = ({ steps }) => {
  return (
    <section id="how-it-works" className="landing-section alt">
      <div className="landing-wrap">
        <SectionTitle overline="How It Works" title="Three steps to automate attendance" />

        <div className="steps-grid">
          {steps.map((step) => (
            <article key={step.step} className="step-card reveal">
              <div className="step-badge">{step.step}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
