import { BRAND_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getBrandGuidelinesEmail() {
  const bodyHtml = `
    <h1 style="font-size: 22px; font-weight: bold; color: #001D3D; margin: 0 0 8px 0;">
      Green Delta Insurance PLC — Brand Guidelines
    </h1>
    <p style="font-size: 14px; color: #64748B; margin: 0 0 24px 0;">
      Transactional Email & Communication Design System Standards
    </p>

    <!-- Core Palette Grid -->
    <h2 style="font-size: 15px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      1. Approved Brand Color System
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td style="padding: 10px; background: #0A3B74; color: #FFFFFF; font-size: 12px; font-weight: bold; width: 25%; text-align: center; border-radius: 4px;">
          Primary Blue<br />#0A3B74
        </td>
        <td style="width: 2%;"></td>
        <td style="padding: 10px; background: #001D3D; color: #FFFFFF; font-size: 12px; font-weight: bold; width: 25%; text-align: center; border-radius: 4px;">
          Dark Navy<br />#001D3D
        </td>
        <td style="width: 2%;"></td>
        <td style="padding: 10px; background: #F2A900; color: #001D3D; font-size: 12px; font-weight: bold; width: 25%; text-align: center; border-radius: 4px;">
          GDIC Yellow<br />#F2A900
        </td>
        <td style="width: 2%;"></td>
        <td style="padding: 10px; background: #EBF3FA; color: #0A3B74; font-size: 12px; font-weight: bold; width: 25%; text-align: center; border-radius: 4px; border: 1px solid #CBD5E1;">
          Light Blue<br />#EBF3FA
        </td>
      </tr>
    </table>

    <!-- Typography Standard -->
    <h2 style="font-size: 15px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      2. Approved Typography & Fallbacks
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 14px 16px; margin-bottom: 24px;">
      <tr>
        <td style="font-size: 13px; color: #334155; line-height: 1.6;">
          <strong>Web App Primary:</strong> <code>Plus Jakarta Sans</code> / <code>Inter</code><br />
          <strong>Email Fallback Stack:</strong> <code>"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif</code><br />
          <strong>Financial Values:</strong> Tabular figures (<code>font-feature-settings: "tnum" 1</code>) for BDT alignment.
        </td>
      </tr>
    </table>

    <!-- Component Buttons -->
    <h2 style="font-size: 15px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      3. Action Buttons & Notice Cards
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td align="center" style="padding-right: 8px;">
          <a href="#" style="background-color: #0A3B74; color: #FFFFFF; font-size: 13px; font-weight: bold; padding: 10px 20px; border-radius: 4px; text-decoration: none; display: inline-block;">Primary Button</a>
        </td>
        <td align="center">
          <a href="#" style="background-color: #F2A900; color: #001D3D; font-size: 13px; font-weight: bold; padding: 10px 20px; border-radius: 4px; text-decoration: none; display: inline-block;">Yellow CTA Button</a>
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
