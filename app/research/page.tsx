import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import ThemeGlyph from "../../components/ThemeGlyph";
import { collaborators, publications, themes } from "../../lib/data";

export const metadata: Metadata = {
  title: "Research",
  description: "Research themes: plant phenomics, ocean intelligence and hyperspectral Earth observation.",
};

const METHODS = [
  ["Self-supervised learning", "Learning pest and disease features from unlabelled imagery."],
  ["Uncertainty quantification", "Forecasts that report how confident they are, e.g. XWaveNet."],
  ["Sequence models", "LSTM ensembles and CNN–LSTM hybrids for environmental time series."],
  ["Graph attention networks", "Edge-aware graphs for dynamic plant processes (SEAGAN)."],
  ["3D point clouds", "Temporal completion and spatio-temporal-spectral learning of crop architecture."],
  ["Diffusion-guided segmentation", "Robust, annotation-efficient plant stress segmentation."],
  ["Neuro-symbolic reasoning", "Ontology-aware multimodal phenotyping (PhenoNEST)."],
  ["Multi-agent applications", "Verified, accessible phenotype analysis for practitioners (PhenoIntel)."],
];

export default function ResearchPage() {
  return (
    <>
      <PageHero
        index="01"
        kicker="RESEARCH"
        title={["Sensing systems", "under stress."]}
        lede="THREE CONNECTED DIRECTIONS AND ONE APPROACH: TREAT EVERY CROP, CANOPY AND COASTLINE AS A DYNAMIC SYSTEM, AND BUILD MACHINE LEARNING THAT CAN OBSERVE, FORECAST AND EXPLAIN IT."
      />

      <nav className="section theme-jump mono" aria-label="Research themes">
        {themes.map((t) => (
          <a key={t.id} href={`#${t.id}`}>
            <span className="accent">{t.index}</span> {t.short.toUpperCase()}
          </a>
        ))}
      </nav>

      {themes.map((t, i) => {
        const related = publications
          .filter((p) => p.themes.includes(t.id))
          .sort((a, b) => (b.cites ?? 0) - (a.cites ?? 0) || (b.year ?? 0) - (a.year ?? 0))
          .slice(0, 5);
        const light = i === 1;
        return (
          <section
            key={t.id}
            id={t.id}
            className={`section theme-detail${light ? " is-light" : ""}`}
            data-theme={light ? "light" : undefined}
          >
            <div className="td-head">
              <span className="display td-idx reveal">{t.index}</span>
              <h2 className="display h-xl reveal">
                {t.title[0]} <span className={light ? "" : "accent"}>{t.title[1]}</span>
              </h2>
            </div>
            <div className="td-grid">
              <div className="td-glyph reveal">
                <ThemeGlyph kind={t.id} light={light} />
              </div>
              <div className="reveal">
                <p className="td-summary">{t.summary}</p>
                <h3 className="mono label">OPEN QUESTIONS</h3>
                <ul className="q-list">
                  {t.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
                <h3 className="mono label">METHODS</h3>
                <ul className="tags mono">
                  {t.methods.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="td-pubs reveal">
              <h3 className="mono label">KEY OUTPUTS</h3>
              <ol>
                {related.map((p) => (
                  <li key={p.id}>
                    <a href={p.url} target="_blank" rel="noreferrer">
                      <span className="mono">{p.year ?? "—"}</span>
                      <span>{p.title}</span>
                      <span className="mono dim">{p.cites ? `${p.cites} cit.` : ""}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <Link href={`/publications?theme=${t.id}`} className="mono arrow-link">
                ALL {t.short.toUpperCase()} WORK →
              </Link>
            </div>
          </section>
        );
      })}

      <section className="section methods">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> THE TOOLKIT
        </p>
        <h2 className="display h-lg reveal">
          Methods follow the problem,
          <br />
          <span className="dim">not the other way around.</span>
        </h2>
        <div className="method-grid">
          {METHODS.map(([h, b], i) => (
            <div key={h} className="method reveal">
              <span className="mono dim">M/{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display h-sm">{h}</h3>
              <p className="mono small-caps dim">{b.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section collab">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> COLLABORATING INSTITUTIONS
        </p>
        <ul className="collab-list display">
          {collaborators.map((c) => (
            <li key={c} className="reveal">{c}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
