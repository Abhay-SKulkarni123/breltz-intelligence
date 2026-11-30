# Breltz Intelligence — Supporting Business Analysis

**Assignment:** Product Manager / Forward Deployed Engineer prototype for Hawky.ai  
**Company:** Breltz, a Bengaluru-based backpack company founded in 2019  
**Status of this document:** Product analysis based only on the discovery call transcript and assignment brief. Figures described as illustrative in the prototype are not business findings.

---

## 1. Business context

Breltz sells laptop backpacks, everyday commuter bags, travel bags and kids’ school bags. Its sales mix is approximately 55% website, 25% Amazon, 12% Myntra, and 8% corporate gifting and mall pop-ups.

The business is growing: previous financial year revenue was approximately ₹38 crore with roughly 40% topline growth. At the same time, contribution margin fell from approximately 22% two years ago to 9%. The returns dashboard reports approximately 30% overall returns including RTO. Customer-initiated return rates differ sharply: website 21–22%, Myntra approximately 31%, and Amazon 13–14%.

Marketing spend is material. Meta spends approximately ₹28 lakh per month out of approximately ₹45–48 lakh total monthly marketing spend. Meta reported approximately 3.2x ROAS at the time of the call, and some Commuter 28L advertisements reported 4.5–5x ROAS.

---

## 2. Problem statement

Breltz can see growth, sales and a high-level returns number, but it cannot reliably determine which products, colours, channels, customers and advertisements generate costly returns.

The reporting chain stops too early. Meta receives purchase events but not returns or refunds. Shopify has reliable source attribution for only approximately 40% of orders. Freshdesk complaints, return requests and Google Sheet call notes are fragmented, and support tickets sometimes have no order ID. The weekly returns sheet contains order ID, SKU, colour, dropdown reason, QC grade and date received, but no sales channel. Amazon and Myntra reporting is separate. Repeat versus first-time customer return rates are unknown.

As a result, acquisition decisions are based on pre-return purchase signals while contribution margin declines. The product opportunity is an order-ID-centred returns and profitability intelligence layer that connects acquisition, product representation, support, returns, QC and inventory evidence so teams can move from a dashboard number to a specific, evidence-backed action.

---

## 3. Evidence from the discovery call

- **Margin:** approximately 22% two years ago to 9% now, a decline of 13 percentage points (derived).
- **Returns:** approximately 30% overall including RTO; website customer-initiated returns 21–22%; Myntra approximately 31%; Amazon 13–14%.
- **COD and RTO:** COD is approximately 35% of website orders; RTO is approximately 17–18% of COD orders. A directional derivation puts RTO at approximately 6.1% of website orders, assuming the two populations align.
- **Advertising:** Meta spend approximately ₹28 lakh/month, total marketing approximately ₹45–48 lakh/month, Meta dashboard ROAS 3.2x, and some Commuter 28L ads 4.5–5x.
- **Commuter 28L:** approximately 30% of website revenue and the highest absolute return count. Official support is up to 15.6-inch laptops, but ad copy was changed to 16-inch despite a tight fit and strained zipper.
- **Colours:** Sage Green and Dusty Rose have the highest return percentages in the operations lead’s current analysis. Ananya’s Dusty Rose Reel was shot in warm sunset lighting and is also used as paid partnership creative.
- **Content and catalogue:** Riya’s influencer video may exaggerate perceived capacity. Myntra’s Commuter listing reportedly still has old photographs and a 30-litre title. The website shows dimensions only as text inside the Specifications tab, while Amazon has around 2,400 Commuter reviews, customer photos and a visual size comparison.
- **Returns economics:** reverse pickup costs approximately ₹140–180 per order, reverse transit takes 8–10 days, 75–80% of Commuter returns are QC Grade A, approximately 12% of returned units cannot be sold as new, and approximately 300 Commuter units were sitting in returns while website stock-outs occurred.
- **Policy:** free returns for prepaid website orders were introduced around Diwali. Conversion increased approximately 18%, but return-rate impact was not separately measured. A significant number of customers reportedly buy the same bag in two colours during sales and return one.

---

## 4. Stated problems

1. Contribution margin has fallen sharply while topline grows.
2. Commuter 28L has the highest absolute return count; Sage Green, Dusty Rose and Voyager 40L have high return percentages.
3. Customers complain about size expectations, laptop fit and colour differences.
4. Advertising claims and creative content may set inaccurate expectations.
5. Myntra catalogue information is outdated and website size presentation is weak.
6. Free returns increased conversion, but the return impact is unknown.
7. Meta optimisation is based on purchases without return feedback.
8. Support, return and call-note data is fragmented and difficult to join.

---

## 5. Unnoticed problems and hypotheses

- **Reported ROAS is not return-adjusted profitability.** A 3.2x or 4.5x purchase ROAS may overstate profitable demand if orders are returned. The correct response is not to invent a number, but to build the join that makes the number measurable.
- **RTO and customer-initiated returns are different failure modes.** The 30% overall figure includes RTO, while channel figures are customer-initiated. Treating these as a single KPI hides whether the remedy is logistics, product expectation or policy design.
- **Grade A returns and stock-outs can coexist.** Approximately 300 Commuter units were in returns while the website stocked out. The problem includes resale speed and inventory visibility, not only return prevention.
- **The free-return policy needs a cohort measurement.** An 18% conversion lift cannot be judged without measuring returns and contribution margin for the affected prepaid cohorts. Two-colour purchase behaviour may be a factor, but it is not proven.
- **Survey overlap and missing order IDs are analytical blockers.** Influencer and Instagram responses overlap and must not be added. Missing order IDs prevent reliable joins between support complaints and return outcomes.

