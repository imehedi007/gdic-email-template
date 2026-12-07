import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getPolicyIssuedEmail(data = TEMPLATES_DATA["policy-issued"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "success",
      title: "Official Policy Schedule Issued!",
      descriptionHtml: `Policy Reference: <strong>${data.policyNumber}</strong>`
    })}

    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 24px 0; font-family: ${EMAIL_FONT_FAMILY};">
      We are pleased to inform you that your official digital policy schedule for <strong>${data.insuranceType}</strong> has been generated and validated by our underwriting department.
    </p>

    <!-- Policy Highlights Table -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; border: 1px solid #B9D5F0; border-radius: 8px; overflow: hidden; background: #F2F7FC; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #0A3B74; width: 40%;">Policy Number</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.policyNumber}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #0A3B74;">Insurance Type</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #001D3D;">${data.insuranceType}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #0A3B74;">Sum Insured</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #B9D5F0; font-size: 14px; color: #001D3D; font-weight: bold;">${data.sumInsured}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-size: 14px; color: #0A3B74;">Coverage Period</td>
        <td style="padding: 12px 16px; font-size: 14px; color: #001D3D;">${data.effectiveDate}</td>
      </tr>
    </table>

    <!-- Download PDF CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.downloadUrl, "Download Digital Policy PDF →", { accent: true })}
        </td>
      </tr>
    </table>

    <!-- Attachment Notice -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border-left: 4px solid #0A3B74; border-radius: 0 6px 6px 0; margin-bottom: 20px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 12px 16px; font-size: 13px; color: #001D3D; line-height: 1.5;">
          <strong>Attachment Notice:</strong> The official signed policy document (PDF) is attached to this email and can also be downloaded anytime from your customer portal.
        </td>
      </tr>
    </table>
  `;

  return buildEmailShell({
    preheaderText: `Official Policy Schedule ${data.policyNumber} has been issued. Download PDF inside.`,
    headerBadge: "Policy Schedule",
    bodyHtml
  });
}

export function getPolicyIssuedSms(data = TEMPLATES_DATA["policy-issued"]) {
  return data.smsMessage;
}
