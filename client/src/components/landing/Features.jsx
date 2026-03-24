import SectionTitle from "./SectionTitle";

const Features = ({ features }) => {
  return (
    <section id="features" className="landing-section">
      <div className="landing-wrap">
        <SectionTitle
          overline="Features"
          title="Everything you need for online class automation"
          subtitle="From attendance response to real-time notes, all in one workspace."
        />

        <div className="feature-grid">
          {features.map((item, index) => (
            <article key={item.title} className="feature-card reveal" style={{ animationDelay: `${index * 120}ms` }}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
