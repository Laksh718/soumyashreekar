import Link from "next/link";
import Attractor from "../components/Attractor";
import CitationChart from "../components/CitationChart";
import ThemeGlyph from "../components/ThemeGlyph";
import { lab, metrics, profile, publications, pubTypeLabel, themes, trajectory } from "../lib/data";

export default function Home() {
  const featured = publications
    .filter((p) => p.featured)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const projects = publications
    .filter((p) => p.project)
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.project!.localeCompare(b.project!));
  const pubCount = publications.length;
  const themeName = Object.fromEntries(themes.map((t) => [t.id, t.short]));

  return (
    <>
      <Attractor mode="home" />

      {/* ── HERO ── */}
      <section className="hero section" aria-labelledby="hero-title">
        <div className="hero-scroll mono">
          <span className="tick" />
          SCROLL DOWN
          <br />
          TO OBSERVE MORE
        </div>
        <p className="hero-hint mono" aria-hidden="true">
          <span className="spec-chip" /> MOVE TO SEE SPECTRA
          <br />
          <span className="click-chip">✦</span> CLICK TO PERTURB THE SYSTEM
        </p>
        <h1 id="hero-title" className="display hero-title">
          <span className="line">Soumyashree</span>
          <span className="line indent">Kar</span>
        </h1>
        <p className="hero-caption mono">
          {profile.role.toUpperCase()}, {profile.deptShort} · {profile.instituteShort.toUpperCase()}
          <br />
          PRINCIPAL INVESTIGATOR,{" "}
          <Link href="/research" className="pearl-tag">
            <span className="acr">PEARL</span> · PRECISION ANALYTICS &amp; AGRI-INTELLIGENCE LAB
          </Link>
        </p>
      </section>

      {/* ── MISSION ── */}
      <section id="statement" className="section statement">
        <h2 className="display h-xl reveal">
          Every leaf, every wave, every pixel
          <br />
          <span className="dim">carries a</span> <em>spectrum.</em>
        </h2>
        <div className="statement-grid">
          <h3 className="display h-md reveal">
            From reflectance
            <br />
            to <em className="accent">resilience.</em>
          </h3>
          <div className="reveal">
            <p className="mono body-caps">
              DR. SOUMYASHREE KAR WORKS ON MACHINE LEARNING FOR HIGH-THROUGHPUT PLANT PHENOTYPING, HYPERSPECTRAL REMOTE
              SENSING AND OCEAN FORECASTING. AT CSRE, IIT BOMBAY SHE LEADS <span className="acr">PEARL</span>, THE
              PRECISION ANALYTICS AND AGRI-INTELLIGENCE LAB.
            </p>
            <p className="mono body-caps dim">
              HER WORK RUNS FROM SORGHUM CANOPIES IN SEMI-ARID FIELDS TO WAVE BUOYS IN THE GULF OF MEXICO. THE SAME
              QUESTION CONNECTS IT: HOW DOES A LIVING SYSTEM BEHAVE UNDER STRESS, AND CAN WE SEE IT IN TIME?
            </p>
            <ul className="bullets mono">
              <li>WE QUANTIFY PLANT STRESS FROM FIELD, AIR AND ORBIT</li>
              <li>WE FORECAST OCEAN EXTREMES WITH UNCERTAINTY</li>
              <li>WE LEARN FROM FEW LABELS</li>
              <li>WE MAKE MODELS EXPLAIN THEMSELVES</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── THEMES ── */}
      <section id="themes" className="section themes">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> RESEARCH THEMES
        </p>
        <h2 className="display h-lg reveal">
          Stress appears in the data
          <br />
          <em>weeks before</em> the eye can see it.
        </h2>
        <p className="mono body-caps dim reveal themes-sub">
          SMALL VARIATIONS IN WATER, LIGHT AND TEMPERATURE PRODUCE MEASURABLE CHANGES IN STRUCTURE AND BEHAVIOUR. PEARL
          BUILDS THE INSTRUMENTS TO CATCH THEM.
        </p>
        <div className="theme-grid">
          {themes.map((t) => (
            <Link key={t.id} href={`/research#${t.id}`} className="theme-card reveal">
              <span className="mono dim theme-idx">{t.index}</span>
              <h3 className="display h-md">
                {t.title[0]}
                <br />
                {t.title[1]}
              </h3>
              <ThemeGlyph kind={t.id} />
              <p className="mono small-caps">{t.lines[0].toUpperCase()}</p>
              <p className="mono small-caps dim">{t.lines[1].toUpperCase()}</p>
              <span className="mono arrow-link">EXPLORE →</span>
            </Link>
          ))}
        </div>

        {/* active projects */}
        <div className="projects">
          <div className="rt-head">
            <h2 className="display h-lg reveal">
              Active <em>projects</em>
            </h2>
            <p className="mono dim reveal rt-note">{projects.length} ONGOING · 2025–26</p>
          </div>
          <div className="rtable-wrap reveal">
            <table className="rtable ptable">
              <thead className="mono">
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Research question</th>
                  <th scope="col">Theme</th>
                  <th scope="col">Output</th>
                  <th scope="col" className="num">Year</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <th scope="row" data-label="Project" className="display rt-method">{p.project}</th>
                    <td data-label="Question">
                      <a href={p.url} target="_blank" rel="noreferrer" className="rt-q-link">{p.title}</a>
                    </td>
                    <td data-label="Theme" className="mono rt-theme-cell">{themeName[p.themes[0]]?.toUpperCase()}</td>
                    <td data-label="Output" className="mono">
                      <span className={`tag t-${p.type}`}>{pubTypeLabel[p.type].toUpperCase()}</span>
                    </td>
                    <td data-label="Year" className="num mono">{p.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SELECTED WORK (light) ── */}
      <section id="work" className="section work" data-theme="light">
        <div className="work-head">
          <h2 className="display h-lg reveal">Selected <em>work</em></h2>
          <Link href="/publications" className="mono btn btn-dark reveal">
            ALL {pubCount} PUBLICATIONS →
          </Link>
        </div>
        <ol className="work-list">
          {featured.map((p, i) => (
            <li key={p.id} className="reveal">
              <a href={p.url} target="_blank" rel="noreferrer" className="work-row">
                <span className="mono work-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="mono work-y">{p.year}</span>
                <span className="work-t">{p.title}</span>
                <span className="mono work-v">
                  {p.venue.split(/ \d|,/)[0].toUpperCase()}
                  <em> · {pubTypeLabel[p.type].toUpperCase()}</em>
                </span>
                <span className="mono work-c">{p.cites ? `${p.cites} CIT.` : "NEW"}</span>
                <span className="work-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* ── LAB OUTPUT ── */}
      <section id="output" className="section output">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> RESEARCH OUTPUT
        </p>
        <div className="metrics">
          <div className="metric-grid">
            {[
              { v: metrics.citations, l: "CITATIONS" },
              { v: metrics.hIndex, l: "H-INDEX" },
              { v: metrics.i10Index, l: "I10-INDEX" },
              { v: pubCount, l: "PUBLICATIONS" },
            ].map((m) => (
              <div key={m.l} className="metric reveal">
                <span className="display metric-v" data-count={m.v}>0</span>
                <span className="mono dim">{m.l}</span>
              </div>
            ))}
          </div>
          <div className="reveal chart-wrap">
            <CitationChart />
          </div>
        </div>
      </section>

      {/* ── PRINCIPAL INVESTIGATOR ── */}
      <section id="trajectory" className="section trajectory">
        <div className="pi">
          <div className="reveal">
            <p className="mono kicker">
              <span className="accent">◇</span> ABOUT · PRINCIPAL INVESTIGATOR, PEARL
            </p>
            <h2 className="display h-lg">{lab.pi}</h2>
            <p className="mono body-caps dim pi-role">
              {profile.role.toUpperCase()}, {profile.dept.toUpperCase()}, {profile.institute.toUpperCase()}
            </p>
            <div className="pi-links mono">
              <a href={`mailto:${profile.email}`}>{profile.email.toUpperCase()}</a>
              <a href={profile.links.scholar} target="_blank" rel="noreferrer">SCHOLAR ↗</a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            </div>
          </div>
          <ol className="pi-list">
            {trajectory.map((t) => (
              <li key={t.span} className="reveal">
                <span className="mono accent">{t.span}</span>
                <div>
                  <h3 className="display h-sm">{t.place}</h3>
                  <p className="mono small-caps dim">{t.focus.toUpperCase()}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── JOIN ── */}
      <section id="join" className="section join">
        <h2 className="display h-xl reveal">
          Bring a question the field
          <br />
          hasn’t answered. <em className="accent">We’ll build the instrument.</em>
        </h2>
        <div className="join-grid reveal">
          <p className="mono body-caps">
            PEARL IS RECRUITING PH.D. STUDENTS FOR THE AUTUMN 2026 CYCLE AT CSRE, IIT BOMBAY. WE ALSO WELCOME M.TECH
            PROJECTS AND RESEARCH INTERNS INTERESTED IN AI FOR PLANTS, OCEANS AND EARTH OBSERVATION.
          </p>
          <div className="join-actions">
            <Link href="/opportunities" className="btn btn-accent mono">JOIN PEARL →</Link>
            <Link href="/contact" className="btn mono">GET IN TOUCH</Link>
          </div>
        </div>
      </section>
    </>
  );
}
