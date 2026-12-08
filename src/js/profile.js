import '../styles/profile.css';
import { districtsByDivision } from '../data/bangladesh-districts.js';

const profileKey = 'gdic-demo-profile';
const photos = new Map();
const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxImageBytes = 5 * 1024 * 1024;
const oneOf = (...options) => ({ type: 'select', options });
const nameIsValid = value => /\p{L}/u.test(value);
let pendingProfileField;

const coreGroups = [
  { id: 'personal', title: 'Personal details', fields: [
    { id: 'firstName', label: 'First name', points: 5, validate: nameIsValid },
    { id: 'lastName', label: 'Last name', points: 5, validate: nameIsValid },
    { id: 'birthDate', label: 'Date of birth', type: 'date', points: 5 },
    { id: 'gender', label: 'Gender', points: 5, ...oneOf('Female', 'Male', 'Other', 'Prefer not to say') },
    { id: 'avatar', label: 'Profile picture', type: 'avatar', points: 5 }
  ] },
  { id: 'contact', title: 'Contact information', fields: [
    { id: 'email', label: 'Email address', type: 'email', points: 10 },
    { id: 'phone', label: 'Contact phone', type: 'tel', points: 10 },
    { id: 'address', label: 'Address', type: 'textarea', points: 5 }
  ] },
  { id: 'identity', title: 'Identity document', alternative: true, fields: [
    { id: 'nid', label: 'National ID (NID)', inputmode: 'numeric', pattern: '[0-9]{10,17}', points: 25 },
    { id: 'passport', label: 'Passport number', pattern: '[A-Za-z0-9]{6,16}', points: 25 }
  ] },
  { id: 'nominee', title: 'Nominee information', fields: [
    { id: 'nomineeName', label: 'Full name', points: 10, validate: nameIsValid },
    { id: 'nomineeRelation', label: 'Relationship', points: 10, ...oneOf('Spouse', 'Parent', 'Sibling', 'Child', 'Other') },
    { id: 'nomineeBirth', label: 'Date of birth', type: 'date', points: 5 }
  ] }
];

const productGroups = [
  { id: 'travel', title: 'Travel Insurance', heading: 'Travellers', record: 'Traveller', add: 'Add traveller',
    note: 'Keep each traveller’s passport and contact details ready.', fields: [
      { id: 'name', label: 'Full name as shown on passport', validate: nameIsValid },
      { id: 'birthDate', label: 'Date of birth', type: 'date' },
      { id: 'passport', label: 'Passport number', pattern: '[A-Za-z0-9]{6,16}' },
      { id: 'phone', label: 'Contact phone', type: 'tel' }
    ] },
  { id: 'motor', title: 'Motor Insurance', heading: 'Vehicles', record: 'Vehicle', add: 'Add vehicle',
    note: 'Keep the registration and specifications for each vehicle.', fields: [
    { id: 'registration', label: 'Registration number' },
    { id: 'model', label: 'Make and model' },
    { id: 'year', label: 'Model year', type: 'number', min: 1900, max: new Date().getFullYear() + 1 },
    { id: 'engine', label: 'Engine capacity (cc)', type: 'number', min: 1 }
  ] },
  { id: 'ppa', title: 'Peoples Personal Accident', heading: 'Insured people', record: 'Insured person', add: 'Add insured person',
    note: 'Save the details of each person you may insure.', fields: [
      { id: 'name', label: 'Full name', validate: nameIsValid },
      { id: 'birthDate', label: 'Date of birth', type: 'date' },
      { id: 'relationship', label: 'Relationship to you', ...oneOf('Self', 'Spouse', 'Parent', 'Sibling', 'Child', 'Other') },
      { id: 'phone', label: 'Contact phone', type: 'tel' }
    ] },
  { id: 'nibedita', title: 'Nibedita', heading: 'People to insure', record: 'Insured person', add: 'Add insured person',
    note: 'Add a woman you want to insure, such as yourself, your sister, wife or mother.', fields: [
      { id: 'name', label: 'Full name', validate: nameIsValid },
      { id: 'relationship', label: 'Relationship to you', ...oneOf('Self', 'Sister', 'Wife', 'Mother', 'Daughter', 'Other') },
      { id: 'birthDate', label: 'Date of birth', type: 'date' },
      { id: 'phone', label: 'Contact phone', type: 'tel' }
    ] },
  { id: 'pet', title: 'Pet Insurance', heading: 'Pets', record: 'Pet', add: 'Add pet',
    note: 'Keep your cat or dog’s details and photo together.', fields: [
    { id: 'name', label: 'Pet name', validate: nameIsValid },
    { id: 'species', label: 'Species', ...oneOf('Cat', 'Dog') },
    { id: 'age', label: 'Age (years)', type: 'number', min: 0, step: 'any' },
    { id: 'photo', label: 'Pet photo', type: 'file' }
  ] }
];

const dhakaDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit'
});

function today() {
  const parts = Object.fromEntries(dhakaDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return parts.year + '-' + parts.month + '-' + parts.day;
}

function escapeText(value = '') {
  const chars = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, match => chars[match]);
}

function readProfile() {
  const stored = JSON.parse(sessionStorage.getItem(profileKey) || 'null');
  return stored || { core: {}, records: {} };
}

function writeProfile(profile) {
  sessionStorage.setItem(profileKey, JSON.stringify(profile));
}

export function seedRegisteredProfile(core) {
  writeProfile({ core, records: {} });
}

export function clearProfile() {
  sessionStorage.removeItem(profileKey);
  for (const url of photos.values()) URL.revokeObjectURL(url);
  photos.clear();
  pendingProfileField = undefined;
}

function valid(field, raw) {
  const value = String(raw ?? '').trim();
  if (!value) return false;
  if (field.validate) return field.validate(value);
  if (field.pattern) return new RegExp('^(?:' + field.pattern + ')$').test(value);
  if (field.type === 'date') {
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= '1900-01-01' && value <= today() &&
      !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  }
  if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (field.type === 'tel') {
    const digits = value.replace(/\D/g, '').length;
    return /^\+?[0-9][0-9 ()-]*$/.test(value) && digits >= 7 && digits <= 15;
  }
  if (field.type === 'select') return field.options.includes(value);
  if (field.type === 'number') {
    const number = Number(value);
    return Number.isFinite(number) && number >= field.min && number <= (field.max ?? Infinity) &&
      (field.step || Number.isInteger(number));
  }
  return true;
}

function hasCoreField(field, profile) {
  if (field.id === 'address') return !nextAddressField(profile.core);
  return field.type === 'avatar' ? Boolean(profile.avatar) : valid(field, profile.core[field.id]);
}

function districtsFor(division) {
  return Object.hasOwn(districtsByDivision, division) ? districtsByDivision[division] : [];
}

function nextAddressField({ division, area, address }) {
  const districts = districtsFor(division);
  if (!districts.length) return { field: 'division', label: 'Division' };
  if (!districts.includes(area)) return { field: 'area', label: 'Area' };
  if (!address?.trim()) return { field: 'address', label: 'Address' };
  return null;
}

function groupPoints(group, profile) {
  const scores = group.fields.map(field => hasCoreField(field, profile) ? field.points : 0);
  return group.alternative ? Math.max(...scores) : scores.reduce((sum, points) => sum + points, 0);
}

function profilePoints(profile) {
  return coreGroups.reduce((total, group) => total + groupPoints(group, profile), 0);
}

function recordPoints(group, entry) {
  const completed = group.fields.filter(field => field.type === 'file'
    ? photos.has(entry.id)
    : valid(field, entry.values[field.id]));
  return completed.length * 100 / group.fields.length;
}

function progress(value, label) {
  return `<progress value="${value}" max="100" aria-label="${label}">${value}%</progress>`;
}

function missingFields(profile) {
  return coreGroups.flatMap(group => {
    const missing = group.fields.filter(field => !hasCoreField(field, profile));
    if (group.alternative) {
      return missing.length === group.fields.length
        ? [{ group: group.id, field: missing[0].id, label: 'NID or passport' }]
        : [];
    }
    return missing.map(field => field.id === 'address' ? { group: group.id, ...nextAddressField(profile.core) } : ({
      group: group.id, field: field.id,
      label: group.id === 'nominee' ? 'Nominee ' + field.label.toLowerCase() : field.label
    }));
  });
}

