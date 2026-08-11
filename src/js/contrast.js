/**
 * WCAG 2.1 Relative Luminance & Contrast Ratio Calculator Utility
 * Compliant with W3C WCAG 2.1 Specifications
 */

// Helper to convert hex to RGB
function hexToRgb(hex) {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(char => char + char).join('');
  }
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

// Calculate relative luminance
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

// Calculate contrast ratio between two HEX colors
export function calculateContrast(hex1, hex2) {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  
  const ratio = (brightest + 0.05) / (darkest + 0.05);
  return Math.round(ratio * 100) / 100;
}

// Evaluate status according to WCAG 2.1 rules
export function evaluateWcag(ratio, isLargeText = false) {
  if (ratio >= 7.0) {
    return { status: 'PASS (AAA)', class: 'contrast-badge-pass-aaa', desc: 'Exceeds highest WCAG AAA standards for all text sizes.' };
  } else if (ratio >= 4.5) {
    return { status: 'PASS (AA)', class: 'contrast-badge-pass-aa', desc: 'Meets WCAG AA standards for body text and UI controls.' };
  } else if (ratio >= 3.0) {
    return { status: isLargeText ? 'PASS (AA Large)' : 'CAUTION', class: 'contrast-badge-caution', desc: isLargeText ? 'Meets WCAG AA for large text (≥18pt) only.' : 'Passes for large text/headings only. Avoid for body copy.' };
  } else {
    return { status: 'FAIL', class: 'contrast-badge-fail', desc: 'Fails WCAG 2.1 minimum accessibility threshold (<3.0:1).' };
  }
}

// Automatically calculate and populate all contrast cards in DOM
export function initContrastCards() {
  const cards = document.querySelectorAll(".contrast-card");
  cards.forEach(card => {
    const bg = card.getAttribute("data-bg-hex");
    const fg = card.getAttribute("data-fg-hex");
    if (!bg || !fg) return;

    card.style.backgroundColor = bg;
    card.style.color = fg;

    const ratio = calculateContrast(bg, fg);
    const evaluation = evaluateWcag(ratio);

    const ratioEl = card.querySelector(".contrast-ratio-val");
    const badgeEl = card.querySelector(".contrast-badge-pill");
    const descEl = card.querySelector(".contrast-desc");

    if (ratioEl) ratioEl.textContent = `${ratio.toFixed(2)} : 1`;
    if (badgeEl) {
      badgeEl.textContent = evaluation.status;
      badgeEl.className = `contrast-badge-pill ${evaluation.class}`;
    }
    if (descEl) descEl.textContent = evaluation.desc;
  });
}
