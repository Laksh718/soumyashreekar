import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "../../components/PageHero";
import PublicationList from "../../components/PublicationList";
import { metrics, profile } from "../../lib/data";

export const metadata: Metadata = {
  title: "Publications",
  description: "Peer-reviewed journals, conference papers, book chapters and preprints by Dr. Soumyashree Kar.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        shape="butterfly"
        index="03"
        kicker="PUBLICATIONS"
        title={["The archive."]}
        lede={`JOURNALS, CONFERENCES, CHAPTERS AND PREPRINTS, WITH ${metrics.citations} CITATIONS, H-INDEX ${metrics.hIndex} AND I10-INDEX ${metrics.i10Index} AS OF ${metrics.asOf.toUpperCase()}.`}
      />
      <section className="section pubs">
        <p className="mono dim pubs-note reveal">
          COMPILED FROM{" "}
          <a href={profile.links.scholar} target="_blank" rel="noreferrer" className="ulink">
            GOOGLE SCHOLAR ↗
          </a>
          . TITLES LINK TO THE PAPER OR A SCHOLAR SEARCH.
        </p>
        <Suspense>
          <PublicationList />
        </Suspense>
      </section>
    </>
  );
}
