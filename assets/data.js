window.BREL = {
  company: {
    name: 'Breltz',
    location: 'Bengaluru',
    founded: 2019,
    category: 'Backpacks and bags'
  },

  categories: {
    confirmed: { label: 'Confirmed from call', description: 'Stated directly in the discovery call or assignment brief.' },
    derived: { label: 'Derived calculation', description: 'Mathematically calculated from confirmed figures. Assumptions are shown where used.' },
    demo: { label: 'Illustrative demo', description: 'Created only to make the prototype interactive. Not a real business record or result.' }
  },

  periods: {
    '90d': { label: 'Last 90 days', multiplier: 1 },
    '30d': { label: 'Last 30 days', multiplier: 0.36 },
    fy25: { label: 'FY25 call baseline', multiplier: 1 }
  },

  channels: [
    {
      id: 'all',
      name: 'All channels',
      share: 100,
      returnLow: null,
      returnHigh: null,
      returnShort: '≈30%',
      returnLabel: '≈30% overall (RTO inclusion to confirm)',
      scope: 'Reported overall figure. Whether RTO is included requires confirmation; channel figures below count customer-initiated returns only.'
    },
    {
      id: 'website',
      name: 'Website',
      share: 55,
      returnLow: 21,
      returnHigh: 22,
      returnShort: '21–22%',
      returnLabel: '21–22% customer-initiated returns',
      scope: 'Customer-initiated returns. COD RTO is tracked separately.'
    },
    {
      id: 'amazon',
      name: 'Amazon',
      share: 25,
      returnLow: 13,
      returnHigh: 14,
      returnShort: '13–14%',
      returnLabel: '13–14% customer-initiated returns',
      scope: 'Customer-initiated returns; reporting is separate from Shopify.'
    },
    {
      id: 'myntra',
      name: 'Myntra',
      share: 12,
      returnLow: 31,
      returnHigh: 32,
      returnShort: '≈31%',
      returnLabel: '≈31% customer-initiated returns',
      scope: 'Reported as approximately 31% on the call; customer-initiated returns.'
    },
    {
      id: 'other',
      name: 'Corporate & pop-ups',
      share: 8,
      returnLow: null,
      returnHigh: null,
      returnShort: 'Not supplied',
      returnLabel: 'Not supplied',
      scope: 'Combined 8% channel share. No return rate supplied.'
    }
  ],

  kpis: [
    {
      id: 'revenue',
      label: 'Revenue',
      value: '₹38',
      unit: 'Cr',
      context: 'Previous financial year (not filter-scoped)',
      category: 'confirmed',
      detail: {
        definition: 'Approximate revenue for Breltz’s previous financial year, as stated on the discovery call.',
        source: 'Discovery call transcript',
        caveats: ['Historical context, not a current-period or filter-scoped figure.', 'No month-by-month revenue series was supplied.'],
        related: '40% topline growth was also stated on the call.'
      }
    },
    {
      id: 'growth',
      label: 'Topline growth',
      value: '40',
      unit: '%',
      context: 'Prior-year topline, not filter-scoped',
      category: 'confirmed',
      detail: {
        definition: 'Approximate topline growth stated on the call.',
        source: 'Discovery call transcript',
        caveats: ['Comparison period was not specified in the brief.', 'Prior-year revenue of ≈₹27.1 Cr is a derived estimate at 40% growth.'],
        related: 'Contribution margin fell over the same broad period.'
      }
    },
    {
      id: 'margin',
      label: 'Contribution margin',
      value: '9',
      unit: '%',
      context: 'Down from ≈22% two years ago',
      category: 'confirmed',
      detail: {
        definition: 'Current contribution margin stated on the call, compared with approximately 22% two years earlier.',
        source: 'Discovery call transcript',
        caveats: ['The 13 percentage-point decline is derived.', 'No cost bridge was supplied, so the cause of the decline cannot be attributed here.'],
        related: 'Return costs, advertising and channel mix are investigation areas, not confirmed causes.'
      }
    },
    {
      id: 'returns',
      label: 'Overall returns',
      value: '30',
      unit: '%',
      context: 'Reported overall; RTO inclusion to confirm',
      category: 'confirmed',
      detail: {
        definition: 'Overall returns figure reported from Breltz’s dashboard (≈30%). Whether this figure includes RTO requires confirmation.',
        source: 'Discovery call transcript',
        caveats: ['Not directly comparable with channel level customer-initiated return rates.', 'The 30% and the 21–22% website figure are not the same metric unless the RTO inclusion is confirmed.', 'Customer-initiated returns and RTO should not be added without a reconciled definition.'],
        related: 'Website customer-initiated returns are 21–22%; Myntra ≈31%; Amazon 13–14%.'
      }
    }
  ],

  derivedMetrics: [
    {
      id: 'prior-revenue',
      label: 'Implied prior-year revenue',
      value: '≈₹27.1 Cr',
      formula: '₹38 Cr ÷ 1.40',
      note: 'Assumes the stated 40% growth compares the previous financial year with the year before it.'
    },
    {
      id: 'margin-drop',
      label: 'Contribution margin decline',
      value: '−13 pp',
      formula: '9% − 22%',
      note: 'A 59% relative decline in the margin rate, derived from two stated figures.'
    },
    {
      id: 'meta-share',
      label: 'Meta share of monthly marketing',
      value: '≈58–62%',
      formula: '₹28 L ÷ ₹45–48 L',
      note: 'Derived from the stated Meta spend and total monthly marketing spend range.'
    },
    {
      id: 'website-rto',
      label: 'Website RTO proxy',
      value: '≈6.1% of website orders',
      formula: '35% COD × 17.5% RTO midpoint',
      note: 'Directional derivation only: assumes the reported RTO rate applies to COD website orders and that the two populations align.'
    }
  ],

  returnFacts: [
    { id: 'overall', label: 'Overall returns (definition to confirm)', value: '≈30%', category: 'confirmed', note: 'Reported dashboard figure; whether RTO is included requires confirmation.' },
    { id: 'website', label: 'Website customer-initiated returns', value: '21–22%', category: 'confirmed', note: 'Excludes RTO discussion.' },
    { id: 'myntra', label: 'Myntra customer-initiated returns', value: '≈31%', category: 'confirmed', note: 'Highest stated channel rate.' },
    { id: 'amazon', label: 'Amazon customer-initiated returns', value: '13–14%', category: 'confirmed', note: 'Lowest stated channel rate.' },
    { id: 'cod', label: 'COD share of website orders', value: '≈35%', category: 'confirmed', note: 'Context for RTO.' },
    { id: 'rto', label: 'RTO within COD orders', value: '17–18%', category: 'confirmed', note: 'Applies to COD, not all website orders.' },
    { id: 'proxy', label: 'RTO as share of website orders', value: '≈6.1%', category: 'derived', note: '35% × 17.5% midpoint; assumption-led.' }
  ],

  inventoryFacts: [
    { label: 'Reverse pickup cost', value: '₹140–180', unit: 'per order', category: 'confirmed' },
    { label: 'Reverse transit time', value: '8–10', unit: 'days', category: 'confirmed' },
    { label: 'Commuter returns graded A', value: '75–80%', unit: 'of Commuter returns', category: 'confirmed' },
    { label: 'Unsellable as new', value: '≈12%', unit: 'of returned units', category: 'confirmed' },
    { label: 'Commuter units awaiting returns', value: '≈300', unit: 'while website stockouts occurred', category: 'confirmed' },
    { label: 'Damaged in transit', value: '4–5%', unit: 'of returns', category: 'confirmed' }
  ],

  products: [
    {
      id: 'commuter-28',
      name: 'Commuter 28L',
      family: 'Everyday commuter',
      volumeIndex: 100,
      rateIndex: 82,
      finding: 'Highest absolute return count',
      findingCategory: 'confirmed',
      officialFit: 'Up to 15.6-inch laptops',
      note: '≈30% of website revenue. Some ads claimed 16-inch compatibility although the fit is tight and the zipper strains.',
      variants: ['Black', 'Sage Green', 'Dusty Rose'],
      reasons: ['Size expectations', 'Laptop fit', 'Colour difference']
    },
    {
      id: 'voyager-40',
      name: 'Voyager 40L',
      family: 'Travel',
      volumeIndex: 58,
      rateIndex: 90,
      finding: 'High return percentage also mentioned',
      findingCategory: 'confirmed',
      officialFit: 'Travel use case',
      note: 'Called out as having high return percentage; no numeric rate supplied.',
      variants: ['Black', 'Grey'],
      reasons: ['Size expectations']
    },
    {
      id: 'laptop-range',
      name: 'Laptop backpacks',
      family: 'Laptop',
      volumeIndex: 46,
      rateIndex: 44,
      finding: 'Fit remains an investigation area',
      findingCategory: 'hypothesis',
      officialFit: 'Varies by SKU',
      note: 'Product family included for comparison. No return rate was supplied.',
      variants: ['Black', 'Grey'],
      reasons: ['Laptop fit', 'Size expectations']
    },
    {
      id: 'school-bags',
      name: 'School bags',
      family: 'Kids school',
      volumeIndex: 9,
      rateIndex: 8,
      finding: 'Almost never come back',
      findingCategory: 'confirmed',
      officialFit: 'School use case',
      note: 'Stated on the call; no numeric rate supplied.',
      variants: ['Multiple'],
      reasons: ['Not quantified']
    },
    {
      id: 'everyday-other',
      name: 'Other commuter SKUs',
      family: 'Everyday commuter',
      volumeIndex: 34,
      rateIndex: 55,
      finding: 'Comparison set',
      findingCategory: 'demo',
      officialFit: 'Varies by SKU',
      note: 'Illustrative record added only to make the comparison interactive.',
      variants: ['Multiple'],
      reasons: ['Size expectations', 'Colour difference']
    }
  ],

  colours: [
    {
      id: 'black',
      name: 'Black',
      volumeIndex: 100,
      rateIndex: 56,
      finding: 'Commuter 28L Black has the highest absolute return count',
      category: 'confirmed',
      note: 'Highest absolute count was stated; relative position on the chart is illustrative.'
    },
    {
      id: 'sage',
      name: 'Sage Green',
      volumeIndex: 66,
      rateIndex: 100,
      finding: 'Highest return percentage in current operations analysis',
      category: 'confirmed',
      note: 'Operations lead’s current analysis; no numeric rate supplied.'
    },
    {
      id: 'dusty-rose',
      name: 'Dusty Rose',
      volumeIndex: 62,
      rateIndex: 96,
      finding: 'Highest return percentage in current operations analysis',
      category: 'confirmed',
      note: 'Ananya’s Reel was shot in warm sunset lighting and is also used as paid partnership creative.'
    },
    {
      id: 'other-colours',
      name: 'Other colours',
      volumeIndex: 42,
      rateIndex: 38,
      finding: 'Comparison set',
      category: 'demo',
      note: 'Illustrative grouping for interaction; not a reported finding.'
    }
  ],

  reasons: [
    { id: 'size', label: 'Size expectations', strength: 88, category: 'confirmed', note: 'Customer complaint theme stated on the call; no volume supplied.' },
    { id: 'fit', label: 'Laptop fit', strength: 79, category: 'confirmed', note: 'Complaints include laptop fit; official support is up to 15.6 inches.' },
    { id: 'colour', label: 'Colour difference', strength: 66, category: 'confirmed', note: 'Customer complaint theme stated on the call.' },
    { id: 'transit', label: 'Damaged in transit', strength: 18, category: 'confirmed', note: 'Approximately 4–5% of returns; strength scaled for visual comparison.' },
    { id: 'other', label: 'Other / unclassified', strength: 30, category: 'demo', note: 'Illustrative residual category; actual taxonomy not supplied.' }
  ],

  ads: {
    metaSpend: '₹28 L / month',
    totalSpend: '₹45–48 L / month',
    metaRoas: '3.2x',
    commuterRoas: '4.5–5x',
    notes: [
      'Meta reports purchases; it does not receive return or refund information.',
      'Reported ROAS therefore includes purchases that may subsequently be returned.',
      'Some Commuter 28L advertisements report 4.5–5x ROAS; creative-level figures were not supplied.',
      'Shopify has reliable source attribution for approximately 40% of orders.'
    ]
  },

  campaigns: [
    {
      id: 'cmp-fit',
      name: 'Commuter 28L, laptop-fit claim',
      kind: 'Search / product focus',
      product: 'Commuter 28L',
      channel: 'website',
      spendIndex: 100,
      purchasesIndex: 92,
      issue: 'Ad copy changed to “16-inch laptops” while official support is up to 15.6 inches; fit is tight and the zipper strains.',
      hypothesis: 'Expectation mismatch may contribute to returns, but no campaign-to-return join exists.',
      creative: 'Text claim focused on laptop compatibility.',
      evidence: ['Official fit: up to 15.6 inches', 'Ad copy changed to 16 inches', 'Customer complaints include laptop fit'],
      dataNeeded: ['Campaign and creative IDs on order records', 'Return and refund outcome linked to order ID', 'Complaint text linked to order ID']
    },
    {
      id: 'cmp-riya',
      name: 'Commuter 28L, Riya creator video',
      kind: 'Creator / Instagram',
      product: 'Commuter 28L',
      channel: 'website',
      spendIndex: 74,
      purchasesIndex: 83,
      issue: 'The creator video may create an exaggerated impression of bag capacity.',
      hypothesis: 'Possible expectation gap on size and capacity; not established as a return driver.',
      creative: 'Capacity demonstration video. Spend and purchase indices are illustrative.',
      evidence: ['Operations observation in call notes', 'Size expectations appear in complaints'],
      dataNeeded: ['Creative ID joined to order ID', 'Return reason and QC outcome', 'Survey responses deduplicated across influencer and Instagram']
    },
    {
      id: 'cmp-ananya',
      name: 'Dusty Rose, Ananya Reel',
      kind: 'Paid partnership / Instagram',
      product: 'Commuter 28L',
      channel: 'website',
      spendIndex: 61,
      purchasesIndex: 57,
      issue: 'Warm sunset lighting may change perceived colour; the Reel is also used as paid partnership creative.',
      hypothesis: 'Colour expectation mismatch is plausible, not confirmed as causal.',
      creative: 'Dusty Rose Reel shot in warm sunset lighting.',
      evidence: ['Warm lighting stated on call', 'Colour differences listed among complaints'],
      dataNeeded: ['Creative-level order attribution', 'Colour SKU and return reason joined by order ID', 'Product photography comparison']
    },
    {
      id: 'cmp-myntra',
      name: 'Commuter, marketplace prospecting',
      kind: 'Marketplace support',
      product: 'Commuter 28L',
      channel: 'myntra',
      spendIndex: 45,
      purchasesIndex: 39,
      issue: 'Myntra listing reportedly shows old photographs and a 30-litre title.',
      hypothesis: 'Listing mismatch may contribute to the higher Myntra return rate.',
      creative: 'Demonstration campaign record; no campaign figures were supplied.',
      evidence: ['Myntra customer-initiated returns ≈31%', 'Old sleeve photo and 30-litre title reported'],
      dataNeeded: ['Marketplace order IDs linked to return reasons', 'Listing version history', 'Channel-level campaign attribution']
    },
    {
      id: 'cmp-school',
      name: 'School bags, family audience',
      kind: 'Prospecting',
      product: 'School bags',
      channel: 'website',
      spendIndex: 38,
      purchasesIndex: 44,
      issue: 'No known return problem; included as a control comparison.',
      hypothesis: 'School bags may provide a useful low-return benchmark.',
      creative: 'Demonstration campaign record; no campaign figures were supplied.',
      evidence: ['School bags almost never come back'],
      dataNeeded: ['Campaign-to-order attribution', 'Return outcomes for a matched cohort']
    }
  ],

  customer: {
    categories: [
      {
        id: 'size',
        title: 'Size expectations',
        summary: 'Customers expected a different physical size or capacity from what they received.',
        evidence: 'Listed as a customer complaint on the discovery call. Riya’s video may exaggerate perceived capacity; website dimensions are text-only inside the Specifications tab.',
        status: 'Confirmed complaint theme, cause is a hypothesis'
      },
      {
        id: 'fit',
        title: 'Laptop fit',
        summary: 'Complaints relate to whether the bag fits the customer’s laptop as expected.',
        evidence: 'Official Commuter 28L support is up to 15.6 inches. Ad copy was changed to 16 inches although fit is tight and the zipper strains.',
        status: 'Confirmed claim mismatch, return impact unquantified'
      },
      {
        id: 'colour',
        title: 'Colour difference',
        summary: 'Customers perceived the delivered colour as different from the product representation.',
        evidence: 'Colour differences are a stated complaint. Ananya’s Dusty Rose Reel was shot in warm sunset lighting; Sage and Dusty Rose have the highest reported return percentages.',
        status: 'Confirmed complaint theme, causal link not established'
      }
    ],
    samples: [
      {
        id: 'sample-1',
        text: '“I expected the bag to be larger based on the video.”',
        theme: 'Size expectations',
        disclosure: 'Illustrative sample written for the prototype. Not a customer record.'
      },
      {
        id: 'sample-2',
        text: '“My 16-inch laptop fits, but the zipper feels strained.”',
        theme: 'Laptop fit',
        disclosure: 'Illustrative sample written for the prototype. Not a customer record.'
      },
      {
        id: 'sample-3',
        text: '“The colour looked warmer in the photo.”',
        theme: 'Colour difference',
        disclosure: 'Illustrative sample written for the prototype. Not a customer record.'
      }
    ],
    fragmentation: [
      'Freshdesk complaints are separate from return requests.',
      'Order IDs are sometimes missing from support tickets.',
      'Call notes sit in a Google Sheet.',
      'The weekly returns sheet contains a dropdown reason but no sales channel.',
      'Influencer and Instagram survey responses overlap and should not be added together.',
      'Repeat versus first-time return rates are unknown.'
    ]
  },

  orders: [
    {
      id: 'DEMO-10482',
      title: 'Website order with a joinable return',
      status: 'linked',
      summary: 'Demonstration record showing how a single order ID connects advertising, order, product, shipment, support and QC data.',
      steps: [
        { stage: 'Ad interaction', source: 'Meta Ads', status: 'ok', detail: 'Campaign and creative identifiers captured against a purchase event.', caveat: 'Meta still does not know the return outcome.' },
        { stage: 'Order', source: 'Shopify', status: 'ok', detail: 'Order ID DEMO-10482 created with SKU, colour, channel and source.' },
        { stage: 'Product', source: 'Shopify catalogue', status: 'ok', detail: 'Commuter 28L, Sage Green. Official laptop fit stated as up to 15.6 inches.' },
        { stage: 'Channel', source: 'Shopify', status: 'ok', detail: 'Website channel; attribution available for this demonstration record.' },
        { stage: 'Shipment', source: 'Shiprocket', status: 'ok', detail: 'Delivered. Shipment and RTO status joined using order ID.' },
        { stage: 'Support', source: 'Freshdesk', status: 'ok', detail: 'Ticket includes order ID. Complaint theme classified as size expectation.' },
        { stage: 'Return', source: 'Weekly returns sheet', status: 'ok', detail: 'Customer-initiated return recorded with dropdown reason and date received.' },
        { stage: 'QC result', source: 'Returns operations', status: 'ok', detail: 'Grade A. Resale path can be evaluated against inventory availability.' }
      ],
      takeaway: 'With a consistent order ID, the team can connect a creative to an order and then to a return reason and QC grade. This is the proposed data model, not an existing joined dataset.'
    },
    {
      id: 'DEMO-10731',
      title: 'WhatsApp-assisted COD with broken joins',
      status: 'broken',
      summary: 'Demonstration record showing where attribution and support data currently fall apart.',
      steps: [
        { stage: 'Ad interaction', source: 'Meta Ads', status: 'missing', detail: 'Purchase event exists, but no reliable campaign or UTM is attached to the order.', caveat: 'WhatsApp-assisted COD may have no UTM.' },
        { stage: 'Order', source: 'Shopify', status: 'ok', detail: 'Order ID DEMO-10731 created. Shopify source attribution is not reliable for this record.' },
        { stage: 'Product', source: 'Shopify catalogue', status: 'ok', detail: 'Commuter 28L, Dusty Rose.' },
        { stage: 'Channel', source: 'Shopify', status: 'warn', detail: 'Website order, but source attribution is within the approximately 40% reliable subset only if UTM data exists.' },
        { stage: 'Shipment', source: 'Shiprocket', status: 'ok', detail: 'Delivered; no RTO event in this demonstration.' },
        { stage: 'Support', source: 'Freshdesk', status: 'missing', detail: 'Ticket text exists but has no order ID, so it cannot be joined automatically.' },
        { stage: 'Return', source: 'Weekly returns sheet', status: 'warn', detail: 'Return row includes order ID, SKU, colour, reason and QC grade, but no sales channel.' },
        { stage: 'QC result', source: 'Returns operations', status: 'ok', detail: 'Grade A, illustrating that many returned units remain resellable.' }
      ],
      takeaway: 'The order ID can connect the return sheet to Shopify, but missing UTMs, missing ticket IDs and absent channel fields break the full investigation.'
    },
    {
      id: 'DEMO-10904',
      title: 'Marketplace order with separate reporting',
      status: 'broken',
      summary: 'Demonstration record showing why Amazon and Myntra reporting cannot be analysed inside the same returns view today.',
      steps: [
        { stage: 'Ad interaction', source: 'Meta Ads', status: 'missing', detail: 'No marketplace campaign-to-order join supplied.' },
        { stage: 'Order', source: 'Myntra reports', status: 'ok', detail: 'Marketplace order reference available in separate reporting.' },
        { stage: 'Product', source: 'Marketplace listing', status: 'warn', detail: 'Listing reportedly still uses old photographs and a 30-litre title.' },
        { stage: 'Channel', source: 'Myntra reports', status: 'ok', detail: 'Myntra channel; not present in the weekly returns sheet.' },
        { stage: 'Shipment', source: 'Marketplace logistics', status: 'warn', detail: 'Shipment fields to be confirmed during integration.' },
        { stage: 'Support', source: 'Freshdesk / marketplace', status: 'missing', detail: 'Support and marketplace systems are not currently joined.' },
        { stage: 'Return', source: 'Myntra reports', status: 'warn', detail: 'Return data is reported separately from website returns.' },
        { stage: 'QC result', source: 'Returns operations', status: 'missing', detail: 'QC grade is not available in marketplace reporting.' }
      ],
      takeaway: 'Marketplace returns require an explicit channel identifier and an agreed order-reference mapping before they can be compared with website returns.'
    }
  ],

  sources: [
    {
      id: 'shopify',
      name: 'Shopify',
      short: 'SH',
      availability: 'existing',
      title: 'Orders, SKU, colour and source attribution',
      description: 'Core website order records and product identifiers. Reliable source attribution is available for approximately 40% of orders.',
      fields: ['Order ID', 'SKU and colour', 'Customer identifier', 'Channel/source', 'Order value'],
      gap: 'Attribution is incomplete; WhatsApp-assisted COD orders may have no UTM.',
      request: 'Campaign/creative ID stored on the order, and consistent source capture for COD-assisted orders.',
      status: 'Partially available'
    },
    {
      id: 'meta',
      name: 'Meta Ads',
      short: 'M',
      availability: 'existing',
      title: 'Spend, campaigns, creatives and purchase events',
      description: 'Monthly Meta spend ≈₹28 L; dashboard ROAS 3.2x at the time of the call.',
      fields: ['Campaign and creative IDs', 'Spend', 'Purchase events', 'Attributed purchases'],
      gap: 'Return and refund information is not sent to Meta, so reported purchases may later be returned.',
      request: 'Order ID passed back with purchase events, plus refund and return outcomes for reporting after returns.',
      status: 'Existing, return-blind'
    },
    {
      id: 'freshdesk',
      name: 'Freshdesk',
      short: 'FD',
      availability: 'existing',
      title: 'Customer complaints and support interactions',
      description: 'Complaint themes such as size, laptop fit and colour differences are available but fragmented.',
      fields: ['Ticket text', 'Complaint category', 'Date', 'Order ID (sometimes)'],
      gap: 'Order IDs are sometimes missing; return requests and call notes are stored elsewhere.',
      request: 'Mandatory order ID field, structured reason taxonomy and a link to return records.',
      status: 'Fragmented'
    },
    {
      id: 'returns-sheet',
      name: 'Weekly returns spreadsheet',
      short: 'RS',
      availability: 'existing',
      title: 'Return rows, reasons and QC grade',
      description: 'Includes order ID, SKU, colour, dropdown reason and date received.',
      fields: ['Order ID', 'SKU', 'Colour', 'Dropdown reason', 'QC grade', 'Date received'],
      gap: 'No sales channel field; reason taxonomy may be too coarse for root cause analysis.',
      request: 'Add sales channel, refund amount, reverse logistics cost, campaign ID and richer reason detail.',
      status: 'Existing, no channel'
    },
    {
      id: 'unicommerce',
      name: 'Unicommerce',
      short: 'UC',
      availability: 'integrate',
      title: 'Order and inventory operations',
      description: 'Proposed source for confirming order state and inventory movements. Exact available fields were not supplied in the call.',
      fields: ['Order state (to confirm)', 'Inventory movement (to confirm)', 'SKU (to confirm)'],
      gap: 'Integration scope and field availability need confirmation.',
      request: 'Confirm export schema and make order ID and SKU available for joins.',
      status: 'Integration to confirm'
    },
    {
      id: 'shiprocket',
      name: 'Shiprocket',
      short: 'SR',
      availability: 'integrate',
      title: 'Shipment delivery and RTO status',
      description: 'Proposed source for delivery status, reverse pickup timing and RTO confirmation.',
      fields: ['Order ID', 'Shipment status', 'RTO flag (to confirm)', 'Pickup dates (to confirm)'],
      gap: 'RTO is discussed on the call but no joined shipment dataset was supplied.',
      request: 'Order ID, RTO status, pickup and delivery timestamps.',
      status: 'Integration to confirm'
    },
    {
      id: 'amazon',
      name: 'Amazon Seller Central',
      short: 'AZ',
      availability: 'existing',
      title: 'Marketplace orders, reviews and returns',
      description: 'Separate reporting includes approximately 2,400 Commuter reviews, customer photographs and a visual size comparison.',
      fields: ['Marketplace order reference', 'Return reports', 'Reviews and photos'],
      gap: 'Reporting is separate from the website returns view and lacks QC grade.',
      request: 'Normalised marketplace order reference, return reason and channel identifier.',
      status: 'Separate reporting'
    },
    {
      id: 'myntra',
      name: 'Myntra reports',
      short: 'MY',
      availability: 'existing',
      title: 'Marketplace returns and listing information',
      description: 'Separate reporting for a channel with approximately 31% customer-initiated returns.',
      fields: ['Marketplace order reference', 'Return reports', 'Listing details'],
      gap: 'Listing reportedly still shows old photographs and a 30-litre title; no unified return view.',
      request: 'Order-level return reasons, listing version history and channel identifier.',
      status: 'Separate reporting'
    }
  ],

  insights: [
    {
      id: 'laptop-fit',
      title: 'Misleading laptop-fit advertising claim',
      status: 'confirmed',
      statusLabel: 'Confirmed finding, impact hypothesis',
      problem: 'Commuter 28L ads were changed to say 16-inch laptops while the official specification supports up to 15.6 inches. The fit is tight and the zipper strains.',
      evidence: [
        'Commuter 28L officially supports up to 15.6-inch laptops.',
        'Advertising copy was changed to say 16-inch laptops.',
        'Customer complaints include laptop fit.'
      ],
      impact: 'Potentially higher expectation-driven returns and customer dissatisfaction in the product that represents ≈30% of website revenue. The return impact itself is not measured.',
      action: 'Align ad copy and product-page claims with the tested fit guidance; show a laptop-size compatibility visual and review creative variants using return-linked data.',
      dataRequired: ['Creative-level order attribution', 'Return reason joined to order ID', 'Warranty and damage notes for zipper strain'],
      confidence: 'Claim mismatch is confirmed. Return causality requires validation.'
    },
    {
      id: 'influencer',
      title: 'Influencer content may exaggerate capacity',
      status: 'hypothesis',
      statusLabel: 'Hypothesis',
      problem: 'Riya’s creator video may create an exaggerated impression of how much the Commuter 28L can hold.',
      evidence: [
        'Post-call note states the video may exaggerate capacity.',
        'Size expectations are a stated complaint theme.',
        'Survey responses from influencer and Instagram channels overlap.'
      ],
      impact: 'If confirmed, a creative-level expectation mismatch could be contributing to avoidable returns.',
      action: 'Review the creative against the product specification and test a capacity demonstration grounded in measured dimensions; do not attribute returns to the video until the join exists.',
      dataRequired: ['Creative-to-order attribution', 'Return reason by order', 'Deduplicated survey responses'],
      confidence: 'Plausible but unconfirmed.'
    },
    {
      id: 'colour-representation',
      title: 'Colour representation differs across content',
      status: 'confirmed',
      statusLabel: 'Confirmed observation, impact hypothesis',
      problem: 'Ananya’s Dusty Rose Reel was shot in warm sunset lighting and is also used as a paid partnership ad. Colour differences are a stated complaint.',
      evidence: [
        'Warm sunset lighting noted on the call.',
        'Colour difference appears in customer complaints.',
        'Sage Green and Dusty Rose have the highest return percentages in the operations lead’s current analysis.'
      ],
      impact: 'Potential expectation mismatch for two colour variants already flagged by operations. The size of the effect is unknown.',
      action: 'Standardise colour representation across paid creative and product pages, then compare return reasons for affected colour SKUs after implementation.',
      dataRequired: ['Colour-level return rates with denominators', 'Creative-to-order join', 'Photography and creative version history'],
      confidence: 'Representation difference confirmed; return impact not established.'
    },
    {
      id: 'myntra-listing',
      title: 'Outdated Myntra catalogue information',
      status: 'confirmed',
      statusLabel: 'Confirmed finding',
      problem: 'Myntra’s Commuter listing reportedly still shows old photographs of the old laptop sleeve and a 30-litre title.',
      evidence: [
        'Myntra customer-initiated returns are approximately 31%.',
        'Old photos and 30-litre title were reported on the call.'
      ],
      impact: 'A clear expectation mismatch risk on a channel already showing the highest stated customer-initiated return rate.',
      action: 'Audit and update the listing to match the current 28L product and sleeve, then monitor return reasons by listing version.',
      dataRequired: ['Listing version history', 'Order-level return reasons on Myntra', 'Channel identifier in the returns dataset'],
      confidence: 'Listing mismatch reported as a current finding; contribution to returns unquantified.'
    },
    {
      id: 'website-size',
      title: 'Website product-size presentation is weak',
      status: 'confirmed',
      statusLabel: 'Confirmed finding',
      problem: 'The website shows dimensions only as text inside the Specifications tab, while Amazon has approximately 2,400 Commuter reviews, customer photographs and a visual size comparison.',
      evidence: [
        'Website dimensions are text-only in the Specifications tab.',
        'Amazon listing includes photographs and a visual size comparison.',
        'Size expectations are a complaint theme.'
      ],
      impact: 'Customers on the website may have less support for size expectations than marketplace customers.',
      action: 'Add a visual size guide, laptop-fit checker and comparison imagery to the product page; measure changes in size-related returns.',
      dataRequired: ['Return reason trend before and after change', 'Product-page engagement', 'Order-level SKU and colour'],
      confidence: 'Presentation difference confirmed; performance effect requires testing.'
    },
    {
      id: 'free-returns',
      title: 'Free returns and multi-colour ordering',
      status: 'hypothesis',
      statusLabel: 'Reported behaviour, impact not measured',
      problem: 'Free returns for prepaid website orders were introduced around Diwali. Conversion rose approximately 18%, but the return-rate impact was not separately measured. A significant number of customers reportedly buy the same bag in two colours during sales and return one.',
      evidence: [
        'Conversion increased approximately 18% after the policy change.',
        'Return-rate impact was not separately measured.',
        'Two-colour purchase and partial return behaviour was reported on the call.'
      ],
      impact: 'Growth may have been accompanied by avoidable returns, but no causal or measured return effect exists in the supplied data.',
      action: 'Measure return rate and contribution margin for prepaid cohorts before and after the policy; identify multi-colour same-customer orders without penalising legitimate returns.',
      dataRequired: ['Customer identifier', 'Policy effective date', 'Order-level return outcomes', 'Prepaid versus COD cohort split'],
      confidence: 'Policy and behaviour reported; business impact unmeasured.'
    },
    {
      id: 'return-adjusted-ads',
      title: 'Advertising is optimised before returns are known',
      status: 'confirmed',
      statusLabel: 'Confirmed data gap',
      problem: 'Meta receives purchase events but not returns or refunds. Reported ROAS of 3.2x, and 4.5–5x on some Commuter ads, therefore reflect purchases that may later be returned.',
      evidence: [
        'Meta does not receive return/refund information.',
        'Shopify source attribution is reliable for only about 40% of orders.',
        'Campaign attribution and returned orders are not joined.'
      ],
      impact: 'Growth decisions may overstate profitable demand. No ROAS after returns can be calculated from the supplied data.',
      action: 'Pass order IDs to ad platforms, join campaign and creative IDs to Shopify orders, then append return/refund outcomes before changing budget allocation.',
      dataRequired: ['Campaign and creative IDs on orders', 'Return and refund status by order ID', 'Reconciled attribution coverage'],
      confidence: 'Data gap confirmed; profitability effect unknown.'
    },
    {
      id: 'fragmented-feedback',
      title: 'Feedback and return reasons are fragmented',
      status: 'confirmed',
      statusLabel: 'Confirmed data gap',
      problem: 'Freshdesk complaints, return requests and Google Sheet call notes sit in separate places. Order IDs are sometimes missing from tickets, and the returns sheet has no channel field.',
      evidence: [
        'Support tickets sometimes lack order IDs.',
        'Weekly returns sheet contains reason and QC grade but no sales channel.',
        'Repeat versus first-time return rates are unknown.',
        'Influencer and Instagram survey responses overlap.'
      ],
      impact: 'Root-cause analysis depends on manual reconciliation and cannot reliably distinguish customer segments or channels.',
      action: 'Create a returns dataset built around order ID with channel, reason taxonomy, support context and customer type; deduplicate overlapping survey responses.',
      dataRequired: ['Mandatory order ID in support', 'Customer identifier and order history', 'Channel field in returns data', 'Unified reason taxonomy'],
      confidence: 'Fragmentation confirmed.'
    }
  ],

  successMetrics: [
    { label: 'Website customer-initiated return rate', target: '<12%', detail: 'Within two quarters. Baseline stated as 21–22%.', status: 'Target, not achieved' },
    { label: 'Contribution margin', target: '≥18%', detail: 'Current stated level is 9%.', status: 'Target, not achieved' },
    { label: 'Advertising profitability after returns', target: 'Measurable', detail: 'Requires order to return attribution; no current value is claimed.', status: 'Capability target' },
    { label: 'Return processing workload', target: 'Reduced', detail: 'Track manual reconciliation time and reverse-processing steps.', status: 'Directional target' },
    { label: 'Return-reason capture', target: 'Improved', detail: 'Measure complete, structured reasons and order ID coverage.', status: 'Directional target' },
    { label: 'Avoidable returns', target: 'Reduced', detail: 'Define avoidable categories only after joined evidence is available.', status: 'Directional target' }
  ],

  analysisSections: {
    context: [
      'Breltz is a Bengaluru-based backpack company founded in 2019, selling laptop backpacks, everyday commuter bags, travel bags and kids’ school bags. The website contributes approximately 55% of sales, Amazon 25%, Myntra 12%, and corporate gifting and mall pop-ups the remaining 8%.',
      'The business grew revenue to approximately ₹38 crore in the previous financial year with roughly 40% topline growth, yet contribution margin fell from about 22% two years ago to 9%. The dashboard reports overall returns of approximately 30%; whether this figure includes RTO requires confirmation. Customer-initiated return rates differ sharply by channel: website 21–22%, Myntra about 31%, and Amazon 13–14%.'
    ],
    problem: [
      'Breltz can see growth, sales and a high-level returns number, but it cannot reliably determine which products, colours, channels, customers and advertisements generate costly returns. Reporting systems are disconnected: Meta sees purchases but not returns; Shopify attribution is reliable for only about 40% of orders; support complaints, return requests and call notes are fragmented; and the weekly returns sheet has no channel field.',
      'The business therefore optimises acquisition against purchase signals recorded before any return while margin erodes. The core product need is a data layer built around order ID that connects acquisition, order, product representation, support, return and QC evidence so teams can move from a dashboard number to a specific decision.'
    ],
    evidence: [
      'Margin: ≈22% two years ago, 9% now, a decline of 13 percentage points (derived).',
      'Returns: ≈30% overall, with RTO inclusion to confirm; website customer-initiated returns 21–22%; Myntra ≈31%; Amazon 13–14%.',
      'COD: ≈35% of website orders; RTO ≈17–18% of COD orders (≈6.1% of website orders as a derivation with assumptions).',
      'Spend: Meta ≈₹28 L/month of ≈₹45–48 L total monthly marketing spend; Meta dashboard ROAS 3.2x; some Commuter 28L ads 4.5–5x.',
      'Commuter 28L: ≈30% of website revenue, highest absolute return count; some ads claim 16-inch fit although official support is 15.6 inches.',
      'Colour: Sage Green and Dusty Rose have the highest return percentages in current operations analysis; Dusty Rose creative used warm sunset lighting.',
      'Returns economics: reverse pickup ₹140–180 per order, 8–10 days reverse transit, 75–80% of Commuter returns graded A, ≈12% unsellable as new, ≈300 units sitting in returns during website stockouts.'
    ],
    stated: [
      'High return rates on Commuter 28L, Sage Green, Dusty Rose and Voyager 40L.',
      'Customer complaints about size expectations, laptop fit and colour differences.',
      'Outdated Myntra photos and 30-litre title.',
      'Website dimensions presented only as text in the Specifications tab.',
      'Free returns introduced around Diwali with an 18% conversion lift but no separate return measurement.',
      'Meta does not receive return or refund data, and campaign-to-return joins do not exist.'
    ],
    unnoticed: [
      'The reported ROAS and the actual profitability of an order are different questions. A 3.2x or 4.5x purchase ROAS may be attractive while the post-return contribution is weaker; the prototype deliberately does not invent a replacement number.',
      'RTO and customer-initiated returns are different failure modes. The overall ≈30% figure may mix them, which is why its definition needs confirming, while channel rates count customer-initiated returns only; treating them as one KPI hides the remedy.',
      'Grade A returns and stockouts can coexist. Approximately 300 Commuter units were in returns while the website stocked out, suggesting a reverse-logistics and resale-speed problem as well as a prevention problem.',
      'A reported 18% conversion lift after free returns cannot be judged without measuring the return-rate and margin effect, especially given reported two-colour ordering during sales.',
      'Survey overlap and missing order IDs are not cosmetic data-quality issues: they prevent honest segmentation by customer type and campaign.'
    ],
    rootCauses: [
      'Expectation mismatch: advertising claims, creator content, colour rendering, marketplace listings and thin website size presentation can set expectations the product does not meet. These are supported as observations, not proven return causes.',
      'Measurement mismatch: acquisition systems stop at purchase while profitability continues through return, refund, QC and resale. Without order IDs across systems, the business cannot see the full outcome.',
      'Process mismatch: fragmented support and returns data, missing channel fields and coarse reason taxonomy prevent targeted intervention and reliable root cause analysis.',
      'Inventory mismatch: long reverse transit and slow grading/resale convert otherwise sellable Grade A units into unavailable stock.'
    ],
    solution: [
      'Selected solution: build Breltz Intelligence, a returns and profitability platform built around order ID. Its workflow moves from business overview to problem identification, investigation across product, channel, advertising and customer dimensions, evidence review and a recommended action.',
      'The first version prioritises joins and decision quality over predictive modelling. It creates a shared order key, standardises return reasons, attaches channel and campaign identifiers, and presents performance after returns as a clearly marked unavailable metric until the data exists. This is preferable to displaying a fabricated number that would create false confidence.',
      'The interface separates confirmed facts, derived calculations and illustrative demonstration data so that a CEO, Growth Lead, Operations Lead and Customer Experience Lead can debate the same evidence without mistaking hypotheses for findings.'
    ],
    alternatives: [
      'Alternative 1: Build more acquisition dashboards. Trade off: cheaper and familiar, but it preserves the central blind spot because Meta still stops at purchases.',
      'Alternative 2: Buy a generic returns tool. Trade off: faster setup, but it may not connect campaign, creative, marketplace listing and support evidence in the way Breltz’s investigation requires.',
      'Alternative 3: Manual weekly reconciliation in spreadsheets. Trade off: lowest initial cost, but high recurring workload, weak auditability and no path to advertising decisions after returns.',
      'Alternative 4: Deploy an automated root cause model immediately. Trade off: attractive but premature while order IDs, channel fields, return reasons and customer identifiers are incomplete. The model would encode missing data as certainty.'
    ],
    data: [
      'Shopify: order ID, SKU, colour, customer identifier, channel and campaign/creative attribution where available. Needed for order-level joins and cohort analysis.',
      'Meta Ads: campaign and creative IDs, spend and purchase events; then pass order IDs and refund outcomes back to enable measurement after returns.',
      'Freshdesk: ticket text and structured complaint category with a mandatory order ID, so support evidence can be attached to the return investigation.',
      'Weekly returns spreadsheet: order ID, SKU, colour, dropdown reason, QC grade and date received; add channel, refund amount, reverse cost and richer reason detail.',
      'Shiprocket: delivery, RTO and reverse pickup timestamps by order ID to separate RTO from customer returns and measure processing delay.',
      'Unicommerce: confirm inventory and order state fields; connect Grade A returns to resale availability and stock-out events.',
      'Amazon Seller Central and Myntra reports: normalised order references, return reasons and listing version history, with an explicit channel identifier.'
    ],
    metrics: [
      'Website customer-initiated return rate below 12% within two quarters, from a stated 21–22% baseline.',
      'Contribution margin of at least 18%, from the stated 9% level.',
      'Advertising profitability after returns available as a measured metric, replacing ROAS based on purchases as the optimisation signal.',
      'Reduced manual return-processing workload and faster Grade A resale.',
      'Better return-reason capture and order ID coverage in support and returns records.',
      'Reduced avoidable returns after categories are defined from joined evidence.'
    ]
  }
};
