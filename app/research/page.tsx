import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/PageHero";
import { collaborators, metrics, publications, themes, type ThemeId } from "../../lib/data";

export const metadata: Metadata = {
  title: "Research",
  description: "Research themes: plant phenomics, ocean intelligence and hyperspectral Earth observation.",
};

const pub = (id: string) => publications.find((p) => p.id === id)!;

const METHODS: { method: string; use: string; themes: ThemeId[]; example: string }[] = [
  { method: "Self-supervised learning", use: "Pest and disease features from unlabelled imagery", themes: ["phenomics"], example: "ssl-pests-2023" },
  { method: "Uncertainty quantification", use: "Wave forecasts that report their own confidence", themes: ["ocean"], example: "xwavenet-2024" },
  { method: "LSTM / CNN–LSTM", use: "Multi-step forecasting of environmental time series", themes: ["ocean", "phenomics"], example: "currents-2023" },
  { method: "Ensemble learning", use: "Optimal sampling time for evapotranspiration from HTP data", themes: ["phenomics"], example: "et-ensemble-2021" },
  { method: "Graph attention networks", use: "Edge-aware modelling of dynamic plant processes", themes: ["phenomics"], example: "seagan-2026" },
  { method: "3D point clouds", use: "Crop architecture recovery and trait extraction", themes: ["phenomics", "spectral"], example: "pointcloud-2026" },
  { method: "Diffusion-guided segmentation", use: "Annotation-efficient plant stress segmentation", themes: ["phenomics"], example: "diffseg-2026" },
  { method: "Hyperspectral unmixing", use: "Explainable decomposition of mixed spectral pixels", themes: ["spectral"], example: "unmixing-2026" },
  { method: "Spatio-temporal fusion", use: "Drought-stress anomalies from fused hyperspectral imagery", themes: ["spectral"], example: "drought-2025" },
  { method: "Polarimetric SAR", use: "Wheat crop characterisation from L-band time series", themes: ["spectral", "phenomics"], example: "touzi-2017" },
  { method: "Neuro-symbolic AI", use: "Ontology-aware multimodal phenotyping and trait discovery", themes: ["phenomics"], example: "phenonest-2026" },
  { method: "Multi-agent applications", use: "Verified, accessible phenotype analysis for practitioners", themes: ["phenomics"], example: "phenointel-2026" },
];

const themeShort: Record<ThemeId, string> = {
  phenomics: "Phenomics",
  ocean: "Ocean",
  spectral: "Spectral",
  methods: "Methods",
};

