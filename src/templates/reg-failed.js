import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getRegistrationFailedEmail(data = TEMPLATES_DATA["registration-failed"]) {
  const bodyHtml = `
    ${buildEmailStatus({ tone: "failure", title: "Account Registration Verification Failed" })}
    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 20px 0; font-family: ${EMAIL_FONT_FAMILY};">
      We were unable to verify your identity information during the online account registration process.
    </p>

    <!-- Verification Discrepancy Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 14px 16px; font-size: 14px; color: #001D3D; line-height: 1.5;">
          <strong style="color: #001D3D;">Verification Discrepancy Notice:</strong><br />
          ${data.failureReason}
        </td>
      </tr>
    </table>

    <!-- Verify Information CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.reuploadUrl, "Review & Verify Information →")}
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #0A3B74; line-height: 1.5; margin: 0; font-family: ${EMAIL_FONT_FAMILY};">
      Need immediate assistance? Please contact our compliance support desk at <strong>${data.supportContact}</strong> or visit any Green Delta Insurance branch.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Account registration verification failed for ${data.customerName}. Please review your information.`,
    headerBadge: "Verification Issue",
    bodyHtml
  });
}

export function getRegistrationFailedSms(data = TEMPLATES_DATA["registration-failed"]) {
  return data.smsMessage;
}
