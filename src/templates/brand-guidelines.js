import { BRAND_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus } from './email-shell.js';

export function getBrandGuidelinesEmail() {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "information",
      title: "Green Delta Insurance PLC — Brand Guidelines",
      descriptionHtml: "Transactional Email & Communication Design System Standards"
    })}

    <!-- Core Palette Grid -->
    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      1. Approved Brand Color System
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td width="49%" style="padding: 10px; background: #0A3B74; color: #EBF3FA; font-size: 12px; font-weight: bold; text-align: center; border-radius: 4px;">
          Primary Blue<br />#0A3B74
        </td>
        <td style="width: 2%;"></td>
        <td width="49%" style="padding: 10px; background: #001D3D; color: #EBF3FA; font-size: 12px; font-weight: bold; text-align: center; border-radius: 4px;">
          Dark Navy<br />#001D3D
        </td>
      </tr>
      <tr>
        <td width="49%" style="padding: 10px; background: #F2A900; color: #001D3D; font-size: 12px; font-weight: bold; text-align: center; border-radius: 4px;">
          GDIC Yellow<br />#F2A900
        </td>
        <td style="width: 2%;"></td>
        <td width="49%" style="padding: 10px; background: #EBF3FA; color: #0A3B74; font-size: 12px; font-weight: bold; text-align: center; border-radius: 4px; border: 1px solid #B9D5F0;">
          Light Blue<br />#EBF3FA
        </td>
      </tr>
    </table>

    <!-- Typography Standard -->
    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      2. Approved Typography & Fallbacks
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F2F7FC; border: 1px solid #B9D5F0; border-radius: 6px; padding: 14px 16px; margin-bottom: 24px;">
      <tr>
        <td style="font-size: 13px; color: #001D3D; line-height: 1.6;">
          <strong>Primary and Secondary Typeface:</strong> Anek Bangla for Bangla and English.<br />
          <strong>Email Client Fallback:</strong> Arial, Helvetica, Nirmala UI, sans-serif.<br />
          <strong>Financial Values:</strong> Tabular figures (<code>font-feature-settings: "tnum" 1</code>) for BDT alignment.
        </td>
      </tr>
    </table>

    <!-- Component Buttons -->
    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      3. Action Buttons & Notice Cards
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td align="center" style="padding-bottom: 8px;">
          ${buildEmailButton("#", "Primary Button")}
        </td>
      </tr>
      <tr>
        <td align="center">
          ${buildEmailButton("#", "Yellow CTA Button", { accent: true })}
        </td>
      </tr>
    </table>
  `;

  return buildEmailShell({
    preheaderText: "Green Delta Insurance PLC Brand & Communication Design System Guidelines.",
    headerBadge: "Design System",
    bodyHtml
  });
}
