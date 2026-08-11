import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getRegistrationSuccessEmail(data = TEMPLATES_DATA["registration-success"]) {
  const bodyHtml = `
    <h1 style="font-size: 22px; font-weight: bold; color: #001D3D; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Welcome to Green Delta Insurance PLC! 🎉
    </h1>
    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 24px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Your account registration has been successfully completed. You now have full access to Bangladesh's leading digital insurance portal to manage policies, file instant claims, and purchase coverage.
    </p>

    <!-- Account Details Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border: 1px solid #B9D5F0; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B; width: 40%;">User Account ID</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.userId}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B;">Registered Email</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0F172A;">${data.registeredEmail}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B;">Registered Phone</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0F172A;">${data.phone}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B;">Registration Date</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0F172A;">${data.registrationDate}</td>
      </tr>
    </table>

    <!-- Portal Login Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.portalUrl}" style="background-color: #0A3B74; color: #FFFFFF; font-size: 15px; font-weight: bold; padding: 14px 32px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(10,59,116,0.2);">
            Log In to Customer Portal →
          </a>
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #64748B; line-height: 1.5; margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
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
