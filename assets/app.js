(function () {
  const D = window.BREL;
  const state = {
    route: 'overview',
    period: '90d',
    channel: 'all',
    product: 'commuter-28',
    colour: 'all',
    compareA: 'commuter-28',
    compareB: 'voyager-40',
    adProduct: 'all',
    insightFilter: 'all',
    sourceFilter: 'all',
    selectedOrder: 'DEMO-10482',
    orderQuery: ''
  };

  const routes = {
    overview: { eyebrow: 'Module 01', title: 'Business Overview' },
    products: { eyebrow: 'Module 02', title: 'Product and Colour Analysis' },
    ads: { eyebrow: 'Module 03', title: 'Advertising Performance' },
    customers: { eyebrow: 'Module 04', title: 'Customer Insights' },
    orders: { eyebrow: 'Module 05', title: 'Order Investigation' },
    insights: { eyebrow: 'Module 06', title: 'Insights and Recommendations' },
    data: { eyebrow: 'Module 07', title: 'Data Connections' },
    analysis: { eyebrow: 'Supporting analysis', title: 'Business Analysis' }
  };

  const channelFactors = { all: 1, website: 1, amazon: 0.72, myntra: 0.58, other: 0.18 };
  const viewRoot = document.getElementById('view-root');
  const drawerLayer = document.getElementById('drawer-layer');
  const drawerBody = document.getElementById('drawer-body');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerKicker = document.getElementById('drawer-kicker');
  const sidebar = document.getElementById('sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  let lastFocused = null;

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(id, className) {
    return `<svg class="icon ${className || ''}" aria-hidden="true"><use href="#i-${id}"></use></svg>`;
  }

  function tip(text) {
    return `<span class="tip" tabindex="0" role="note" aria-label="${esc(text)}" data-tip="${esc(text)}">i</span>`;
  }

  function tag(category, text) {
    const label = text || D.categories[category]?.label || category;
    return `<span class="tag tag--${esc(category)}"><span class="tag-dot"></span>${esc(label)}</span>`;
  }

  function badge(category, text) {
    return `<span class="badge badge--${esc(category)}">${esc(text)}</span>`;
  }

  function pageIntro(eyebrow, title, copy, chip) {
    return `<div class="page-intro"><div><p class="eyebrow">${esc(eyebrow)}</p><h2>${esc(title)}</h2><p>${copy}</p></div>${chip || ''}</div>`;
  }

  function sectionHead(title, subtitle, right) {
    return `<div class="section-head"><div><h3>${esc(title)}</h3>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${right || ''}</div>`;
  }

  function scaled(value) {
    const period = D.periods[state.period].multiplier;
    const channel = channelFactors[state.channel] || 1;
    return Math.max(1, Math.round(value * period * channel));
  }

  function filterContext() {
    const channel = D.channels.find((item) => item.id === state.channel);
    return `${D.periods[state.period].label}, ${channel ? channel.name : 'All channels'}`;
  }

  function barChart(items, options) {
    const opts = options || {};
    const max = Math.max.apply(null, items.map((item) => item.value).concat([1]));
    return `<div class="bar-chart" role="img" aria-label="${esc(opts.ariaLabel || 'Bar chart')}">${items.map((item) => {
      const width = Math.max(3, Math.round((item.value / max) * 100));
      return `<div>
        <div class="bar-row">
          <span class="bar-label">${esc(item.label)}</span>
          <div class="bar-track"><div class="bar-fill ${item.color ? `bar-fill--${esc(item.color)}` : ''}" style="width:${width}%" title="${esc(item.display)}"></div></div>
          <span class="bar-value">${esc(item.display)}</span>
        </div>
        ${item.note ? `<div class="bar-sub">${item.note}</div>` : ''}
      </div>`;
    }).join('')}</div>`;
  }

  function trendSvg() {
    const seriesA = [28, 32, 31, 39, 44, 49, 53, 58];
    const seriesB = [64, 62, 60, 55, 48, 42, 37, 32];
    const points = (values) => values.map((value, index) => `${44 + index * 60},${150 - (value - 20) * 1.55}`).join(' ');
    return `<div class="chart-frame"><svg viewBox="0 0 520 190" role="img" aria-label="Illustrative directional trend lines: return pressure rising and margin pressure falling. No actual monthly figures were supplied.">
      ${[30, 65, 100, 135].map((y) => `<line class="grid-line" x1="44" y1="${y}" x2="490" y2="${y}"></line>`).join('')}
      <polyline class="series-line" points="${points(seriesA)}"></polyline>
      <polyline class="series-line series-line--amber" points="${points(seriesB)}"></polyline>
      ${seriesA.map((value, index) => `<circle class="series-point" cx="${44 + index * 60}" cy="${150 - (value - 20) * 1.55}" r="3.5"></circle>`).join('')}
      ${seriesB.map((value, index) => `<circle class="series-point series-point--amber" cx="${44 + index * 60}" cy="${150 - (value - 20) * 1.55}" r="3.5"></circle>`).join('')}
      <text class="axis-label" x="44" y="176">Earlier</text><text class="axis-label" x="466" y="176">Recent</text>
      <text class="axis-label" x="44" y="18">Illustrative index, not observed monthly values</text>
    </svg></div>
    <div class="small muted" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px">
      <span><span style="display:inline-block;width:14px;height:2px;background:var(--accent);vertical-align:middle;margin-right:5px"></span>Return pressure</span>
      <span><span style="display:inline-block;width:14px;height:2px;background:#c98542;vertical-align:middle;margin-right:5px"></span>Margin pressure</span>
    </div>`;
  }

  function marginSvg() {
    return `<div class="chart-frame"><svg viewBox="0 0 520 190" role="img" aria-label="Contribution margin declined from approximately 22 percent two years ago to 9 percent now.">
      ${[35, 70, 105, 140].map((y) => `<line class="grid-line" x1="70" y1="${y}" x2="478" y2="${y}"></line>`).join('')}
      <polyline class="series-line" points="90,55 450,140"></polyline>
      <circle class="series-point" cx="90" cy="55" r="5"></circle><circle class="series-point" cx="450" cy="140" r="5"></circle>
      <text class="axis-label" x="76" y="40">≈22%</text><text class="axis-label" x="432" y="158">9%</text>
      <text class="axis-label" x="62" y="176">Two years ago</text><text class="axis-label" x="412" y="176">Now</text>
    </svg></div>
    <p class="small muted mt-12 mb-0">Only two confirmed points were supplied. The connecting line shows direction, not monthly values.</p>`;
  }

  function kpiGrid() {
    return `<div class="kpi-grid">${D.kpis.map((kpi) => `<button class="kpi" type="button" data-kpi="${esc(kpi.id)}" aria-label="Open details for ${esc(kpi.label)}">
      <div class="kpi-top"><span class="kpi-label">${esc(kpi.label)}</span>${tag(kpi.category)}</div>
      <div class="kpi-value">${esc(kpi.value)}<small> ${esc(kpi.unit)}</small></div>
      <div class="kpi-context">${esc(kpi.context)}</div>
    </button>`).join('')}</div>`;
  }

  function renderOverview() {
    const channelRows = D.channels
      .filter((channel) => channel.id !== 'all' && channel.id !== 'other')
      .filter((channel) => state.channel === 'all' || channel.id === state.channel);
    const otherSelected = state.channel === 'other';
    const channelItems = channelRows.map((channel) => ({
      label: channel.name,
      value: (channel.returnLow + channel.returnHigh) / 2,
      display: channel.returnShort,
      color: channel.id === 'myntra' ? 'red' : channel.id === 'amazon' ? 'blue' : 'amber',
      note: `${esc(channel.scope)} ${tag('confirmed', 'Call figure')}`
    }));
    const channelChart = channelItems.length
      ? barChart(channelItems, { ariaLabel: 'Customer-initiated return rates by channel' })
      : `<div class="empty-state"><strong>No customer-return rate for this channel</strong><p>${otherSelected ? 'Corporate gifting and pop-ups were supplied as a combined 8% share with no return rate.' : 'Choose another channel to view its stated return rate.'}</p></div>`;
    const channelTable = channelRows.length
      ? `<div class="table-wrap"><table>
            <thead><tr><th>Channel</th><th class="num">Sales share</th><th class="num">Customer-initiated returns</th><th>Scope and limitations</th><th aria-label="Open"></th></tr></thead>
            <tbody>${channelRows.map((channel) => `<tr class="row-link" data-channel-detail="${esc(channel.id)}" tabindex="0" role="button" aria-label="Open channel details for ${esc(channel.name)}">
              <td><strong>${esc(channel.name)}</strong></td><td class="num">≈${channel.share}%</td><td class="num">${esc(channel.returnShort)}</td><td class="small muted">${esc(channel.scope)}</td><td class="right">${icon('arrow')}</td>
            </tr>`).join('')}</tbody>
          </table></div>
          <div class="table-note">Channel rates are stated on the call. Sales shares are approximate. Marketplace reporting is separate from website reporting.</div>`
      : `<div class="empty-state"><strong>No channel rows for this filter</strong><p>Corporate gifting and pop-ups were supplied as a combined share without a return rate.</p></div>`;

    return `${pageIntro('Business overview', 'Revenue is growing while margin is falling.', 'Revenue is growing while contribution margin falls and returns remain high. Review the confirmed figures, then follow the evidence into product, channel, advertising and customer data.', `<span class="context-chip">${icon('info')} ${esc(filterContext())} ${tip('The headline figures describe the previous financial year and do not change with filters. The period and channel filters adjust the illustrative indices in the Product and Advertising modules.')}</span>`)}
      <section class="section">
        ${sectionHead('Historical business context', 'Confirmed figures from the discovery call. They describe the previous financial year and are not recalculated for the selected date range.', tag('confirmed', 'Not filter-scoped'))}
        ${kpiGrid()}
      </section>
      <section class="section">
        ${sectionHead('Return accounting', 'Customer-initiated returns and RTO are different failure modes and should not be combined into one KPI.', tag('confirmed'))}
        <div class="grid grid--23">
          <div class="card">
            <div class="card-head"><div><h3>Customer-initiated returns by channel</h3><p>Share of orders returned by customers, excluding RTO.</p></div>${tag('confirmed')}</div>
            ${channelChart}
            <div class="callout callout--amber mt-18"><strong>Do not compare these directly</strong><p>The reported ≈30% overall figure may include RTO, and its exact definition needs confirmation. The channel figures above count customer-initiated returns only, so the two are not additive or directly comparable.</p></div>
          </div>
          <div class="card">
            <div class="card-head"><div><h3>RTO follows a separate path</h3><p>COD risk, not a product preference signal.</p></div>${tag('confirmed')}</div>
            <div class="metric-stack">
              <div><div class="metric-row"><span>COD share of website orders</span><strong>≈35%</strong></div><div class="metric-caption">${tag('confirmed')}</div></div>
              <div><div class="metric-row"><span>RTO within COD orders</span><strong>17–18%</strong></div><div class="metric-caption">${tag('confirmed')} RTO is measured within COD, not all orders.</div></div>
              <div class="divider"></div>
              <div><div class="metric-row"><span>RTO proxy across website orders</span><strong>≈6.1%</strong></div><div class="metric-caption">${tag('derived')} 35% × 17.5% midpoint. Directional only.</div></div>
            </div>
            <button class="ghost-button mt-18" type="button" data-derived="website-rto">How this was calculated</button>
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Margin and trend direction', 'One confirmed margin trend and one clearly labelled illustrative operating pattern.', tag('derived'))}
        <div class="grid grid--23">
          <div class="card">
            <div class="card-head"><div><h3>Contribution margin</h3><p>Confirmed two-point comparison.</p></div>${tag('confirmed')}</div>
            ${marginSvg()}
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Illustrative operating pattern</h3><p>Direction only.</p></div>${tag('demo', 'Illustrative')}</div>
            ${trendSvg()}
            <div class="callout callout--blue mt-12"><strong>No monthly actuals supplied</strong><p>This visualisation exists to show the proposed monitoring pattern, not to claim measured performance.</p></div>
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Channel comparison', 'Sales mix and stated customer-initiated return rates. Click a channel to inspect its data scope.', tag('confirmed'))}
        <div class="card card--flush">${channelTable}</div>
      </section>
      <section class="section">
        ${sectionHead('Return cost and inventory impact', 'Returns affect contribution margin as well as customer experience.', tag('confirmed'))}
        <div class="grid grid--23">
          <div class="grid grid--3" style="align-content:start">
            ${D.inventoryFacts.slice(0, 3).map((fact) => `<div class="card"><p class="small muted mb-0">${esc(fact.label)}</p><div class="kpi-value" style="margin:10px 0 4px">${esc(fact.value)}</div><p class="small muted mb-0">${esc(fact.unit)}</p>${tag(fact.category)}</div>`).join('')}
            ${D.inventoryFacts.slice(3).map((fact) => `<div class="card"><p class="small muted mb-0">${esc(fact.label)}</p><div class="kpi-value" style="margin:10px 0 4px">${esc(fact.value)}</div><p class="small muted mb-0">${esc(fact.unit)}</p>${tag(fact.category)}</div>`).join('')}
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Alerts and business observations</h3><p>Each alert links to the relevant investigation area.</p></div></div>
            <div class="alert-list">
              <div class="alert alert--risk"><span class="alert-bar"></span><div><strong>Margin fell 13 percentage points</strong><p>From ≈22% to 9%. No cost bridge was supplied.</p></div>${tag('confirmed')}</div>
              <div class="alert"><span class="alert-bar"></span><div><strong>Commuter 28L combines scale and returns</strong><p>≈30% of website revenue and the highest absolute return count.</p></div>${tag('confirmed')}</div>
              <div class="alert alert--info"><span class="alert-bar"></span><div><strong>Grade A stock can be stranded</strong><p>≈300 Commuter units in returns during website stock-outs; reverse transit takes 8–10 days.</p></div>${tag('confirmed')}</div>
              <div class="alert"><span class="alert-bar"></span><div><strong>Reported ad ROAS excludes returns</strong><p>Meta reports purchases only. ROAS after returns cannot be calculated from the supplied data.</p></div>${tag('confirmed')}</div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function productTable() {
    return `<div class="table-wrap"><table>
      <thead><tr><th>Product / SKU</th><th>Return signal</th><th class="num">Relative volume</th><th class="num">Relative rate</th><th aria-label="Open"></th></tr></thead>
      <tbody>${D.products.filter((product) => state.product === 'all' || product.id === state.product).map((product) => `<tr class="row-link" data-product="${esc(product.id)}" tabindex="0" role="button" aria-label="Open product details for ${esc(product.name)}">
        <td><strong>${esc(product.name)}</strong><br><span class="small muted">${esc(product.family)}</span></td>
        <td><span class="small">${esc(product.finding)}</span><br>${product.findingCategory === 'demo' ? tag('demo') : product.findingCategory === 'hypothesis' ? badge('derived', 'Hypothesis') : tag('confirmed')}</td>
        <td class="num">${scaled(product.volumeIndex)}<span class="faint"> idx</span></td>
        <td class="num">${scaled(product.rateIndex)}<span class="faint"> idx</span></td>
        <td class="right">${icon('arrow')}</td>
      </tr>`).join('')}</tbody>
    </table></div><div class="table-note">Indices are illustrative scales for interaction. Only qualitative findings are confirmed; no product-level numeric return rates were supplied. Filters scale these indices.</div>`;
  }

  function matrixChart() {
    const items = D.products.filter((product) => product.id !== 'everyday-other');
    return `<div class="matrix" role="img" aria-label="Illustrative matrix of return volume index against return rate index">
      <span class="matrix-quadrant" style="right:12px;top:12px">Higher rate</span>
      <span class="matrix-quadrant" style="right:12px;bottom:28px">Scale + rate</span>
      <span class="matrix-quadrant" style="left:12px;bottom:28px">Lower rate</span>
      <span class="matrix-axis-x">Return volume index</span><span class="matrix-axis-y">Return rate index</span>
      ${items.map((product, index) => {
        const left = 12 + (product.volumeIndex / 100) * 76;
        const top = 12 + (1 - product.rateIndex / 100) * 74;
        const color = ['', 'bubble--amber', 'bubble--blue', 'bubble--violet'][index % 4];
        return `<button type="button" class="bubble ${color}" style="left:${left}%;top:${top}%" data-product="${esc(product.id)}" aria-label="Open ${esc(product.name)}" title="${esc(product.name)}"><span class="bubble-label">${esc(product.name.replace('Laptop backpacks', 'Laptop').replace('School bags', 'School'))}</span></button>`;
      }).join('')}
    </div>
    <p class="small muted mt-12 mb-0">${tag('demo', 'Illustrative')} Bubble positions are interaction aids, not measured return rates or counts.</p>`;
  }

  function compareSelects() {
    const options = (selected) => D.products.map((product) => `<option value="${esc(product.id)}" ${product.id === selected ? 'selected' : ''}>${esc(product.name)}</option>`).join('');
    return `<div class="filter-row">
      <label class="filter-group"><span>Compare A</span><select class="control-select" id="compare-a" aria-label="First product to compare">${options(state.compareA)}</select></label>
      <label class="filter-group"><span>Compare B</span><select class="control-select" id="compare-b" aria-label="Second product to compare">${options(state.compareB)}</select></label>
      <span class="filter-spacer">${tag('demo', 'Illustrative indices')}</span>
    </div>`;
  }

  function compareCards() {
    const a = D.products.find((item) => item.id === state.compareA) || D.products[0];
    const b = D.products.find((item) => item.id === state.compareB) || D.products[1];
    const cardHtml = (product) => `<div class="compare-card">
      <h4>${esc(product.name)}</h4>
      <div class="compare-row"><span>Confirmed signal</span><strong>${esc(product.finding)}</strong></div>
      <div class="compare-row"><span>Volume index</span><strong class="num">${scaled(product.volumeIndex)}</strong></div>
      <div class="compare-row"><span>Rate index</span><strong class="num">${scaled(product.rateIndex)}</strong></div>
      <div class="compare-row"><span>Fit guidance</span><strong>${esc(product.officialFit)}</strong></div>
      <div class="compare-row"><span>Primary themes</span><strong>${esc(product.reasons.slice(0, 2).join(', '))}</strong></div>
    </div>`;
    return `<div class="compare-grid">${cardHtml(a)}${cardHtml(b)}</div><p class="small muted mt-12 mb-0">Indices respond to period and channel filters. They are not actual units or percentages.</p>`;
  }

  function renderProducts() {
    const selected = D.products.find((item) => item.id === state.product) || D.products[0];
    const selectedColour = D.colours.find((item) => item.id === state.colour);
    const productButtons = [{ id: 'all', name: 'All products' }].concat(D.products).map((product) => `<button type="button" class="segmented-button" data-product-filter="${esc(product.id)}" aria-pressed="${state.product === product.id}">${esc(product.name.replace(' backpacks', ''))}</button>`).join('');
    const colourButtons = [{ id: 'all', name: 'All' }].concat(D.colours).map((colour) => `<button type="button" class="segmented-button" data-colour-filter="${esc(colour.id)}" aria-pressed="${state.colour === colour.id}">${esc(colour.name)}</button>`).join('');

    return `${pageIntro('Product analysis', 'Separate scale from rate.', 'The highest absolute return count and the highest return percentage may not be the same SKU. Use product and colour filters to inspect where the operational problem is concentrated.', `<span class="context-chip">${esc(filterContext())}</span>`)}
      <div class="filter-row">
        <div class="filter-group"><span>Product</span><div class="segmented">${productButtons}</div></div>
        <div class="filter-group"><span>Colour</span><div class="segmented">${colourButtons}</div></div>
        <span class="filter-spacer">${tag('demo', 'Indices update with filters')}</span>
      </div>
      <div class="product-workbench">
        <div class="card card--flush">${productTable()}</div>
        <div class="card">
          <div class="card-head"><div><h3>${esc(selected.name)}</h3><p>${esc(selected.family)}, click rows or bubbles for more detail.</p></div>${selected.findingCategory === 'demo' ? tag('demo') : tag('confirmed')}</div>
          <div class="metric-row"><span>Reported finding</span><strong>${esc(selected.finding)}</strong></div>
          <div class="divider"></div>
          <dl class="definition-grid">
            <dt>Official fit</dt><dd>${esc(selected.officialFit)}</dd>
            <dt>Website revenue</dt><dd>${selected.id === 'commuter-28' ? '≈30% (confirmed)' : 'Not supplied'}</dd>
            <dt>Variants</dt><dd>${esc(selected.variants.join(', '))}</dd>
            <dt>Complaint themes</dt><dd>${esc(selected.reasons.join(', '))}</dd>
          </dl>
          <div class="callout callout--amber"><strong>Investigation note</strong><p>${esc(selected.note)}</p></div>
          ${selectedColour ? `<div class="callout callout--accent mt-12"><strong>Colour filter: ${esc(selectedColour.name)}</strong><p>${esc(selectedColour.finding)}. ${esc(selectedColour.note)}</p></div>` : ''}
        </div>
      </div>
      <section class="section">
        ${sectionHead('Return reason breakdown', 'Complaint themes from the call. Bar lengths are illustrative, not measured volumes.', tag('demo'))}
        <div class="grid grid--23">
          <div class="card">
            ${barChart(D.reasons.map((reason) => ({ label: reason.label, value: scaled(reason.strength), display: reason.category === 'confirmed' ? 'Qualitative' : 'Demo', color: reason.id === 'transit' ? 'blue' : reason.id === 'other' ? 'violet' : 'amber', note: `${esc(reason.note)} ${reason.category === 'confirmed' ? tag('confirmed') : tag('demo')}` })), { ariaLabel: 'Illustrative return reason themes' })}
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Damaged in transit</h3><p>A quantified reason with a different remedy.</p></div>${tag('confirmed')}</div>
            <div class="kpi-value">4–5<small>%</small></div>
            <p class="small muted">of returns are damaged in transit. Reverse pickup costs ₹140–180 per order and reverse transit takes 8–10 days.</p>
            <div class="callout callout--blue"><strong>Do not merge remedies</strong><p>Expectation-driven returns need product and creative fixes; transit damage needs packaging and logistics fixes.</p></div>
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Volume versus rate', 'This view separates return volume from return rate so a high volume SKU is not hidden by a low rate.', tag('demo'))}
        <div class="grid grid--23"><div class="card">${matrixChart()}</div>
          <div class="card">
            <div class="card-head"><div><h3>Colour-level signal</h3><p>Operations lead’s current analysis, with illustrative relative indices.</p></div>${tag('confirmed')}</div>
            ${barChart(D.colours.map((colour) => ({ label: colour.name, value: scaled(colour.rateIndex), display: colour.category === 'confirmed' ? 'Flagged' : 'Demo', color: colour.id === 'sage' ? 'amber' : colour.id === 'dusty-rose' ? 'red' : 'blue', note: esc(colour.finding) })), { ariaLabel: 'Colour-level return rate index' })}
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Product comparison view', 'Choose any two products to compare the evidence side by side.', tag('derived'))}
        <div class="card">${compareSelects()}${compareCards()}</div>
      </section>`;
  }

  function renderAds() {
    const campaigns = D.campaigns.filter((campaign) => state.adProduct === 'all' || campaign.product === D.products.find((item) => item.id === state.adProduct)?.name)
      .filter((campaign) => state.channel === 'all' || campaign.channel === state.channel);
    const options = D.products.map((product) => `<option value="${esc(product.id)}" ${state.adProduct === product.id ? 'selected' : ''}>${esc(product.name)}</option>`).join('');

    return `${pageIntro('Advertising performance', 'Purchase attribution is not profitability.', 'Meta reports purchases but does not receive return outcomes. The gap between reported ROAS and contribution after returns is the measurement problem in this module.', `<span class="context-chip">${esc(filterContext())}</span>`)}
      <div class="kpi-grid">
        <button class="kpi" type="button" data-ad-detail="spend"><div class="kpi-top"><span class="kpi-label">Meta monthly spend</span>${tag('confirmed')}</div><div class="kpi-value">₹28<small> L</small></div><div class="kpi-context">Total marketing ≈₹45–48 L / month</div></button>
        <button class="kpi" type="button" data-ad-detail="meta-roas"><div class="kpi-top"><span class="kpi-label">Meta dashboard ROAS</span>${tag('confirmed')}</div><div class="kpi-value">3.2<small>x</small></div><div class="kpi-context">Based on purchases, excludes returns</div></button>
        <button class="kpi" type="button" data-ad-detail="commuter-roas"><div class="kpi-top"><span class="kpi-label">Commuter ad subset</span>${tag('confirmed')}</div><div class="kpi-value">4.5–5<small>x</small></div><div class="kpi-context">Some Commuter 28L advertisements</div></button>
        <button class="kpi" type="button" data-ad-detail="attribution"><div class="kpi-top"><span class="kpi-label">Reliable source attribution</span>${tag('confirmed')}</div><div class="kpi-value">≈40<small>%</small></div><div class="kpi-context">Of Shopify orders</div></button>
      </div>
      <section class="section">
        ${sectionHead('The measurement gap', 'No ROAS after returns is shown because the required join does not exist.', tag('confirmed'))}
        <div class="card">
          <div class="gap-visual">
            <div class="gap-box"><span class="small muted">Meta reports</span><strong>3.2x</strong><p>ROAS based on purchases at the time of the call</p></div>
            <div class="gap-arrow">${icon('arrow')}</div>
            <div class="gap-box"><span class="small muted">Profitability measurement needs</span><strong style="color:var(--amber)">Requires order to return attribution</strong><p>No figure is claimed. Return, refund and campaign IDs must be joined by order ID.</p></div>
          </div>
          <div class="callout callout--amber mt-18"><strong>What is missing</strong><ul><li>Campaign and creative identifiers stored on Shopify orders</li><li>Return and refund outcomes joined to those order IDs</li><li>Channel field and reliable UTM coverage, including WhatsApp-assisted COD orders</li></ul></div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Campaign and creative investigation', 'Campaign rows are clearly labelled demonstration records. Creative-level spend, purchases and ROAS were not supplied.', tag('demo', 'Illustrative rows'))}
        <div class="filter-row">
          <label class="filter-group"><span>Product focus</span><select id="ad-product" class="control-select" aria-label="Filter campaigns by product"><option value="all">All products</option>${options}</select></label>
          <span class="filter-spacer">${campaigns.length} demonstration record${campaigns.length === 1 ? '' : 's'}</span>
        </div>
        ${campaigns.length ? `<div class="card card--flush">
          <div class="campaign-head"><span>Campaign / creative</span><span>Spend index</span><span>Purchase index</span><span>ROAS</span><span></span></div>
          ${campaigns.map((campaign) => `<div class="campaign-item" role="button" tabindex="0" data-campaign="${esc(campaign.id)}" aria-label="Open campaign ${esc(campaign.name)}">
            <div class="campaign-row"><div class="campaign-name"><strong>${esc(campaign.name)}</strong><span>${esc(campaign.kind)}, ${esc(campaign.product)}, ${esc(D.channels.find((c) => c.id === campaign.channel)?.name || campaign.channel)}</span></div>
            <div class="campaign-metric">${scaled(campaign.spendIndex)}<small>illustrative</small></div>
            <div class="campaign-metric">${scaled(campaign.purchasesIndex)}<small>illustrative</small></div>
            <div><span class="badge badge--neutral">Not supplied</span></div><span class="faint">${icon('arrow')}</span></div>
          </div>`).join('')}
          <div class="table-note">Aggregate confirmed figures: Meta ROAS 3.2x; some Commuter 28L ads 4.5–5x. These cannot be assigned to the demonstration campaigns above.</div>
        </div>` : `<div class="card"><div class="empty-state"><strong>No demonstration campaigns match this filter</strong><p>Try all products or change the global channel filter.</p></div></div>`}
      </section>
      <section class="section">
        ${sectionHead('Campaign-to-return investigation', 'The current chain breaks after purchase.', tag('confirmed'))}
        <div class="grid grid--23">
          <div class="card">
            <div class="flow-grid">
              <div class="flow-col"><div class="flow-node"><strong>Meta Ads</strong><p>Campaign, creative, spend and purchase event. No return outcome.</p></div></div>
              <div class="flow-arrow">${icon('arrow')}</div>
              <div class="flow-col"><div class="flow-node flow-node--key"><strong>Order ID</strong><p>The proposed shared key. Must be present on campaign-attributed order records.</p></div></div>
              <div class="flow-arrow">${icon('arrow')}</div>
              <div class="flow-col"><div class="flow-node"><strong>Returns and QC</strong><p>Reason, refund, grade and resale path. Currently not joined to campaign.</p></div></div>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Current data state</h3><p>Three separate breaks.</p></div>${tag('confirmed')}</div>
            <div class="src-list">
              <div class="src-item"><span class="src-index">1</span><div><strong>Purchase to return</strong><p>Meta receives purchases but not refunds or returns.</p></div></div>
              <div class="src-item"><span class="src-index">2</span><div><strong>Creative to order</strong><p>Reliable source attribution exists for only ≈40% of Shopify orders.</p></div></div>
              <div class="src-item"><span class="src-index">3</span><div><strong>Return to channel</strong><p>The weekly returns sheet has no sales channel field.</p></div></div>
            </div>
            <button class="btn-primary mt-18" type="button" data-route="data">Review data connections</button>
          </div>
        </div>
      </section>`;
  }

  function renderCustomers() {
    return `${pageIntro('Customer insights', 'Complaints are useful evidence, but only when joined.', 'The call gives three clear complaint themes. It does not give quantified category volumes, verified customer records or repeat-versus-first time return rates.', `<span class="context-chip">${esc(filterContext())}</span>`)}
      <div class="complaint-grid">${D.customer.categories.map((category, index) => `<article class="complaint-card">
        <div class="complaint-icon">${String(index + 1).padStart(2, '0')}</div>
        <h3>${esc(category.title)}</h3><p>${esc(category.summary)}</p>
        <div class="complaint-evidence">${esc(category.evidence)}</div>
        <div class="mt-12">${badge('info', category.status)}</div>
      </article>`).join('')}</div>
      <section class="section">
        ${sectionHead('Customer complaint examples', 'Illustrative samples written to show how unstructured complaints would be classified. These are not quoted customer records.', tag('demo', 'Illustrative samples'))}
        <div class="grid grid--23">
          <div class="card"><div class="quote-list">${D.customer.samples.map((sample) => `<div class="quote"><p>${esc(sample.text)}</p><div class="wrap" style="display:flex;gap:7px;flex-wrap:wrap">${badge('neutral', sample.theme)}${tag('demo', sample.disclosure)}</div></div>`).join('')}</div></div>
          <div class="card">
            <div class="card-head"><div><h3>Where feedback breaks down</h3><p>Structural reasons a root cause is hard to prove.</p></div>${tag('confirmed')}</div>
            <div class="src-list">${D.customer.fragmentation.map((item, index) => `<div class="src-item"><span class="src-index">${index + 1}</span><p>${esc(item)}</p></div>`).join('')}</div>
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Customer type analysis', 'A deliberately unavailable view: the data needed is clear, but it was not supplied.', tag('confirmed'))}
        <div class="grid grid--23">
          <div class="card">
            <div class="locked"><div class="locked-inner">${icon('info')}<strong class="mt-12">Return rate by customer type is unavailable</strong><p>Repeat versus first time return rates are unknown. The join needs a stable customer identifier on orders and returns plus historical order data.</p>${badge('risk', 'Requires data')}</div></div>
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Data required</h3><p>What to request before this view can be trusted.</p></div></div>
            <div class="src-list">
              <div class="src-item"><span class="src-index">A</span><div><strong>Customer identifier</strong><p>Stable across website orders and support tickets.</p></div></div>
              <div class="src-item"><span class="src-index">B</span><div><strong>Historical order sequence</strong><p>To define first time versus repeat orders consistently.</p></div></div>
              <div class="src-item"><span class="src-index">C</span><div><strong>Return outcome by order</strong><p>Joined by order ID, with channel and reason.</p></div></div>
              <div class="src-item"><span class="src-index">D</span><div><strong>Deduplicated survey responses</strong><p>Influencer and Instagram responses overlap and must not be summed.</p></div></div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function orderResults(query) {
    const normalized = query.trim().toLowerCase();
    const matches = D.orders.filter((order) => !normalized || order.id.toLowerCase().includes(normalized) || order.title.toLowerCase().includes(normalized));
    if (!matches.length) {
      return `<div class="empty-state"><strong>No demonstration order found</strong><p>Try ${D.orders.map((order) => order.id).join(', ')}. These are labelled demonstration records, not real customer orders.</p></div>`;
    }
    return `<div class="result-list">${matches.map((order) => `<button class="result-item" type="button" data-order-select="${esc(order.id)}" aria-label="Inspect ${esc(order.id)}">
      <div><strong>${esc(order.id)}</strong><p>${esc(order.title)}</p></div>
      <div class="wrap" style="display:flex;gap:6px;align-items:center">${order.status === 'linked' ? tag('confirmed', 'Joinable') : badge('risk', 'Broken joins')}${icon('arrow')}</div>
    </button>`).join('')}</div>`;
  }

  function journeyHtml(order) {
    return `<div class="journey">${order.steps.map((step, index) => {
      const dotClass = step.status === 'missing' ? 'step-dot--missing' : step.status === 'warn' ? 'step-dot--warn' : '';
      return `<div class="journey-step"><div class="step-dot ${dotClass}">${index + 1}</div>
        <button class="step-card" type="button" data-step-detail="${esc(order.id)}|${index}" aria-label="Inspect ${esc(step.stage)} evidence">
          <div class="step-card-head"><strong>${esc(step.stage)}</strong><span class="step-source">${esc(step.source)}</span></div>
          <p>${esc(step.detail)}</p>
        </button>
      </div>`;
    }).join('')}</div>`;
  }

  function renderOrders() {
    const order = D.orders.find((item) => item.id === state.selectedOrder) || D.orders[0];
    return `${pageIntro('Order investigation', 'One order ID can connect eight fragmented systems.', 'Search a demonstration order to see the proposed joined journey, and where today’s data model breaks. Every record on this screen is explicitly labelled as a demonstration.', `<span class="context-chip">${tag('demo', 'Demonstration records')}</span>`)}
      <div class="card">
        <div class="search-panel">
          <label class="search-input">${icon('order')}<span class="sr-only">Search order ID</span><input id="order-search" type="search" value="${esc(state.orderQuery)}" placeholder="Search demonstration order ID" autocomplete="off"></label>
          ${D.orders.map((item) => `<button class="demo-chip" type="button" data-order-select="${esc(item.id)}">${esc(item.id)}</button>`).join('')}
        </div>
        <div id="order-results" class="mt-12">${orderResults(state.orderQuery)}</div>
      </div>
      <section class="section">
        ${sectionHead(`Journey for ${order.id}`, order.summary, order.status === 'linked' ? tag('confirmed', 'Joinable path') : badge('risk', 'Join breaks'))}
        <div class="grid grid--23">
          <div class="card">${journeyHtml(order)}</div>
          <div class="card">
            <div class="card-head"><div><h3>Record summary</h3><p>Demonstration only.</p></div>${tag('demo')}</div>
            <dl class="definition-grid">
              <dt>Order ID</dt><dd class="mono">${esc(order.id)}</dd>
              <dt>Journey state</dt><dd>${order.status === 'linked' ? 'Joined across sources' : 'Broken at one or more steps'}</dd>
              <dt>Sources shown</dt><dd>${new Set(order.steps.map((step) => step.source)).size} systems</dd>
            </dl>
            <div class="callout callout--accent"><strong>What this shows</strong><p>${esc(order.takeaway)}</p></div>
            <div class="callout callout--blue mt-12"><strong>Join rule</strong><p>Use order ID as the primary key, add a marketplace order reference where needed, and carry channel plus campaign/creative IDs on the same record.</p></div>
          </div>
        </div>
      </section>`;
  }

  function insightType(insight) {
    if (insight.status === 'hypothesis') return 'hypothesis';
    if (/data gap/i.test(insight.statusLabel)) return 'data-gap';
    return 'confirmed';
  }

  function renderInsights() {
    const chips = [
      { id: 'all', label: 'All insights' },
      { id: 'confirmed', label: 'Confirmed findings' },
      { id: 'hypothesis', label: 'Hypotheses' },
      { id: 'data-gap', label: 'Data gaps' }
    ];
    const insights = D.insights.filter((insight) => state.insightFilter === 'all' || insightType(insight) === state.insightFilter);
    return `${pageIntro('Insights and recommendations', 'Review the evidence, then the proposed action.', 'Each card separates what is confirmed, what is hypothesised and what data is required. Recommendations are proposed actions and tests, not achieved outcomes.', `<span class="context-chip">${D.insights.length} investigation areas</span>`)}
      <div class="insight-toolbar">${chips.map((chip) => `<button class="filter-chip ${state.insightFilter === chip.id ? 'is-active' : ''}" type="button" data-insight-filter="${esc(chip.id)}" aria-pressed="${state.insightFilter === chip.id}">${esc(chip.label)}</button>`).join('')}</div>
      <div class="insight-list">${insights.length ? insights.map((insight, index) => {
        const statusTag = insight.status === 'hypothesis' ? badge('derived', insight.statusLabel) : /data gap/i.test(insight.statusLabel) ? badge('risk', insight.statusLabel) : tag('confirmed', insight.statusLabel);
        return `<details class="insight" ${index === 0 && state.insightFilter === 'all' ? 'open' : ''}>
          <summary><div><div class="insight-summary-top">${statusTag}${tag('neutral', `Area ${String(D.insights.indexOf(insight) + 1).padStart(2, '0')}`)}</div><div class="insight-summary-title">${esc(insight.title)}</div><div class="insight-summary-sub">${esc(insight.problem)}</div></div><span class="chevron">${icon('arrow')}</span></summary>
          <div class="insight-body">
            <div class="insight-field"><h4>Supporting evidence</h4><ul>${insight.evidence.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
            <div class="insight-field"><h4>Confidence / status</h4><p>${esc(insight.confidence)}</p><h4 class="mt-12">Business impact</h4><p>${esc(insight.impact)}</p></div>
            <div class="insight-field insight-field--wide insight-action"><h4>Recommended action</h4><p>${esc(insight.action)}</p></div>
            <div class="insight-field insight-field--wide"><h4>Data required to validate</h4><div class="wrap" style="display:flex;gap:7px;flex-wrap:wrap">${insight.dataRequired.map((item) => badge('neutral', item)).join('')}</div></div>
          </div>
        </details>`;
      }).join('') : `<div class="card"><div class="empty-state"><strong>No insights in this category</strong><p>Choose another filter to review the evidence ledger.</p></div></div>`}</div>
      <section class="section">
        ${sectionHead('Proposed success metrics', 'Targets only. None of these outcomes is claimed as achieved.', tag('confirmed'))}
        <div class="grid grid--23">
          <div class="card"><div class="target-list">${D.successMetrics.map((metric) => `<div class="target"><div><strong>${esc(metric.label)}</strong><p>${esc(metric.detail)}, ${esc(metric.status)}</p></div><span class="target-value">${esc(metric.target)}</span></div>`).join('')}</div></div>
          <div class="card">
            <div class="card-head"><div><h3>Evidence ledger</h3><p>Confirmed and derived figures used across the prototype.</p></div></div>
            <div class="src-list">${D.returnFacts.map((fact) => `<div class="src-item"><span class="src-index">${fact.category === 'derived' ? 'D' : 'C'}</span><div><strong>${esc(fact.label)}</strong><p>${esc(fact.value)}, ${esc(fact.note)}</p></div></div>`).join('')}</div>
            <div class="callout callout--amber mt-18"><strong>Derived is not observed</strong><p>The website RTO proxy uses an assumption about population alignment. It is useful for direction, not for reporting.</p></div>
          </div>
        </div>
      </section>`;
  }

  function renderData() {
    const sources = D.sources.filter((source) => state.sourceFilter === 'all' || source.availability === state.sourceFilter);
    const chips = [{ id: 'all', label: 'All sources' }, { id: 'existing', label: 'Existing data' }, { id: 'integrate', label: 'Needs integration' }];
    return `${pageIntro('Data connections', 'A shared order ID is the missing data layer.', 'Eight systems hold part of the evidence. This view separates what exists today from what must be requested or integrated before profitability after returns can be measured.', `<span class="context-chip">${D.sources.length} systems mapped</span>`)}
      <div class="insight-toolbar">${chips.map((chip) => `<button class="filter-chip ${state.sourceFilter === chip.id ? 'is-active' : ''}" type="button" data-source-filter="${esc(chip.id)}" aria-pressed="${state.sourceFilter === chip.id}">${esc(chip.label)}</button>`).join('')}</div>
      ${sources.length ? `<div class="source-grid">${sources.map((source) => `<button class="source-card" type="button" data-source="${esc(source.id)}" aria-label="Open details for ${esc(source.name)}">
        <div class="source-card-top"><span class="source-logo">${esc(source.short)}</span>${source.availability === 'existing' ? tag('confirmed', 'Existing') : badge('derived', 'Integrate')}</div>
        <h3>${esc(source.name)}</h3><p>${esc(source.title)}</p>
        <div class="source-stat"><span>${esc(source.status)}</span>${icon('arrow')}</div>
      </button>`).join('')}</div>` : `<div class="card"><div class="empty-state"><strong>No sources in this view</strong><p>Select another filter to inspect the source map.</p></div></div>`}
      <section class="section">
        ${sectionHead('Proposed data flow', 'Order ID is the spine. Channel and campaign identifiers travel with it.', tag('derived'))}
        <div class="card">
          <div class="flow-grid">
            <div class="flow-col">
              <div class="flow-node"><strong>Existing signals</strong><p>Shopify orders, Meta purchases and spend, Freshdesk tickets, returns sheet, marketplace reports.</p></div>
              <div class="flow-node"><strong>Requested signals</strong><p>Campaign and creative IDs, channel field, refund amount, customer identifier, shipment timestamps.</p></div>
            </div>
            <div class="flow-arrow">${icon('arrow')}</div>
            <div class="flow-col"><div class="flow-node flow-node--key"><strong>Order ID join layer</strong><p>Normalise order ID and marketplace reference; attach SKU, colour, channel, campaign, return reason, QC grade and customer type.</p></div></div>
            <div class="flow-arrow">${icon('arrow')}</div>
            <div class="flow-col">
              <div class="flow-node"><strong>Decision reports</strong><p>Product and colour hotspots, campaign to return investigation, customer themes, inventory actions.</p></div>
              <div class="flow-node"><strong>Limits</strong><p>ROAS after returns stays unavailable until attribution and return outcomes are joined.</p></div>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        ${sectionHead('Order ID join map', 'What each source contributes to the shared record.', tag('derived'))}
        <div class="card card--flush"><div class="join-map">
          <div class="join-row" style="background:#eef2ef;font-weight:700"><strong>Source</strong><strong>Contribution to the joined record</strong><strong>Join field</strong></div>
          ${D.sources.map((source) => `<div class="join-row"><strong>${esc(source.name)}</strong><p>${esc(source.title)}. ${esc(source.gap)}</p><span class="mono">${source.id === 'amazon' || source.id === 'myntra' ? 'Marketplace reference' : 'Order ID'}</span></div>`).join('')}
        </div></div>
      </section>
      <section class="section">
        <div class="grid grid--2">
          <div class="callout callout--accent"><strong>Available now</strong><p>Confirmed call figures, channel shares, stated return rates, complaint themes, return sheet fields, marketplace review context and aggregated advertising figures.</p></div>
          <div class="callout callout--amber"><strong>Must be requested or integrated</strong><p>Order-level campaign IDs, return/refund outcomes in advertising systems, sales channel in the returns sheet, mandatory support order IDs, customer identifiers and confirmed logistics/inventory schemas.</p></div>
        </div>
      </section>`;
  }

  function paragraphList(items) {
    return items.map((item) => `<p>${esc(item)}</p>`).join('');
  }

  function renderAnalysis() {
    const a = D.analysisSections;
    return `${pageIntro('Supporting analysis', 'Analysis behind Breltz Intelligence', 'A short version of the one page business analysis. A print ready HTML document and Markdown source are also included in the repository.', `<div class="doc-actions" style="margin:0"><a class="btn-primary" href="analysis.html" target="_blank" rel="noopener">${icon('external')} One page document</a><a class="btn-secondary" href="ANALYSIS.md" target="_blank" rel="noopener">Markdown</a></div>`)}
      <article class="analysis-doc">
        <header><p class="eyebrow">Breltz, Assignment analysis</p><h2>Return visibility is needed to judge profitability</h2><p class="lede">Breltz Intelligence is a returns and profitability platform built around order ID. It connects acquisition, product representation, support, returns and QC evidence so the team can investigate root causes rather than dashboard symptoms.</p></header>
        <div class="analysis-cols">
          <div class="analysis-panel analysis-panel--accent"><h3>Business context</h3>${paragraphList(a.context)}</div>
          <div class="analysis-panel analysis-panel--red"><h3>Problem statement</h3>${paragraphList(a.problem)}</div>
        </div>
        <h3>Evidence from the discovery call</h3><ul>${a.evidence.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        <div class="analysis-cols">
          <div class="analysis-panel"><h3>Stated problems</h3><ul>${a.stated.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
          <div class="analysis-panel analysis-panel--amber"><h3>Unnoticed problems and hypotheses</h3><ul>${a.unnoticed.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
        </div>
        <h3>Root-cause analysis</h3><ul>${a.rootCauses.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        <div class="analysis-cols">
          <div class="analysis-panel analysis-panel--accent"><h3>Solution selected and rationale</h3>${paragraphList(a.solution)}</div>
          <div class="analysis-panel"><h3>Alternatives considered and trade-offs</h3><ul>${a.alternatives.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>
        </div>
        <h3>Data required and how it will be used</h3><ul>${a.data.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        <h3>Success metrics</h3><ul>${a.metrics.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        <div class="callout callout--amber mt-18"><strong>Evidence discipline</strong><p>Confirmed figures, derived calculations and illustrative demonstration data are separated throughout the prototype. Hypotheses are never presented as proven root causes.</p></div>
      </article>`;
  }

  const renderers = {
    overview: renderOverview,
    products: renderProducts,
    ads: renderAds,
    customers: renderCustomers,
    orders: renderOrders,
    insights: renderInsights,
    data: renderData,
    analysis: renderAnalysis
  };

  function render(shouldScroll) {
    const route = routes[state.route] ? state.route : 'overview';
    const meta = routes[route];
    document.getElementById('page-eyebrow').textContent = meta.eyebrow;
    document.getElementById('page-title').textContent = meta.title;
    document.querySelectorAll('.nav-item[data-route]').forEach((item) => {
      const active = item.dataset.route === route;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
    });
    viewRoot.innerHTML = renderers[route]();
    if (shouldScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function openDrawer(kicker, title, html) {
    lastFocused = document.activeElement;
    drawerKicker.textContent = kicker;
    drawerTitle.textContent = title;
    drawerBody.innerHTML = html;
    drawerLayer.hidden = false;
    document.body.style.overflow = 'hidden';
    drawerLayer.querySelector('[data-close-drawer]').focus();
  }

  function closeDrawer() {
    drawerLayer.hidden = true;
    drawerBody.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
  }

  function definitionHtml(rows) {
    return `<dl class="definition-grid">${rows.map((row) => `<dt>${esc(row[0])}</dt><dd>${row[1]}</dd>`).join('')}</dl>`;
  }

  function openKpi(id) {
    const kpi = D.kpis.find((item) => item.id === id);
    if (!kpi) return;
    openDrawer('Metric detail', kpi.label, `<div class="wrap" style="display:flex;gap:7px">${tag(kpi.category)}${badge('neutral', kpi.context)}</div>
      <p class="mt-12">${esc(kpi.detail.definition)}</p>
      ${definitionHtml([
        ['Source', esc(kpi.detail.source)],
        ['Filter behaviour', 'Confirmed call figures do not change with filters.'],
        ['Related', esc(kpi.detail.related)]
      ])}
      <h3>Caveats</h3><div class="drawer-list">${kpi.detail.caveats.map((item) => `<div class="drawer-list-item"><p>${esc(item)}</p></div>`).join('')}</div>`);
  }

  function openDerived(id) {
    const metric = D.derivedMetrics.find((item) => item.id === id);
    if (!metric) return;
    openDrawer('Derived calculation', metric.label, `${tag('derived')}<p class="mt-12">${esc(metric.note)}</p>
      ${definitionHtml([['Calculation', `<span class="mono">${esc(metric.formula)}</span>`], ['Current display', esc(metric.value)]])}
      <div class="callout callout--amber"><strong>Use with care</strong><p>Derived values are mathematically supported only under the stated assumptions. They are not additional observations from the call.</p></div>`);
  }

  function openChannel(id) {
    const channel = D.channels.find((item) => item.id === id);
    if (!channel) return;
    openDrawer('Channel detail', channel.name, `${tag('confirmed')}<p class="mt-12">${esc(channel.scope)}</p>
      ${definitionHtml([['Sales share', `≈${channel.share}%`], ['Customer-initiated returns', esc(channel.returnLabel)], ['RTO', channel.id === 'website' ? 'Tracked separately from customer-initiated returns' : 'Not supplied for this channel'], ['Returns sheet channel field', channel.id === 'website' ? 'Available for website rows via order join' : 'Not present in the weekly returns sheet']])}
      <h3>Investigation note</h3><p>${channel.id === 'myntra' ? 'Myntra has the highest stated customer-initiated return rate and a reportedly outdated listing. Review order-level reasons before assigning a cause.' : channel.id === 'amazon' ? 'Amazon has a lower stated customer-initiated return rate, rich reviews and a visual size comparison. This is a useful contrast for website product presentation.' : channel.id === 'website' ? 'Website customer-initiated returns are 21–22%; COD RTO is discussed separately and should not be merged into this rate.' : 'Corporate gifting and mall pop-ups are combined in the remaining 8%. No return rate was supplied.'}</p>`);
  }

  function openProduct(id) {
    const product = D.products.find((item) => item.id === id);
    if (!product) return;
    openDrawer('Product evidence', product.name, `<div class="wrap" style="display:flex;gap:7px">${product.findingCategory === 'demo' ? tag('demo') : tag('confirmed')}${badge('neutral', product.family)}</div>
      <p class="mt-12">${esc(product.finding)}.</p>
      ${definitionHtml([
        ['Official fit', esc(product.officialFit)],
        ['Return volume index', `${scaled(product.volumeIndex)}, illustrative`],
        ['Return rate index', `${scaled(product.rateIndex)}, illustrative`],
        ['Complaint themes', esc(product.reasons.join(', '))]
      ])}
      <div class="callout callout--amber"><strong>Context</strong><p>${esc(product.note)}</p></div>
      <h3>Data needed for a measured conclusion</h3><div class="drawer-list"><div class="drawer-list-item"><p>Return rates by SKU and colour with order denominators.</p></div><div class="drawer-list-item"><p>Return reasons joined to product, channel and creative identifiers.</p></div></div>`);
  }

  function openCampaign(id) {
    const campaign = D.campaigns.find((item) => item.id === id);
    if (!campaign) return;
    openDrawer('Campaign investigation', campaign.name, `<div class="wrap" style="display:flex;gap:7px">${tag('demo', 'Illustrative record')}${badge('neutral', campaign.kind)}</div>
      <p class="mt-12">${esc(campaign.creative)}</p>
      ${definitionHtml([
        ['Product', esc(campaign.product)],
        ['Channel', esc(D.channels.find((item) => item.id === campaign.channel)?.name || campaign.channel)],
        ['Spend index', `${scaled(campaign.spendIndex)}, illustrative`],
        ['Purchase index', `${scaled(campaign.purchasesIndex)}, illustrative`],
        ['Reported ROAS', 'Not supplied at creative level']
      ])}
      <h3>Observation and hypothesis</h3><p>${esc(campaign.issue)}</p><p>${esc(campaign.hypothesis)}</p>
      <h3>Evidence</h3><div class="drawer-list">${campaign.evidence.map((item) => `<div class="drawer-list-item"><p>${esc(item)}</p></div>`).join('')}</div>
      <h3>Data required</h3><div class="drawer-list">${campaign.dataNeeded.map((item) => `<div class="drawer-list-item"><p>${esc(item)}</p></div>`).join('')}</div>
      <div class="callout callout--red mt-18"><strong>No ROAS after returns</strong><p>This record cannot be assigned a real ROAS or profitability figure from the supplied data.</p></div>`);
  }

  function openSource(id) {
    const source = D.sources.find((item) => item.id === id);
    if (!source) return;
    openDrawer('Source system', source.name, `<div class="wrap" style="display:flex;gap:7px">${source.availability === 'existing' ? tag('confirmed', 'Existing data') : badge('derived', 'Needs integration')}${badge('neutral', source.status)}</div>
      <p class="mt-12">${esc(source.description)}</p>
      <h3>Information provided</h3><div class="drawer-list">${source.fields.map((field) => `<div class="drawer-list-item"><p>${esc(field)}</p></div>`).join('')}</div>
      <h3>Limitation</h3><p>${esc(source.gap)}</p>
      <h3>Request or integration</h3><p>${esc(source.request)}</p>
      <h3>Join role</h3><p>${source.id === 'amazon' || source.id === 'myntra' ? 'Use a normalised marketplace order reference and an explicit channel identifier.' : 'Use the order ID to connect this source to the shared returns record.'}</p>`);
  }

  function openAdDetail(id) {
    const content = {
      spend: { title: 'Monthly marketing spend', html: `${tag('confirmed')}<p class="mt-12">Meta spend is approximately ₹28 lakh per month. Total monthly marketing spend is approximately ₹45–48 lakh.</p>${definitionHtml([['Derived Meta share', '≈58–62% of total monthly marketing spend']])}` },
      'meta-roas': { title: 'Meta dashboard ROAS', html: `${tag('confirmed')}<p class="mt-12">Meta reported approximately 3.2x ROAS at the time of the call. The dashboard receives purchase events but not returns or refunds.</p><div class="callout callout--amber"><strong>Interpretation</strong><p>This is a reported purchase ROAS, not a profitability measure after returns.</p></div>` },
      'commuter-roas': { title: 'Commuter ad subset', html: `${tag('confirmed')}<p class="mt-12">Some Commuter 28L advertisements report 4.5–5x ROAS. Creative-level figures were not supplied, so this range is not assigned to any demonstration campaign in the prototype.</p>` },
      attribution: { title: 'Source attribution coverage', html: `${tag('confirmed')}<p class="mt-12">Shopify has reliable source attribution for approximately 40% of orders. WhatsApp-assisted COD orders may have no UTM, and campaign attribution is not joined to returned orders.</p><h3>Required integration</h3><p>Store campaign and creative identifiers on the order record and carry the order ID through to return and refund outcomes.</p>` }
    };
    const item = content[id];
    if (!item) return;
    openDrawer('Advertising evidence', item.title, item.html);
  }

  function openStep(orderId, index) {
    const order = D.orders.find((item) => item.id === orderId);
    const step = order && order.steps[Number(index)];
    if (!step) return;
    const stateLabel = step.status === 'missing' ? 'Missing link' : step.status === 'warn' ? 'Partial / unverified link' : 'Available link';
    openDrawer('Journey step', `${orderId}, ${step.stage}`, `<div class="wrap" style="display:flex;gap:7px">${tag('demo', 'Demonstration record')}${step.status === 'missing' ? badge('risk', stateLabel) : step.status === 'warn' ? badge('derived', stateLabel) : tag('confirmed', stateLabel)}</div>
      <p class="mt-12">${esc(step.detail)}</p>
      ${definitionHtml([['Source system', esc(step.source)], ['Primary key', orderId], ['Record type', 'Illustrative demonstration']])}
      ${step.caveat ? `<div class="callout callout--amber"><strong>Caveat</strong><p>${esc(step.caveat)}</p></div>` : ''}
      <h3>How this would be joined</h3><p>The order ID is carried on the source record and used to attach the step to the same customer order. Where an order ID is absent or a marketplace uses a different reference, the record remains unlinked until it is resolved.</p>`);
  }

  function openDataKey() {
    openDrawer('Data integrity', 'How to read this prototype', `<p>Every number and record is placed in one of three categories. This distinction is part of the product, not a footnote.</p>
      ${Object.keys(D.categories).map((key) => `<div class="drawer-list-item mt-12"><div class="wrap" style="display:flex;gap:7px;margin-bottom:5px">${tag(key)}</div><p>${esc(D.categories[key].description)}</p></div>`).join('')}
      <h3>Unavailable views</h3><div class="drawer-list"><div class="drawer-list-item"><p>ROAS after returns: requires campaign and creative IDs linked to orders plus refund and return outcomes.</p></div><div class="drawer-list-item"><p>Return rate by first time versus repeat customer: requires stable customer identifiers and historical orders.</p></div><div class="drawer-list-item"><p>Return rate by campaign or creative: requires attribution linked to order IDs and return outcomes.</p></div></div>`);
  }

  function setRoute(route) {
    if (!routes[route]) return;
    if (!drawerLayer.hidden) closeDrawer();
    closeSidebar();
    if (state.route === route && window.location.hash.slice(1) === route) return;
    state.route = route;
    if (window.location.hash.slice(1) !== route) window.history.pushState(null, '', `#${route}`);
    render(true);
  }

  function syncRouteFromHash() {
    const hashRoute = window.location.hash.slice(1);
    if (hashRoute && !routes[hashRoute]) return;
    const route = hashRoute || 'overview';
    if (route === state.route) return;
    if (!drawerLayer.hidden) closeDrawer();
    closeSidebar();
    state.route = route;
    render(true);
  }

  function openSidebar() {
    sidebar.classList.add('is-open');
    scrim.hidden = false;
    document.getElementById('menu-button').setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('is-open');
    scrim.hidden = true;
    document.getElementById('menu-button').setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-close-drawer]');
    if (close) { closeDrawer(); return; }

    const routeButton = event.target.closest('[data-route]');
    if (routeButton) { setRoute(routeButton.dataset.route); return; }

    const kpi = event.target.closest('[data-kpi]');
    if (kpi) { openKpi(kpi.dataset.kpi); return; }

    const derived = event.target.closest('[data-derived]');
    if (derived) { openDerived(derived.dataset.derived); return; }

    const channel = event.target.closest('[data-channel-detail]');
    if (channel) { openChannel(channel.dataset.channelDetail); return; }

    const product = event.target.closest('[data-product]');
    if (product) { openProduct(product.dataset.product); return; }

    const productFilter = event.target.closest('[data-product-filter]');
    if (productFilter) { state.product = productFilter.dataset.productFilter; render(); return; }

    const colourFilter = event.target.closest('[data-colour-filter]');
    if (colourFilter) { state.colour = colourFilter.dataset.colourFilter; render(); return; }

    const campaign = event.target.closest('[data-campaign]');
    if (campaign) { openCampaign(campaign.dataset.campaign); return; }

    const adDetail = event.target.closest('[data-ad-detail]');
    if (adDetail) { openAdDetail(adDetail.dataset.adDetail); return; }

    const orderSelect = event.target.closest('[data-order-select]');
    if (orderSelect) { state.selectedOrder = orderSelect.dataset.orderSelect; state.orderQuery = ''; render(); return; }

    const step = event.target.closest('[data-step-detail]');
    if (step) { const parts = step.dataset.stepDetail.split('|'); openStep(parts[0], parts[1]); return; }

    const insightFilter = event.target.closest('[data-insight-filter]');
    if (insightFilter) { state.insightFilter = insightFilter.dataset.insightFilter; render(); return; }

    const sourceFilter = event.target.closest('[data-source-filter]');
    if (sourceFilter) { state.sourceFilter = sourceFilter.dataset.sourceFilter; render(); return; }

    const source = event.target.closest('[data-source]');
    if (source) { openSource(source.dataset.source); return; }

    if (event.target.closest('#data-key-button')) { openDataKey(); return; }
    if (event.target.closest('#menu-button')) { openSidebar(); return; }
    if (event.target.closest('#sidebar-scrim')) { closeSidebar(); }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!drawerLayer.hidden) closeDrawer();
      closeSidebar();
    }
    const activatable = event.target.closest('tr.row-link, .campaign-item');
    if (activatable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      activatable.click();
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.id === 'date-range') { state.period = event.target.value; render(); }
    if (event.target.id === 'channel-filter') { state.channel = event.target.value; render(); }
    if (event.target.id === 'compare-a') { state.compareA = event.target.value; render(); }
    if (event.target.id === 'compare-b') { state.compareB = event.target.value; render(); }
    if (event.target.id === 'ad-product') { state.adProduct = event.target.value; render(); }
  });

  document.addEventListener('input', (event) => {
    if (event.target.id === 'order-search') {
      state.orderQuery = event.target.value;
      const results = document.getElementById('order-results');
      if (results) results.innerHTML = orderResults(state.orderQuery);
    }
  });

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (event) => {
      const main = document.getElementById('main');
      if (!main) return;
      event.preventDefault();
      main.focus();
    });
  }

  window.addEventListener('hashchange', syncRouteFromHash);
  window.addEventListener('popstate', syncRouteFromHash);

  const initialRoute = window.location.hash.slice(1);
  if (routes[initialRoute]) state.route = initialRoute;
  document.getElementById('date-range').value = state.period;
  document.getElementById('channel-filter').value = state.channel;
  render(true);
})();
