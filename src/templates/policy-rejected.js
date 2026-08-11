import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getPolicyRejectedEmail(data = TEMPLATES_DATA["policy-rejected"]) {
  const bodyHtml = `
    <!-- Top Alert Banner -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-radius: 8px; margin-bottom: 24px; text-align: center; border: 1px solid #FFE08A; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 20px; text-align: center;">
          <div style="font-size: 28px; line-height: 1; margin-bottom: 8px;">📋</div>
          <h1 style="color: #001D3D; font-size: 20px; font-weight: bold; margin: 0 0 6px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            Policy Application Update & Refund Notice
          </h1>
          <p style="color: #C47D00; font-size: 14px; margin: 0; font-weight: 500;">
            Application Reference: <strong>${data.applicationId}</strong>
          </p>
        </td>
      </tr>
    </table>

    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 20px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Following risk evaluation by our underwriting team, we regret to inform you that we are unable to approve your application for <strong>${data.insuranceType}</strong> at this time.
    </p>

    <!-- Decline Reason Card -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 14px 16px; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="font-size: 13px; color: #64748B; padding-bottom: 4px;">Underwriting Evaluation Reason:</td>
      </tr>
      <tr>
        <td style="font-size: 14px; color: #0F172A; font-weight: 500; line-height: 1.5;">${data.declineReason}</td>
      </tr>
    </table>

    <!-- Refund Details Box -->
    <h2 style="font-size: 16px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Refund Initiation Summary
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border: 1px solid #B9D5F0; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B; width: 45%;">Refund Premium Amount</td>
        <td style="padding: 6px 0; font-size: 15px; color: #0A3B74; font-weight: bold;">${data.refundAmount}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B;">Refund Status</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0A3B74; font-weight: 500;">${data.refundStatus}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; font-size: 14px; color: #64748B;">Estimated Time</td>
        <td style="padding: 6px 0; font-size: 14px; color: #0F172A;">${data.refundEstDays}</td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #64748B; line-height: 1.5; margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      If you have questions regarding this decision or wish to submit modified risk mitigation documents, please contact our relationship team at <strong>16516</strong> or email <strong>support@green-delta.com</strong>.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Application update for ${data.applicationId}. Refund of ${data.refundAmount} initiated.`,
    headerBadge: "Refund Active",
    bodyHtml
  });
}

export function getPolicyRejectedSms(data = TEMPLATES_DATA["policy-rejected"]) {
  return data.smsMessage;
}
