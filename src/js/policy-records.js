import '../styles/policy-records.css';

const products = {
  'Travel Insurance': {
    section: 'Traveller information',
    breakdown: [1394, 209.1, 20],
    details: (record, formatDate) => [
      ['Full name', 'Demo Traveller'], ['Departure date', formatDate(record.days - record.term)],
      ['Destination', 'Germany'], ['Phone', 'Hidden in demo'], ['Passport', 'DEMO••789'],
      ['Coverage period', '14 days'], ['Traveller address', 'Dhaka, Bangladesh'],
      ['Policy delivery address', 'Dhaka, Bangladesh']
    ]
  },
  'Motor Insurance': {
    section: 'Vehicle information',
    breakdown: [15217.39, 2282.61, 500],
    details: () => [
      ['Vehicle type', 'Private car'], ['Make and model', 'Toyota Corolla'],
      ['Registration number', 'DEMO-MOTOR-01'], ['Engine capacity', '1,500 cc']
    ]
  },
  'Pet Insurance': {
    section: 'Pet information',
    breakdown: [3600, 540, 0],
    details: record => [
      ['Pet name', record.insured.startsWith('Cat') ? 'Luna' : 'Milo'],
      ['Selected cover', record.insured], ['Pet age', '3 years'], ['Owner', 'Demo Customer']
    ]
  },
  'Peoples Personal Accident': {
    section: 'Insured person',
    breakdown: [60, 9, 0],
    details: () => [
      ['Full name', 'Demo Customer'], ['Coverage type', 'Individual'],
      ['Age', '32 years'], ['Term', 'One year']
    ]
  },
  'Nibedita': {
    section: 'Insured person',
    breakdown: [1000, 150, 10],
    details: record => [
      ['Full name', 'Demo Customer'], ['Plan', record.insured],
      ['Age', '34 years'], ['Term', 'One year']
    ]
  }
};

const demoApplications = [
  { name: 'Nibedita', insured: 'Nibedita Eco', order: 'ORD-DEMO-NIB-2001', premium: 54.5, breakdown: [30, 4.5, 20], ordered: -1, status: 'verifying' },
  { name: 'Pet Insurance', insured: 'Cat · Plan C', order: 'ORD-DEMO-PET-2002', premium: 3105, breakdown: [2700, 405, 0], ordered: -4, status: 'unpaid' },
  { name: 'Peoples Personal Accident', insured: 'Individual cover', order: 'ORD-DEMO-PPA-2003', premium: 69, ordered: -6, status: 'unpaid' },
  { name: 'Motor Insurance', insured: 'Private car', order: 'ORD-DEMO-MOT-2004', premium: 18000, ordered: -8, status: 'declined' }
];

const recordStates = {
  verified: { payment: 'Paid', review: 'Verified' },
  verifying: { payment: 'Paid', review: 'Verifying' },
  unpaid: { payment: 'Unpaid' },
  declined: { payment: 'Paid', review: 'Declined' }
};

function statusBadges(status) {
  const { payment, review } = recordStates[status];
  return `<span class="policy-card-status">
    <span class="policy-badge policy-badge-${payment.toLowerCase()}">${payment}</span>
    ${review ? `<span class="policy-badge policy-badge-${status}">${review}</span>` : ''}
  </span>`;
}

export function renderPolicyRecords() {
  return `<section class="policy-records" aria-label="Your policy records">
    <div class="policy-records-top">
      <dl class="policy-records-stats">
        <div><dt>Issued policies</dt><dd data-policy-total></dd></div>
        <div><dt>Claims</dt><dd>0</dd></div>
      </dl>
      <a class="customer-button" href="#/">New policy</a>
    </div>
    <div class="policy-records-controls">
      <label>Search records
        <input type="search" data-policy-query placeholder="Policy, order or MR number">
      </label>
      <label>Status
        <select data-policy-filter>
          <option value="all">All records</option>
          <option value="unpaid">Unpaid</option>
          <option value="verifying">Paid + Verifying</option>
          <option value="verified">Paid + Verified</option>
          <option value="declined">Declined</option>
        </select>
      </label>
    </div>
    <div class="policy-card-grid" data-policy-list></div>
    <footer class="policy-records-footer">
      <p role="status" data-policy-count></p>
      <div class="policy-page-options">
        <label>Per page <select data-policy-page-size aria-label="Records per page"><option>6</option><option>12</option></select></label>
        <nav aria-label="Policy record pages">
          <button type="button" data-policy-prev aria-label="Previous page">Previous</button>
          <span data-policy-page></span>
          <button type="button" data-policy-next aria-label="Next page">Next</button>
        </nav>
      </div>
    </footer>
    <dialog class="policy-detail-dialog" aria-labelledby="policy-detail-title"></dialog>
  </section>`;
}