function updateProfileIndicator(root, profile) {
  const indicator = root.querySelector('.profile-completion-dock');
  const value = profilePoints(profile);
  const missing = missingFields(profile);
  const ring = indicator.querySelector('.profile-completion-ring');
  ring.style.setProperty('--profile-completion', value + '%');
  ring.dataset.complete = String(value === 100);
  ring.setAttribute('aria-label', `Profile ${value}% completed. Open profile`);
  const percent = ring.querySelector('strong');
  if (percent.textContent !== value + '%') percent.textContent = value + '%';
  const hint = indicator.querySelector('[data-profile-next]');
  hint.parentElement.hidden = !missing.length;
  const next = missing[0];
  if (!next) return;
  const count = indicator.querySelector('[data-profile-remaining]');
  const countText = missing.length === 1 ? '1 field remaining' : missing.length + ' fields remaining';
  if (count.textContent !== countText) count.textContent = countText;
  const nextText = (missing.length === 1 ? 'Missing: ' : 'Next: ') + next.label;
  if (hint.textContent !== nextText) hint.textContent = nextText;
}

export function renderProfileIndicator() {
  return `<aside class="profile-completion-dock" aria-label="Profile completion">
    <div class="profile-completion-widget">
      <a class="profile-completion-ring" href="#/dashboard/profile">
        <span aria-live="polite" aria-atomic="true"><strong></strong><small>completed</small></span>
      </a>
      <div class="profile-completion-hint">
        <p data-profile-remaining role="status"></p>
        <a href="#/dashboard/profile" data-profile-next></a>
      </div>
    </div>
  </aside>`;
}

function focusProfileField(root, next) {
  const input = root.querySelector(`[data-core-group="${next.group}"] :is([data-profile-field="${next.field}"], [data-address-part="${next.field}"])`);
  input?.focus({ preventScroll: true });
  input?.scrollIntoView({ block: 'center' });
}

export function initProfileIndicator(root) {
  updateProfileIndicator(root, readProfile());
  root.querySelector('[data-profile-next]').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const next = missingFields(readProfile())[0];
    if (!next) return;
    if (root.querySelector('.customer-profile')) {
      event.preventDefault();
      focusProfileField(root, next);
    } else {
      pendingProfileField = next;
    }
  });
}

function profileField(field, value) {
  const { id, label, type = 'text', inputmode, min, max, step, pattern } = field;
  const fieldValue = escapeText(value);
  const data = `data-profile-field="${id}"${value && !valid(field, value) ? ' aria-invalid="true"' : ''}`;
  let control;
  if (type === 'select') {
    control = `<select ${data}><option value="">Select ${label.toLowerCase()}</option>
      ${field.options.map(option => `<option${option === value ? ' selected' : ''}>${option}</option>`).join('')}
    </select>`;
  } else if (type === 'textarea') {
    control = `<textarea ${data} maxlength="240" rows="2" autocomplete="street-address">${fieldValue}</textarea>`;
  } else {
    const bounds = type === 'date' ? `min="1900-01-01" max="${today()}"`
      : type === 'number' ? `min="${min}"${max ? ` max="${max}"` : ''} step="${step || 1}"`
      : `maxlength="120"${pattern ? ` pattern="${pattern}"` : ''}`;
    control = `<input type="${type}" value="${fieldValue}" ${data} ${bounds}${inputmode ? ` inputmode="${inputmode}"` : ''}>`;
  }
  return `<label class="profile-input${type === 'textarea' ? ' profile-input-wide' : ''}">
    <span>${label}</span>
    ${control}
  </label>`;
}

function renderAvatar(photo) {
  return `<div class="profile-avatar">
    <div class="profile-avatar-image">
      <img data-avatar-image alt="Profile photo preview" hidden>
      <span data-avatar-fallback aria-hidden="true">GD</span>
    </div>
    <div class="profile-avatar-content">
      <strong>Profile picture</strong>
      <p class="profile-small">JPG, PNG or WebP, up to 5 MB.</p>
      <input type="file" data-avatar-input accept="image/png,image/jpeg,image/webp" aria-label="Profile picture" hidden>
      <div class="profile-avatar-actions">
        <button type="button" class="profile-add" data-avatar-choose data-profile-field="avatar">${photo ? 'Change photo' : 'Upload photo'}</button>
        <button type="button" class="customer-text-button" data-avatar-remove ${photo ? '' : 'hidden'}>Remove photo</button>
      </div>
      <p class="profile-small" data-avatar-status role="status"></p>
    </div>
  </div>`;
}

