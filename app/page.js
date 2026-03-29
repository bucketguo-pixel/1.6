import Link from "next/link";
import Section from "../components/Section";

export default function Home() {
  return (
    <main>
      <section className="hero home-hero">
        <div className="shell hero-split">
          <div className="hero-copy">
            <p className="eyebrow">PRIVATE CAPITAL · LONG-TERM PERSPECTIVE</p>
            <h1>
              In an uncertain era, true security is not stability —
              <span className="soft-break"> it is the ability to create clarity,</span>
              <span className="soft-break"> manage risk, and build value through change.</span>
            </h1>
            <p className="lead">
              A cross-cultural investor and asset allocation practitioner focused on
              long-term wealth growth and the construction of meaningful life value.
            </p>
            <p className="hero-text">
              Everything I do ultimately comes down to three principles:
              understanding the world clearly, managing risk across cycles, and
              creating value — for myself and for others. This website is designed
              as a premium presentation of that philosophy, expressed through career,
              education, worldview, and long-term responsibility.
            </p>
            <div className="button-row">
              <Link href="/about" className="button">View Full Profile</Link>
              <Link href="/career" className="button button-ghost">Explore Experience</Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card tall-card">
              <p className="panel-kicker">CORE VALUE</p>
              <h3>Build insight. Manage risk. Create value.</h3>
              <p>
                Real security is not defined by what remains unchanged, but by the
                ability to rebuild, reposition, and move forward with control.
              </p>
            </div>

            <div className="visual-stack">
              <div className="visual-card mini-card">
                <p className="panel-kicker">POSITIONING</p>
                <p>Commercially refined biography with editorial depth.</p>
              </div>
              <div className="visual-card mini-card">
                <p className="panel-kicker">FOCUS</p>
                <p>Wealth growth, asset allocation, and long-term life construction.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-orb hero-orb-lg" />
      </section>

      <Section kicker="HOME" title="Professional Summary">
        <div className="summary-grid">
          <article className="feature-card">
            <span>01</span>
            <h3>Strategic Perspective</h3>
            <p>
              Experience across finance, entrepreneurship, and cross-border environments
              shaped a disciplined, long-horizon approach to decisions.
            </p>
          </article>
          <article className="feature-card">
            <span>02</span>
            <h3>Risk Awareness</h3>
            <p>
              Market cycles, business volatility, and personal transitions reinforced
              the importance of structure over impulse.
            </p>
          </article>
          <article className="feature-card">
            <span>03</span>
            <h3>Human Value</h3>
            <p>
              Wealth is meaningful when it protects future choices and creates room
              for responsibility, dignity, and contribution.
            </p>
          </article>
        </div>
      </Section>

      <Section kicker="PERSONAL NOTE" title="A high-value profile with substance behind the image.">
        <div className="split-panels">
          <div className="premium-panel">
            <h3>Commercially credible</h3>
            <p>
              Written with a cleaner executive tone, suitable for premium personal
              brand presentation and multi-page storytelling.
            </p>
          </div>
          <div className="premium-panel">
            <h3>Emotionally grounded</h3>
            <p>
              Not built on abstract slogans alone, but on lived experience, structured
              reflection, and an understanding of both capital and character.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
