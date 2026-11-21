import type { Metadata } from "next";
import PageHero from "../../components/PageHero";
import ContactForm from "../../components/ContactForm";
import { profile } from "../../lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dr. Soumyashree Kar at CSRE, IIT Bombay.",
};

export default function ContactPage() {
  const links = [
    ["Google Scholar", profile.links.scholar],
    ["LinkedIn", profile.links.linkedin],
    ["ResearchGate", profile.links.researchgate],
    ["CSRE, IIT Bombay", profile.links.csre],
  ];
  return (
    <>
      <PageHero
        shape="vortex"
        index="05"
        kicker="CONTACT"
        title={["Send a", "signal."]}
        lede="FOR COLLABORATIONS, STUDENT ENQUIRIES, TALKS AND DATA-SHARING REQUESTS. PROSPECTIVE STUDENTS SHOULD READ THE OPPORTUNITIES PAGE FIRST."
      />
      <section className="section contact">
        <div className="contact-grid">
          <div className="reveal">
            <h2 className="mono label">ADDRESS</h2>
            <address className="display addr">
              {profile.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            {profile.email && (
              <>
                <h2 className="mono label">EMAIL</h2>
                <a className="display email" href={`mailto:${profile.email}`}>{profile.email}</a>
              </>
            )}
            <h2 className="mono label">PROFILES</h2>
            <ul className="contact-links mono">
              {links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} target="_blank" rel="noreferrer">
                    <span>{l.toUpperCase()}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <ContactForm email={profile.email} fallback={profile.links.linkedin} />
          </div>
        </div>
      </section>
    </>
  );
}
