import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import { profile, publications, teachingAreas } from "../../lib/data";

export const metadata: Metadata = {
  title: "Teaching",
  description: "Teaching areas, student-led research and mentoring approach.",
};

const PRINCIPLES = [
  ["Data before models", "Every project starts by understanding how the sensor sees the world: noise, sampling frequency, gaps and bias."],
  ["Baselines are research", "A careful statistical baseline often teaches more than a large network. Students learn to justify complexity."],
  ["Explain or it didn’t happen", "Models should come with uncertainty, attribution and failure cases that a domain scientist can interrogate."],
  ["Ship the pipeline", "Code, data processing and evaluation are released so others can reproduce and extend the work."],
];

export default function TeachingPage() {
  const studentWork = publications
    .filter((p) => (p.year ?? 0) >= 2025 && !p.authors.startsWith("S Kar") && p.authors.split(",").length <= 3)
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <PageHero
        shape="vortex"
        index="02"
        kicker="TEACHING & MENTORING"
        title={["Learning to", "observe."]}
        lede="TEACHING AT CSRE BRIDGES MACHINE LEARNING AND THE PHYSICAL SCIENCES. STUDENTS LEARN TO TREAT REMOTE-SENSING, PHENOTYPING AND OCEAN DATA AS EVIDENCE TO BE REASONED ABOUT, NOT JUST INPUTS TO A MODEL."
      />

      <section className="section">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> TEACHING AREAS
        </p>
        <div className="course-grid">
          {teachingAreas.map((c) => (
            <article key={c.code} className="course reveal">
              <span className="mono accent">{c.code}</span>
              <h2 className="display h-sm">{c.title}</h2>
              <p className="mono small-caps dim">{c.body.toUpperCase()}</p>
            </article>
          ))}
        </div>
        <p className="mono dim reveal note">
          CURRENT COURSE CODES AND SCHEDULES ARE LISTED BY{" "}
          <a href={profile.links.csre} target="_blank" rel="noreferrer" className="ulink">CSRE, IIT BOMBAY ↗</a>
        </p>
      </section>

      <section className="section is-light" data-theme="light">
        <h2 className="display h-lg reveal">How PEARL works</h2>
        <div className="principles">
          {PRINCIPLES.map(([h, b], i) => (
            <div key={h} className="principle reveal">
              <span className="display p-n">{i + 1}</span>
              <h3 className="display h-sm">{h}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> STUDENT-LED RESEARCH · 2025–26
        </p>
        <h2 className="display h-lg reveal">
          Recent work by students
          <br />
          <span className="dim">at PEARL.</span>
        </h2>
        <ol className="student-list">
          {studentWork.map((p) => (
            <li key={p.id} className="reveal">
              <a href={p.url} target="_blank" rel="noreferrer">
                <span className="mono accent">{p.authors.split(",")[0].trim().toUpperCase()}</span>
                <span className="st-title">{p.title}</span>
                <span className="mono dim">{p.venue.toUpperCase()}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="reveal" style={{ marginTop: 48 }}>
          <Link href="/opportunities" className="btn btn-accent mono">JOIN PEARL →</Link>
        </div>
      </section>
    </>
  );
}
