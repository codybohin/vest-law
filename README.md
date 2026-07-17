# Vest.law — Firm Website

Static HTML website for Vest.law. No build step, no dependencies. Deploys directly to Vercel (or any static host).

## Stack decision
Plain HTML + one shared CSS file + one small JS file. For a 16-page firm site this is the fastest, most SEO-friendly, and lowest-maintenance option — no framework updates, no build failures, instant Core Web Vitals wins. `vercel.json` enables clean URLs (`/about` instead of `/about.html`).

## Structure
```
/                       index.html + all top-level pages
/practice-areas/        9 practice area pages
/css/vest.css           full design system (colors, type, components)
/js/vest.js             mobile nav + contact form handler
sitemap.xml, robots.txt, vercel.json
```

## Run locally
Any static server works:
```
npx serve .        # or
python3 -m http.server 8080
```
Open http://localhost:8080

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New Project → Import** the repo.
3. Framework preset: **Other**. No build command. Output directory: root.
4. Deploy. Point the vest.law domain in Vercel → Settings → Domains.

## ── PLACEHOLDER CHECKLIST (complete before launch) ──
Search the project for `[INSERT` to find every placeholder. Specifically:

- [ ] `[INSERT PHONE]` — every page (header CTA, footer NAP, contact, sticky mobile bar). Also replace `tel:+10000000000` links with the real number.
- [ ] `[INSERT EMAIL]` — footer + contact page. Also replace `mailto:placeholder@vest.law`.
- [ ] `[INSERT OFFICE ADDRESS]` — footer NAP + contact + JSON-LD on the homepage.
- [ ] `[INSERT SERVICE AREA — likely Utah]` — footer, about, disclaimer, JSON-LD.
- [ ] `[ATTORNEY NAME]` / bio on about.html — add real bios; do NOT use "specialist" language unless verifiable under bar rules. Add Attorney JSON-LD (template commented in index.html head area).
- [ ] Disclaimer page: insert state-specific attorney-advertising language and bar admissions.
- [ ] Privacy policy: insert last-updated date, actual third-party services, retention practice. Have counsel review.
- [ ] Google Business Profile: replace the `Find us on Google` placeholder links with the real profile URL.
- [ ] Reviews: contact.html has commented instructions — only embed REAL Google reviews; never hand-write review content.
- [ ] Contact form: connect a processor. Easiest: create a free Formspree form and in `js/vest.js` replace the placeholder handler with the fetch call shown in the comments. Alternative: a Vercel serverless function that emails the firm.
- [ ] Update `sitemap.xml` lastmod dates when pages change.

## Local SEO — future city pages
`/locations/salt-lake-city`, `/locations/ogden`, `/locations/provo`, `/locations/st-george`, `/locations/logan`
Only build these when each page can contain unique, truthful content about actually serving that city (courts served, local process notes, real cases of relevance). Do not create thin duplicates or imply offices that do not exist.

## Compliance notes baked in
- No outcome guarantees, no "best/top" claims, no fabricated testimonials/results/awards.
- "Contacting the firm does not create an attorney-client relationship" appears in the footer of every page, on the contact form consent checkbox, and on the disclaimer page.
- "Past results do not guarantee future outcomes" appears in the global footer and disclaimer.
- Every practice page ends with a facts-and-law disclaimer.
