# Breltz Intelligence

**Live Prototype:** https://abhay-skulkarni123.github.io/breltz-intelligence/

**GitHub Repository:** https://github.com/Abhay-SKulkarni123/breltz-intelligence

## 1. Project Overview

Breltz Intelligence is a product prototype for a returns and profitability intelligence platform, prepared for the Hawky.ai Product Manager / Forward Deployed Engineer assignment.

The objective is to help Breltz move beyond isolated sales and returns reports. The proposed product connects acquisition, orders, product and colour details, customer support, returns, quality checks and inventory evidence through a shared order ID.

The prototype and supporting analysis are based on the discovery call transcript and assignment brief. It demonstrates the proposed workflow and is not a live integration with Breltz's systems.

## 2. What We Observed

The discovery call points to a business where revenue is growing, but the visibility needed to understand profitability is incomplete.

### Business Performance

- Previous financial year revenue was approximately **₹38 crore**, with around **40% topline growth**.
- Contribution margin declined from approximately **22% two years ago to 9%**.
- The returns dashboard showed approximately **30% overall returns, including RTO**.
- Customer-initiated return rates discussed by channel were approximately **21–22% for the website, 31% for Myntra and 13–14% for Amazon**.
- Marketing spend was approximately **₹45–48 lakh per month**, including around **₹28 lakh on Meta**.

### Product and Customer Experience

- Commuter 28L contributes approximately 30% of website revenue and has the highest absolute return count.
- Sage Green and Dusty Rose were identified as having high return percentages in the operations analysis.
- Customer feedback includes size expectations, laptop fit and colour differences.
- Some Commuter 28L advertising says it fits a 16-inch laptop, while the official product specification supports up to 15.6 inches.
- The Myntra Commuter listing was reported to contain older product images and a 30-litre title.
- Website dimensions are presented as text in the Specifications tab, while the Amazon listing has customer photographs and a visual size comparison.

### Operational and Measurement Gaps

- Meta receives purchase events but not return or refund outcomes. Reported ROAS therefore does not show profitability after returns.
- Shopify source attribution is reliable for only around 40% of orders.
- Freshdesk complaints, return requests and call notes are stored separately. Some support tickets do not contain an order ID.
- The weekly returns sheet does not include a sales channel field.
- RTO and customer-initiated returns are discussed in the same overall returns figure, despite representing different problems.
- Reverse pickup costs around ₹140–180 per order, and reverse transit takes around 8–10 days.
- Around 75–80% of Commuter returns were graded A, while approximately 12% could not be sold as new. Around 300 Commuter units were reported to be sitting in returns while website stockouts occurred.

These observations suggest four connected problem areas: expectation mismatch, incomplete measurement, fragmented processes and slow return-to-inventory movement.

## 3. Proposed Solution

The proposed solution is **Breltz Intelligence**, a returns and profitability platform organised around a shared order ID.

The first version focuses on connecting evidence and supporting better decisions. It does not attempt to predict causes or profitability where the underlying data is missing.

### Proposed Actions

1. **Create a shared order-level view.** Connect Shopify orders with campaign and creative attribution, support conversations, return requests, logistics events, QC outcomes and inventory movement wherever identifiers permit.
2. **Improve return data capture.** Add channel and more useful structured reason categories to the returns dataset. Capture order IDs consistently in support tickets.
3. **Separate customer returns from RTO.** Report them as different metrics so product experience issues are not confused with delivery and COD issues.
4. **Connect advertising to post-purchase outcomes.** Join campaign and creative identifiers to orders, then attach refunds and returns. Only then can return-adjusted advertising performance be calculated.
5. **Correct product representation.** Align laptop-fit claims, improve visual size guidance, review colour representation and update outdated marketplace listings.
6. **Improve reverse inventory visibility.** Track return pickup, QC and resale availability so Grade A stock can return to sale sooner.
7. **Measure policy changes properly.** Evaluate the free-returns policy using return rates and contribution margin across comparable customer and order cohorts.

### Success Measures

The goals stated for the business are:

- Reduce website customer-initiated returns from the stated 21–22% baseline to **below 12% within two quarters**.
- Improve contribution margin from the stated 9% level to **at least 18%**.
- Make advertising profitability after returns measurable.
- Improve return-reason and order-ID coverage.
- Reduce avoidable return-processing work and the time taken to make Grade A stock available again.

These are proposed targets, not outcomes achieved by this prototype.

## 4. What the Website Presents

The prototype turns the analysis into an interactive product workflow.

