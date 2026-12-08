import { parseRoute } from './router.js';
import { renderTemplateGallery } from './gallery.js';
import { renderTemplateViewer } from './viewer.js';
import { initContrastCards } from './contrast.js';
import { renderDocumentation } from './documentation.js';
import { renderDashboard } from './dashboard.js';

function updateNavigation(currentPath) {
  document.querySelectorAll("#nav-links a").forEach(link => {
    if (link.hash === currentPath) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function getGalleryPath(category) {
  return category && category !== "all" ? `#/gallery/${category.toLowerCase()}` : "#/";
}

let stopDocumentationTracking;

// Router dispatcher
function handleRouting() {
  stopDocumentationTracking?.();
  stopDocumentationTracking = undefined;

  const route = parseRoute();
  const brandSection = document.getElementById("brand-exploration-view");
  const appRoot = document.getElementById("app-root");
  const currentPath = route.view === "documentation" ? "#/documentation"
    : route.view === "dashboard" ? "#/dashboard"
    : route.view === "gallery" ? getGalleryPath(route.category) : window.location.hash;
  updateNavigation(currentPath);

  if (route.view === "brand") {
    if (brandSection) brandSection.style.display = "block";
    if (appRoot) appRoot.style.display = "none";
    if (brandSection) initContrastCards(brandSection);
    window.scrollTo(0, 0);
  } else if (route.view === "documentation") {
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    stopDocumentationTracking = renderDocumentation(route.section);
  } else if (route.view === "template") {
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    renderTemplateViewer(route.id, route.type);
    window.scrollTo(0, 0);
  } else if (route.view === "dashboard") {
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    renderDashboard(appRoot, route.section);
    window.scrollTo(0, 0);
  } else {
    // Gallery View
    if (brandSection) brandSection.style.display = "none";
    if (appRoot) appRoot.style.display = "block";
    renderTemplateGallery(route.category, category => {
      const path = getGalleryPath(category);
      window.history.replaceState(window.history.state, "", path);
      updateNavigation(path);
    });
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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

// DOM Initializer
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  
  // Listen for hash route changes
  window.addEventListener("hashchange", handleRouting);

  // Initial route dispatch
  handleRouting();
});
