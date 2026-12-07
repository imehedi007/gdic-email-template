import { BRAND_DATA } from '../data/templates-data.js';

const EMAIL_FALLBACK_FAMILY = "Arial, Helvetica, 'Nirmala UI', sans-serif";
export const EMAIL_FONT_FAMILY = "'Anek Bangla', " + EMAIL_FALLBACK_FAMILY;

const statusColors = {
  success: {
    background: "#ECFDF5", text: "#065F46", border: "#A7F3D0", accent: "#065F46",
    dark: { background: "#123328", text: "#B7F4D5", border: "#285946", accent: "#6AD4A2" }
  },
  failure: {
    background: "#FEF2F2", text: "#991B1B", border: "#FECACA", accent: "#991B1B",
    dark: { background: "#3D2025", text: "#FFC9CE", border: "#6C3740", accent: "#F18A94" }
  },
  warning: {
    background: "#FFF8E5", text: "#001D3D", border: "#FFE08A", accent: "#F2A900",
    dark: { background: "#3F2F12", text: "#FFE3A0", border: "#735727", accent: "#F2A900" }
  },
  information: {
    background: "#EBF3FA", text: "#001D3D", border: "#B9D5F0", accent: "#0A3B74",
    dark: { background: "#102D4A", text: "#D4E9FF", border: "#285479", accent: "#79B7EE" }
  }
};

function darkModeStyles(prefix = "") {
  const statusStyles = Object.entries(statusColors).map(([tone, { dark }]) => {
    const panel = `${prefix}.email-status-${tone}`;
    return `
      ${panel} {
        background-color: ${dark.background} !important;
        border-color: ${dark.border} !important;
        border-bottom-color: ${dark.accent} !important;
      }
      ${panel} h1, ${panel} .email-status-description { color: ${dark.text} !important; }`;
  }).join("");
  return `
      ${prefix}.email-bg { background-color: #001D3D !important; }
      ${prefix}.email-card { border-color: #0A3B74 !important; }
      ${statusStyles}`;
}

export function buildEmailStatus({ tone, title, descriptionHtml = "", contentHtml = "" }) {
  const { background, text, border, accent } = statusColors[tone];
  return `<table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="email-status" style="margin-bottom: 24px;">
    <tr>
      <td class="email-status-${tone}" align="center" bgcolor="${background}" style="padding: 20px 16px; background-color: ${background}; color: ${text}; border: 1px solid ${border}; border-bottom: 4px solid ${accent}; border-radius: 8px; font-family: ${EMAIL_FONT_FAMILY};">
        <h1 style="margin: 0; color: ${text}; font-size: 24px; line-height: 1.25; font-weight: 700;">${title}</h1>
        ${descriptionHtml ? `<p class="email-status-description" style="margin: 6px 0 0; color: ${text}; font-size: 14px; line-height: 1.5;">${descriptionHtml}</p>` : ""}
        ${contentHtml ? `<div style="margin-top: 12px;">${contentHtml}</div>` : ""}
      </td>
    </tr>
  </table>`;
}

export function buildEmailButton(href, label, { accent = false } = {}) {
  const background = accent ? "#F2A900" : "#0A3B74";
  const text = accent ? "#001D3D" : "#EBF3FA";
  return `<table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="display: inline-table;">
    <tr>
      <td align="center" bgcolor="${background}" style="background-color: ${background}; border-radius: 6px; mso-padding-alt: 12px 20px;">
        <a href="${href}" style="color: ${text}; display: block; padding: 12px 20px; mso-padding-alt: 0; font-family: ${EMAIL_FONT_FAMILY}; font-size: 14px; line-height: 1.4; font-weight: 600; text-decoration: none;">${label}</a>
      </td>
    </tr>
  </table>`;
}

/**
 * Shared Outlook-Compatible HTML Email Container Shell
 * Enforces 600px table layout, bulletproof typography, inline styles, and corporate footer.
 */
