import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getPurchaseFailedEmail(data = TEMPLATES_DATA["purchase-failed"]) {
  const bodyHtml = `
    <!-- Top Failure Alert Banner -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-radius: 8px; margin-bottom: 24px; text-align: center; border: 1px solid #FFE08A; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 20px; text-align: center;">
          <div style="font-size: 28px; line-height: 1; margin-bottom: 8px;">⚠️</div>
          <h1 style="color: #001D3D; font-size: 20px; font-weight: bold; margin: 0 0 6px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            Payment Transaction Unsuccessful
          </h1>
          <p style="color: #C47D00; font-size: 14px; margin: 0; font-weight: 500;">
            We could not complete your insurance policy payment
          </p>
        </td>
      </tr>
    </table>

    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 20px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      We attempted to process your payment for <strong>${data.insuranceType}</strong>, but the transaction was declined by the bank or gateway.
    </p>

    <!-- Failed Transaction Details -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 12px 16px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #64748B; width: 40%;">Order Reference</td>
        <td style="padding: 8px 0; font-size: 14px; color: #0F172A; font-weight: bold;">${data.orderNumber}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #64748B;">Attempted Amount</td>
        <td style="padding: 8px 0; font-size: 14px; color: #0A3B74; font-weight: bold;">${data.attemptedAmount}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-size: 14px; color: #64748B;">Decline Reason</td>
        <td style="padding: 8px 0; font-size: 14px; color: #C47D00; font-weight: 500;">${data.failureReason}</td>
      </tr>
    </table>

    <!-- Action Retry Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.retryUrl}" style="background-color: #F2A900; color: #001D3D; font-size: 15px; font-weight: bold; padding: 14px 32px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(242,169,0,0.3);">
            Retry Payment Now →
          </a>
        </td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #64748B; line-height: 1.5; text-align: center; margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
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
