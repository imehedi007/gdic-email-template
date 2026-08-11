import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getRegistrationFailedEmail(data = TEMPLATES_DATA["registration-failed"]) {
  const bodyHtml = `
    <h1 style="font-size: 20px; font-weight: bold; color: #001D3D; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Account Registration Verification Failed
    </h1>
    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 20px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      We were unable to verify your identity information during the online account registration process.
    </p>

    <!-- Verification Discrepancy Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 14px 16px; font-size: 14px; color: #334155; line-height: 1.5;">
          <strong style="color: #C47D00;">Verification Discrepancy Notice:</strong><br />
          ${data.failureReason}
        </td>
      </tr>
    </table>

    <!-- Verify Information CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.reuploadUrl}" style="background-color: #0A3B74; color: #FFFFFF; font-size: 15px; font-weight: bold; padding: 14px 32px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(10,59,116,0.2);">
            Review & Verify Information →
          </a>
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #64748B; line-height: 1.5; margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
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