function renderAddress(field, { division, area, address }) {
  const districts = districtsFor(division);
  return `
    <label class="profile-input">
      <span>Country</span>
      <select autocomplete="country-name" disabled><option selected>Bangladesh</option></select>
    </label>
    <label class="profile-input">
      <span>Division</span>
      <select data-address-part="division" autocomplete="address-level1">
        <option value="">Select division</option>
        ${Object.keys(districtsByDivision).map(name => `<option${name === division ? ' selected' : ''}>${name}</option>`).join('')}
      </select>
    </label>
    <label class="profile-input profile-input-wide">
      <span>Area</span>
      <select data-address-part="area" autocomplete="address-level2" ${districts.length ? '' : 'disabled'}>
        <option value="">${districts.length ? 'Select district' : 'Select division first'}</option>
        ${districts.map(name => `<option${name === area ? ' selected' : ''}>${name}</option>`).join('')}
      </select>
    </label>
    ${profileField(field, address)}
  `;
}

function coreGroup(group, profile) {
  return `<fieldset class="profile-core-card" data-core-group="${group.id}">
    <legend>${group.title}</legend>
    ${group.id === 'personal' ? renderAvatar(profile.avatar) : ''}
    ${group.alternative ? '<p class="profile-small">Enter a sample NID (10–17 digits) or passport (6–16 letters or digits).</p>' : ''}
    <div class="profile-input-grid">${group.fields.filter(field => field.type !== 'avatar')
      .map(field => field.id === 'address' ? renderAddress(field, profile.core) : profileField(field, profile.core[field.id])).join('')}</div>
  </fieldset>`;
}

function renderRecord(group, entry, index) {
  const value = recordPoints(group, entry);
  const photo = photos.get(entry.id);
  return `<section class="profile-record" data-record="${entry.id}">
    <header>
      <h4>${group.record} ${index + 1}</h4>
      <button class="customer-text-button" type="button" data-remove-record
        aria-label="Remove ${group.record.toLowerCase()} ${index + 1}">Remove</button>
    </header>
    <div class="profile-record-score" data-record-score>
      ${progress(value, group.record + ' ' + (index + 1) + ' completion')}
      <strong>${value}%</strong>
    </div>
    <div class="profile-input-grid">
      ${group.fields.map(field => field.type === 'file' ? `
        <div class="profile-input profile-photo">
          <label class="profile-input">
            <span>${field.label}</span>
            <input type="file" accept="image/png,image/jpeg,image/webp" data-profile-photo>
          </label>
          <p class="profile-small">JPG, PNG or WebP, up to 5 MB. Preview lasts until the page reloads.</p>
          <div class="profile-photo-preview" data-photo-preview ${photo ? '' : 'hidden'}>
            <img ${photo ? `src="${photo}"` : ''} alt="Selected pet photo">
            <button class="customer-text-button" type="button" data-remove-photo>Remove photo</button>
          </div>
          <p class="profile-photo-status profile-small" data-photo-status role="status">${photo ? 'Photo selected for this preview.' : ''}</p>
        </div>` : profileField(field, entry.values[field.id])).join('')}
    </div>
  </section>`;
}

function savedCount(entries) {
  return entries.length ? entries.length + ' saved' : 'None saved';
}

function renderProduct(group, entries) {
  return `<section class="profile-product" id="profile-product-${group.id}" data-product-group="${group.id}">
    <header class="profile-product-editor-header">
      <div><h3 id="profile-product-editor-title">${group.title}</h3><p class="profile-small">${group.note}</p></div>
      <form method="dialog"><button class="profile-editor-close" aria-label="Close product details" autofocus>×</button></form>
    </header>
    <div class="profile-product-editor-body">
      <div class="profile-product-editor-tools">
        <h4>${group.heading}</h4>
        <button class="profile-add" type="button" data-add-record>${group.add}</button>
      </div>
      <div class="profile-records">${entries.map((entry, index) => renderRecord(group, entry, index)).join('')}</div>
    </div>
  </section>`;
}

