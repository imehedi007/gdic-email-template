/**
 * Hash-Based SPA Router for Template Gallery & Viewer
 */

import { TEMPLATES_CATALOG } from '../data/templates-data.js';

export function parseRoute() {
  const hash = window.location.hash || "#/";
  const cleanHash = hash.replace("#", "");

  if (cleanHash === "/" || cleanHash === "" || cleanHash === "/gallery") {
    return { view: "gallery", id: null, type: null };
  }

  if (cleanHash === "/brand") {
    return { view: "brand", id: null, type: null };
  }

  const dashboardMatch = cleanHash.match(/^\/dashboard(?:\/(profile|policies|renewals|settings|register|registration-preview))?$/);
  if (dashboardMatch) return { view: "dashboard", section: dashboardMatch[1] };

  const documentationMatch = cleanHash.match(/^\/documentation(?:\/([a-z-]+))?$/);
  if (documentationMatch) {
    return { view: "documentation", section: documentationMatch[1] };
  }

  const categoryMatch = cleanHash.match(/^\/gallery\/([a-z]+)$/);
  if (categoryMatch) {
    const item = TEMPLATES_CATALOG.find(({ category }) => category.toLowerCase() === categoryMatch[1]);
    if (item) return { view: "gallery", id: null, type: null, category: item.category };
  }

  const templateMatch = cleanHash.match(/^\/templates\/([a-zA-Z0-9-]+)\/(email|sms)$/);
  if (templateMatch) {
    return {
      view: "template",
      id: templateMatch[1],
      type: templateMatch[2]
    };
  }

  return { view: "gallery", id: null, type: null };
}

export function navigateTo(path) {
  window.location.hash = `#${path}`;
}
