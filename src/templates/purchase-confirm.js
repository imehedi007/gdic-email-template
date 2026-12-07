import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus } from './email-shell.js';

const wrapping = 'word-wrap: break-word; overflow-wrap: anywhere;';
const linkStyle = 'color: #0A3B74; text-decoration: underline;';
const longLinkStyle = linkStyle + ' ' + wrapping + ' word-break: break-all;';
const sectionHeading = 'font-size: 20px; line-height: 1.3; font-weight: 700; color: #0A3B74; margin: 0 0 10px;';

function detailRow(label, value, { bold = false, last = false } = {}) {
  const cell = `padding: 10px 12px; vertical-align: top; font-size: 15px; line-height: 1.45; ${wrapping}${
    last ? '' : ' border-bottom: 1px solid #B9D5F0;'
  }`;
  return `<tr>
    <th scope="row" align="left" width="38%" class="purchase-label" style="${cell} width: 38%; color: #0A3B74; font-weight: 600;">${label}</th>
    <td class="purchase-copy" style="${cell} color: #001D3D;${bold ? ' font-weight: 700;' : ''}">${value}</td>
  </tr>`;
}

function detailTable(rows, header = '', footer = '') {
  return `<table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#FFFFFF"
    class="purchase-details" style="background-color: #FFFFFF; border: 1px solid #B9D5F0; border-radius: 8px; margin-bottom: 24px; table-layout: fixed;">
    <colgroup><col width="38%" style="width: 38%;" /><col width="62%" style="width: 62%;" /></colgroup>
    ${header}${rows.join('')}${footer}
  </table>`;
}

function darkStyles(prefix = '') {
  return `
    ${prefix}.email-card, ${prefix}.email-padding { background-color: #0A2542 !important; color: #EBF3FA !important; }
    ${prefix}.purchase-details { background-color: #102D4A !important; border-color: #416587 !important; }
    ${prefix}.purchase-details td, ${prefix}.purchase-details th, ${prefix}.purchase-total,
    ${prefix}.purchase-help-divider, ${prefix}.email-footer, ${prefix}.email-footer div { border-color: #416587 !important; }
    ${prefix}.purchase-copy, ${prefix}.email-footer td, ${prefix}.email-footer div,
    ${prefix}.email-footer strong { color: #EBF3FA !important; }
    ${prefix}.purchase-heading, ${prefix}.purchase-label, ${prefix}.purchase-link,
    ${prefix}.email-footer a { color: #BDDFFF !important; }
    ${prefix}.purchase-band, ${prefix}.purchase-notice, ${prefix}.email-footer { background-color: #173854 !important; }
    ${prefix}.purchase-help { background-color: #3F2F12 !important; border-color: #8F6B33 !important; border-left-color: #F2A900 !important; }
    ${prefix}.purchase-help .purchase-copy, ${prefix}.purchase-help .purchase-link { color: #FFE3A0 !important; }
    ${prefix}.purchase-action td { background-color: #BDDFFF !important; }
    ${prefix}.purchase-action a { color: #001D3D !important; }`;
}

const extraStyles = `
  @media only screen and (max-width: 400px) {
    .purchase-details th, .purchase-details td { padding-left: 10px !important; padding-right: 10px !important; }
    .purchase-total td { padding-left: 12px !important; padding-right: 12px !important; }
  }
  @media (prefers-color-scheme: dark) {${darkStyles()}
  }
  ${darkStyles('[data-ogsc] ')}
  ${darkStyles('[data-ogsb] ')}
`;