export default function ResearchPage() {
  const rows = themes.map((t) => {
    const related = publications.filter((p) => p.themes.includes(t.id));
    const top = [...related]
      .sort((a, b) => (b.cites ?? 0) - (a.cites ?? 0) || (b.year ?? 0) - (a.year ?? 0))
      .slice(0, 3);
    const cites = related.reduce((n, p) => n + (p.cites ?? 0), 0);
    const years = related.map((p) => p.year).filter(Boolean) as number[];
    return { t, related, top, cites, span: `${Math.min(...years)}–${Math.max(...years)}` };
  });

  return (
    <>
      <PageHero
        shape="bloom"
        index="01"
        kicker="RESEARCH"
        title={["Sensing systems", "under stress."]}
        lede="THREE CONNECTED DIRECTIONS AND ONE APPROACH: TREAT EVERY CROP, CANOPY AND COASTLINE AS A DYNAMIC SYSTEM, AND BUILD MACHINE LEARNING THAT CAN OBSERVE, FORECAST AND EXPLAIN IT."
      />

      {/* ── Overview table ── */}
      <section className="section rtable-section">
        <div className="rt-head">
          <p className="mono kicker reveal">
            <span className="accent">◇</span> RESEARCH AT A GLANCE
          </p>
          <p className="mono dim reveal rt-note">
            {themes.length} THEMES · {publications.length} OUTPUTS · {metrics.citations} CITATIONS
          </p>
        </div>

        <div className="rtable-wrap reveal">
          <table className="rtable">
            <thead className="mono">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Theme</th>
                <th scope="col">Focus</th>
                <th scope="col">Open questions</th>
                <th scope="col">Methods</th>
                <th scope="col">Key outputs</th>
                <th scope="col" className="num">Papers</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ t, related, top, cites, span }) => (
                <tr key={t.id} id={t.id}>
                  <td className="mono accent" data-label="#">{t.index}</td>
                  <th scope="row" data-label="Theme">
                    <span className="display rt-theme">
                      {t.title[0]} {t.title[1]}
                    </span>
                    <span className="mono dim rt-span">{span}</span>
                  </th>
                  <td data-label="Focus" className="rt-focus">{t.summary}</td>
                  <td data-label="Open questions">
                    <ol className="rt-q">
                      {t.questions.map((q) => (
                        <li key={q}>{q}</li>
                      ))}
                    </ol>
                  </td>
                  <td data-label="Methods">
                    <ul className="tags mono">
                      {t.methods.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </td>
                  <td data-label="Key outputs">
                    <ul className="rt-out">
                      {top.map((p) => (
                        <li key={p.id}>
                          <a href={p.url} target="_blank" rel="noreferrer">
                            {p.title}
                          </a>
                          <span className="mono dim">
                            {p.year} · {p.cites ? `${p.cites} cit.` : "new"}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/publications?theme=${t.id}`} className="mono arrow-link">
                      ALL {related.length} →
                    </Link>
                  </td>
                  <td data-label="Papers" className="num">
                    <span className="display rt-big">{related.length}</span>
                    <span className="mono dim">{cites} cit.</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Methods table ── */}
      <section className="section rtable-section is-light" data-theme="light">
        <h2 className="display h-lg reveal">
          Methods <em>× problems</em>
        </h2>
        <p className="mono dim reveal rt-note" style={{ marginTop: 16 }}>
          WHICH TECHNIQUE SOLVES WHICH PROBLEM, WITH A REPRESENTATIVE PAPER
        </p>
        <div className="rtable-wrap reveal">
          <table className="rtable mtable">
            <thead className="mono">
              <tr>
                <th scope="col">Method</th>
                <th scope="col">Used for</th>
                {themes.map((t) => (
                  <th key={t.id} scope="col" className="ctr">{themeShort[t.id]}</th>
                ))}
                <th scope="col">Example</th>
                <th scope="col" className="num">Year</th>
              </tr>
            </thead>
            <tbody>
              {METHODS.map((m) => {
                const p = pub(m.example);
                return (
                  <tr key={m.method}>
                    <th scope="row" data-label="Method" className="display rt-method">{m.method}</th>
                    <td data-label="Used for">{m.use}</td>
                    {themes.map((t) => (
                      <td key={t.id} className="ctr" data-label={themeShort[t.id]}>
                        {m.themes.includes(t.id) ? <span className="dotmark" aria-label="yes">●</span> : <span className="dim" aria-label="no">·</span>}
                      </td>
                    ))}
                    <td data-label="Example">
                      <a href={p.url} target="_blank" rel="noreferrer" className="rt-ex">{p.title}</a>
                    </td>
                    <td data-label="Year" className="num mono">{p.year}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Collaborations table ── */}
      <section className="section rtable-section">
        <p className="mono kicker reveal">
          <span className="accent">◇</span> COLLABORATING INSTITUTIONS
        </p>
        <div className="rtable-wrap reveal">
          <table className="rtable ctable">
            <thead className="mono">
              <tr>
                <th scope="col">Institution</th>
                <th scope="col">Area of collaboration</th>
              </tr>
            </thead>
            <tbody>
              {collaborators.map((c) => (
                <tr key={c}>
                  <th scope="row" data-label="Institution" className="display rt-method">{c}</th>
                  <td data-label="Area">{COLLAB_AREA[c] ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

const COLLAB_AREA: Record<string, string> = {
  "IIT Bombay": "Doctoral research, geoinformatics and HTP data pipelines (CSRE)",
  ICRISAT: "Sorghum transpiration, VPD response and high-throughput phenotyping platform data",
  "University of Tokyo": "Statistical genetics and temporal phenotype analysis",
  "Iowa State University": "Cyber-agricultural systems, pest classification and UAS phenotyping",
  "University of Southern Mississippi": "Ocean forecasting, hypoxia mapping and maritime domain awareness",
};
