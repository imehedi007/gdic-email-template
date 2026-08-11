/**
 * Dynamic Font Switcher & Pairing Tester
 */

export function initFontPairingTester() {
  const headingSelect = document.getElementById('heading-font-select');
  const bodySelect = document.getElementById('body-font-select');
  const previewHeading = document.getElementById('preview-heading');
  const previewBody = document.getElementById('preview-body');
  const headingTag = document.getElementById('preview-heading-tag');
  const bodyTag = document.getElementById('preview-body-tag');

  if (!headingSelect || !bodySelect) return;

  const fontFamilies = {
    'gotham': 'var(--font-gotham)',
    'inter': 'var(--font-inter)',
    'jakarta': 'var(--font-jakarta)',
    'dm-sans': 'var(--font-dm-sans)',
    'poppins': 'var(--font-poppins)',
    'ibm-plex': 'var(--font-ibm-plex)',
    'email-safe': 'var(--font-email-safe)'
  };

  const fontNames = {
    'gotham': 'Gotham / Montserrat',
    'inter': 'Inter',
    'jakarta': 'Plus Jakarta Sans',
    'dm-sans': 'DM Sans',
    'poppins': 'Poppins',
    'ibm-plex': 'IBM Plex Sans',
    'email-safe': 'Arial / System (Email Safe)'
  };

  function updatePairing() {
    const headingVal = headingSelect.value;
    const bodyVal = bodySelect.value;

    if (previewHeading) {
      previewHeading.style.fontFamily = fontFamilies[headingVal];
      if (headingTag) headingTag.textContent = fontNames[headingVal];
    }

    if (previewBody) {
      previewBody.style.fontFamily = fontFamilies[bodyVal];
      if (bodyTag) bodyTag.textContent = fontNames[bodyVal];
    }
  }

  headingSelect.addEventListener('change', updatePairing);
  bodySelect.addEventListener('change', updatePairing);

  // Quick preset buttons
  const presetButtons = document.querySelectorAll('[data-preset-h]');
  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const h = btn.getAttribute('data-preset-h');
      const b = btn.getAttribute('data-preset-b');
      headingSelect.value = h;
      bodySelect.value = b;
      updatePairing();
    });
  });

  // Initial calculation
  updatePairing();
}
