import { BRAND_DATA, TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

function renderRefundEmail(data, { status, tone, message, timingLabel, timingValue, supportLead }) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone,
      title: `Premium Refund ${status}`,
      descriptionHtml: `Application Reference: <strong>${data.applicationId}</strong>`
    })}

    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 12px 0;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 24px 0;">
      ${message}
    </p>

    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0;">
      Refund Details
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border: 1px solid #B9D5F0; border-radius: 8px; margin-bottom: 24px; font-size: 14px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <th scope="row" width="45%" align="left" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #0A3B74; font-weight: 600;">Refund Amount</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #001D3D; font-weight: bold;">${data.refundAmount}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #0A3B74; font-weight: 600;">Refund Reference</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #001D3D;">${data.refundReference}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #0A3B74; font-weight: 600;">Refund Method</th>
        <td style="padding: 10px 12px; border-bottom: 1px solid #B9D5F0; color: #001D3D;">${data.refundMethod}</td>
      </tr>
      <tr>
        <th scope="row" align="left" style="padding: 10px 12px; color: #0A3B74; font-weight: 600;">${timingLabel}</th>
        <td style="padding: 10px 12px; color: #001D3D;">${timingValue}</td>
      </tr>
    </table>

    <p style="font-size: 13px; color: #0A3B74; line-height: 1.5; margin: 0;">
      ${supportLead}, call <strong>${BRAND_DATA.hotline}</strong> or email <a href="mailto:${BRAND_DATA.supportEmail}" style="color: #0A3B74; text-decoration: underline;">${BRAND_DATA.supportEmail}</a> and quote your refund reference.
    </p>
  `;

  return buildEmailShell({
    preheaderText: `Your premium refund for ${data.applicationId} has been ${status.toLowerCase()}. Reference: ${data.refundReference}.`,
    headerBadge: `Refund ${status}`,
    bodyHtml
  });
}

export function getPolicyRefundEmail(data = TEMPLATES_DATA["policy-refund"]) {
  return renderRefundEmail(data, {
    status: "Initiated",
    tone: "information",
    message: "We have initiated your premium refund. The details below include the reference you can quote if you contact us.",
    timingLabel: "Estimated Processing Time",
    timingValue: data.refundEstDays,
    supportLead: "If the refund has not arrived after the estimated processing time"
  });
}

export function getPolicyRefundSms(data = TEMPLATES_DATA["policy-refund"]) {
  return data.smsMessage;
}

export function getRefundConfirmationEmail(data = TEMPLATES_DATA["refund-confirmation"]) {
  return renderRefundEmail(data, {
    status: "Completed",
    tone: "success",
    message: "Your premium refund has been completed. Keep the refund reference below for your records.",
    timingLabel: "Completed On",
    timingValue: data.refundCompletedDate,
    supportLead: "If you have questions about this refund"
  });
}

export function getRefundConfirmationSms(data = TEMPLATES_DATA["refund-confirmation"]) {
  return data.smsMessage;
}
