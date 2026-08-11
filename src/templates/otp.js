import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell } from './email-shell.js';

export function getOtpEmail(data = TEMPLATES_DATA["otp"]) {
  const bodyHtml = `
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td align="center" style="padding: 20px; background-color: #EBF3FA; border-radius: 8px; border: 1px solid #B9D5F0;">
          <div style="font-size: 13px; font-weight: bold; color: #0A3B74; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">
            One-Time Password (OTP)
          </div>
          <div style="font-size: 36px; font-weight: 800; color: #001D3D; letter-spacing: 8px; background: #FFFFFF; padding: 12px 28px; border-radius: 6px; display: inline-block; border: 2px dashed #0A3B74; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
            ${data.otpCode}
          </div>
          <div style="margin-top: 14px;">
            <span style="font-size: 13px; color: #C47D00; font-weight: bold; background-color: #FFF8E5; padding: 6px 14px; border-radius: 99px; display: inline-block; border: 1px solid #FFE08A;">
              ⏱️ Validity: Strictly ${data.validityText} (Expires at 09:22 PM)
            </span>
          </div>
        </td>
      </tr>
    </table>

    <p style="font-size: 15px; color: #0F172A; margin: 0 0 12px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 14px; color: #334155; line-height: 1.6; margin: 0 0 20px 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      Use the 6-digit OTP code above to complete your transaction on the Green Delta Insurance PLC digital portal.
    </p>

    <!-- Brand Security Alert Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 20px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td style="padding: 14px 16px; font-size: 13px; color: #334155; line-height: 1.5;">
          🔒 <strong style="color: #C47D00;">Security Notice:</strong> Never share this code with anyone, including Green Delta representatives. Our officers will never ask for your OTP.
        </td>
      </tr>
    </table>

    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size: 12px; color: #64748B; border-top: 1px solid #F1F5F9; padding-top: 12px; font-family: 'Plus Jakarta Sans', Arial, sans-serif;">
      <tr>
        <td>Requested at: ${data.requestTime} | IP Address: ${data.requestIp}</td>
      </tr>
    </table>
  `;

  return buildEmailShell({
    preheaderText: `Your OTP is ${data.otpCode}. Valid strictly for ${data.validityText}. Do not share.`,
    headerBadge: "OTP Security Code",
    bodyHtml
  });
}

export function getOtpSms(data = TEMPLATES_DATA["otp"]) {
  return data.smsMessage;
}