export function renderProfile() {
  const profile = readProfile();
  const { records } = profile;
  return `<div class="customer-profile">
    <p class="profile-small">Use sample information. Changes are saved in this browser tab for the demo session.</p>
    <div class="profile-core-grid">${coreGroups.map(group => coreGroup(group, profile)).join('')}</div>
    <section class="profile-products" aria-labelledby="profile-products-title">
      <div class="profile-products-heading">
        <h2 id="profile-products-title">Saved product details</h2>
        <p class="profile-product-info"><span aria-hidden="true">i</span>Save these details to prefill your next policy purchase.</p>
      </div>
      <div class="profile-product-choices" role="group" aria-label="Insurance products">
        ${productGroups.map(group => `<button type="button" data-profile-product="${group.id}"
          aria-haspopup="dialog" aria-controls="profile-product-editor">
          <strong>${group.title}</strong>
          <span class="profile-product-meta"><span data-profile-saved>${savedCount(records[group.id] ?? [])}</span><span aria-hidden="true">↗</span></span>
        </button>`).join('')}
      </div>
      <dialog class="profile-product-editor" id="profile-product-editor" aria-labelledby="profile-product-editor-title"></dialog>
    </section>
  </div>`;
}

function updateProgress(container, score) {
  container.querySelector('progress').value = score;
  const value = container.querySelector('strong');
  if (value.textContent !== score + '%') value.textContent = score + '%';
}

function removePhoto(id) {
  const url = photos.get(id);
  if (url) URL.revokeObjectURL(url);
  photos.delete(id);
}

function updatePhoto(record, url, message) {
  const preview = record.querySelector('[data-photo-preview]');
  preview.hidden = !url;
  if (url) preview.querySelector('img').src = url;
  else preview.querySelector('img').removeAttribute('src');
  record.querySelector('[data-photo-status]').textContent = message;
}

async function avatarThumbnail(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const size = Math.min(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = Math.min(size, 256);
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, (image.naturalWidth - size) / 2, (image.naturalHeight - size) / 2,
      size, size, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function initAvatar(root, page, profile) {
  const input = page.querySelector('[data-avatar-input]');
  const choose = page.querySelector('[data-avatar-choose]');
  const remove = page.querySelector('[data-avatar-remove]');
  const preview = page.querySelector('[data-avatar-image]');
  const fallback = page.querySelector('[data-avatar-fallback]');
  const status = page.querySelector('[data-avatar-status]');

  function showPhoto() {
    preview.hidden = !profile.avatar;
    fallback.hidden = Boolean(profile.avatar);
    if (profile.avatar) preview.src = profile.avatar;
    else preview.removeAttribute('src');
    choose.textContent = profile.avatar ? 'Change photo' : 'Upload photo';
    remove.hidden = !profile.avatar;
  }

  showPhoto();
  choose.addEventListener('click', () => input.click());
  remove.addEventListener('click', () => {
    delete profile.avatar;
    input.value = '';
    writeProfile(profile);
    showPhoto();
    updateProfileIndicator(root, profile);
    status.textContent = 'Profile picture removed.';
    choose.focus();
  });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    if (!imageTypes.includes(file.type) || file.size > maxImageBytes) {
      status.textContent = 'Choose a JPG, PNG or WebP image up to 5 MB.';
      input.value = '';
      return;
    }
    const thumbnail = await avatarThumbnail(file).catch(() => null);
    if (!input.isConnected || input.files[0] !== file) return;
    input.value = '';
    if (!thumbnail) {
      status.textContent = 'This image could not be opened. Choose another file.';
      return;
    }
    const previous = profile.avatar;
    profile.avatar = thumbnail;
    try {
      writeProfile(profile);
    } catch {
      profile.avatar = previous;
      status.textContent = 'This browser tab could not save the profile picture.';
      return;
    }
    showPhoto();
    updateProfileIndicator(root, profile);
    status.textContent = 'Profile picture saved for this demo session.';
  });
}

