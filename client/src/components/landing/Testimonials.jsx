import SectionTitle from "./SectionTitle";

const Testimonials = ({ testimonials }) => {
  return (
    <section className="landing-section">
      <div className="landing-wrap">
        <SectionTitle overline="Social Proof" title="Trusted by students in live online classes" />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article key={item.name} className="testimonial-card reveal">
              <p>“{item.quote}”</p>
              <h4>{item.name}</h4>
              <small>{item.role}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
