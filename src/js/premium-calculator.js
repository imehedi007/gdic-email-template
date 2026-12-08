import '../styles/premium-calculator.css';

const staging = 'https://websitetest.green-delta.com/gdic-website/';
const productPage = staging + 'frontend/';
const api = staging + 'backend/api/v1/';
const formatNumber = new Intl.NumberFormat('en-BD', { maximumFractionDigits: 2 });
const formatDecimal = new Intl.NumberFormat('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const bdt = amount => 'BDT ' + (Number.isInteger(amount) ? formatNumber : formatDecimal).format(amount);

const products = [
  { id: 'travel', name: 'Travel Insurance', path: 'travel-insurance/business-holidays', intro: 'Business & Holidays coverage for one traveller.', remote: true },
  { id: 'motor', name: 'Motor Insurance', path: 'motor-insurance', intro: 'Comprehensive coverage for a private-use vehicle.', remote: true },
  { id: 'ppa', name: 'Peoples Personal Accident', path: 'peoples-personal-accident', intro: 'One year of individual accident coverage, up to BDT 100,000.' },
  { id: 'nibedita', name: 'Nibedita', path: 'nibedita/nibedita-eco', intro: 'Choose a plan and its available sum insured.', remote: true },
  { id: 'pet', name: 'Pet Insurance', path: 'pet-insurance/cat-insurance', intro: 'Compare annual plans for cats and dogs.' }
];

const travelPeriods = [14, 21, 28, 35, 47, 60, 75, 90, 120, 147, 180];
const nibeditaPlans = {
  eco: [50000, 100000, 150000, 200000],
  plus: [500000, 1000000, 2000000, 3000000, 4000000, 5000000],
  regular: [100000, 200000, 300000, 400000, 500000, 600000, 700000, 800000, 900000, 1000000]
};
const petPlans = {
  cat: [[10000, 1035], [20000, 2070], [30000, 3105]],
  dog: [[20000, 2070], [40000, 4140], [80000, 8280]]
};
const motorOptions = [
  ['riot_and_strike', 'Riot and strike'],
  ['earthquake', 'Earthquake'],
  ['flood_and_cyclone', 'Flood and cyclone'],
  ['tax_free_vehicle', 'Tax-free vehicle'],
  ['avls_discount', 'AVLS discount']
];

function dateValue(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Use a sample birth date for the selected age without collecting an actual date of birth.
function birthDateForAge(age) {
  const date = new Date();
  return dateValue(new Date(date.getFullYear() - age, date.getMonth(), 1));
}

function field(id, label, control) {
  return `<div class="premium-calculator-field"><label for="${id}">${label}</label>${control}</div>`;
}

function select(id, label, choices, properties = '') {
  const options = choices.map(([value, name]) => `<option value="${value}">${name}</option>`).join('');
  return field(id, label, `<select id="${id}" name="${id}" ${properties}>${options}</select>`);
}

function input(id, label, type, properties) {
  return field(id, label, `<input id="${id}" name="${id}" type="${type}" ${properties}>`);
}

function range(id, label, min, max, value, caption) {
  return `<div class="premium-calculator-field">
    <div class="premium-calculator-range-caption">
      <label for="${id}">${label}</label>
      <output for="${id}" aria-live="off">${caption}</output>
    </div>
    <input id="${id}" name="${id}" type="range" min="${min}" max="${max}" value="${value}" aria-valuetext="${caption}">
  </div>`;
}

function ageRange(id, min, max) {
  return range(id, 'Age', min, max, 30, '30 years');
}

function renderFields(id) {
  const today = dateValue();
  switch (id) {
    case 'travel':
      return [
        `<div class="premium-calculator-field travel-destinations">
          <span id="travel-destinations-label">Destinations</span>
          <p data-destination-status role="status">Loading destinations…</p>
          <details data-destination-picker hidden>
            <summary aria-labelledby="travel-destinations-label travel-destinations-count">
              <span id="travel-destinations-count">Select destinations</span>
            </summary>
            <div class="travel-destination-menu">
              <label for="travel-country-search">Search countries</label>
              <input id="travel-country-search" type="search" placeholder="Search by country name" autocomplete="off">
              <div class="travel-destination-list" role="group" aria-label="Destination countries"></div>
              <p data-destination-empty role="status" hidden>No matching countries.</p>
            </div>
          </details>
          <ul class="travel-selected-countries" aria-label="Selected destinations" hidden></ul>
        </div>`,
        input('travel-date', 'Departure date', 'date', `min="${today}" value="${today}" required`),
        ageRange('travel-age', 1, 99),
        range('travel-period', 'Coverage period', 0, travelPeriods.length - 1, 0, '14 days')
      ].join('');
    case 'motor':
      return [
        select('motor-vehicle', 'Vehicle type', [['', 'Loading vehicle types…']], 'disabled required'),
        input('motor-value', 'Market value (BDT)', 'number', 'min="1" step="1" placeholder="e.g. 1500000" required'),
        select('motor-unit', 'Vehicle capacity unit', [['CC', 'CC'], ['TON', 'Ton'], ['SEAT', 'Seat'], ['NA', 'Not applicable']]),
        input('motor-capacity', 'Capacity value', 'number', 'min="0.01" step="any" placeholder="e.g. 1500" required'),
        input('motor-date', 'Policy start date', 'date', `min="${today}" value="${today}" required`),
        `<details class="premium-calculator-field-wide">
          <summary>Occupants, coverage and discounts</summary>
          <div class="premium-calculator-fields" data-motor-occupants>
            ${input('motor-passengers', 'Passengers', 'number', 'min="0" value="0" required')}
            ${input('motor-drivers', 'Drivers', 'number', 'min="1" value="1" required')}
            ${input('motor-helpers', 'Helpers', 'number', 'min="0" value="0" required')}
          </div>
          <fieldset class="premium-calculator-checks">
            <legend>Coverage and discounts</legend>
            ${motorOptions.map(([name, label]) => `<label><input type="checkbox" name="${name}"> ${label}</label>`).join('')}
          </fieldset>
        </details>`
      ].join('');
    case 'ppa':
      return `<div class="premium-calculator-field-wide premium-calculator-eligibility">
        <p>Age eligibility</p>
        <strong>18–65 years only</strong>
      </div>`;
    case 'nibedita':
      return [
        select('nibedita-plan', 'Plan', [['eco', 'Nibedita Eco'], ['plus', 'Nibedita Plus'], ['regular', 'Nibedita Regular']]),
        ageRange('nibedita-age', 18, 65),
        range('nibedita-cover', 'Sum insured', 0, nibeditaPlans.eco.length - 1, 0, bdt(nibeditaPlans.eco[0]))
      ].join('');
    case 'pet':
      return [
        select('pet-kind', 'Pet', [['cat', 'Cat'], ['dog', 'Dog']]),
        range('pet-cover', 'Coverage limit', 0, 2, 0, 'Plan A · ' + bdt(petPlans.cat[0][0]))
      ].join('');
  }
}

function renderResult(product) {
  return `<div class="premium-calculator-result">
    <div aria-live="polite" aria-atomic="true">
      <h3>${product.remote ? 'Estimated premium' : 'Annual premium'}</h3>
      <p class="premium-calculator-amount" data-amount>—</p>
      <p class="premium-calculator-note" data-note></p>
      <dl class="premium-calculator-breakdown" data-breakdown hidden></dl>
    </div>
    ${product.remote ? '<button type="submit" class="premium-calculator-estimate">Calculate premium</button>' : ''}
    <a href="${productPage}${product.path}/" data-product-link>View product details</a>
  </div>`;
}

export function renderPremiumCalculator() {
  return `<section class="premium-calculator container" aria-labelledby="premium-calculator-title">
    <div class="premium-calculator-card">
      <header class="premium-calculator-header">
        <h2 id="premium-calculator-title">Premium Calculator</h2>
        <p>Choose a product to check its premium.</p>
      </header>
      <div class="premium-calculator-products" role="group" aria-label="Insurance products">
        ${products.map(({ id, name }, index) => `<button type="button" data-premium-product="${id}"
          aria-controls="premium-panel-${id}" aria-pressed="${index === 0}">${name}</button>`).join('')}
      </div>
      <div class="premium-calculator-field premium-calculator-product-picker">
        <label for="premium-product-select">Insurance product</label>
        <select id="premium-product-select">
          ${products.map(({ id, name }) => `<option value="${id}">${name}</option>`).join('')}
        </select>
      </div>
      ${products.map((product, index) => `
        <form class="premium-calculator-panel" id="premium-panel-${product.id}" aria-label="${product.name}" ${index ? 'hidden' : ''}>
          <div>
            <h3>${product.name}</h3>
            <p class="premium-calculator-intro">${product.intro}</p>
            <div class="premium-calculator-fields">${renderFields(product.id)}</div>
          </div>
          ${renderResult(product)}
        </form>`).join('')}
    </div>
  </section>`;
}

async function request(path, payload) {
  const response = await fetch(api + path, {
    headers: { Accept: 'application/json', ...(payload && { 'Content-Type': 'application/json' }) },
    ...(payload && { method: 'POST', body: JSON.stringify(payload) }),
    signal: AbortSignal.timeout(12000)
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.status !== 'success') {
    throw new Error(response.status === 422 && result?.message
      ? result.message : 'The staging service could not return a result.');
  }
  return result.data;
}

function setResult(form, note, total, components = {}) {
  const breakdown = form.querySelector('[data-breakdown]');
  form.querySelector('[data-amount]').textContent = total == null ? '—' : bdt(total);
  form.querySelector('[data-note]').textContent = note;
  breakdown.replaceChildren();
  for (const [label, amount] of Object.entries(components)) {
    if (amount == null || !Number.isFinite(Number(amount))) continue;
    const row = document.createElement('div');
    const title = document.createElement('dt');
    const value = document.createElement('dd');
    title.textContent = label;
    value.textContent = bdt(Number(amount));
    row.append(title, value);
    breakdown.append(row);
  }
  breakdown.hidden = !breakdown.childElementCount;
}

function initTravelDestinations(form) {
  const picker = form.querySelector('[data-destination-picker]');
  const status = form.querySelector('[data-destination-status]');
  const summary = picker.querySelector('summary');
  const count = summary.querySelector('span');
  const search = picker.querySelector('input');
  const list = picker.querySelector('.travel-destination-list');
  const empty = picker.querySelector('[data-destination-empty]');
  const selected = form.querySelector('.travel-selected-countries');
  const aliases = { USA: 'United States', 'United Kingdom': 'UK', 'United Arab Emirates': 'UAE' };
  const normalize = name => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

  search.addEventListener('keydown', event => {
    if (event.key === 'Enter') event.preventDefault();
  });
  search.addEventListener('input', () => {
    const query = normalize(search.value.trim());
    let matches = 0;
    for (const option of list.children) {
      option.hidden = !option.dataset.search.includes(query);
      if (!option.hidden) matches++;
    }
    empty.hidden = matches > 0;
    list.scrollTop = 0;
  });

  list.addEventListener('input', () => {
    const checked = [...list.querySelectorAll('input:checked')];
    count.textContent = checked.length
      ? checked.length + (checked.length === 1 ? ' country selected' : ' countries selected')
      : 'Select destinations';
    selected.replaceChildren(...checked.map(checkbox => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const name = checkbox.parentElement.textContent;
      button.type = 'button';
      button.textContent = name + ' ×';
      button.setAttribute('aria-label', 'Remove ' + name);
      button.addEventListener('click', () => {
        (picker.open ? search : summary).focus();
        checkbox.click();
      });
      item.append(button);
      return item;
    }));
    selected.hidden = !checked.length;
  });

  return {
    setOptions(rows) {
      list.replaceChildren(...rows.map(({ id, name }) => {
        const label = document.createElement('label');
        label.dataset.search = normalize(name + ' ' + (Object.hasOwn(aliases, name) ? aliases[name] : ''));
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'travel-country';
        checkbox.value = id;
        label.append(checkbox, document.createTextNode(name));
        return label;
      }));
      status.hidden = true;
      picker.hidden = false;
    },
    setError(message) {
      status.textContent = message;
    },
    requireSelection() {
      if (list.querySelector('input:checked')) return true;
      picker.open = true;
      search.focus();
      return false;
    }
  };
}

function syncPanel(form, id, changed) {
  const control = name => form.elements.namedItem(name);
  const value = name => control(name).value;
  function labelRange(name, caption) {
    form.querySelector(`output[for="${name}"]`).value = caption;
    control(name).setAttribute('aria-valuetext', caption);
  }

  if (changed?.name.endsWith('-age')) labelRange(changed.name, changed.value + ' years');
  if (id === 'travel') labelRange('travel-period', travelPeriods[value('travel-period')] + ' days');

  if (id === 'motor') {
    const capacity = control('motor-capacity');
    const usesCapacity = value('motor-unit') !== 'NA';
    capacity.disabled = !usesCapacity;
    capacity.closest('.premium-calculator-field').hidden = !usesCapacity;
    const motorcycle = value('motor-vehicle') === '1';
    const occupants = form.querySelector('[data-motor-occupants]');
    occupants.hidden = motorcycle;
    occupants.querySelectorAll('input').forEach(input => { input.disabled = motorcycle; });
  }

  if (id === 'nibedita') {
    const plan = value('nibedita-plan');
    const cover = control('nibedita-cover');
    cover.max = nibeditaPlans[plan].length - 1;
    if (changed?.name === 'nibedita-plan') cover.value = 0;
    labelRange('nibedita-cover', bdt(nibeditaPlans[plan][cover.value]));
    form.querySelector('[data-product-link]').href = productPage + 'nibedita/nibedita-' + plan + '/';
  }

  if (id === 'ppa' && !changed) {
    setResult(form, 'Same rate across the eligible age range.', 69, { 'Base premium': 60, VAT: 9 });
  }

  if (id === 'pet') {
    const pet = value('pet-kind');
    const plan = Number(value('pet-cover'));
    const [coverage, total] = petPlans[pet][plan];
    labelRange('pet-cover', 'Plan ' + 'ABC'[plan] + ' · ' + bdt(coverage));
    setResult(form, 'Published staging rate per year.', total);
    form.querySelector('[data-product-link]').href = productPage + 'pet-insurance/' + pet + '-insurance/';
  }
}

async function remoteQuote(id, form) {
  const fields = new FormData(form);
  const number = name => Number(fields.get(name));
  if (id === 'travel') {
    const result = await request('travel-insurance/quotation', [{
      travel_type: 'BNH',
      countries: fields.getAll('travel-country').map(Number),
      coverage_period: travelPeriods[number('travel-period')],
      departure_date: fields.get('travel-date'),
      date_of_birth: birthDateForAge(number('travel-age'))
    }]);
    return result.premium_calculation;
  }
  if (id === 'nibedita') {
    const plan = fields.get('nibedita-plan');
    return request('health-insurance/quotation', {
      product_code: 'NIBEDITA_' + plan.toUpperCase(),
      sum_insured: nibeditaPlans[plan][number('nibedita-cover')],
      date_of_birth: birthDateForAge(number('nibedita-age'))
    });
  }
  const result = await request('motor-insurance/quotation', {
    policy_start_date: fields.get('motor-date'),
    sum_insured: number('motor-value'),
    mtr_vehicle_id: number('motor-vehicle'),
    cc_or_ton: fields.get('motor-unit'),
    cc_or_ton_value: number('motor-capacity'),
    no_of_passenger: number('motor-passengers'),
    no_of_driver: number('motor-drivers'),
    no_of_helper: number('motor-helpers'),
    ...Object.fromEntries(motorOptions.map(([name]) => [name, fields.has(name)]))
  });
  return Array.isArray(result) ? result[0] : result;
}

const pendingCopy = {
  travel: 'Staging estimate based on one traveller’s age and trip details.',
  motor: 'Staging estimate based on the selected vehicle and coverage.',
  nibedita: 'Staging estimate based on plan, coverage and age.'
};

function travelCountries(data) {
  const countries = new Map();
  for (const { id, name } of data) {
    const label = name.trim();
    const key = label.toLowerCase();
    if (key && key !== 'bangladesh' && !countries.has(key)) countries.set(key, { id, name: label });
  }
  return [...countries.values()].sort((a, b) => a.name.localeCompare(b.name));
}

const lookupOptions = {
  travel: {
    endpoint: 'travel-insurance/countries', errorLabel: 'Destinations unavailable.',
    getOptions: travelCountries
  },
  motor: {
    name: 'motor-vehicle', endpoint: 'motor-insurance/pre-requisites',
    prompt: 'Select vehicle type', errorLabel: 'Vehicle types unavailable',
    getOptions: data => data.vehicle_types
  }
};

export function initPremiumCalculator(calculator) {
  const activate = [];
  const productSelect = calculator.querySelector('#premium-product-select');

  function selectProduct(id) {
    productSelect.value = id;
    activate.forEach((toggle, index) => toggle(products[index].id === id));
  }

  productSelect.addEventListener('change', () => selectProduct(productSelect.value));

  for (const { id, remote } of products) {
    const form = calculator.querySelector('#premium-panel-' + id);
    const button = calculator.querySelector(`[data-premium-product="${id}"]`);
    const quoteButton = form.querySelector('[type="submit"]');
    const lookup = lookupOptions[id];
    const destinations = id === 'travel' ? initTravelDestinations(form) : null;
    let revision = 0;
    let optionsLoaded = false;
    let loading = false;

    syncPanel(form, id);
    if (remote) setResult(form, pendingCopy[id]);

    async function loadOptions() {
      if (!lookup || optionsLoaded || loading) return;
      const { name, endpoint, prompt, errorLabel, getOptions } = lookup;
      const select = destinations ? null : form.elements.namedItem(name);
      loading = true;
      quoteButton.disabled = true;
      try {
        const rows = getOptions(await request(endpoint));
        if (!rows.length) throw new Error();
        if (destinations) {
          destinations.setOptions(rows);
        } else {
          select.replaceChildren(new Option(prompt, ''), ...rows.map(row => new Option(row.name, row.id)));
          select.disabled = false;
        }
        optionsLoaded = true;
        quoteButton.textContent = 'Calculate premium';
        setResult(form, pendingCopy[id]);
      } catch {
        if (destinations) destinations.setError(errorLabel);
        else select.replaceChildren(new Option(errorLabel, ''));
        quoteButton.textContent = 'Retry loading options';
        setResult(form, 'Try again or check pricing on the staging product page.');
      } finally {
        loading = false;
        quoteButton.disabled = false;
        quoteButton.formNoValidate = !optionsLoaded;
      }
    }

    activate.push(selected => {
      button.setAttribute('aria-pressed', String(selected));
      form.hidden = !selected;
      if (selected) loadOptions();
    });
    button.addEventListener('click', () => selectProduct(id));

    form.addEventListener('input', event => {
      if (event.target.id === 'travel-country-search') return;
      syncPanel(form, id, event.target);
      if (!remote || loading || (lookup && !optionsLoaded)) return;
      revision += 1;
      quoteButton.disabled = false;
      setResult(form, pendingCopy[id]);
    });

    form.addEventListener('invalid', event => {
      const details = event.target.closest('details');
      if (details) details.open = true;
    }, true);

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!remote) return;
      if (lookup && !optionsLoaded) {
        await loadOptions();
        return;
      }
      if (destinations && !destinations.requireSelection()) {
        setResult(form, 'Select at least one destination to calculate a premium.');
        return;
      }
      const current = ++revision;
      quoteButton.disabled = true;
      setResult(form, 'Calculating premium…');
      try {
        const quote = await remoteQuote(id, form);
        if (current !== revision) return;
        const total = Number(quote?.gross_premium);
        if (!Number.isFinite(total) || total <= 0) throw new Error('The staging service returned no premium.');
        setResult(form, 'Staging estimate. Confirm the payable amount on the product page.', total, {
          'Net premium': quote.net_premium,
          VAT: quote.vat,
          'Stamp duty': quote.stamp_duty
        });
      } catch (error) {
        if (current !== revision) return;
        const message = error instanceof TypeError || error.name === 'TimeoutError'
          ? 'Could not reach staging. Try again or open the product page.'
          : error.message;
        setResult(form, message);
      } finally {
        if (current === revision) quoteButton.disabled = false;
      }
    });
  }

  selectProduct(products[0].id);
}
