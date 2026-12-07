import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailButton, buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getPurchaseConfirmationEmail(data = TEMPLATES_DATA["purchase-confirmation"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "success",
      title: "Payment Successful!",
      descriptionHtml: "Your insurance policy has been confirmed",
      contentHtml: `<span style="background-color: #F2A900; color: #001D3D; font-size: 11px; font-weight: bold; padding: 4px 12px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em; display: inline-block;">${data.insuranceType}</span>`
    })}

    <!-- Customer Greeting -->
    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 24px 0; font-family: ${EMAIL_FONT_FAMILY};">
      Thank you for choosing <strong>Green Delta Insurance</strong>. Your payment has been successfully processed and your <strong>${data.insuranceType}</strong> policy is <strong>now active</strong>.
    </p>

    <!-- Order Details Section -->
    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0; border-bottom: 2px solid #EBF3FA; padding-bottom: 6px; font-family: ${EMAIL_FONT_FAMILY};">
      Order Details
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; border-collapse: collapse; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74; width: 40%;">Order Number</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D; font-weight: bold; width: 60%;">${data.orderNumber}</td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Date & Time</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D;">${data.dateTime}</td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Payment Status</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px;">
          <span style="background-color: #0A3B74; color: #EBF3FA; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 4px; display: inline-block;">
            ${data.paymentStatus}
          </span>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0; font-size: 14px; color: #0A3B74;">Insurance Type</td>
        <td style="padding: 10px 0; font-size: 14px; color: #001D3D;">${data.insuranceType}</td>
      </tr>
    </table>

    <!-- Policy Information Card Section -->
    <h2 style="font-size: 20px; line-height: 1.35; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY};">
      Policy Information
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border: 1px solid #B9D5F0; border-radius: 8px; overflow: hidden; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 14px 16px; background-color: #F2F7FC; border-bottom: 1px solid #B9D5F0; font-size: 14px; font-weight: bold; color: #0A3B74;">
          Insured Person: ${data.insuredPerson}
        </td>
      </tr>
      <tr>
        <td style="padding: 12px 16px;">
          <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74; width: 40%;">Email</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74; font-weight: 500;">
                <a href="mailto:${data.email}" style="color: #0A3B74; text-decoration: underline; word-wrap: break-word; overflow-wrap: anywhere; word-break: break-all;">${data.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Phone</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D;">${data.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Date of Birth</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D;">${data.dateOfBirth}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Gender</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D;">${data.gender}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #0A3B74;">Sum Insured</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #EBF3FA; font-size: 14px; color: #001D3D; font-weight: bold;">${data.sumInsured}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 14px; color: #0A3B74;">Policy Period</td>
              <td style="padding: 8px 0; font-size: 14px; color: #001D3D;">${data.policyPeriod}</td>
            </tr>
          </table>
        </td>
      </tr>
      <!-- Gross Premium Banner Row -->
      <tr>
        <td style="padding: 12px 16px; background-color: #EBF3FA; border-top: 1px solid #B9D5F0;">
          <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="font-size: 14px; font-weight: bold; color: #0A3B74;">Gross Premium</td>
              <td align="right" style="font-size: 15px; font-weight: bold; color: #0A3B74;">${data.grossPremium}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Total Amount Paid Summary Banner -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border-radius: 6px; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 16px 20px; text-align: center;">
          <span style="font-size: 15px; font-weight: bold; color: #0A3B74; margin-right: 12px;">Total Amount Paid:</span>
          <span style="font-size: 18px; font-weight: bold; color: #0A3B74;">${data.totalAmountPaid}</span>
        </td>
      </tr>
    </table>

    <!-- Profile Verification & Form Fill-up Rescue Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border: 1px solid #FFE08A; border-left: 4px solid #F2A900; border-radius: 6px; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 16px;">
          <div style="font-size: 14px; font-weight: bold; color: #0A3B74; margin-bottom: 6px;">
            Incomplete Form Fill-up or Profile Verification?
          </div>
          <div style="font-size: 13px; color: #001D3D; line-height: 1.5; margin-bottom: 12px;">
            If you got disconnected or lost your spot while filling up your profile information during checkout, click the link below to resume and complete your profile verification directly:
          </div>
          <div style="margin-bottom: 12px;">
            ${buildEmailButton(data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber, "Complete Profile Verification →")}
          </div>
          <div style="font-size: 12px; color: #001D3D; margin-bottom: 10px;">
            Direct Verification Link: <a href="${data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber}" style="color: #0A3B74; text-decoration: underline; word-wrap: break-word; overflow-wrap: anywhere; word-break: break-all;">${data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber}</a>
          </div>
          <div style="font-size: 12px; color: #0A3B74; line-height: 1.4; border-top: 1px dashed #B9D5F0; padding-top: 8px;">
            <em>Did you know? You can also update or edit your personal & policy information anytime by logging into your <a href="${data.dashboardUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/dashboard'}" style="color: #0A3B74; font-weight: bold; text-decoration: underline;">Customer Dashboard</a>.</em>
          </div>
        </td>
      </tr>
    </table>

    <!-- Policy Document Notice Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border-left: 4px solid #0A3B74; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 14px 16px; font-size: 13px; color: #001D3D; line-height: 1.5;">
          Your digital policy document is being prepared and will be sent to you shortly. You can also track your policy status in our customer portal.
        </td>
      </tr>
    </table>

    <!-- CTA Action Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 12px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td align="center">
          ${buildEmailButton(data.dashboardUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/dashboard', "Go to Customer Dashboard →", { accent: true })}
        </td>
      </tr>
    </table>
  `;

  return buildEmailShell({
    preheaderText: `Payment Successful! Complete Profile & View Policy Details — GDIC`,
    headerBadge: "Payment Confirmation",
    bodyHtml
  });
}

export function getPurchaseConfirmationSms(data = TEMPLATES_DATA["purchase-confirmation"]) {
  return data.smsMessage;
}
