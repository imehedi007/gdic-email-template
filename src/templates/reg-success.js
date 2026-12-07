import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getRegistrationSuccessEmail(data = TEMPLATES_DATA["registration-success"]) {
  const bodyHtml = `
    ${buildEmailStatus({ tone: "success", title: "Welcome to Green Delta Insurance PLC!" })}
    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 24px 0; font-family: ${EMAIL_FONT_FAMILY};">
      Your account registration has been successfully completed. You now have full access to Bangladesh's leading digital insurance portal to manage policies, file instant claims, and purchase coverage.
    </p>

    <!-- Account Details Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border: 1px solid #B9D5F0; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74; width: 40%;">User Account ID</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.userId}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74;">Registered Email</td>
        <td style="padding: 6px 0; font-size: 14px; color: #001D3D; word-wrap: break-word; overflow-wrap: anywhere; word-break: break-all;">${data.registeredEmail}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74;">Registered Phone</td>
        <td style="padding: 6px 0; font-size: 14px; color: #001D3D;">${data.phone}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74;">Registration Date</td>
        <td style="padding: 6px 0; font-size: 14px; color: #001D3D;">${data.registrationDate}</td>
      </tr>
    </table>

    <!-- Portal Login Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.portalUrl, "Log In to Customer Portal →")}
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #0A3B74; line-height: 1.5; margin: 0; font-family: ${EMAIL_FONT_FAMILY};">
      Thank you for placing your trust in Green Delta Insurance PLC — AAA Credit Rated Non-Life Insurance Leader in Bangladesh.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Welcome ${data.customerName}! Your Green Delta Insurance account registration is successful.`,
    headerBadge: "Account Active",
    bodyHtml
  });
}

export function getRegistrationSuccessSms(data = TEMPLATES_DATA["registration-success"]) {
  return data.smsMessage;
}
