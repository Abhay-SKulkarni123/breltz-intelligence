# Breltz Intelligence

## Overview

Breltz Intelligence is a static product prototype for a returns and profitability platform. It uses the discovery call and assignment brief to show how Breltz could connect acquisition, orders, product details, support complaints, returns, quality checks and inventory evidence around a shared order ID.

The app is built with HTML, CSS and vanilla JavaScript. It has no runtime dependencies. It runs from a local static server and from a GitHub Pages repository subpath.

## Key Features

- Business Overview with confirmed revenue, growth, margin and return figures, plus a separate view of COD RTO.
- Product and colour investigation with filters, relative indices, complaint themes and side by side product comparison.
- Advertising view that separates reported ROAS from profitability after returns and labels campaign records as illustrative.
- Customer complaint themes, illustrative complaint samples and a clearly marked unavailable customer type view.
- Order investigation with three demonstration orders and an eight stage journey across systems, including broken joins.
- Insights and recommendations that separate confirmed findings, hypotheses, data gaps and proposed actions.
- Data connections map for eight source systems and the requested order ID join layer.
- In app business analysis with links to a one page HTML document and a Markdown source.
- Responsive layouts, print styles and data labels that distinguish confirmed figures, derived calculations and illustrative data.

## Screenshots

Capture screenshots from the deployed site or from `http://localhost:4173`. The most useful views are:

- Business Overview with the KPI cards and channel return table.
- Product and Colour Analysis with the product filter and return volume matrix.
- Advertising Performance with the measurement gap and campaign rows.
- Order Investigation with a demonstration journey open.
- Insights and Recommendations with a recommendation card expanded.
- Data Connections with the order ID join map.

No screenshot assets are committed in this repository.

## Project Structure

```text
index.html        Application shell, navigation, filters and drawer
analysis.html     Print ready one page business analysis
ANALYSIS.md       Markdown business analysis
assets/app.js     Routing, rendering, charts and interactions
assets/data.js    Typed case data and business copy
assets/styles.css Typography, layout, responsive and print styles
server.js         Optional zero dependency static server
package.json      Local commands
.nojekyll         GitHub Pages compatibility file
.github/workflows/pages.yml  GitHub Actions deployment workflow
```

## Getting Started

Use Node.js:

```bash
npm start
```

Open `http://localhost:4173`.

Alternative with Python:

```bash
python -m http.server 4173
```

The app also opens directly from `index.html` because it uses classic scripts and relative paths.

## Validation

Run syntax checks:

```bash
npm run check
```

Manual checks to repeat after changes:

- Open all eight hash routes: `#overview`, `#products`, `#ads`, `#customers`, `#orders`, `#insights`, `#data` and `#analysis`.
- Open and close detail drawers from KPI cards, campaigns, channels, products, sources and journey steps.
- Change the period and channel filters and confirm that confirmed call figures stay unchanged.
- Search for `DEMO-10482`, `DEMO-10731` and `DEMO-10904`.
- Expand recommendation cards and switch insight filters.
- Check layouts at 390 px, 768 px, 1024 px, 1280 px and 1440 px.

## Deployment

The repository is `https://github.com/Abhay-SKulkarni123/breltz-intelligence`. The default branch is `main`.

The included GitHub Actions workflow publishes the site when changes reach `main`. In the repository, set **Settings**, **Pages**, **Build and deployment**, **Source** to **GitHub Actions**. Do not claim deployment is complete until the workflow has run successfully and the Pages URL has been checked.

The site uses relative asset paths and hash routes, so it works from the repository subpath `/breltz-intelligence/`. The `.nojekyll` file is included.

If GitHub Pages is configured from a branch instead, choose `main` and `/ (root)` and confirm that the site still loads assets from the repository subpath.

## Data Note

The interface labels every figure as one of three types:

- Confirmed from call: stated in the discovery call or assignment brief.
- Derived calculation: calculated from confirmed figures with assumptions shown.
- Illustrative demo: created only to make the prototype interactive.

The app does not show ROAS after returns, customer type return rates or campaign level return rates because the required joins were not supplied. Illustrative orders, campaigns, indices and complaint samples are labelled in the interface and are not real business records.
