const SectionTitle = ({ overline, title, subtitle, centered = true }) => {
  return (
    <div className={`section-title ${centered ? "title-centered" : ""}`}>
      {overline ? <span className="section-overline">{overline}</span> : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
};

export default SectionTitle;
