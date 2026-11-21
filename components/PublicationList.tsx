"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { publications, pubTypeLabel, themes, type PubType, type ThemeId } from "../lib/data";

type Sort = "year" | "cites";
const TYPES: PubType[] = ["journal", "conference", "chapter", "preprint", "abstract", "thesis"];

function Authors({ s }: { s: string }) {
  const parts = s.split(/(S Kar|SK Soumyashree Kar)/);
  return (
    <>
      {parts.map((p, i) => (p === "S Kar" ? <strong key={i}>S Kar</strong> : <span key={i}>{p}</span>))}
    </>
  );
}

export default function PublicationList() {
  const params = useSearchParams();
  const initialTheme = (params.get("theme") as ThemeId | null) ?? "all";
  const [q, setQ] = useState("");
  const [type, setType] = useState<PubType | "all">("all");
  const [theme, setTheme] = useState<ThemeId | "all">(themes.some((t) => t.id === initialTheme) ? initialTheme : "all");
  const [sort, setSort] = useState<Sort>("year");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return publications
      .filter((p) => type === "all" || p.type === type)
      .filter((p) => theme === "all" || p.themes.includes(theme))
      .filter((p) => !needle || `${p.title} ${p.authors} ${p.venue} ${p.year ?? ""}`.toLowerCase().includes(needle))
      .sort((a, b) =>
        sort === "year"
          ? (b.year ?? 0) - (a.year ?? 0) || (b.cites ?? 0) - (a.cites ?? 0)
          : (b.cites ?? 0) - (a.cites ?? 0) || (b.year ?? 0) - (a.year ?? 0)
      );
  }, [q, type, theme, sort]);

  const groups = useMemo(() => {
    if (sort !== "year") return [{ key: "Most cited", items: list }];
    const m = new Map<string, typeof list>();
    list.forEach((p) => {
      const k = p.year ? String(p.year) : "Thesis";
      m.set(k, [...(m.get(k) ?? []), p]);
    });
    return [...m.entries()].map(([key, items]) => ({ key, items }));
  }, [list, sort]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: publications.length };
    TYPES.forEach((t) => (c[t] = publications.filter((p) => p.type === t).length));
    return c;
  }, []);

  return (
    <div className="publist">
      <div className="pub-controls mono">
        <label className="search">
          <span className="sr-only">Search publications</span>
          <input
            type="search"
            placeholder="SEARCH TITLE, AUTHOR, VENUE…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <div className="chips" role="group" aria-label="Filter by type">
          {(["all", ...TYPES] as const).map((t) => (
            <button key={t} className={`chip${type === t ? " on" : ""}`} aria-pressed={type === t} onClick={() => setType(t)}>
              {t === "all" ? "ALL" : pubTypeLabel[t].toUpperCase()} <sup>{counts[t]}</sup>
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Filter by theme">
          <button className={`chip${theme === "all" ? " on" : ""}`} aria-pressed={theme === "all"} onClick={() => setTheme("all")}>
            ALL THEMES
          </button>
          {themes.map((t) => (
            <button key={t.id} className={`chip${theme === t.id ? " on" : ""}`} aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>
              {t.short.toUpperCase()}
            </button>
          ))}
          <span className="chip-sep" />
          <button className={`chip${sort === "year" ? " on" : ""}`} aria-pressed={sort === "year"} onClick={() => setSort("year")}>
            BY YEAR
          </button>
          <button className={`chip${sort === "cites" ? " on" : ""}`} aria-pressed={sort === "cites"} onClick={() => setSort("cites")}>
            BY CITATIONS
          </button>
        </div>
        <p className="dim result-count" aria-live="polite">
          {list.length} RESULT{list.length === 1 ? "" : "S"}
        </p>
      </div>

      {groups.map((g) => (
        <div key={g.key} className="pub-group">
          <h2 className="display pub-year">{g.key}</h2>
          <ol className="pub-items">
            {g.items.map((p) => (
              <li key={p.id} className="pub">
                <div className="pub-meta mono">
                  <span className={`tag t-${p.type}`}>{pubTypeLabel[p.type].toUpperCase()}</span>
                  {p.cites ? <span className="dim">{p.cites} CITATIONS</span> : null}
                </div>
                <a className="pub-title" href={p.url} target="_blank" rel="noreferrer">
                  {p.title}
                  <span className="pub-arrow" aria-hidden="true"> ↗</span>
                </a>
                <p className="pub-authors mono"><Authors s={p.authors} /></p>
                <p className="pub-venue mono dim"><em>{p.venue}</em>{p.year ? `, ${p.year}` : ""}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
      {list.length === 0 && <p className="mono dim empty">NO PUBLICATIONS MATCH THOSE FILTERS.</p>}
    </div>
  );
}
