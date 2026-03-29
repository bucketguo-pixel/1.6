import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function PhilosophyPage() {
  return (
    <main>
      <PageHero
        eyebrow="PHILOSOPHY"
        title="My philosophy is built on clarity of thought, discipline of action, and respect for long-term value."
        text="A worldview shaped by uncertainty, a value system shaped by responsibility, and a view of relationships shaped by emotional maturity."
        label="WORLDVIEW · VALUES · RELATIONSHIPS"
      />

      <Section kicker="PHILOSOPHY" title="Worldview">
        <div className="text-panel">
          <p>
            I believe uncertainty is a permanent feature of both markets and life.
            The objective is not to eliminate uncertainty, but to move through it
            with better judgment. Stability is useful, but adaptability is stronger.
            Over time, I have become more convinced that real advantage comes from
            seeing clearly, thinking structurally, and remaining calm when conditions shift.
          </p>
        </div>
      </Section>

      <Section kicker="PHILOSOPHY" title="Values">
        <div className="summary-grid">
          <article className="feature-card"><h3>Clarity</h3><p>Seeing beyond noise and focusing on what matters structurally.</p></article>
          <article className="feature-card"><h3>Discipline</h3><p>Choosing process and consistency over emotional reaction.</p></article>
          <article className="feature-card"><h3>Responsibility</h3><p>Understanding that value creation also carries obligation.</p></article>
        </div>
      </Section>

      <Section kicker="PHILOSOPHY" title="Relationships">
        <div className="text-panel">
          <p>
            My understanding of relationships has become more practical and mature.
            I value honesty, mutual respect, emotional steadiness, and consistency.
            Sustainable relationships — personal or professional — are rarely built
            on intensity alone. They are built on accountability, trust, and the
            ability to remain grounded together.
          </p>
        </div>
      </Section>
    </main>
  );
}
