export default function PageHero({ eyebrow, title, text, label }) {
  return (
    <section className="page-hero">
      <div className="shell hero-layer">
        <div className="hero-copy narrow">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title">{title}</h1>
          <p className="lead">{text}</p>
        </div>
        <div className="hero-orb hero-orb-sm" />
        {label ? <div className="floating-note">{label}</div> : null}
      </div>
    </section>
  );
}
