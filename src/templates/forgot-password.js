import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getForgotPasswordEmail(data = TEMPLATES_DATA["forgot-password"]) {
  const bodyHtml = `
    ${buildEmailStatus({ tone: "warning", title: "Reset Your Account Password" })}
    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 24px 0; font-family: ${EMAIL_FONT_FAMILY};">
      We received a request to reset the password for your Green Delta Insurance account associated with <strong>${data.email}</strong>.
    </p>

    <!-- Reset Password CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.resetUrl, "Reset Password Now →")}
        </td>
      </tr>
    </table>

    <!-- Expiration Warning Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 12px 16px; font-size: 13px; color: #001D3D; line-height: 1.5;">
          <strong style="color: #001D3D;">Link Expiration:</strong> This password reset link is valid for <strong>${data.expiryMinutes} minutes</strong> only. If you did not request this reset, no action is required and your password will remain unchanged.
        </td>
      </tr>
    </table>

    <p style="font-size: 12px; color: #0A3B74; line-height: 1.5; margin: 0; font-family: ${EMAIL_FONT_FAMILY};">
      If the button above does not work, copy and paste this URL into your web browser:<br />
      <a href="${data.resetUrl}" style="color: #0A3B74; word-wrap: break-word; overflow-wrap: anywhere; word-break: break-all;">${data.resetUrl}</a>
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
