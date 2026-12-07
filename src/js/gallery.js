import { TEMPLATES_CATALOG } from '../data/templates-data.js';
import { initEmailSubjectCopy, renderEmailSubject } from './email-subject.js';
import { initPremiumCalculator, renderPremiumCalculator } from './premium-calculator.js';

const galleryFilters = [
  ["all", "All Templates"],
  ["Security", "Security"],
  ["Transaction", "Transactions"],
  ["Policy", "Policy"],
  ["Account", "Account"]
];

export function renderTemplateGallery(category = "all", onCategoryChange) {
  const container = document.getElementById("app-root");
  if (!container) return;

  container.innerHTML = `
    <section class="gallery-hero gallery-hero--calculator">
      <div class="container">
        <h1 class="gallery-title">Email <span>&amp;</span> SMS Template with Premium Calculator</h1>
        <p class="gallery-subtitle">Estimate insurance premiums and preview Green Delta Insurance PLC’s customer messages.</p>
      </div>
    </section>

    ${renderPremiumCalculator()}

    <section class="container template-gallery" aria-labelledby="template-gallery-title">
      <h2 id="template-gallery-title" class="template-gallery-title">Email &amp; SMS Templates</h2>
      
      <!-- Filter Bar -->
      <div class="filter-bar">
        <div class="filter-tabs" id="category-filter-tabs">
          ${galleryFilters.map(([filter, label]) => {
            const count = filter === "all" ? TEMPLATES_CATALOG.length
              : TEMPLATES_CATALOG.filter(({ category }) => category === filter).length;
            return `<button class="filter-btn" data-filter="${filter}">${label} (${count})</button>`;
          }).join("")}
        </div>

        <div style="display: flex; gap: 8px; align-items: center;">
          <input type="text" id="gallery-search" placeholder="Search templates..." class="form-input" style="padding: 6px 12px; width: 220px; font-size: 13px;" />
        </div>
      </div>

      <!-- Template Cards Grid -->
      <div class="gallery-grid" id="templates-grid">
      </div>
      <div class="gallery-copy-status" role="status"></div>

    </section>
  `;

  // Attach filter event listeners
  const tabs = document.querySelectorAll("#category-filter-tabs .filter-btn");
  const searchInput = document.getElementById("gallery-search");
  const grid = document.getElementById("templates-grid");
  const copyStatus = container.querySelector(".gallery-copy-status");

  function filterCatalog() {
    const activeTab = document.querySelector("#category-filter-tabs .filter-btn.active");
    const category = activeTab ? activeTab.getAttribute("data-filter") : "all";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filtered = TEMPLATES_CATALOG.filter(item => {
      const matchCat = (category === "all") || (item.category === category);
      const matchQuery = !query || item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (grid) {
      grid.innerHTML = renderGalleryCards(filtered);
    }
  }

  function selectCategory(category) {
    tabs.forEach(tab => {
      const selected = tab.dataset.filter === category;
      tab.classList.toggle("active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    filterCatalog();
  }

  selectCategory(category);

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      selectCategory(tab.dataset.filter);
      onCategoryChange?.(tab.dataset.filter);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterCatalog);
  }

  initEmailSubjectCopy(grid, copyStatus);
  initPremiumCalculator(container.querySelector(".premium-calculator"));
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
          ${renderEmailSubject(item.id)}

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
