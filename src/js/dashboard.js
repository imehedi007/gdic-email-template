import '../styles/dashboard.css';
import { initPolicyRecords, renderPolicyRecords } from './policy-records.js';
import { clearProfile, initProfile, initProfileIndicator, renderProfile, renderProfileIndicator, seedRegisteredProfile } from './profile.js';
import { clearRenewals, getDemoRenewals, initRenewals, renderRenewalCheckout } from './renewals.js';
import { authenticateDemoRegistration, initPasswordVisibility, initRegistration, renderRegistrationForm } from './registration.js';

const route = '#/dashboard';
const sessionKey = 'gdic-demo-dashboard';
const settingsKey = 'gdic-demo-preferences';
const logo = './assets/GDIC%20all%20Logos-01%20(1).png';
const settings = [
  { name: 'email', label: 'Email renewal reminders', description: 'Get reminders at the email address on your policy.' },
  { name: 'sms', label: 'SMS renewal reminders', description: 'Get reminders on the mobile number on your policy.' }
];

const policies = [
  { name: 'Motor Insurance', id: 'DEMO-MOT-1001', insured: 'Private car', amount: 1500000, premium: 18000, days: 5, term: 365,
    renewal: { net: 1521739, ownDamage: 1200000, stamp: 50000, firstClaimFreeRenewal: true } },
  { name: 'Pet Insurance', id: 'DEMO-PET-1002', insured: 'Dog · Plan B', amount: 40000, premium: 4140, days: 15, term: 365,
    renewal: { net: 360000, stamp: 0 } },
  { name: 'Peoples Personal Accident', id: 'DEMO-PPA-1003', insured: 'Individual cover', amount: 100000, premium: 69, days: 63, term: 365 },
  { name: 'Nibedita', id: 'DEMO-NIB-1004', insured: 'Nibedita Regular', amount: 200000, premium: 1160, days: 104, term: 365 },
  { name: 'Travel Insurance', id: 'DEMO-TRV-1005', insured: 'Business & Holidays', amount: null, premium: 1623.1, days: -12, term: 14 }
];

const dateLabel = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
});
const dhakaDay = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Dhaka'
});
const taka = new Intl.NumberFormat('en-BD', { maximumFractionDigits: 2 });
const takaWithPaisa = new Intl.NumberFormat('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function expiryDate(days) {
  const parts = Object.fromEntries(dhakaDay.formatToParts(new Date()).map(({ type, value }) => [type, Number(value)]));
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day + days));
}

function formatTaka(amount) {
  return 'BDT ' + (Number.isInteger(amount) ? taka : takaWithPaisa).format(amount);
}

function dashboardLink(section) {
  return section === 'overview' ? route : route + '/' + section;
}

function isRegistration(section) {
  return section === 'register' || section === 'registration-preview';
}

