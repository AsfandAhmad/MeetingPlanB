import { Link } from "react-router-dom";
import SectionTitle from "./SectionTitle";

const Pricing = ({ plans }) => {
  return (
    <section id="pricing" className="landing-section alt">
      <div className="landing-wrap">
        <SectionTitle overline="Pricing" title="Flexible plans for every student" />

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article key={plan.name} className={`pricing-card reveal ${plan.featured ? "featured" : ""}`}>
              <h3>{plan.name}</h3>
              <p className="price">
                {plan.price}
                <span>{plan.period}</span>
              </p>
              <ul>
                {plan.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className={`btn ${plan.featured ? "primary" : "ghost"}`} to="/signup">
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
