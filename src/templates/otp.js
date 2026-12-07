import { TEMPLATES_DATA } from '../data/templates-data.js';
import { buildEmailShell, buildEmailStatus, EMAIL_FONT_FAMILY } from './email-shell.js';

export function getOtpEmail(data = TEMPLATES_DATA["otp"]) {
  const bodyHtml = `
    ${buildEmailStatus({
      tone: "information",
      title: "One-Time Password (OTP)",
      contentHtml: `
        <div style="font-size: 36px; line-height: 1.25; font-weight: 700; color: #001D3D; letter-spacing: 0.14em; font-variant-numeric: tabular-nums; background: #F2F7FC; padding: 10px 20px; border-radius: 6px; display: inline-block; border: 2px dashed #0A3B74;">
          ${data.otpCode}
        </div>
        <div style="margin-top: 12px;">
          <span style="font-size: 13px; color: #001D3D; font-weight: bold; background-color: #FFF8E5; padding: 6px 14px; border-radius: 99px; display: inline-block; border: 1px solid #FFE08A;">
            Validity: Strictly ${data.validityText} (Expires at 09:22 PM)
          </span>
        </div>`
    })}

    <p style="font-size: 16px; color: #001D3D; margin: 0 0 12px 0; font-family: ${EMAIL_FONT_FAMILY}; line-height: 1.5;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    <p style="font-size: 16px; color: #001D3D; line-height: 1.5; margin: 0 0 20px 0; font-family: ${EMAIL_FONT_FAMILY};">
      Use the 6-digit OTP code above to complete your transaction on the Green Delta Insurance PLC digital portal.
    </p>

    <!-- Brand Security Alert Box -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #FFF8E5; border-left: 4px solid #F2A900; border-radius: 0 6px 6px 0; margin-bottom: 20px; font-family: ${EMAIL_FONT_FAMILY};">
      <tr>
        <td style="padding: 14px 16px; font-size: 13px; color: #001D3D; line-height: 1.5;">
          <strong style="color: #001D3D;">Security Notice:</strong> Never share this code with anyone, including Green Delta representatives. Our officers will never ask for your OTP.
        </td>
      </tr>
    </table>

    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-size: 12px; color: #0A3B74; border-top: 1px solid #EBF3FA; padding-top: 12px; font-family: ${EMAIL_FONT_FAMILY};">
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