function renderCard(record, { formatDate, formatTaka }) {
  const date = record.id ? formatDate(record.days - record.term) : formatDate(record.ordered);
  return `<article class="policy-card">
    ${statusBadges(record.status)}
    <div>
      <h2>${record.name}</h2>
      <p class="policy-card-subtitle">${record.insured}</p>
    </div>
    <dl class="policy-card-data">
      <div><dt>Order number</dt><dd>${record.order}</dd></div>
      <div><dt>${record.id ? 'Issued on' : 'Ordered on'}</dt><dd>${date}</dd></div>
    </dl>
    <footer class="policy-card-footer">
      <div><span>Premium</span><strong>${formatTaka(record.premium)}</strong></div>
      <button type="button" data-policy-open="${record.order}" aria-label="View ${record.name} details, order ${record.order}">View details <span aria-hidden="true">›</span></button>
    </footer>
  </article>`;
}

function renderFields(fields) {
  return fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
}

function renderDetails(record, { formatDate, formatTaka }) {
  const product = products[record.name];
  const issued = record.id ? formatDate(record.days - record.term) : 'Not issued';
  const [net, vat, stamp] = record.breakdown || product.breakdown;
  const ids = [['Order number', record.order], ['Issue date', issued]];
  if (record.id) ids.push(['Policy number', record.id], ['MR number', record.receipt]);
  else ids.push(['Order date', formatDate(record.ordered)]);
  const details = product.details(record, formatDate);
  if (record.id) details.push(['Expiry date', formatDate(record.days)], ['Coverage status', record.days < 0 ? 'Expired' : 'Active']);
  if (record.amount) details.push(['Sum insured', formatTaka(record.amount)]);
  const payment = [['Net premium', formatTaka(net)], ['VAT (15%)', formatTaka(vat)], ['Revenue stamp fee', formatTaka(stamp)]];
  return `
    <header class="policy-detail-header">
      <div class="policy-detail-heading">
        <div><h2 id="policy-detail-title">${record.name}</h2>${statusBadges(record.status)}</div>
        <form method="dialog"><button class="policy-detail-close" aria-label="Close policy details" autofocus>×</button></form>
      </div>
      <dl class="policy-detail-reference">${renderFields(ids)}</dl>
    </header>
    <div class="policy-detail-body">
      <section aria-labelledby="policy-detail-fields-title">
        <h3 id="policy-detail-fields-title">${product.section}</h3>
        <dl class="policy-detail-fields">${renderFields(details)}</dl>
      </section>
      <section class="policy-detail-payment" aria-labelledby="policy-payment-title">
        <h3 id="policy-payment-title">Payment summary</h3>
        <dl>
          ${renderFields(payment)}
          <div class="policy-detail-total"><dt>Total amount</dt><dd>${formatTaka(record.premium)}</dd></div>
        </dl>
      </section>
    </div>`;
}

export function initPolicyRecords(root, policies, formats) {
  const records = [
    ...policies.map((policy, index) => ({
      ...policy,
      order: policy.id.replace('DEMO-', 'ORD-DEMO-'),
      receipt: String(57005001 + index),
      status: 'verified'
    })),
    ...demoApplications
  ].sort((a, b) => (b.ordered ?? b.days - b.term) - (a.ordered ?? a.days - a.term));

  root.querySelector('[data-policy-total]').textContent = policies.length;
  const list = root.querySelector('[data-policy-list]');
  const query = root.querySelector('[data-policy-query]');
  const filter = root.querySelector('[data-policy-filter]');
  const pageSize = root.querySelector('[data-policy-page-size]');
  const count = root.querySelector('[data-policy-count]');
  const pageLabel = root.querySelector('[data-policy-page]');
  const previous = root.querySelector('[data-policy-prev]');
  const next = root.querySelector('[data-policy-next]');
  const dialog = root.querySelector('.policy-detail-dialog');
  let page = 1;

  function showPage() {
    const term = query.value.trim().toLowerCase();
    const state = filter.value;
    const matches = records.filter(record => {
      const words = [record.name, record.insured, record.id, record.order, record.receipt].join(' ').toLowerCase();
      return words.includes(term) && (state === 'all' || state === record.status);
    });
    const size = Number(pageSize.value);
    const pages = Math.max(1, Math.ceil(matches.length / size));
    const start = (page - 1) * size;
    const visible = matches.slice(start, start + size);
    list.innerHTML = visible.length
      ? visible.map(record => renderCard(record, formats)).join('')
      : '<p class="policy-records-empty">No records match your search or status filter.</p>';
    count.textContent = visible.length ? `Showing ${start + 1}–${start + visible.length} of ${matches.length} records` : '0 records';
    pageLabel.textContent = `${page} / ${pages}`;
    previous.disabled = page === 1;
    next.disabled = page === pages;
  }

  function resetPage() {
    page = 1;
    showPage();
  }

  query.addEventListener('input', resetPage);
  filter.addEventListener('change', resetPage);
  pageSize.addEventListener('change', resetPage);
  previous.addEventListener('click', () => { page--; showPage(); });
  next.addEventListener('click', () => { page++; showPage(); });
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-policy-open]');
    if (!button) return;
    const record = records.find(entry => entry.order === button.dataset.policyOpen);
    dialog.innerHTML = renderDetails(record, formats);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  showPage();
}
