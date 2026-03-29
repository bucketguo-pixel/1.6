import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function CareerPage() {
  return (
    <main>
      <PageHero
        eyebrow="CAREER"
        title="A professional path built through finance, investment judgment, and real exposure to change."
        text="Each stage below reflects not only what was done, but what was understood through doing it."
        label="EXPERIENCE · INSIGHT · TRANSFORMATION"
      />

      <Section kicker="2010 – 2013 | LONDON, UK" title="Kleinwort Benson (later Kleinwort Hambros)">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Role</h3>
            <p>Wealth Management Intern / Junior Practitioner</p>
            <ul className="feature-list">
              <li>Supported asset allocation and wealth management for high-net-worth individuals and families</li>
              <li>Participated in cross-border asset structuring and risk control</li>
              <li>Developed a clear understanding of European private banking systems</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              This was the first stage at which I truly understood that wealth is
              not simply earned — it is structured, managed, and protected. I also
              saw how information and judgment often create a greater difference
              than capital alone.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="2016 | CAPITAL TRANSITION" title="Exit from European Financial Structure">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Key Development</h3>
            <ul className="feature-list">
              <li>Sold partial equity during a bank merger and acquisition process</li>
              <li>Secured approximately USD 6 million as entrepreneurial starting capital</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              This phase marked the shift from employee to capital participant.
              It also reinforced a lasting idea: structural change often creates
              more meaningful opportunity than periods of comfort and stability.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="2018 – PRESENT | MIAMI, USA" title="Medical Aesthetics Investment">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Project</h3>
            <p>LUX MedSpa Brickell (Co-Investment)</p>
            <ul className="feature-list">
              <li>Identified growth potential in medical aesthetics through migration and consumption upgrades</li>
              <li>Participated in capital formation and strategic resource integration</li>
              <li>Expanded understanding through industry partnerships and market observation</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              This was my first fully structured exposure to real-sector investment.
              It clarified that consumer industries are driven not only by products,
              but by emotional value and systems of trust.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="2022 – PRESENT | LONDON, UK" title="Consumer Brand Investment">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Project</h3>
            <p>Kaffeine (One of the Largest Shareholders)</p>
            <ul className="feature-list">
              <li>Acquired 25% equity during a post-pandemic undervaluation phase</li>
              <li>Investment size: EUR 1.2 million</li>
              <li>Maintained a capital support role without interfering in operations</li>
              <li>Generated approximately EUR 400,000 in annual return</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              This investment deepened a conviction I still hold: the most compelling
              opportunities are often found when others hesitate. Good assets are
              not always purchased in comfort; they are often recognized in tension.
            </p>
          </div>
        </div>
      </Section>

      <Section kicker="2020 – PRESENT | ASSET ALLOCATION TRANSFORMATION" title="From Equities to FX and Gold">
        <div className="dual-card">
          <div className="premium-panel">
            <h3>Key Development</h3>
            <ul className="feature-list">
              <li>Experienced losses in real estate and physical business during the pandemic period</li>
              <li>Transitioned into securities markets and recovered approximately 70% within six months</li>
              <li>Later shifted toward more liquid markets including foreign exchange and gold</li>
            </ul>
          </div>
          <div className="premium-panel">
            <h3>Selected Insight</h3>
            <p>
              Markets reinforced my most important lesson: risk management matters
              more than chasing returns. Over time, I moved from seeking isolated
              opportunities to building systems, logic, and decision discipline.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
