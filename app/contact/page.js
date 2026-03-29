import PageHero from "../../components/PageHero";
import Section from "../../components/Section";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="CONTACT"
        title="A clean point of connection."
        text="For profile access, platform reference, and future communication channels."
        label="DIRECT LINK"
      />

      <Section kicker="CONTACT" title="Social Contact">
        <div className="contact-wrap">
          <div className="contact-panel">
            <p className="contact-label">Email</p>
            <a
              href="mailto:lucy198609126@gmail.com"
              className="contact-link"
            >
              lucy198609126@gmail.com
            </a>
          </div>

          <div className="contact-panel">
            <p className="contact-label">Facebook</p>
            <a
              href="https://www.facebook.com/Ella.Windsor.13408"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              https://www.facebook.com/Ella.Windsor.13408
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
