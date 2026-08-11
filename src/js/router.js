/**
 * Hash-Based SPA Router for Template Gallery & Viewer
 */

export function parseRoute() {
  const hash = window.location.hash || "#/";
  const cleanHash = hash.replace("#", "");

  if (cleanHash === "/" || cleanHash === "" || cleanHash === "/gallery") {
    return { view: "gallery", id: null, type: null };
  }

  if (cleanHash === "/brand") {
    return { view: "brand", id: null, type: null };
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
