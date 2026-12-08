import '../styles/renewals.css';

const renewalStorageKey = 'gdic-demo-renewals';
const paymentMethods = { card: 'Card', mobile: 'Mobile banking' };

export function getDemoRenewals() {
  return JSON.parse(sessionStorage.getItem(renewalStorageKey) || '{}');
}

export function clearRenewals() {
  sessionStorage.removeItem(renewalStorageKey);
}

// Store demo amounts in paisa so discounts and VAT round consistently.
function priceRenewal(policy) {
  const { net, ownDamage, stamp, firstClaimFreeRenewal } = policy.renewal;
  const discount = firstClaimFreeRenewal ? Math.round(ownDamage * 30 / 100) : 0;
  const discountedNet = net - discount;
  const vat = Math.round(discountedNet * 15 / 100);
  return { net, ownDamage, stamp, discount, discountedNet, vat, total: discountedNet + vat + stamp };
}

function renderRow(policy, receipt, { formatDate, formatTaka }) {
  const quote = policy.renewal ? priceRenewal(policy) : null;
  return `<li class="renewal-card">
    <div class="renewal-card-main">
      <span class="renewal-countdown">${policy.days === 0 ? 'Expires today' : policy.days + (policy.days === 1 ? ' day left' : ' days left')}</span>
      <div>
        <h3>${policy.name}</h3>
        <p class="customer-muted">${policy.id} · Expires ${formatDate(policy.days)}</p>
        ${quote?.discount ? '<p class="renewal-ncb-label">30% No Claim Bonus</p>' : ''}
      </div>
    </div>
    ${quote ? `<div class="renewal-card-checkout">
      <div><span class="customer-muted">Demo renewal premium</span><strong>${formatTaka(quote.total / 100)}</strong></div>
      <span class="renewal-paid" data-renewal-paid ${receipt ? '' : 'hidden'}>Paid in demo</span>
      <button type="button" class="customer-button" data-renewal-policy="${policy.id}">${receipt ? 'View demo receipt' : 'Pay now'}</button>
    </div>` : '<p class="customer-muted">Demo quote unavailable</p>'}
  </li>`;
}

export function renderRenewalCheckout(upcoming, receipts, formats) {
  return `<section class="customer-panel renewal-checkout" aria-labelledby="renewal-checkout-heading">
    <header class="customer-panel-header"><h2 id="renewal-checkout-heading">Upcoming renewals</h2>
      <a class="customer-inline-link" href="#/dashboard/settings">Manage renewal reminders</a>
    </header>
    <p class="customer-muted">Policies expiring in the next 30 days. Payments are simulated.</p>
    <ul class="renewal-cards">${upcoming.map(policy => renderRow(policy, receipts[policy.id], formats)).join('')}</ul>
    <dialog class="renewal-dialog" aria-labelledby="renewal-dialog-title"></dialog>
  </section>`;
}

function dialogHeader(title, subtitle) {
  return `<header class="renewal-dialog-header">
    <div><h2 id="renewal-dialog-title" tabindex="-1">${title}</h2><p class="customer-muted">${subtitle}</p></div>
    <form method="dialog"><button class="renewal-close" aria-label="Close renewal details" autofocus>×</button></form>
  </header>`;
}

function summaryRows(rows) {
  return rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
}

function renderReview(policy, quote, coverage, formatTaka) {
  const amount = paisa => formatTaka(paisa / 100);
  const breakdown = quote.discount ? [
    ['Own-damage premium', amount(quote.ownDamage)],
    ['Other premium components', amount(quote.net - quote.ownDamage)],
    ['No Claim Bonus (30%)', '−' + amount(quote.discount)],
    ['Net premium after NCB', amount(quote.discountedNet)]
  ] : [['Net premium', amount(quote.net)]];
  return `${dialogHeader('Review renewal', policy.name + ' · ' + policy.id)}
    <form class="renewal-dialog-body" data-renewal-payment>
      <dl class="renewal-coverage">${summaryRows([
        ['Current expiry', coverage.currentExpiry],
        ['New coverage', coverage.from + ' – ' + coverage.to]
      ])}</dl>
      ${quote.discount ? '<p class="renewal-ncb-note"><strong>30% No Claim Bonus</strong> for this claim-free private car’s first renewal (policy year 2). It applies to the own-damage premium.</p>' : ''}
      <dl class="renewal-breakdown">
        ${summaryRows([...breakdown, ['VAT (15%)', amount(quote.vat)], ['Stamp fee', amount(quote.stamp)]])}
        <div class="renewal-total"><dt>Total payable</dt><dd>${amount(quote.total)}</dd></div>
      </dl>
      <fieldset class="renewal-methods">
        <legend>Demo payment method</legend>
        ${Object.entries(paymentMethods).map(([id, name]) =>
          `<label><input type="radio" name="paymentMethod" value="${id}" required> ${name}</label>`).join('')}
      </fieldset>
      <p class="customer-muted">This demo uses no payment details and charges nothing.</p>
      <button type="submit" class="customer-button">Confirm demo payment</button>
    </form>`;
}

function renderReceipt(policy, receipt, formatTaka) {
  return `${dialogHeader('Demo renewal confirmed', policy.name + ' · ' + policy.id)}
    <div class="renewal-dialog-body">
      <p class="renewal-success">Payment simulated successfully. No money was charged.</p>
      <dl class="renewal-breakdown">${summaryRows([
        ['Receipt reference', receipt.reference],
        ['Demo payment method', paymentMethods[receipt.method]],
        ['Demo amount paid', formatTaka(receipt.total / 100)],
        ['New demo coverage', receipt.from + ' – ' + receipt.to]
      ])}</dl>
      <form method="dialog"><button class="customer-button">Done</button></form>
    </div>`;
}

export function initRenewals(root, upcoming, receipts, { formatDate, formatTaka }) {
  const section = root.querySelector('.renewal-checkout');
  const dialog = section.querySelector('dialog');
  let selected;

  section.addEventListener('click', event => {
    const button = event.target.closest('[data-renewal-policy]');
    if (!button) return;
    const policy = upcoming.find(item => item.id === button.dataset.renewalPolicy);
    const receipt = receipts[policy.id];
    const quote = priceRenewal(policy);
    const coverage = {
      currentExpiry: formatDate(policy.days),
      from: formatDate(policy.days + 1),
      to: formatDate(policy.days + policy.term)
    };
    selected = { policy, button, quote, coverage };
    dialog.innerHTML = receipt ? renderReceipt(policy, receipt, formatTaka) : renderReview(policy, quote, coverage, formatTaka);
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  dialog.addEventListener('submit', event => {
    if (!event.target.matches('[data-renewal-payment]')) return;
    event.preventDefault();
    const { policy, button, quote, coverage } = selected;
    if (receipts[policy.id]) return;
    const method = new FormData(event.target).get('paymentMethod');
    if (!Object.hasOwn(paymentMethods, method)) return;
    const receipt = {
      reference: policy.id.replace('DEMO-', 'DEMO-REN-'),
      method, total: quote.total, from: coverage.from, to: coverage.to
    };
    receipts[policy.id] = receipt;
    sessionStorage.setItem(renewalStorageKey, JSON.stringify(receipts));
    button.textContent = 'View demo receipt';
    button.parentElement.querySelector('[data-renewal-paid]').hidden = false;
    dialog.innerHTML = renderReceipt(policy, receipt, formatTaka);
    dialog.scrollTop = 0;
    dialog.querySelector('h2').focus();
  });
}
