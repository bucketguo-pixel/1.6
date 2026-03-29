import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function EducationPage() {
  return (
    <main>
      <PageHero
        eyebrow="EDUCATION"
        title="Education built the intellectual framework behind how I see systems, markets, and the world."
        text="Each academic stage contributed not only knowledge, but perspective, communication, and analytical structure."
        label="INTELLECTUAL FOUNDATION"
      />

      <Section kicker="1989 – 2005" title="Shanghai American School">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Stage</h3>
            <p>Primary and Secondary Education within an International System</p>
            <ul className="feature-list">
              <li>Full English-language academic environment</li>
              <li>Multicultural daily learning structure</li>
              <li>Early development of independence and global communication ability</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>What I Gained</h3>
            <p>
              This stage developed cross-cultural fluency, self-expression, and
              the confidence to think independently within global settings.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="2006 – 2011" title="London School of Economics and Political Science">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Field of Study</h3>
            <p>Economics and Political Science</p>
            <ul className="feature-list">
              <li>Studied macroeconomics, financial systems, and policy logic</li>
              <li>Worked within a globally respected academic and research environment</li>
              <li>Built a structured understanding of capital, policy, and system behavior</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              Education at this level reinforced two lasting beliefs: the world is
              shaped by systems more than individuals, and investing is ultimately
              a judgment about future structure rather than present appearance.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
