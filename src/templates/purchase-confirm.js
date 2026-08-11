import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getPurchaseConfirmationEmail(data = TEMPLATES_DATA["purchase-confirmation"]) {
  const bodyHtml = `
    <!-- Top Status Banner -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #001D3D; border-radius: 8px; margin-bottom: 24px; text-align: center; border-bottom: 4px solid #F2A900;">
      <tr>
        <td style="padding: 24px 20px; text-align: center; color: #FFFFFF;">
          <div style="font-size: 28px; line-height: 1; margin-bottom: 8px;">✅</div>
          <h1 style="color: #FFFFFF; font-size: 22px; font-weight: bold; margin: 0 0 6px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            Payment Successful!
          </h1>
          <p style="color: #E2E8F0; font-size: 14px; margin: 0 0 14px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            Your insurance policy has been confirmed
          </p>
          <span style="background-color: #F2A900; color: #001D3D; font-size: 11px; font-weight: bold; padding: 4px 12px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em; display: inline-block; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            ${data.insuranceType}
          </span>
        </td>
      </tr>
    </table>

    <!-- Customer Greeting -->
    <p style="font-size: 16px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 15px; color: #334155; line-height: 1.6; margin: 0 0 24px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Thank you for choosing <strong>Green Delta Insurance</strong>. Your payment has been successfully processed and your <strong>${data.insuranceType}</strong> policy is <strong>now active</strong>.
    </p>

    <!-- Order Details Section -->
    <h2 style="font-size: 16px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0; border-bottom: 2px solid #EBF3FA; padding-bottom: 6px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Order Details
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; border-collapse: collapse; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B; width: 40%;">Order Number</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A; font-weight: bold; width: 60%;">${data.orderNumber}</td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Date & Time</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A;">${data.dateTime}</td>
      </tr>
      <tr>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Payment Status</td>
        <td style="padding: 10px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px;">
          <span style="background-color: #0A3B74; color: #FFFFFF; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 4px; display: inline-block;">
            ${data.paymentStatus}
          </span>
        </td>
      </tr>
      <tr>
        <td style="padding: 10px 0; font-size: 14px; color: #64748B;">Insurance Type</td>
        <td style="padding: 10px 0; font-size: 14px; color: #0F172A;">${data.insuranceType}</td>
      </tr>
    </table>

    <!-- Policy Information Card Section -->
    <h2 style="font-size: 16px; font-weight: bold; color: #0A3B74; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Policy Information
    </h2>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 14px 16px; background-color: #F8FAFC; border-bottom: 1px solid #E2E8F0; font-size: 14px; font-weight: bold; color: #0A3B74;">
          🏥 Insured Person: ${data.insuredPerson}
        </td>
      </tr>
      <tr>
        <td style="padding: 12px 16px;">
          <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B; width: 40%;">Email</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0A3B74; font-weight: 500;">
                <a href="mailto:${data.email}" style="color: #0A3B74; text-decoration: underline;">${data.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Phone</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A;">${data.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Date of Birth</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A;">${data.dateOfBirth}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Gender</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A;">${data.gender}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #64748B;">Sum Insured</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; color: #0F172A; font-weight: bold;">${data.sumInsured}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-size: 14px; color: #64748B;">Policy Period</td>
              <td style="padding: 8px 0; font-size: 14px; color: #0F172A;">${data.policyPeriod}</td>
            </tr>
          </table>
        </td>
      </tr>
      <!-- Gross Premium Banner Row -->
      <tr>
        <td style="padding: 12px 16px; background-color: #EBF3FA; border-top: 1px solid #CBD5E1;">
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
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border-radius: 6px; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 16px 20px; text-align: center;">
          <span style="font-size: 15px; font-weight: bold; color: #0A3B74; margin-right: 12px;">Total Amount Paid:</span>
          <span style="font-size: 18px; font-weight: bold; color: #0A3B74;">${data.totalAmountPaid}</span>
        </td>
      </tr>
    </table>

    <!-- Profile Verification & Form Fill-up Rescue Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #EBF3FA; border: 1px solid #B9D5F0; border-left: 4px solid #0A3B74; border-radius: 6px; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 16px;">
          <div style="font-size: 14px; font-weight: bold; color: #0A3B74; margin-bottom: 6px;">
            📝 Incomplete Form Fill-up or Profile Verification?
          </div>
          <div style="font-size: 13px; color: #334155; line-height: 1.5; margin-bottom: 12px;">
            If you got disconnected or lost your spot while filling up your profile information during checkout, click the link below to resume and complete your profile verification directly:
          </div>
          <div style="margin-bottom: 12px;">
            <a href="${data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber}" style="background-color: #0A3B74; color: #FFFFFF; font-size: 13px; font-weight: bold; padding: 10px 20px; border-radius: 4px; text-decoration: none; display: inline-block;">
              Complete Profile Verification →
            </a>
          </div>
          <div style="font-size: 12px; color: #475569; word-break: break-all; margin-bottom: 10px;">
            Direct Verification Link: <a href="${data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber}" style="color: #0A3B74; text-decoration: underline;">${data.verifyProfileUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=' + data.orderNumber}</a>
          </div>
          <div style="font-size: 12px; color: #64748B; line-height: 1.4; border-top: 1px dashed #CBD5E1; padding-top: 8px;">
            💡 <em>Did you know? You can also update or edit your personal & policy information anytime by logging into your <a href="${data.dashboardUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/dashboard'}" style="color: #0A3B74; font-weight: bold; text-decoration: underline;">Customer Dashboard</a>.</em>
          </div>
        </td>
      </tr>
    </table>

    <!-- Policy Document Notice Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 14px 16px; font-size: 13px; color: #334155; line-height: 1.5;">
          📄 Your digital policy document is being prepared and will be sent to you shortly. You can also track your policy status in our customer portal.
        </td>
      </tr>
    </table>

    <!-- CTA Action Button -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 12px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center">
          <a href="${data.dashboardUrl || 'https://websitetest.green-delta.com/gdic-website/frontend/dashboard'}" style="background-color: #F2A900; color: #001D3D; font-size: 14px; font-weight: bold; padding: 12px 28px; border-radius: 6px; text-decoration: none; display: inline-block; box-shadow: 0 2px 4px rgba(242,169,0,0.25);">
            Go to Customer Dashboard →
          </a>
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
