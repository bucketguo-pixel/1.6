import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT"
        title="A global profile shaped by culture, discipline, and the ability to grow through complexity."
        text="Raised between Chinese and British influences, educated in international systems, and refined through both financial and personal turning points."
        label="AIDA INTRODUCTION"
      />

      <Section kicker="ABOUT" title="Executive Introduction">
        <div className="stack-panel">
          <p><strong>Attention —</strong> A cross-cultural investor and asset management practitioner with international education, professional discipline, and long-term strategic focus.</p>
          <p><strong>Interest —</strong> From London’s financial system to commercial practice in the United States, I have developed experience across both institutional and entrepreneurial environments.</p>
          <p><strong>Desire —</strong> My work is grounded in clarity, risk awareness, and the understanding that wealth is not only capital — it is optionality, resilience, and the ability to protect the future.</p>
          <p><strong>Action —</strong> This platform presents a premium overview of my background, philosophy, education, career path, and philanthropic outlook.</p>
        </div>
      </Section>

      <Section kicker="ABOUT" title="Core Identity">
        <div className="summary-grid">
          <article className="feature-card">
            <h3>Cross-Cultural</h3>
            <p>Comfortable across global environments, with strong adaptability and communication.</p>
          </article>
          <article className="feature-card">
            <h3>Disciplined</h3>
            <p>Focused on structure, preparation, and long-term thinking over reactive decision-making.</p>
          </article>
          <article className="feature-card">
            <h3>Reflective</h3>
            <p>Professionally grounded, but shaped equally by experience, perspective, and personal growth.</p>
          </article>
        </div>
      </Section>
    </main>
  );
}
