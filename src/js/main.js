import { parseRoute } from './router.js';
import { renderTemplateGallery } from './gallery.js';
import { renderTemplateViewer } from './viewer.js';
import { initContrastCards } from './contrast.js';
import { initFontPairingTester } from './font-switcher.js';

// Load Google Fonts programmatically
function loadGoogleFonts() {
  if (document.getElementById('google-fonts-link')) return;
  const link = document.createElement('link');
  link.id = 'google-fonts-link';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&family=Montserrat:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap';
  document.head.appendChild(link);
}

// Router dispatcher
function handleRouting() {
  const route = parseRoute();
  const brandSection = document.getElementById("brand-exploration-view");
  const appRoot = document.getElementById("app-root");

  if (route.view === "brand") {
    if (brandSection) brandSection.style.display = "block";
    if (appRoot) appRoot.style.display = "none";
    initContrastCards();
    initFontPairingTester();
    window.scrollTo(0, 0);
  } else if (route.view === "template") {
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    renderTemplateViewer(route.id, route.type);
    window.scrollTo(0, 0);
  } else {
    // Gallery View
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    renderTemplateGallery();
    window.scrollTo(0, 0);
  }
}

// Mobile Menu Toggle Handler
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!toggleBtn || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove("active");
    toggleBtn.classList.remove("active");
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.contains("active");
    if (isOpen) {
      closeMenu();
    } else {
      navLinks.classList.add("active");
      toggleBtn.classList.add("active");
      toggleBtn.setAttribute("aria-expanded", "true");
    }
  });

  // Close when clicking any nav link
  const links = navLinks.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!toggleBtn.contains(e.target) && !navLinks.contains(e.target)) {
      closeMenu();
    }
  });
}

// DOM Initializer
document.addEventListener("DOMContentLoaded", () => {
  loadGoogleFonts();
  initMobileMenu();
  
  // Listen for hash route changes
  window.addEventListener("hashchange", handleRouting);

  // Initial route dispatch
  handleRouting();
});
