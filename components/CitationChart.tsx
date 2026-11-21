import { citationsByYear } from "../lib/data";

/** Citations per year as minimal bars. The 2026 bar is hatched as year-to-date. */
export default function CitationChart() {
  const max = Math.max(...citationsByYear.map((d) => d.count));
  const peak = citationsByYear.reduce((a, b) => (b.count > a.count ? b : a));
  return (
    <figure className="cite-chart" aria-label="Citations per year, 2017 to 2026">
      <div className="cite-bars">
        {citationsByYear.map((d, i) => {
          const partial = i === citationsByYear.length - 1;
          return (
            <div key={d.year} className="cite-col" title={`${d.year}: ${d.count} citations${partial ? " (year to date)" : ""}`}>
              <span className={`cite-val mono${d.year === peak.year || partial ? " show" : ""}`}>{d.count}</span>
              <div
                className={`cite-bar${partial ? " partial" : ""}${d.year === peak.year ? " peak" : ""}`}
                style={{ height: `${(d.count / max) * 100}%`, transitionDelay: `${i * 60}ms` }}
              />
              <span className="cite-year mono">’{String(d.year).slice(2)}</span>
            </div>
          );
        })}
      </div>
      <figcaption className="mono dim">CITATIONS / YEAR · GOOGLE SCHOLAR · 2026 YEAR-TO-DATE</figcaption>
    </figure>
  );
}
