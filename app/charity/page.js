import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function CharityPage() {
  return (
    <main>
      <PageHero
        eyebrow="CHARITY"
        title="Wealth means more when it carries responsibility."
        text="My philanthropic perspective was shaped not by abstraction, but by direct exposure to real limits in basic living conditions."
        label="RESPONSIBILITY · EDUCATION · CHILD WELFARE"
      />

      <Section kicker="LONG-TERM INVOLVEMENT" title="African Education and Child Support">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Experience Highlights</h3>
            <ul className="feature-list">
              <li>Supported children in underdeveloped African regions through education and living assistance</li>
              <li>Visited Sierra Leone for on-site observation and deeper understanding</li>
              <li>Contributed to basic necessities including food and water support</li>
              <li>Focused on both education access and survival conditions</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              Seeing communities where even clean water remains difficult to access
              changed my understanding of resources. It made clear that wealth is
              not only about possession. It is also about responsibility, protection,
              and the capacity to contribute meaningfully.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="LONG-TERM VISION" title="Future Direction">
        <div className="text-panel">
          <p>
            My long-term goal is to establish a personal foundation focused on
            education, child welfare, and basic living conditions. The objective
            is not symbolic giving, but sustained support where it can create real
            dignity and practical improvement.
          </p>
        </div>
      </Section>
    </main>
  );
}