| Section | What it helps a user investigate |
|---|---|
| **Business Overview** | Revenue, topline growth, contribution margin, channel returns and the separate COD/RTO picture |
| **Product and Colour** | Product and colour return patterns, complaint themes and product-level comparisons |
| **Advertising Performance** | Reported purchase ROAS, campaign context and the missing link between ad performance and returns |
| **Customer Insights** | Customer complaint themes and the limits of the available customer-level data |
| **Order Investigation** | Demonstration order journeys across systems, including where records cannot currently be joined |
| **Insights and Recommendations** | Evidence-backed findings, hypotheses, data gaps and proposed actions |
| **Data Connections** | Source systems, required fields and order-ID joins needed for the proposed workflow |
| **Business Analysis** | Supporting analysis and the one-page summary behind the product decisions |

The website includes interactive filters, detail drawers, order investigation examples, recommendation details and responsive layouts.

## 5. Data Integrity and Limitations

Trustworthy reporting is central to the proposed product. The interface distinguishes three kinds of information:

- **Confirmed from call:** figures or observations stated in the discovery call or assignment brief.
- **Derived calculation:** a calculation based on stated figures, with its assumptions identified.
- **Illustrative demo:** sample orders, campaign records, indices or complaint examples used to demonstrate interactions. These are not actual Breltz records.

The prototype does not claim to calculate campaign-level return rates, customer-type return rates or ROAS after returns because the required joins and source data were not supplied. Where information is unavailable, the interface identifies the gap rather than filling it with invented values.

The proposed data layer considers Shopify, Meta Ads, Freshdesk, the weekly returns sheet, Shiprocket, Unicommerce, Amazon Seller Central and Myntra reports. These are proposed or identified data sources; the prototype does not connect to them.

## 6. How We Reached This Solution

The work followed a discovery-to-prototype process:

1. **Read the assignment and discovery transcript.** Extracted the business context, reported metrics, operational details, customer complaints and stated goals.
2. **Separated facts from assumptions.** Classified what was directly stated, what could be derived, what remained a hypothesis and what data was missing.
3. **Mapped the problem across the business.** Connected product expectation issues, advertising measurement, support and returns fragmentation, RTO and reverse inventory delays.
4. **Prioritised the underlying data problem.** Identified the shared order ID and consistent return data as the foundation needed before reliable return-adjusted performance or automated root-cause analysis.
5. **Designed the product workflow.** Organised the experience around business overview, investigation, evidence, recommendations and data connections.
6. **Built the interactive prototype.** Implemented the interface with HTML, CSS and vanilla JavaScript, using clearly labelled demonstration data where real source records were unavailable.
7. **Published the prototype.** Used a GitHub repository and GitHub Actions to deploy the static site to GitHub Pages.

The implementation was developed iteratively with OpenCode, with the discovery analysis guiding the product structure and content.

## 7. Technology and Implementation

- **HTML** for the application structure and supporting analysis page.
- **CSS** for typography, layout, responsive behaviour and print styles.
- **Vanilla JavaScript** for navigation, rendering, filters, charts and interactive details.
- **Node.js** for the lightweight local development server.
- **Git and GitHub** for version control and source hosting.
- **GitHub Actions and GitHub Pages** for deployment.

The prototype is static and has no runtime package dependencies. It does not require a backend or database to run in its current demonstration form.

### Run Locally

Requires Node.js.

\`\`\`bash
npm start
\`\`\`

Then open http://localhost:4173.

To run the available JavaScript syntax checks:

\`\`\`bash
npm run check
\`\`\`

## 8. Repository Structure

\`\`\`text
index.html                  Main application shell
analysis.html               Print-ready one-page business analysis
ANALYSIS.md                 Supporting business analysis
assets/app.js               Navigation, rendering and interactions
assets/data.js              Case data and interface content
assets/styles.css           Typography, layout and responsive styles
server.js                   Local static server
package.json                Project scripts
.nojekyll                   GitHub Pages compatibility
.github/workflows/pages.yml GitHub Pages deployment workflow
\`\`\`

## 9. Next Steps Beyond This Prototype

A production implementation would begin with access to the source exports and agreement on a canonical order identifier.

The next steps would be to validate the data joins, standardise return reasons, reconcile channel definitions, establish baseline metrics and run a limited pilot before automating recommendations or changing campaign optimisation.

The prototype demonstrates the proposed product experience and the reasoning behind it. The business impact would need to be validated using Breltz's actual order, advertising, support, returns and inventory data.