function renderAccess(root, section) {
  const registration = isRegistration(section);
  const art = `<img class="customer-access-art" src="./assets/${registration ? 'registration' : 'login'}.png"
    width="1254" height="1254" alt="">`;
  function enterDashboard(profile) {
    if (profile) seedRegisteredProfile(profile);
    sessionStorage.setItem(sessionKey, 'active');
    if (registration) window.history.replaceState(window.history.state, '', route);
    renderDashboard(root, registration ? 'overview' : section);
    window.scrollTo(0, 0);
    root.querySelector('h1').focus();
  }

  root.innerHTML = `
    <section class="customer-access container${registration ? ' customer-access-registration' : ''}" aria-labelledby="customer-page-title">
      <div class="customer-access-card">
        <div class="customer-signin">
          <img class="customer-signin-logo" src="${logo}" alt="Green Delta Insurance PLC" width="196" height="55">
          ${registration ? renderRegistrationForm(route) : `
            <h1 id="customer-page-title" tabindex="-1">Sign in to your dashboard</h1>
            <p class="customer-muted">View your policies, check upcoming renewals, and manage reminder preferences.</p>
            <form class="customer-login-form" autocomplete="off">
              <label class="customer-control">
                <span>Username or email</span>
                <input name="username" type="text" required autocapitalize="none" spellcheck="false">
              </label>
              <div class="customer-control">
                <label for="customer-password">Password</label>
                <div class="customer-password">
                  <input id="customer-password" name="password" type="password" required>
                  <button type="button" class="customer-password-toggle" aria-controls="customer-password" aria-label="Show password">Show</button>
                </div>
              </div>
              <p class="customer-form-error" role="alert" hidden></p>
              <button class="customer-button" type="submit">Sign in</button>
            </form>
            <div class="customer-credentials">
              <div><strong>Demo credentials</strong><p><code>admin</code> / <code>admin</code></p></div>
              <button type="button" class="customer-text-button" data-fill-demo>Fill demo credentials</button>
            </div>
            <a class="customer-inline-link" href="${dashboardLink('register')}">Create a demo account</a>
          `}
        </div>
        ${registration ? `<div class="customer-registration-art">${art}</div>` : art}
      </div>
    </section>`;

  if (registration) {
    initRegistration(root, enterDashboard);
    return;
  }

  const form = root.querySelector('.customer-login-form');
  const password = form.elements.password;
  const error = form.querySelector('[role="alert"]');
  const submit = form.querySelector('[type="submit"]');
  initPasswordVisibility(form);

  root.querySelector('[data-fill-demo]').addEventListener('click', () => {
    form.elements.username.value = 'admin';
    password.value = 'admin';
    error.hidden = true;
    submit.focus();
  });
  form.addEventListener('input', () => { error.hidden = true; });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const login = form.elements.username.value.trim();
    const secret = password.value;
    if (login === 'admin' && secret === 'admin') {
      enterDashboard();
      return;
    }
    submit.disabled = true;
    try {
      const profile = await authenticateDemoRegistration(login, secret);
      if (!form.isConnected) return;
      if (profile) {
        enterDashboard(profile);
        return;
      }
      error.hidden = false;
      error.textContent = 'Enter your demo email and password, or use admin for both fields.';
    } catch {
      error.hidden = false;
      error.textContent = 'This browser tab could not sign in to the demo account.';
    } finally {
      submit.disabled = false;
    }
  });
}

function renderPolicy(policy) {
  const expiry = expiryDate(policy.days);
  const status = policy.days < 0 ? 'Expired' : 'Active';
  return `<details class="customer-policy">
    <summary>
      <span class="customer-policy-title"><strong>${policy.name}</strong><span>${policy.id}</span></span>
      <span class="customer-status customer-status-${status.toLowerCase()}">${status}</span>
    </summary>
    <dl class="customer-policy-details">
      <div><dt>Insured item</dt><dd>${policy.insured}</dd></div>
      <div><dt>Expiry date</dt><dd>${dateLabel.format(expiry)}</dd></div>
      ${policy.amount ? `<div><dt>Sum insured</dt><dd>${formatTaka(policy.amount)}</dd></div>` : ''}
      <div><dt>Premium paid</dt><dd>${formatTaka(policy.premium)}</dd></div>
    </dl>
  </details>`;
}

function renderPolicies() {
  return `<section class="customer-panel" aria-labelledby="customer-policies-heading">
    <header class="customer-panel-header">
      <h2 id="customer-policies-heading">Your policies</h2>
      <a class="customer-inline-link" href="${dashboardLink('policies')}">View all policies</a>
    </header>
    <div class="customer-policy-list">${policies.slice(0, 3).map(renderPolicy).join('')}</div>
  </section>`;
}

function renderRenewals(upcoming, receipts) {
  return `<section class="customer-panel customer-renewals" aria-labelledby="customer-renewals-heading">
    <header class="customer-panel-header"><h2 id="customer-renewals-heading">Upcoming renewals</h2></header>
    <p class="customer-muted">Policies expiring in the next 30 days.</p>
    <ul class="customer-renewal-list">
      ${upcoming.map(({ name, days, id }) => {
        const expiry = expiryDate(days);
        return `<li>
          <span class="customer-renewal-days"><strong>${days}</strong> days left</span>
          <span><strong>${name}</strong><span class="customer-renewal-date">${id} · ${receipts[id] ? 'Renewed in demo' : 'Expires ' + dateLabel.format(expiry)}</span></span>
        </li>`;
      }).join('')}
    </ul>
    <a class="customer-inline-link" href="${dashboardLink('renewals')}">View renewal schedule</a>
  </section>`;
}

