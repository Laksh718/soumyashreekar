import Link from "next/link";
import { profile } from "../lib/data";

export default function Footer() {
  return (
    <footer className="site-footer mono">
      <div className="footer-grid">
        <div>
          <p className="dim">LOCATION</p>
          {profile.address.slice(0, 3).map((l) => (
            <p key={l}>{l.toUpperCase()}</p>
          ))}
        </div>
        <div>
          <p className="dim">INDEX</p>
          <p><Link href="/research">RESEARCH</Link></p>
          <p><Link href="/publications">PUBLICATIONS</Link></p>
          <p><Link href="/teaching">TEACHING</Link></p>
          <p><Link href="/opportunities">OPPORTUNITIES</Link></p>
        </div>
        <div>
          <p className="dim">ELSEWHERE</p>
          <p><a href={profile.links.scholar} target="_blank" rel="noreferrer">GOOGLE SCHOLAR ↗</a></p>
          <p><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LINKEDIN ↗</a></p>
          <p><a href={profile.links.researchgate} target="_blank" rel="noreferrer">RESEARCHGATE ↗</a></p>
        </div>
      </div>
      <div className="footer-base">
        <p className="dim">© {new Date().getFullYear()} PEARL · PRECISION ANALYTICS AND AGRI-INTELLIGENCE LAB · CSRE, IIT BOMBAY</p>
        <p className="dim">BACKGROUND: AN AIZAWA ATTRACTOR, A CHAOTIC ORBIT SHAPED LIKE A PEARL. HOVER FOR SPECTRA, CLICK TO PERTURB IT.</p>
      </div>
      <div className="footer-credit">
        <span className="dim">DESIGNED &amp; DEVELOPED BY</span>
        <a href="https://lakshdigital.in" target="_blank" rel="noopener">
          LAKSHDIGITAL.IN <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
