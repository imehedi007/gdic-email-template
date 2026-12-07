import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getPolicyRejectedEmail(data = TEMPLATES_DATA["policy-rejected"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "failure",
      title: "Policy Application Rejected",
      descriptionHtml: `Application Reference: <strong>${data.applicationId}</strong>`
    })}

    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 20px 0; font-family: ${EMAIL_FONT_FAMILY};">
      Following risk evaluation by our underwriting team, we regret to inform you that we are unable to approve your application for <strong>${data.insuranceType}</strong> at this time.
    </p>

    <!-- Decline Reason Card -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F2F7FC; border: 1px solid #B9D5F0; border-radius: 6px; padding: 14px 16px; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="font-size: 13px; color: #0A3B74; padding-bottom: 4px;">Underwriting Evaluation Reason:</td>
      </tr>
      <tr>
        <td style="font-size: 14px; color: #001D3D; font-weight: 500; line-height: 1.5;">${data.declineReason}</td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #0A3B74; line-height: 1.5; margin: 0; font-family: ${EMAIL_FONT_FAMILY};">
      If you have questions regarding this decision or wish to submit modified risk mitigation documents, please contact our relationship team at <strong>16516</strong> or email <strong>support@green-delta.com</strong>.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Policy application ${data.applicationId} was declined. View the underwriting decision.`,
    headerBadge: "Application Declined",
    bodyHtml
  });
}

export function getPolicyRejectedSms(data = TEMPLATES_DATA["policy-rejected"]) {
  return data.smsMessage;
}
