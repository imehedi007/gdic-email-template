import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getPolicyIssuedEmail(data = TEMPLATES_DATA["policy-issued"]) {
  const bodyHtml = `
    <!-- Top Success Banner -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #001D3D; border-radius: 8px; margin-bottom: 24px; text-align: center; border-bottom: 4px solid #F2A900; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 24px 20px; text-align: center; color: #FFFFFF;">
          <div style="font-size: 28px; line-height: 1; margin-bottom: 8px;">📜</div>
          <h1 style="color: #FFFFFF; font-size: 22px; font-weight: bold; margin: 0 0 6px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            Official Policy Schedule Issued!
          </h1>
          <p style="color: #E2E8F0; font-size: 14px; margin: 0;">
            Policy Reference: <strong>${data.policyNumber}</strong>
          </p>
        </td>
      </tr>
    </table>

    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 24px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      We are pleased to inform you that your official digital policy schedule for <strong>${data.insuranceType}</strong> has been generated and validated by our underwriting department.
    </p>

    <!-- Policy Highlights Table -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; background: #F8FAFC; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #64748B; width: 40%;">Policy Number</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.policyNumber}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #64748B;">Insurance Type</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #0F172A;">${data.insuranceType}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #64748B;">Sum Insured</td>
        <td style="padding: 12px 16px; border-bottom: 1px solid #E2E8F0; font-size: 14px; color: #0F172A; font-weight: bold;">${data.sumInsured}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-size: 14px; color: #64748B;">Coverage Period</td>
        <td style="padding: 12px 16px; font-size: 14px; color: #0F172A;">${data.effectiveDate}</td>
      </tr>
    </table>

    <!-- Download PDF CTA Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.downloadUrl}" style="background-color: #F2A900; color: #001D3D; font-size: 15px; font-weight: bold; padding: 14px 32px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(242,169,0,0.25);">
            📥 Download Digital Policy PDF →
          </a>
        </td>
      </tr>
    </table>

    <!-- Attachment Notice -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 20px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 12px 16px; font-size: 13px; color: #334155; line-height: 1.5;">
          📌 <strong>Attachment Notice:</strong> The official signed policy document (PDF) is attached to this email and can also be downloaded anytime from your customer portal.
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