---

## 6. Root-cause analysis

### 6.1 Expectation mismatch

Advertising claims, creator content, colour rendering, marketplace listings and thin website size presentation can all set expectations the product does not meet. This is supported as a set of observations and plausible mechanisms, not as a proven causal chain. The repeated themes — size, laptop fit and colour — are consistent with this category.

### 6.2 Measurement mismatch

Acquisition systems stop at purchase, while profitability continues through return, refund, QC and resale. Without campaign IDs, channel fields and return outcomes on the same order record, Breltz cannot connect ad spend to the true business outcome.

### 6.3 Process mismatch

Support complaints, return requests and call notes are stored separately. The returns sheet has no channel field and uses a coarse dropdown reason. Reason codes are not joined to creative or customer type, so root-cause analysis depends on manual reconciliation.

### 6.4 Inventory mismatch

Long reverse transit and slow grading/resale can convert otherwise sellable Grade A units into unavailable stock. The approximately 300 stranded Commuter units and simultaneous website stock-outs are evidence of this operational loop.

---

## 7. Solution selected and rationale

**Selected solution:** build **Breltz Intelligence**, a returns and profitability intelligence platform organised around a single order ID.

The product journey is:

**Business Overview → Identify a problem → Investigate product / channel / ad / customer → Understand evidence → Review recommended action.**

The first version prioritises joins and decision quality over prediction. It:

1. Creates a shared order-ID record across Shopify, Meta, support, returns, logistics and marketplace sources.
2. Standardises return reasons and adds sales channel to the returns dataset.
3. Separates RTO from customer-initiated returns.
4. Links product, colour, campaign and creative evidence to return outcomes.
5. Presents return-adjusted ROAS as **“Requires order-to-return attribution”** until the data exists.
6. Separates confirmed findings, hypotheses and recommendations in the interface.

This is the right first step because the business already has enough signal to know where to investigate, but not enough joined data to claim causes or profitability. A trustworthy decision layer creates value immediately and prepares the ground for later modelling.

---

## 8. Alternatives considered and trade-offs

### 8.1 More acquisition dashboards

Cheaper and familiar, but preserves the central blind spot: Meta still stops at purchases. It would improve reporting of the wrong outcome.

### 8.2 Generic returns tool

Faster to procure, but may not connect campaign, creative, marketplace listing, support and QC evidence in the way Breltz’s investigation requires. It may also force a reason taxonomy that does not fit the case.

### 8.3 Manual spreadsheet reconciliation

Lowest initial cost and easy to start, but high recurring workload, weak auditability and no path to return-adjusted advertising decisions.

### 8.4 Immediate automated root-cause model

Attractive, but premature. With missing order IDs, absent channel fields and incomplete customer identifiers, the model would encode missing data as certainty. The prototype therefore makes missing data visible rather than filling it with fabricated values.

---

## 9. Data required and how it will be used

| Source | Required data | How it will be used |
|---|---|---|
| Shopify | Order ID, SKU, colour, customer identifier, channel, campaign and creative IDs where available | Core order record; cohort and product-level joins |
| Meta Ads | Campaign and creative IDs, spend, purchase events, order IDs and refund outcomes | Move from purchase ROAS to return-adjusted profitability |
| Freshdesk | Ticket text, structured complaint category, mandatory order ID | Attach customer language to specific orders and return reasons |
| Weekly returns sheet | Order ID, SKU, colour, reason, QC grade, date received, plus channel, refund amount and reverse cost | Root-cause analysis and cost of returns |
| Shiprocket | Delivery, RTO and reverse-pickup timestamps by order ID | Separate RTO from customer-initiated returns; measure processing delay |
| Unicommerce | Confirm order-state and inventory-movement schema | Connect Grade A returns to resale availability and stock-outs |
| Amazon Seller Central | Normalised marketplace order reference, return reasons, reviews and listing context | Compare marketplace signals with website returns |
| Myntra reports | Normalised order reference, return reasons and listing version history | Investigate the high stated return rate and outdated listing |

Two important joins cannot be made today: campaign/creative attribution to returned orders, and customer type to return outcomes. Both are shown as unavailable in the prototype.

---

## 10. Success metrics

These are targets, not achieved outcomes.

1. Website customer-initiated return rate **below 12% within two quarters**, from a stated 21–22% baseline.
2. Contribution margin **at least 18%**, from the stated 9% level.
3. Return-adjusted advertising profitability **measurable**, replacing purchase-only ROAS as the optimisation signal once attribution exists.
4. Reduced manual return-processing workload and faster Grade A resale.
5. Better return-reason capture and order ID coverage in support and returns records.
6. Reduced avoidable returns after avoidable categories are defined from joined evidence.

---

## 11. Evidence discipline

The prototype uses three explicit categories:

1. **Confirmed transcript figures** — stated directly in the call or brief.
2. **Derived calculations** — mathematically supported, with assumptions shown.
3. **Illustrative demonstration data** — created only to make the prototype interactive.

No actual customer record, campaign result, return-adjusted ROAS or financial improvement is fabricated. Where the underlying data is missing, the product states what is required to calculate it.