export function initProfile(root) {
  const page = root.querySelector('.customer-profile');
  const profile = readProfile();
  initAvatar(root, page, profile);
  const division = page.querySelector('[data-address-part="division"]');
  const area = page.querySelector('[data-address-part="area"]');

  division.addEventListener('change', () => {
    const districts = districtsFor(division.value);
    profile.core.division = division.value;
    profile.core.area = '';
    area.replaceChildren(
      new Option(districts.length ? 'Select district' : 'Select division first', ''),
      ...districts.map(district => new Option(district, district))
    );
    area.disabled = !districts.length;
    writeProfile(profile);
    updateProfileIndicator(root, profile);
  });
  area.addEventListener('change', () => {
    profile.core.area = area.value;
    writeProfile(profile);
    updateProfileIndicator(root, profile);
  });
  const productButtons = [...page.querySelectorAll('[data-profile-product]')];
  const editor = page.querySelector('.profile-product-editor');
  if (pendingProfileField) {
    const target = pendingProfileField;
    pendingProfileField = undefined;
    requestAnimationFrame(() => {
      if (page.isConnected) focusProfileField(root, target);
    });
  }

  function productContext(target) {
    const section = target.closest('[data-product-group]');
    const group = productGroups.find(item => item.id === section.dataset.productGroup);
    const entries = profile.records[group.id] ??= [];
    const record = target.closest('[data-record]');
    const entry = entries.find(item => item.id === record?.dataset.record);
    return { section, group, entries, record, entry };
  }

  page.addEventListener('input', event => {
    const field = event.target.dataset.profileField;
    if (!field) return;
    const core = event.target.closest('[data-core-group]');
    let definition;
    if (core) {
      const group = coreGroups.find(item => item.id === core.dataset.coreGroup);
      definition = group.fields.find(item => item.id === field);
      profile.core[field] = event.target.value;
      updateProfileIndicator(root, profile);
    } else {
      const { group, record, entry } = productContext(event.target);
      definition = group.fields.find(item => item.id === field);
      entry.values[field] = event.target.value;
      updateProgress(record.querySelector('[data-record-score]'), recordPoints(group, entry));
    }
    if (event.target.value.trim() && !valid(definition, event.target.value)) event.target.setAttribute('aria-invalid', 'true');
    else event.target.removeAttribute('aria-invalid');
    writeProfile(profile);
  });

  page.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.profileProduct) {
      const group = productGroups.find(item => item.id === button.dataset.profileProduct);
      editor.innerHTML = renderProduct(group, profile.records[group.id] ?? []);
      editor.showModal();
      editor.scrollTop = 0;
      return;
    }
    if (!button.matches('[data-add-record], [data-remove-record], [data-remove-photo]')) return;
    const { section, group, entries, record, entry } = productContext(button);
    const list = section.querySelector('.profile-records');
    const count = productButtons.find(option => option.dataset.profileProduct === group.id).querySelector('[data-profile-saved]');
    if (button.hasAttribute('data-add-record')) {
      const added = { id: crypto.randomUUID(), values: {} };
      entries.push(added);
      count.textContent = savedCount(entries);
      writeProfile(profile);
      list.insertAdjacentHTML('beforeend', renderRecord(group, added, entries.length - 1));
      list.lastElementChild.querySelector('[data-profile-field]').focus();
    } else if (button.hasAttribute('data-remove-record')) {
      removePhoto(entry.id);
      entries.splice(entries.indexOf(entry), 1);
      count.textContent = savedCount(entries);
      writeProfile(profile);
      list.innerHTML = entries.map((item, index) => renderRecord(group, item, index)).join('');
      section.querySelector('[data-add-record]').focus();
    } else if (button.hasAttribute('data-remove-photo')) {
      removePhoto(entry.id);
      const input = record.querySelector('[data-profile-photo]');
      input.value = '';
      updatePhoto(record, null, 'Photo removed.');
      updateProgress(record.querySelector('[data-record-score]'), recordPoints(group, entry));
      input.focus();
    }
  });

  page.addEventListener('change', async event => {
    const input = event.target;
    if (!input.hasAttribute('data-profile-photo')) return;
    const file = input.files[0];
    if (!file) return;
    const { group, record, entry } = productContext(input);
    if (!imageTypes.includes(file.type) || file.size > maxImageBytes) {
      input.value = '';
      updatePhoto(record, photos.get(entry.id), 'Choose a JPG, PNG or WebP image up to 5 MB.');
      return;
    }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    const readable = await image.decode().then(() => true, () => false);
    if (!input.isConnected || input.files[0] !== file || !readable) {
      URL.revokeObjectURL(url);
      if (input.isConnected && input.files[0] === file) {
        input.value = '';
        updatePhoto(record, photos.get(entry.id), 'This image could not be opened. Choose another file.');
      }
      return;
    }
    removePhoto(entry.id);
    photos.set(entry.id, url);
    updatePhoto(record, url, 'Photo selected for this preview.');
    updateProgress(record.querySelector('[data-record-score]'), recordPoints(group, entry));
  });
}
