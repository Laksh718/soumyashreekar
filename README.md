# Dr. Soumyashree Kar — research portfolio

Next.js static site for Dr. Soumyashree Kar (CSRE, IIT Bombay).

- **Content:** everything lives in `lib/data.ts` (profile, metrics, themes, publications, openings, FAQs).
- **Develop:** `npm install` then `npm run dev`
- **Build:** `npm run build` → static site in `out/`
- **Deploy:** pushing to `main` runs `.github/workflows/deploy.yml`, which builds with the repo base path and publishes to GitHub Pages.
