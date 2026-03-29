export default function Section({ kicker, title, children }) {
  return (
    <section className="section">
      <div className="shell">
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  );
}
