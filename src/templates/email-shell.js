import { BRAND_DATA } from '../data/templates-data.js';

/**
 * Shared Outlook-Compatible HTML Email Container Shell
 * Enforces 600px table layout, bulletproof typography, inline styles, and corporate footer.
 */
export function buildEmailShell({ preheaderText = "", headerTitle = "", headerBadge = "", bodyHtml = "" }) {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${BRAND_DATA.companyName}</title>
  <!--[if mso]>
  <style type="text/css">
    table {border-collapse: collapse; border-spacing: 0; margin: 0;}
    div, td, a, span {font-family: Arial, sans-serif !important;}
  </style>
  <![endif]-->
  <style type="text/css">
    /* Email Reset & Base Rules */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #F8FAFC; }
    
    /* Responsive Media Queries */
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .email-padding { padding-left: 16px !important; padding-right: 16px !important; }
      .mobile-stack { display: block !important; width: 100% !important; box-sizing: border-box !important; }
      .mobile-text-center { text-align: center !important; }
      .mobile-padding-top { padding-top: 16px !important; }
      .mobile-font-lg { font-size: 20px !important; line-height: 26px !important; }
    }

    /* Dark Mode Preferences */
    @media (prefers-color-scheme: dark) {
      .email-bg { background-color: #0B132B !important; }
      .email-card { background-color: #162447 !important; color: #E2E8F0 !important; }
      .dark-text-white { color: #FFFFFF !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #F8FAFC; font-family: 'Plus Jakarta Sans', Arial, Helvetica, sans-serif;">

  <!-- Hidden Preheader Text -->
  <div style="display: none; font-size: 1px; color: #F8FAFC; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all;">
    ${preheaderText}
  </div>

  <!-- Outer Email Container Table -->
  <table border="0" cellpadding="0" cellspacing="0" width="100%" class="email-bg" style="background-color: #F8FAFC; padding: 24px 0;">
    <tr>
      <td align="center" valign="top">

        <!-- Main 600px Email Card -->
        <table border="0" cellpadding="0" cellspacing="0" width="600" class="email-container email-card" style="width: 600px; max-width: 600px; background-color: #FFFFFF; border-radius: 8px; overflow: hidden; border: 1px solid #E2E8F0; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
          
          <!-- Corporate Header Bar -->
          <tr>
            <td align="center" bgcolor="#001D3D" style="background-color: #001D3D; padding: 24px 20px; border-bottom: 4px solid #F2A900;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <!-- Official White Logo Asset -->
                    <img src="./assets/logo2.png" alt="Green Delta Insurance PLC" width="180" style="width: 180px; max-width: 180px; height: auto; display: block;" />
                    ${headerBadge ? `
                    <div style="margin-top: 10px;">
                      <span style="background-color: rgba(242, 169, 0, 0.15); color: #F2A900; border: 1px solid rgba(242, 169, 0, 0.4); font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em; display: inline-block;">
                        ${headerBadge}
                      </span>
                    </div>
                    ` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body Content Section -->
          <tr>
            <td align="left" class="email-padding" style="padding: 32px 32px 24px 32px; background-color: #FFFFFF;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Corporate Footer Bar -->
          <tr>
            <td align="center" bgcolor="#F1F5F9" style="background-color: #F1F5F9; padding: 24px 20px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #64748B; line-height: 1.6;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center" style="font-size: 12px; color: #64748B; line-height: 1.6;">
                    <strong style="color: #001D3D;">${BRAND_DATA.companyName}</strong> — ${BRAND_DATA.established}<br />
                    ${BRAND_DATA.address}<br />
                    ${BRAND_DATA.idraNotice}<br />
                    <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #CBD5E1;">
                      Need help? Call 24/7 Hotline: <strong style="color: #0A3B74;">${BRAND_DATA.hotline}</strong> | Email: <a href="mailto:${BRAND_DATA.supportEmail}" style="color: #0A3B74; text-decoration: underline;">${BRAND_DATA.supportEmail}</a>
                    </div>
                    <div style="margin-top: 10px; font-size: 11px; color: #94A3B8;">
                      © 2026 ${BRAND_DATA.companyName}. All rights reserved.<br />
                      <a href="#" style="color: #64748B; text-decoration: underline;">Manage Notification Preferences</a> · <a href="#" style="color: #64748B; text-decoration: underline;">Unsubscribe</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- End Main 600px Email Card -->

      </td>
    </tr>
  </table>

</body>
</html>`;
}