export function getPurchaseConfirmationEmail(data = TEMPLATES_DATA["purchase-confirmation"]) {
  const verifyUrl = data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber;
  const dashboardUrl = data.dashboardUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/dashboard';

  const bodyHtml = `
    ${buildEmailStatus({
      tone: "success",
      title: "Payment Successful!",
      descriptionHtml: "Your insurance policy has been confirmed",
      contentHtml: `<span style="background-color: #F2A900; color: #001D3D; font-size: 13px; font-weight: 700; line-height: 1.4; padding: 4px 12px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.04em; display: inline-block; ${wrapping}">${data.insuranceType}</span>`
    })}

    <p class="purchase-copy" style="font-size: 16px; color: #001D3D; margin: 0 0 8px; line-height: 1.55;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p class="purchase-copy" style="font-size: 16px; color: #001D3D; line-height: 1.55; margin: 0 0 24px;">
      Thank you for choosing <strong>Green Delta Insurance</strong>. Your payment has been successfully processed and your <strong>${data.insuranceType}</strong> policy is <strong>now active</strong>.
    </p>

    <h2 class="purchase-heading" style="${sectionHeading}">Order Details</h2>
    ${detailTable([
      detailRow('Order Number', data.orderNumber, { bold: true }),
      detailRow('Date & Time', data.dateTime),
      detailRow('Payment Status', `<span style="background-color: #065F46; color: #FFFFFF; font-size: 13px; line-height: 1.4; font-weight: 700; padding: 3px 9px; border-radius: 4px; display: inline-block; ${wrapping}">${data.paymentStatus}</span>`),
      detailRow('Insurance Type', data.insuranceType, { last: true })
    ])}

    <h2 class="purchase-heading" style="${sectionHeading}">Policy Information</h2>
    ${detailTable([
      detailRow('Email', `<a class="purchase-link" href="mailto:${data.email}" style="${longLinkStyle}">${data.email}</a>`),
      detailRow('Phone', data.phone),
      detailRow('Date of Birth', data.dateOfBirth),
      detailRow('Gender', data.gender),
      detailRow('Sum Insured', data.sumInsured, { bold: true }),
      detailRow('Policy Period', data.policyPeriod)
    ], `<tr>
      <td colspan="2" bgcolor="#EBF3FA" class="purchase-band purchase-label"
        style="padding: 12px; background-color: #EBF3FA; border-bottom: 1px solid #B9D5F0; color: #0A3B74; font-size: 16px; font-weight: 700; ${wrapping}">Insured Person: ${data.insuredPerson}</td>
    </tr>`, `<tr class="purchase-band" bgcolor="#EBF3FA" style="background-color: #EBF3FA;">
      <th scope="row" align="left" class="purchase-label" style="padding: 12px; color: #0A3B74; font-size: 15px; line-height: 1.4;">Gross Premium</th>
      <td class="purchase-label" style="padding: 12px; color: #0A3B74; font-size: 16px; line-height: 1.4; font-weight: 700; ${wrapping}">${data.grossPremium}</td>
    </tr>`)}

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#001D3D"
      class="purchase-total" style="background-color: #001D3D; border: 1px solid #0A3B74; border-radius: 8px; margin-bottom: 24px; table-layout: fixed;">
      <tr>
        <td bgcolor="#001D3D" style="background-color: #001D3D; color: #EBF3FA; padding: 15px 16px; font-size: 16px; font-weight: 700; line-height: 1.4;">Total Amount Paid:</td>
        <td align="right" bgcolor="#001D3D" style="background-color: #001D3D; color: #F2A900; padding: 15px 16px; font-size: 22px; font-weight: 700; line-height: 1.25; ${wrapping}">${data.totalAmountPaid}</td>
      </tr>
    </table>

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 20px; table-layout: fixed;">
      <tr>
        <td bgcolor="#FFF8E5" class="purchase-help" style="background-color: #FFF8E5; border: 1px solid #FFE08A; border-left: 4px solid #F2A900; border-radius: 8px; padding: 16px;">
          <h2 class="purchase-copy" style="font-size: 17px; line-height: 1.35; color: #001D3D; margin: 0 0 8px;">
            Incomplete Form Fill-up or Profile Verification?
          </h2>
          <p class="purchase-copy" style="font-size: 15px; color: #001D3D; line-height: 1.55; margin: 0 0 14px;">
            If you got disconnected or lost your spot while filling up your profile information during checkout, click the link below to resume and complete your profile verification directly:
          </p>
          <div class="purchase-action" style="margin-bottom: 14px; text-align: center;">
            ${buildEmailButton(verifyUrl, "Complete Profile Verification →")}
          </div>
          <p class="purchase-copy" style="font-size: 14px; color: #001D3D; line-height: 1.5; margin: 0 0 12px;">
            Direct Verification Link: <a class="purchase-link" href="${verifyUrl}" style="${longLinkStyle}">${verifyUrl}</a>
          </p>
          <p class="purchase-copy purchase-help-divider" style="font-size: 14px; color: #001D3D; line-height: 1.5; border-top: 1px solid #B9D5F0; padding-top: 10px; margin: 0;">
            <em>Did you know? You can also update or edit your personal & policy information anytime by logging into your <a class="purchase-link" href="${dashboardUrl}" style="${linkStyle} font-weight: 700;">Customer Dashboard</a>.</em>
          </p>
        </td>
      </tr>
    </table>

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 20px;">
      <tr>
        <td bgcolor="#EBF3FA" class="purchase-notice purchase-copy" style="background-color: #EBF3FA; border-left: 4px solid #0A3B74; border-radius: 6px; padding: 14px 16px; font-size: 15px; color: #001D3D; line-height: 1.55;">
          Your digital policy document is being prepared and will be sent to you shortly. You can also track your policy status in our customer portal.
        </td>
      </tr>
    </table>

    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 12px;">
      <tr>
        <td align="center">
          ${buildEmailButton(dashboardUrl, "Go to Customer Dashboard →", { accent: true })}
        </td>
      </tr>
    </table>
  `;

  return buildEmailShell({
    preheaderText: "Payment Successful! Complete Profile & View Policy Details — GDIC",
    headerBadge: "Payment Confirmation",
    bodyHtml,
    extraStyles
  });
}

export function getPurchaseConfirmationSms(data = TEMPLATES_DATA["purchase-confirmation"]) {
  return data.smsMessage;
}