function renderSettings() {
  return `<section class="customer-panel customer-settings" aria-labelledby="customer-settings-heading">
    <header class="customer-panel-header"><h2 id="customer-settings-heading">Notification preferences</h2></header>
    <p class="customer-muted">Try changing the settings for this demo session.</p>
    <form class="customer-settings-form">
      ${settings.map(({ name, label, description }) => `<label class="customer-setting">
        <span><strong>${label}</strong><small>${description}</small></span>
        <input name="${name}" type="checkbox">
      </label>`).join('')}
      <button class="customer-button" type="submit">Save preferences</button>
      <p class="customer-settings-status" role="status"></p>
    </form>
  </section>`;
}

function initSettings(root) {
  const form = root.querySelector('.customer-settings-form');
  const status = form.querySelector('[role="status"]');
  const preferences = JSON.parse(sessionStorage.getItem(settingsKey) || '{"email":true,"sms":false}');
  for (const { name } of settings) form.elements[name].checked = preferences[name];
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    sessionStorage.setItem(settingsKey, JSON.stringify(Object.fromEntries(settings.map(({ name }) => [name, data.has(name)]))));
    status.textContent = 'Preferences saved for this demo session.';
  });
}

export function renderDashboard(root, section = 'overview') {
  if (sessionStorage.getItem(sessionKey) !== 'active') {
    renderAccess(root, section);
    return;
  }
  if (isRegistration(section)) {
    window.history.replaceState(window.history.state, '', route);
    section = 'overview';
  }

  const upcoming = policies.filter(({ days }) => days >= 0 && days <= 30).sort((a, b) => a.days - b.days);
  const receipts = getDemoRenewals();
  const renewalFormats = { formatDate: days => dateLabel.format(expiryDate(days)), formatTaka };
  const active = policies.filter(({ days }) => days >= 0).length;
  const sections = [['overview', 'Overview'], ['profile', 'Profile'], ['policies', 'Policies'], ['renewals', 'Renewals'], ['settings', 'Settings']];
  const sectionTitle = {
    overview: 'Your insurance dashboard',
    profile: 'Your profile',
    policies: 'Policy records',
    renewals: 'Renewals',
    settings: 'Account settings'
  };

  root.innerHTML = `<section class="customer-dashboard container" aria-labelledby="customer-page-title">
    <header class="customer-dashboard-hero">
      <div>
        <p>Demo account</p>
        <h1 id="customer-page-title" tabindex="-1">${sectionTitle[section]}</h1>
      </div>
      <button type="button" class="customer-signout">Sign out</button>
    </header>
    <div class="customer-dashboard-toolbar">
      <nav class="customer-dashboard-nav" aria-label="Dashboard sections">
        ${sections.map(([id, name]) => `<a href="${dashboardLink(id)}" ${id === section ? 'aria-current="page"' : ''}>${name}</a>`).join('')}
      </nav>
      ${renderProfileIndicator()}
    </div>
    ${section === 'overview' ? `
      <dl class="customer-dashboard-metrics">
        <div><dt>Purchased policies</dt><dd>${policies.length}</dd></div>
        <div><dt>Active policies</dt><dd>${active}</dd></div>
        <div><dt>Renewals due in 30 days</dt><dd>${upcoming.filter(({ id }) => !receipts[id]).length}</dd></div>
      </dl>
      <div class="customer-overview-grid">${renderPolicies()}${renderRenewals(upcoming, receipts)}</div>
    ` : ''}
    ${section === 'profile' ? renderProfile() : ''}
    ${section === 'policies' ? renderPolicyRecords() : ''}
    ${section === 'renewals' ? renderRenewalCheckout(upcoming, receipts, renewalFormats) : ''}
    ${section === 'settings' ? renderSettings() : ''}
  </section>`;

  initProfileIndicator(root);
  if (section === 'settings') initSettings(root);
  if (section === 'profile') initProfile(root);
  if (section === 'renewals') initRenewals(root, upcoming, receipts, renewalFormats);
  if (section === 'policies') initPolicyRecords(root, policies, {
    formatDate: days => dateLabel.format(expiryDate(days)),
    formatTaka
  });
  root.querySelector('.customer-signout').addEventListener('click', () => {
    sessionStorage.removeItem(sessionKey);
    sessionStorage.removeItem(settingsKey);
    clearProfile();
    clearRenewals();
    if (window.location.hash !== route) window.location.hash = route;
    else {
      renderAccess(root, 'overview');
      root.querySelector('h1').focus();
    }
  });
}
