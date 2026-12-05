# Highlight Software

Live site for Highlight Software, Luke Jiang’s one-person company. He builds customized software to manage manufacturing (production and the shop floor) and the warehouse, and deploys it on-premise at the customer’s site. Human resources is an optional supporting module. The system is not hosted in the cloud.

GitHub Pages serves this repository from the `main` branch root at <https://hailei-j.github.io/company-website/>.

Every page sends `index, follow`. `robots.txt` allows crawlers and points to `sitemap.xml`. The site does not use analytics or tracking.

There is no build step. The pages are HTML, one stylesheet, and a small local script for header motion. An empty `.nojekyll` file tells GitHub Pages to serve the files as they are. The design is a light theme: near-white background, dark text, and one deep green accent. Nothing is loaded from a third-party network.

Contact Luke Jiang at [haileiluke@gmail.com](mailto:haileiluke@gmail.com) or 778-846-3337. The company is in the Lower Mainland, BC, Canada. The site has no street address and no contact form.

## Pages

- `index.html` — home: hero, value proposition, on-premise section, highlights, and a call to action
- `about.html` — company, mission, and founder
- `services.html` — manufacturing management and warehouse management first, then HR as an add-on and on-site deployment and support
- `contact.html` — contact details only (no form, no analytics)
- `styles.css` — shared layout and type
- `motion.js` — local header hide-on-scroll and a slight pull on the contact button. No analytics.
- `logo.svg` — header mark and wordmark
- `favicon.svg` and `favicon.png` — the mark alone, for the browser tab
- `robots.txt` — allows crawlers
- `sitemap.xml` — the four public pages

Links are relative, so the same files work when opened locally and when served under `/company-website/`.

## How to edit

1. The header and footer are repeated on all four pages — update each file when those change. Email, phone, and location in the footer should stay in step with `contact.html`.
2. Adjust color, type, and layout in `styles.css`.
3. Open `index.html` in a browser, or run a static server from this folder (for example `python3 -m http.server`) and click through Home, About, Services, and Contact.
4. Commit to `main`. GitHub Pages publishes that branch’s root. Do not add a build step or third-party tracking.
