import '../styles/registration.css';

const accountsKey = 'gdic-demo-accounts';
const codePattern = /^[0-9]{5}$/;

function readAccounts() {
  return JSON.parse(sessionStorage.getItem(accountsKey) || '[]');
}

async function passwordDigest(password, salt) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', iterations: 150000, salt: new Uint8Array(salt) },
    key, 256
  );
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function authenticateDemoRegistration(email, password) {
  const account = readAccounts().find(entry => entry.profile.email === email.toLowerCase());
  if (!account || account.digest !== await passwordDigest(password, account.salt)) return null;
  return account.profile;
}

export function initPasswordVisibility(form) {
  form.querySelectorAll('.customer-password-toggle').forEach(button => {
    const input = form.querySelector('#' + button.getAttribute('aria-controls'));
    const label = button.dataset.passwordLabel || 'password';
    button.addEventListener('click', () => {
      const action = input.type === 'password' ? 'Hide' : 'Show';
      input.type = action === 'Hide' ? 'text' : 'password';
      button.textContent = action;
      button.setAttribute('aria-label', action + ' ' + label);
    });
  });
}

function renderPassword(name, label, help = '') {
  const id = 'registration-' + name;
  return `<div class="customer-control">
    <label for="${id}">${label} <span class="registration-required" aria-hidden="true">*</span></label>
    <div class="customer-password">
      <input id="${id}" name="${name}" type="password" minlength="8" maxlength="128" autocomplete="new-password" required
        ${help ? 'aria-describedby="registration-password-help"' : ''}>
      <button type="button" class="customer-password-toggle" aria-controls="${id}"
        data-password-label="${label.toLowerCase()}" aria-label="Show ${label.toLowerCase()}">Show</button>
    </div>
    ${help ? `<small id="registration-password-help" class="registration-hint">${help}</small>` : ''}
  </div>`;
}

export function renderRegistrationForm(loginRoute) {
  return `
    <h1 id="customer-page-title" tabindex="-1">Create your demo account</h1>
    <p class="customer-muted">Use sample details and a demo password. Your account stays in this browser tab.</p>
    <form class="registration-form">
      <label class="customer-control">
        <span>First name <span class="registration-required" aria-hidden="true">*</span></span>
        <input name="firstName" autocomplete="given-name" maxlength="80" required>
      </label>
      <label class="customer-control">
        <span>Last name</span>
        <input name="lastName" autocomplete="family-name" maxlength="80">
      </label>
      <label class="customer-control registration-wide">
        <span>Email address <span class="registration-required" aria-hidden="true">*</span></span>
        <input name="email" type="email" autocomplete="email" maxlength="254" required>
      </label>
      <label class="customer-control">
        <span>Mobile number <span class="registration-required" aria-hidden="true">*</span></span>
        <input name="phone" type="tel" autocomplete="tel" placeholder="01XXXXXXXXX" maxlength="24" required>
      </label>
      <label class="customer-control">
        <span>Date of birth</span>
        <input name="birthDate" type="date" autocomplete="bday" min="1900-01-01">
      </label>
      <label class="customer-control">
        <span>National ID (NID)</span>
        <input name="nid" inputmode="numeric" maxlength="17" pattern="[0-9]{10,17}" title="Enter 10 to 17 digits" autocomplete="off">
      </label>
      <label class="customer-control">
        <span>Passport number</span>
        <input name="passport" maxlength="16" pattern="[A-Za-z0-9]{6,16}" title="Enter 6 to 16 letters or digits" autocomplete="off">
      </label>
      ${renderPassword('password', 'Password', 'Use at least 8 characters.')}
      ${renderPassword('confirmation', 'Confirm password')}
      <fieldset class="registration-verification registration-wide">
        <legend>Demo verification</legend>
        <div class="registration-code-row">
          <output aria-label="Demo verification code" data-registration-code></output>
          <button class="customer-text-button" type="button" data-refresh-code>Refresh code</button>
        </div>
        <label class="customer-control">
          <span>Enter the code shown above <span class="registration-required" aria-hidden="true">*</span></span>
          <input name="code" inputmode="numeric" pattern="[0-9]{5}" maxlength="5" autocomplete="off" required>
        </label>
      </fieldset>
      <p class="customer-form-error registration-wide" role="alert" hidden></p>
      <button class="customer-button registration-wide" type="submit">Sign up</button>
    </form>
    <p class="registration-login">Already have an account? <a class="customer-inline-link" href="${loginRoute}">Log in</a></p>`;
}

export function initRegistration(root, onRegister) {
  const form = root.querySelector('.registration-form');
  const fields = form.elements;
  const submit = form.querySelector('[type="submit"]');
  const alert = form.querySelector('[role="alert"]');
  const codeDisplay = form.querySelector('[data-registration-code]');
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka', dateStyle: 'short' }).format(new Date());
  fields.birthDate.max = today;
  initPasswordVisibility(form);

  function showError(message, field) {
    alert.textContent = message;
    alert.hidden = false;
    field?.focus();
  }

  function refreshCode() {
    const jump = crypto.getRandomValues(new Uint32Array(1))[0] % 89999 + 1;
    const previous = Number(codeDisplay.value || 10000);
    codeDisplay.value = String(10000 + (previous - 10000 + jump) % 90000);
    fields.code.value = '';
    alert.hidden = true;
  }

  refreshCode();
  form.querySelector('[data-refresh-code]').addEventListener('click', refreshCode);
  form.addEventListener('input', () => { alert.hidden = true; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const values = Object.fromEntries(new FormData(form));
    const firstName = values.firstName.trim();
    const lastName = values.lastName.trim();
    const email = values.email.toLowerCase().trim();
    const phone = values.phone.replace(/[\s()-]/g, '').replace(/^\+?880/, '0');
    if (!/\p{L}/u.test(firstName)) return showError('Enter your first name.', fields.firstName);
    if (lastName && !/\p{L}/u.test(lastName)) return showError('Enter a valid last name.', fields.lastName);
    if (!/^01[0-9]{9}$/.test(phone)) {
      return showError('Enter a Bangladesh mobile number, such as 01700000000.', fields.phone);
    }
    if (values.password.length < 8) return showError('Use at least 8 characters for your password.', fields.password);
    if (values.password !== values.confirmation) return showError('The passwords must match.', fields.confirmation);
    if (!codePattern.test(values.code) || values.code !== codeDisplay.value) {
      return showError('Enter the five-digit code shown above.', fields.code);
    }
    submit.disabled = true;
    try {
      const accounts = readAccounts();
      if (accounts.some(account => account.profile.email === email)) {
        return showError('A demo account already uses this email. Log in or use another sample email.', fields.email);
      }
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const digest = await passwordDigest(values.password, salt);
      if (!form.isConnected) return;
      const profile = { firstName, lastName, email, phone, birthDate: values.birthDate, nid: values.nid, passport: values.passport };
      sessionStorage.setItem(accountsKey, JSON.stringify([...accounts, { profile, salt, digest }]));
      onRegister(profile);
    } catch {
      showError('This browser tab could not create a demo account. Try again.');
    } finally {
      submit.disabled = false;
    }
  });
}