export function buildEmailShell({ preheaderText = "", headerTitle = "", headerBadge = "", bodyHtml = "", extraStyles = "" }) {
  const localLogo = "./assets/logo2.png";
  const logoSrc = globalThis.location?.protocol === "https:"
    ? new URL(localLogo, globalThis.location.href).href
    : localLogo;

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${BRAND_DATA.companyName}</title>
  <!--[if !mso]><!-->
  <link href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400;500;600;700&amp;display=swap" rel="stylesheet" type="text/css" />
  <!--<![endif]-->
  <!--[if mso]>
  <style type="text/css">
    table {border-collapse: collapse; border-spacing: 0; margin: 0;}
    body, table, td, div, p, a, span, h1, h2, strong, em {font-family: ${EMAIL_FALLBACK_FAMILY} !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    /* Email Reset & Base Rules */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }
    
    /* Responsive Media Queries */
    @media only screen and (max-width: 620px) {
      .email-padding { padding-left: 16px !important; padding-right: 16px !important; }
    }

  </style>
  <style type="text/css">
    @media (prefers-color-scheme: dark) {${darkModeStyles()}
    }
    ${darkModeStyles("[data-ogsc] ")}
    ${darkModeStyles("[data-ogsb] ")}
  </style>
  ${extraStyles ? `<style type="text/css">${extraStyles}</style>` : ""}
</head>
<body style="margin: 0; padding: 0; background-color: #EBF3FA; color: #001D3D; font-family: ${EMAIL_FONT_FAMILY};">

  <!-- Hidden Preheader Text -->
  <div style="display: none; font-size: 1px; color: #F2F7FC; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all;">
    ${preheaderText}
  </div>

  <!-- Outer Email Container Table -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="email-bg" bgcolor="#EBF3FA" style="background-color: #EBF3FA;">
    <tr>
      <td align="center" valign="top" style="padding: 24px 0;">
        <!--[if mso]>
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="600" align="center" style="width: 600px;">
          <tr><td>
        <![endif]-->

        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="email-card" bgcolor="#F2F7FC" style="width: 100%; max-width: 600px; table-layout: fixed; background-color: #F2F7FC; color: #001D3D; font-family: ${EMAIL_FONT_FAMILY}; border-radius: 8px; overflow: hidden; border: 1px solid #B9D5F0; box-shadow: 0 4px 12px rgba(0, 29, 61, 0.08);">
          
          <!-- Corporate Header Bar -->
          <tr>
            <td align="center" bgcolor="#001D3D" style="background-color: #001D3D; padding: 18px 20px; border-bottom: 4px solid #F2A900;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" style="color: #EBF3FA; font-family: ${EMAIL_FONT_FAMILY};">
                    <!-- Official White Logo Asset -->
                    <img src="${logoSrc}" alt="Green Delta Insurance PLC" width="180" style="width: 180px; max-width: 100%; height: auto; display: block;" />
                  </td>
                </tr>
                ${headerBadge ? `
                <tr>
                  <td align="center" style="padding-top: 8px; font-family: ${EMAIL_FONT_FAMILY};">
                    <span style="background-color: #001D3D; color: #F2A900; border: 1px solid #F2A900; font-size: 12px; line-height: 1.5; font-weight: 700; padding: 3px 10px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em; display: inline-block;">
                      ${headerBadge}
                    </span>
                  </td>
                </tr>
                ` : ''}
              </table>
            </td>
          </tr>

          <!-- Main Body Content Section -->
          <tr>
            <td align="left" class="email-padding" bgcolor="#F2F7FC" style="padding: 32px 20px 24px; background-color: #F2F7FC; color: #001D3D; font-family: ${EMAIL_FONT_FAMILY}; font-size: 16px; line-height: 1.5; word-wrap: break-word;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Corporate Footer Bar -->
          <tr>
            <td align="center" class="email-footer" bgcolor="#EBF3FA" style="background-color: #EBF3FA; padding: 24px 20px; border-top: 1px solid #B9D5F0; font-size: 12px; color: #0A3B74; line-height: 1.6;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" style="font-family: ${EMAIL_FONT_FAMILY}; font-size: 12px; color: #0A3B74; line-height: 1.5;">
                    <strong style="color: #001D3D;">${BRAND_DATA.companyName}</strong> — ${BRAND_DATA.established}<br />
                    ${BRAND_DATA.address}<br />
                    ${BRAND_DATA.idraNotice}<br />
                    <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #B9D5F0;">
                      Need help? Call 24/7 Hotline: <strong style="color: #0A3B74;">${BRAND_DATA.hotline}</strong> | Email: <a href="mailto:${BRAND_DATA.supportEmail}" style="color: #0A3B74; text-decoration: underline;">${BRAND_DATA.supportEmail}</a>
                    </div>
                    <div style="margin-top: 10px; font-size: 12px; color: #0A3B74;">
                      © 2026 ${BRAND_DATA.companyName}. All rights reserved.<br />
                      <a href="#" style="color: #0A3B74; text-decoration: underline;">Manage Notification Preferences</a> · <a href="#" style="color: #0A3B74; text-decoration: underline;">Unsubscribe</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!--[if mso]>
          </td></tr>
        </table>
        <![endif]-->

      </td>
    </tr>
  </table>

</body>
</html>`;
}
