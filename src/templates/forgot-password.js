import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getForgotPasswordEmail(data = TEMPLATES_DATA["forgot-password"]) {
  const bodyHtml = `
    <h1 style="font-size: 20px; font-weight: bold; color: #001D3D; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Reset Your Account Password
    </h1>
    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 24px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      We received a request to reset the password for your Green Delta Insurance account associated with <strong>${data.email}</strong>.
    </p>

    <!-- Reset Password CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.resetUrl}" style="background-color: #0A3B74; color: #FFFFFF; font-size: 15px; font-weight: bold; padding: 14px 32px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(10,59,116,0.2);">
            Reset Password Now →
          </a>
        </td>
      </tr>
    </table>

    <!-- Expiration Warning Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 12px 16px; font-size: 13px; color: #334155; line-height: 1.5;">
          ⏳ <strong style="color: #C47D00;">Link Expiration:</strong> This password reset link is valid for <strong>${data.expiryMinutes} minutes</strong> only. If you did not request this reset, no action is required and your password will remain unchanged.
        </td>
      </tr>
    </table>

    <p style="font-size: 12px; color: #64748B; line-height: 1.5; margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      If the button above does not work, copy and paste this URL into your web browser:<br />
      <a href="${data.resetUrl}" style="color: #0A3B74; word-break: break-all;">${data.resetUrl}</a>
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Reset your Green Delta Insurance password. Link valid for ${data.expiryMinutes} minutes.`,
    headerBadge: "Password Security",
    bodyHtml
  });
}

export function getForgotPasswordSms(data = TEMPLATES_DATA["forgot-password"]) {
  return data.smsMessage;
}
