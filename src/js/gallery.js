import { TEMPLATES_CATALOG, TEMPLATES_DATA } from '../data/templates-data.js';

export function renderTemplateGallery() {
  const container = document.getElementById("app-root");
  if (!container) return;

  container.innerHTML = `
    <!-- Hero Banner -->
    <section class="gallery-hero">
      <div class="container">
        <div class="gallery-hero-wrapper">
          <div class="gallery-hero-main">
            <div class="gallery-hero-pill">
              <span class="pulse-dot"></span> Transactional Communication System
            </div>
            <h1 class="gallery-title">
              Green Delta Insurance <span>PLC</span> — Template System
            </h1>
            <p class="gallery-subtitle">
              Enterprise Email & Transactional SMS template gallery for Green Delta Insurance PLC, Bangladesh. Engineered with W3C HTML table standards, Outlook desktop rendering, 2-minute OTP security, and reference-matched Purchase Confirmation.
            </p>
            
            <div class="hero-feature-tags">
              <span class="hero-tag">✉️ HTML Table Standard</span>
              <span class="hero-tag">💬 Paired SMS Messages</span>
              <span class="hero-tag">🔗 Resume Order Deep Links</span>
              <span class="hero-tag">🎨 Email & SMS Specific Branding</span>
            </div>
          </div>

          <!-- Hero Metrics Card -->
          <div class="hero-stats-card">
            <div class="stat-card-title">Template System Overview</div>
            <div class="stat-grid">
              <div class="stat-item">
                <span class="stat-num">8</span>
                <span class="stat-lbl">Email Templates</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">8</span>
                <span class="stat-lbl">SMS Previews</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">100%</span>
                <span class="stat-lbl">Mobile & Outlook</span>
              </div>
              <div class="stat-item">
                <span class="stat-num">WCAG 2.1</span>
                <span class="stat-lbl">AA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Content Container -->
    <div class="container">
      
      <!-- Filter Bar -->
      <div class="filter-bar">
        <div class="filter-tabs" id="category-filter-tabs">
          <button class="filter-btn active" data-filter="all">All Templates (8)</button>
          <button class="filter-btn" data-filter="Security">Security (2)</button>
          <button class="filter-btn" data-filter="Transaction">Transactions (2)</button>
          <button class="filter-btn" data-filter="Policy">Policy (2)</button>
          <button class="filter-btn" data-filter="Account">Account (2)</button>
        </div>

        <div style="display: flex; gap: 8px; align-items: center;">
          <input type="text" id="gallery-search" placeholder="Search templates..." class="form-input" style="padding: 6px 12px; width: 220px; font-size: 13px;" />
        </div>
      </div>

      <!-- Template Cards Grid -->
      <div class="gallery-grid" id="templates-grid">
        ${renderGalleryCards(TEMPLATES_CATALOG)}
      </div>

    </div>
  `;

  // Attach filter event listeners
  const tabs = document.querySelectorAll("#category-filter-tabs .filter-btn");
  const searchInput = document.getElementById("gallery-search");

  function filterCatalog() {
    const activeTab = document.querySelector("#category-filter-tabs .filter-btn.active");
    const category = activeTab ? activeTab.getAttribute("data-filter") : "all";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filtered = TEMPLATES_CATALOG.filter(item => {
      const matchCat = (category === "all") || (item.category === category);
      const matchQuery = !query || item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    const grid = document.getElementById("templates-grid");
    if (grid) {
      grid.innerHTML = renderGalleryCards(filtered);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      filterCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterCatalog);
  }
}

function renderGalleryCards(catalog) {
  if (!catalog || catalog.length === 0) {
    return `
      <div style="grid-column: 1 / -1; padding: 48px; text-align: center; color: #64748B; background: #FFF; border-radius: 8px;">
        No templates found matching your search.
      </div>
    `;
  }

  return catalog.map(item => {
    const sharedData = TEMPLATES_DATA[item.id] || {};
    return `
      <div class="template-card" data-category="${item.category}">
        <div>
          <div class="template-card-header">
            <span class="badge badge-blue">${item.category}</span>
            <span class="badge badge-gold">${item.badge}</span>
          </div>
          
          <h3 class="template-card-title">${item.title}</h3>
          <p class="template-card-desc">${item.description}</p>
        </div>

        <div>
          ${sharedData.emailSubject ? `
          <div style="background: var(--color-blue-subtle); padding: 8px 12px; border-radius: 6px; font-size: 11px; color: var(--color-slate-700); margin-bottom: 12px; font-family: monospace;">
            <strong>Subject:</strong> ${sharedData.emailSubject.substring(0, 48)}...
          </div>
          ` : ''}

          <div class="template-card-actions">
            ${item.hasEmail ? `
            <a href="#/templates/${item.id}/email" class="btn btn-primary">✉️ View Email Template</a>
            ` : ''}
            
            ${item.hasSms ? `
            <a href="#/templates/${item.id}/sms" class="btn btn-secondary">💬 View SMS Template</a>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }).join("");
}
