import { BRAND_DATA, TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus } from './email-shell.js';

const renewalMessages = {
  15: "Take a moment to review your policy details and renewal options ahead of the expiry date.",
  10: "If you plan to renew, review your policy details and check what information you’ll need before submitting your renewal.",
  5: "Your policy expiry date is approaching. If you plan to renew, review your options and submit your renewal before the current policy expires.",
  0: "Today is the last day of your current policy. If you plan to renew, review your options and submit your renewal before the policy expires."
};

function validateRenewalTiming(daysBeforeExpiry) {
  if (!Number.isInteger(daysBeforeExpiry) || !Object.hasOwn(renewalMessages, daysBeforeExpiry)) {
    throw new RangeError("Renewal reminders support 15, 10, 5, or 0 days before expiry.");
  }
}

export function getRenewalReminderEmail(data = TEMPLATES_DATA["renewal-reminder-15"]) {
  const { daysBeforeExpiry } = data;
  validateRenewalTiming(daysBeforeExpiry);

  const lastDay = daysBeforeExpiry === 0;
  const urgent = daysBeforeExpiry <= 5;
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "failure",
      title: lastDay ? "Your Policy Expires Today" : `Your Policy Expires in ${daysBeforeExpiry} Days`,
      descriptionHtml: `Policy Reference: <strong>${data.policyNumber}</strong>`
    })}

    <p style="margin: 0 0 12px; font-size: 16px; line-height: 1.5;">Dear <strong>${data.customerName}</strong>,</p>
    <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.5;">${renewalMessages[daysBeforeExpiry]}</p>

    <h2 style="margin: 0 0 12px; color: #0A3B74; font-size: 20px; line-height: 1.35;">Policy Details</h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#EBF3FA" style="margin-bottom: 24px; background-color: #EBF3FA; font-size: 14px; color: #001D3D; border: 1px solid #B9D5F0; border-radius: 8px;">
      <tr>
        <th scope="row" align="left" width="40%" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0;">Policy Number</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; word-wrap: break-word;">${data.policyNumber}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0;">Insurance Type</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0;">${data.insuranceType}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px;">Expiry Date</th>
        <td style="padding: 10px 12px; font-weight: 700;">${data.expiryDate}</td>
      </tr>
    </table>

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
      <tr>
        <td align="center">${buildEmailButton(data.renewalUrl, "Review Renewal Options", { accent: urgent })}</td>
      </tr>
    </table>

    <p style="margin: 0; color: #0A3B74; font-size: 13px; line-height: 1.5;">
      If you have already renewed, no further action is needed. For help with renewal, call <strong>${BRAND_DATA.hotline}</strong> or email <a href="mailto:${BRAND_DATA.supportEmail}" style="color: #0A3B74; text-decoration: underline;">${BRAND_DATA.supportEmail}</a>.
    </p>
  `;

  return buildEmailShell({
    preheaderText: lastDay
      ? `Policy ${data.policyNumber} expires today. Review your renewal options.`
      : `Policy ${data.policyNumber} expires in ${daysBeforeExpiry} days, on ${data.expiryDate}.`,
    headerBadge: lastDay ? "Final Renewal Reminder" : "Renewal Reminder",
    bodyHtml
  });
}

export function getRenewalReminderSms(data = TEMPLATES_DATA["renewal-reminder-15"]) {
  const { daysBeforeExpiry, policyNumber, expiryDate, renewalUrl } = data;
  validateRenewalTiming(daysBeforeExpiry);

  const timing = daysBeforeExpiry === 0 ? "today" : `in ${daysBeforeExpiry} days`;
  return `GDIC: Policy ${policyNumber} expires ${timing} (${expiryDate}). Review renewal options: ${renewalUrl}`;
}
