# [Company Name] website

Draft static site for Haile Jiang’s company. The company name, industry, and other details are not final. Placeholder copy is marked in square brackets, for example `[Company Name]`, so it is easy to find and replace.

GitHub Pages serves this repository from the `main` branch root. Once published, the draft is at <https://hailei-j.github.io/company-website/>.

Every page sends `noindex, nofollow`, and `robots.txt` disallows all crawlers. The site is a draft and is not meant to be promoted. A short draft banner appears on every page. The About page also carries a prominent “Draft — to be improved” notice.

There is no build step. The pages are HTML and one stylesheet. An empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Pages

- `index.html` — home: hero, value proposition, highlights, and a call to action
- `about.html` — company introduction, story, and team placeholders
- `services.html` — four service cards
- `contact.html` — contact details only (no form, no analytics)
- `styles.css` — shared layout and type
- `robots.txt` — disallows all crawlers

Links are relative, so the same files work when opened locally and when served under `/company-website/`.

## How to edit

1. Search the HTML files for `[` and replace each placeholder. The header, footer, and draft banner are repeated on all four pages — update each file when those change.
2. Adjust color, type, and layout in `styles.css`.
3. Open `index.html` in a browser, or run a static server from this folder (for example `python3 -m http.server`) and click through Home, About, Services, and Contact.
4. Commit to `main`. GitHub Pages publishes that branch’s root. Do not add a build step or third-party tracking.
