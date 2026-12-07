import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getPurchaseFailedEmail(data = TEMPLATES_DATA["purchase-failed"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "failure",
      title: "Payment Transaction Unsuccessful",
      descriptionHtml: "We could not complete your insurance policy payment"
    })}

    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 20px 0; font-family: ${EMAIL_FONT_FAMILY};">
      We attempted to process your payment for <strong>${data.insuranceType}</strong>, but the transaction was declined by the bank or gateway.
    </p>

    <!-- Failed Transaction Details -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; background: #F2F7FC; border: 1px solid #B9D5F0; border-radius: 6px; padding: 12px 16px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #0A3B74; width: 40%;">Order Reference</td>
        <td style="padding: 8px 0; font-size: 14px; color: #001D3D; font-weight: bold;">${data.orderNumber}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #0A3B74;">Attempted Amount</td>
        <td style="padding: 8px 0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.attemptedAmount}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #0A3B74;">Decline Reason</td>
        <td style="padding: 8px 0; font-size: 14px; color: #001D3D; font-weight: 500;">${data.failureReason}</td>
      </tr>
    </table>

    <!-- Action Retry Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.retryUrl, "Retry Payment Now →", { accent: true })}
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #0A3B74; line-height: 1.5; text-align: center; margin: 0; font-family: ${EMAIL_FONT_FAMILY};">
      No money was deducted from your account. If you believe this is an error, please contact our 24/7 helpline at <strong>16516</strong>.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Payment failed for Order ${data.orderNumber}. Click to retry payment safely.`,
    headerBadge: "Payment Issue",
    bodyHtml
  });
}

export function getPurchaseFailedSms(data = TEMPLATES_DATA["purchase-failed"]) {
  return data.smsMessage;
}
