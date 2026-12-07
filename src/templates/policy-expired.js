import { BRAND_DATA, TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus } from './email-shell.js';

export function getPolicyExpiredEmail(data = TEMPLATES_DATA["policy-expired"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "failure",
      title: "Your Policy Has Expired",
      descriptionHtml: `Policy Reference: <strong>${data.policyNumber}</strong>`
    })}

    <p style="margin: 0 0 12px; font-size: 16px; line-height: 1.5;">Dear <strong>${data.customerName}</strong>,</p>
    <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.5;">You can review the details of your expired policy in the customer portal.</p>

    <h2 style="margin: 0 0 12px; color: #0A3B74; font-size: 20px; line-height: 1.35;">Policy Details</h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#EBF3FA" style="margin-bottom: 24px; background-color: #EBF3FA; font-size: 14px; color: #001D3D; border: 1px solid #B9D5F0; border-radius: 8px;">
      <tr>
        <th scope="row" align="left" width="40%" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0;">Insurance Type</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0;">${data.insuranceType}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px;">Expired On</th>
        <td style="padding: 10px 12px; font-weight: 700;">${data.expiryDate}</td>
      </tr>
    </table>

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td align="center">${buildEmailButton(data.portalUrl, "View Policy Details")}</td>
      </tr>
    </table>

    <p style="margin: 0; color: #0A3B74; font-size: 13px; line-height: 1.5;">
      For questions about this policy or help arranging new cover, call <strong>${BRAND_DATA.hotline}</strong> or email <a href="mailto:${BRAND_DATA.supportEmail}" style="color: #0A3B74; text-decoration: underline;">${BRAND_DATA.supportEmail}</a>.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Policy ${data.policyNumber} expired on ${data.expiryDate}. View your policy details.`,
    headerBadge: "Policy Expired",
    bodyHtml
  });
}

export function getPolicyExpiredSms(data = TEMPLATES_DATA["policy-expired"]) {
  return `GDIC: Policy ${data.policyNumber} expired on ${data.expiryDate}. View policy details: ${data.portalUrl}`;
}
