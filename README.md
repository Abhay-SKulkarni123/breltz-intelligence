# Breltz Intelligence

Interactive product prototype for **Breltz Intelligence**, a Returns & Profitability Intelligence Platform built for the Hawky.ai Product Manager / Forward Deployed Engineer assignment.

The prototype is a dependency-free static application: HTML, CSS and vanilla JavaScript. It is designed for GitHub Pages and can also run locally with a zero-dependency Node server.

## Run locally

```bash
npm start
```

Open <http://localhost:4173>.

Alternatively, with Python:

```bash
python -m http.server 4173
```

The app also works when `index.html` is opened directly in a browser because it uses classic scripts and relative paths only.

## What is included

- `index.html` — application shell, persistent sidebar, filters and drawer.
- `assets/styles.css` — design system, responsive layout and print styles.
- `assets/data.js` — typed case data: confirmed figures, derived calculations and illustrative demonstration records.
- `assets/app.js` — navigation, filters, charts, drill-downs, order search and interaction logic.
- `analysis.html` — print-ready one-page business analysis.
- `ANALYSIS.md` — Markdown version of the supporting analysis.
- `server.js` — optional zero-dependency static server.
- `.nojekyll` — GitHub Pages compatibility.

## Product modules

1. **Business Overview** — revenue, margin, returns, channel comparison, RTO distinction, cost and inventory impact.
2. **Product & Colour Analysis** — product and colour filters, relative volume/rate views, reason themes and SKU comparison.
3. **Advertising Performance** — spend, reported ROAS, campaign investigation and the return-attribution gap.
4. **Customer Insights** — complaint themes, illustrative samples, fragmentation and unavailable customer-type analysis.
5. **Order Investigation** — searchable demonstration orders with an eight-stage source journey and explicit broken joins.
6. **Insights & Recommendations** — expandable, evidence-backed cards separated into confirmed findings, hypotheses and data gaps.
7. **Data Connections** — eight source systems, proposed order-ID flow and requested integrations.
8. **Business Analysis** — in-app view plus links to the standalone document and Markdown source.

## Data integrity

The interface uses three visible categories:

- **Confirmed from call** — stated directly in the discovery call or brief.
- **Derived calculation** — mathematically supported, with assumptions shown.
- **Illustrative demo** — created only to make the prototype interactive.

The prototype deliberately does **not** show a return-adjusted ROAS figure, first-time versus repeat return rates, or campaign-level return rates. Those metrics require joins that are described in the Data Connections module.

## Interaction notes

- Sidebar navigation also works through URL hashes, for example `#insights`.
- Period and channel filters update illustrative indices and chart views; confirmed call figures remain unfiltered and are labelled as such.
- KPI cards, product rows, campaign rows, source cards and journey steps open detail drawers.
- Order search accepts `DEMO-10482`, `DEMO-10731` and `DEMO-10904`.
- Recommendation cards are native expandable details elements.
- `ANALYSIS.md` and `analysis.html` are linked from the in-app Business Analysis module.

## Checks

```bash
npm run check
```

This runs Node syntax checks on the server and browser scripts.

## GitHub Pages deployment

This repository initially had no Git history and no configured remote. No commit or deployment was performed. To publish:

```bash
git init
git add .
git commit -m "Add Breltz Intelligence interactive prototype"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

Then in the GitHub repository, open **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. The site will be available at the repository’s GitHub Pages URL.

If a Git repository and remote already exist, use the normal flow without force-pushing:

```bash
git status
git add .
git commit -m "Add Breltz Intelligence interactive prototype"
git push
```

No API keys, tokens or credentials are required by the application.
