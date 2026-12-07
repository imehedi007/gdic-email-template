/**
 * WCAG 2.1 text contrast using the Brand page's sRGB color tokens.
 */
function getLuminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(channel => {
    const srgb = Number.parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function calculateContrast(first, second) {
  const a = getLuminance(first);
  const b = getLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function evaluateWcag(ratio) {
  if (ratio >= 7) return { label: "AAA for regular text", level: "pass" };
  if (ratio >= 4.5) return { label: "AA for regular text", level: "pass" };
  if (ratio >= 3) return { label: "AA for large text only", level: "caution" };
  return { label: "Fails AA for text", level: "fail" };
}

export function initContrastCards(brandSection) {
  const styles = getComputedStyle(brandSection);
  brandSection.querySelectorAll("[data-contrast-fg][data-contrast-bg]").forEach(example => {
    const foreground = styles.getPropertyValue("--color-" + example.dataset.contrastFg).trim();
    const background = styles.getPropertyValue("--color-" + example.dataset.contrastBg).trim();
    const ratio = calculateContrast(foreground, background);
    const { label, level } = evaluateWcag(ratio);
    const result = example.querySelector("[data-contrast-result]");
    result.textContent = ratio.toFixed(2) + ":1 · " + label;
    result.dataset.contrastLevel = level;

    const specimen = example.querySelector("[data-contrast-specimen]");
    if (specimen) {
      specimen.style.color = foreground;
      specimen.style.backgroundColor = background;
    }
  });
}
