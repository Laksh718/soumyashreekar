import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import { faqs, openings, profile, themes } from "../../lib/data";

export const metadata: Metadata = {
  title: "Opportunities",
  description: "Ph.D. positions (Autumn 2026), M.Tech projects, research assistantships and internships at CSRE, IIT Bombay.",
};

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        shape="pearl"
        index="04"
        kicker="OPPORTUNITIES"
        title={["Join the", "observation."]}
        lede="PEARL IS RECRUITING. WE ARE LOOKING FOR STUDENTS WHO WANT TO BUILD MACHINE LEARNING THAT HOLDS UP OUTSIDE THE BENCHMARK: IN THE FIELD, AT SEA AND FROM ORBIT."
      />

      <section className="section">
        <div className="status-banner mono reveal">
          <span className="pulse" aria-hidden="true" />
          <span>NOW RECRUITING · PH.D. AUTUMN 2026 · CSRE, IIT BOMBAY</span>
        </div>
        <div className="open-grid">
          {openings.map((o) => (
            <article key={o.id} id={o.id} className="open reveal">
              <div className="open-top mono">
                <span className={`tag${o.tag === "Open" ? " t-open" : ""}`}>{o.tag.toUpperCase()}</span>
                <span className="dim">{o.when.toUpperCase()}</span>
              </div>
              <h2 className="display h-md">{o.title}</h2>
              <p>{o.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section is-light" data-theme="light">
        <h2 className="display h-lg reveal">Directions open for students</h2>
        <div className="dir-grid">
          {themes.map((t) => (
            <div key={t.id} className="dir reveal">
              <span className="mono">{t.index}</span>
              <h3 className="display h-sm">{t.short}</h3>
              <ul>
                {t.questions.slice(0, 3).map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> HOW TO REACH OUT
        </p>
        <ol className="steps">
          {[
            ["Read", "Go through the Research page and two or three recent papers. Pick a direction that genuinely excites you."],
            ["Write", "Send a short email with your CV, transcripts, code links and one paragraph on a problem you’d like to work on."],
            ["Apply", "For Ph.D. and M.Tech, apply through the official IIT Bombay admissions portal and list CSRE as your choice."],
          ].map(([h, b], i) => (
            <li key={h} className="step reveal">
              <span className="display step-n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display h-sm">{h}</h3>
              <p className="mono small-caps dim">{b.toUpperCase()}</p>
            </li>
          ))}
        </ol>
        <div className="reveal step-actions">
          <Link href="/contact" className="btn btn-accent mono">CONTACT →</Link>
          <a href={profile.links.iitb} target="_blank" rel="noreferrer" className="btn mono">IIT BOMBAY ADMISSIONS ↗</a>
        </div>
      </section>

      <section className="section faq">
        <h2 className="display h-lg reveal">Questions</h2>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="reveal">
              <summary className="display">{f.q}</summary>
              <p className="mono small-caps dim">{f.a.toUpperCase()}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
