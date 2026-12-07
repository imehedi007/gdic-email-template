import { RENEWAL_REMINDERS, TEMPLATES_CATALOG, TEMPLATES_DATA } from '../data/templates-data.js';
import { analyzeSmsMessage } from '../engine/sms-calculator.js';
import { initEmailSubjectCopy, renderEmailSubject } from './email-subject.js';

import { getBrandGuidelinesEmail } from '../templates/brand-guidelines.js';
import { getOtpEmail, getOtpSms } from '../templates/otp.js';
import { getForgotPasswordEmail, getForgotPasswordSms } from '../templates/forgot-password.js';
import { getPurchaseConfirmationEmail, getPurchaseConfirmationSms } from '../templates/purchase-confirm.js';
import { getPurchaseFailedEmail, getPurchaseFailedSms } from '../templates/purchase-failed.js';
import { getRegistrationSuccessEmail, getRegistrationSuccessSms } from '../templates/reg-success.js';
import { getRegistrationFailedEmail, getRegistrationFailedSms } from '../templates/reg-failed.js';
import { getPolicyIssuedEmail, getPolicyIssuedSms } from '../templates/policy-issued.js';
import { getPolicyRejectedEmail, getPolicyRejectedSms } from '../templates/policy-rejected.js';
import { getPolicyRefundEmail, getPolicyRefundSms, getRefundConfirmationEmail, getRefundConfirmationSms } from '../templates/policy-refund.js';
import { getRenewalReminderEmail, getRenewalReminderSms } from '../templates/renewal-reminder.js';
import { getPolicyExpiredEmail, getPolicyExpiredSms } from '../templates/policy-expired.js';
import { getRenewalFollowUpEmail, getRenewalFollowUpSms } from '../templates/renewal-follow-up.js';

const emailGenerators = {
  "brand-guidelines": getBrandGuidelinesEmail,
  "otp": getOtpEmail,
  "forgot-password": getForgotPasswordEmail,
  "purchase-confirmation": getPurchaseConfirmationEmail,
  "purchase-failed": getPurchaseFailedEmail,
  "registration-success": getRegistrationSuccessEmail,
  "registration-failed": getRegistrationFailedEmail,
  "policy-issued": getPolicyIssuedEmail,
  "policy-rejected": getPolicyRejectedEmail,
  "policy-refund": getPolicyRefundEmail,
  "refund-confirmation": getRefundConfirmationEmail,
  "policy-expired": getPolicyExpiredEmail,
  "renewal-follow-up": getRenewalFollowUpEmail,
  ...Object.fromEntries(RENEWAL_REMINDERS.map(({ id }) => [id, () => getRenewalReminderEmail(TEMPLATES_DATA[id])]))
};

const smsGenerators = {
  "otp": getOtpSms,
  "forgot-password": getForgotPasswordSms,
  "purchase-confirmation": getPurchaseConfirmationSms,
  "purchase-failed": getPurchaseFailedSms,
  "registration-success": getRegistrationSuccessSms,
  "registration-failed": getRegistrationFailedSms,
  "policy-issued": getPolicyIssuedSms,
  "policy-rejected": getPolicyRejectedSms,
  "policy-refund": getPolicyRefundSms,
  "refund-confirmation": getRefundConfirmationSms,
  "policy-expired": getPolicyExpiredSms,
  "renewal-follow-up": getRenewalFollowUpSms,
  ...Object.fromEntries(RENEWAL_REMINDERS.map(({ id }) => [id, () => getRenewalReminderSms(TEMPLATES_DATA[id])]))
};

function initImagePreview(frameDocument, button) {
  const updateImages = Array.from(frameDocument.images, image => {
    const initialDisplay = image.style.display;
    const fallback = frameDocument.createElement("span");
    fallback.textContent = image.alt;
    fallback.style.fontWeight = "700";
    image.after(fallback);

    const update = () => {
      const blocked = button.getAttribute("aria-pressed") === "true";
      const failed = image.complete && !image.naturalWidth;
      image.style.display = blocked || failed ? "none" : initialDisplay;
      fallback.hidden = !(blocked || failed) || !image.alt;
    };

    image.addEventListener("error", update);
    image.addEventListener("load", update);
    update();
    return update;
  });

  button.addEventListener("click", () => {
    const blocked = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(blocked));
    button.classList.toggle("active", blocked);
    updateImages.forEach(update => update());
  });
}

export function renderTemplateViewer(templateId, viewType = "email") {
  const renewal = templateId === "renewal-reminder" ? RENEWAL_REMINDERS[0]
    : RENEWAL_REMINDERS.find(({ id }) => id === templateId);
  const previewId = renewal?.id ?? templateId;
  const catalogId = renewal ? "renewal-reminder" : templateId;
  const meta = TEMPLATES_CATALOG.find(t => t.id === catalogId) || TEMPLATES_CATALOG[1];
  const isEmail = viewType === "email" || !meta.hasSms;
  const channel = isEmail ? "email" : "sms";

  const htmlContent = isEmail ? emailGenerators[previewId]?.() ?? "" : "";
  const smsContent = isEmail ? "" : smsGenerators[previewId]?.() ?? "";
  const smsStats = isEmail ? null : analyzeSmsMessage(smsContent);

  const container = document.getElementById("app-root");
  if (!container) return;
  const switchingRenewal = renewal && container.querySelector(".renewal-options");
  const previousWidth = switchingRenewal && container.querySelector("#email-wrapper")?.dataset.width;
  const wasDark = switchingRenewal && container.querySelector("#toggle-dark-sim")?.getAttribute("aria-pressed") === "true";
  const imagesWereBlocked = switchingRenewal && container.querySelector("#toggle-no-img")?.getAttribute("aria-pressed") === "true";

  container.innerHTML = `
    <div class="container viewer-container">
      
      <!-- Viewer Header Bar -->
      <div class="viewer-header-bar">
        <div class="viewer-title-group">
          <a href="#/" class="control-btn" style="text-decoration: none;">← Back to Gallery</a>
          <div style="margin-left: 12px;">
            <h1 style="font-size: 1.125rem; font-weight: bold; margin: 0; color: #FFF;">${meta.title}</h1>
            <span style="font-size: 0.75rem; color: #F2A900;">${meta.category} · ${isEmail ? 'HTML Email Template' : 'Transactional SMS Message'}</span>
          </div>
        </div>

        <div class="viewer-controls">
          <!-- Email / SMS View Switcher -->
          <div style="background: rgba(0,0,0,0.3); padding: 4px; border-radius: 8px; display: inline-flex; gap: 8px;">
            <a href="#/templates/${templateId}/email" class="control-btn ${isEmail ? 'active' : ''}" style="text-decoration: none;">✉️ Email Template</a>
            ${meta.hasSms ? `<a href="#/templates/${templateId}/sms" class="control-btn ${!isEmail ? 'active' : ''}" style="text-decoration: none;">💬 SMS Template</a>` : ''}
          </div>

          ${isEmail ? `
          <!-- Width Resizer -->
          <div style="display: flex; gap: 4px;">
            <button class="control-btn active" data-viewport-width="desktop">Desktop (640px)</button>
            <button class="control-btn" data-viewport-width="375">Mobile (375px)</button>
            <button class="control-btn" data-viewport-width="320">Compact (320px)</button>
          </div>

          <button id="toggle-dark-sim" class="control-btn" aria-pressed="false">🌙 Dark Mode</button>
          <button id="toggle-no-img" class="control-btn" aria-pressed="false">🖼️ Block Images</button>
          ` : `
          <button id="copy-sms-btn" class="control-btn" style="background: #F2A900; color: #001D3D; font-weight: bold;">Copy SMS Text</button>
          `}
        </div>
      </div>

      ${renewal ? `
        <section class="renewal-options" aria-labelledby="renewal-options-title">
          <h2 id="renewal-options-title">Reminder timing</h2>
          <nav class="renewal-timing" aria-label="Renewal reminder timing">
            ${RENEWAL_REMINDERS.map(({ id, daysBeforeExpiry }) => `
              <a href="#/templates/${id}/${channel}"${id === renewal.id ? ' aria-current="page"' : ''}>${daysBeforeExpiry ? `${daysBeforeExpiry} days` : "0 days (last day)"}</a>
            `).join("")}
          </nav>
          ${isEmail ? `${renderEmailSubject(previewId)}<div class="gallery-copy-status" role="status"></div>` : ""}
        </section>
      ` : ""}

      <!-- Viewer Main Content Area -->
      ${isEmail ? `
      <!-- Email Viewport Stage -->
      <div id="email-stage" class="email-viewport-stage">
        <div id="email-wrapper" class="email-frame-wrapper" data-width="desktop">
          <iframe id="email-iframe" class="email-iframe" title="${meta.title}"></iframe>
        </div>
      </div>

      ` : `
      <!-- SMS Viewport Stage -->
      <div class="sms-preview-layout">
        
        <!-- Mobile Device Frame -->
        <div class="sms-device-frame">
          <div class="sms-screen-header">
            Green Delta Insurance (16516)
          </div>
          <div class="sms-screen-body">
            <div class="sms-chat-bubble">
              ${smsContent}
            </div>
            <div style="text-align: center; color: #6B7280; font-size: 11px; margin-top: 4px;">
              Today · Transacted via GDIC SMS Gateway
            </div>
          </div>
        </div>

        <!-- SMS Technical Metadata Panel -->
        <div class="sms-metrics-panel">
          <h3 style="font-size: 1rem; font-weight: bold; color: #001D3D; margin-bottom: 12px; border-bottom: 1px solid #CBD5E1; padding-bottom: 8px;">
            SMS Technical Specification & Encoding
          </h3>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 0.875rem;">
            <tr style="border-bottom: 1px solid #E2E8F0;">
              <td style="padding: 8px 0; color: #64748B;">Total Characters:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #0F172A;">${smsStats.charCount} Chars</td>
            </tr>
            <tr style="border-bottom: 1px solid #E2E8F0;">
              <td style="padding: 8px 0; color: #64748B;">Encoding Scheme:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #0A3B74;">${smsStats.encoding}</td>
            </tr>
            <tr style="border-bottom: 1px solid #E2E8F0;">
              <td style="padding: 8px 0; color: #64748B;">Estimated Segments:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #065F46;">${smsStats.segments} SMS Segment(s)</td>
            </tr>
            <tr style="border-bottom: 1px solid #E2E8F0;">
              <td style="padding: 8px 0; color: #64748B;">Chars Left in Segment:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #0F172A;">${smsStats.remainingChars} Chars</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Dynamic Payload Data:</td>
              <td style="padding: 8px 0; font-family: monospace; font-size: 11px; color: #334155;">
                ${JSON.stringify(TEMPLATES_DATA[previewId] || {}, null, 2).substring(0, 140)}...
              </td>
            </tr>
          </table>

          <div style="background: #FFF8E5; border-left: 3px solid #F2A900; padding: 10px 12px; margin-top: 16px; border-radius: 4px; font-size: 12px; color: #C47D00;">
            💡 <strong>Telco Standard:</strong> Standard GSM 7-bit single SMS threshold is 160 characters. Messages above 160 chars automatically split into 153-char concatenated segments.
          </div>
        </div>

      </div>
      `}

    </div>
  `;

  const renewalOptions = container.querySelector(".renewal-options");
  if (renewalOptions) {
    initEmailSubjectCopy(renewalOptions, renewalOptions.querySelector(".gallery-copy-status"));
  }

  // Attach Email Viewer Event Listeners
  if (isEmail) {
    const iframe = document.getElementById("email-iframe");
    if (iframe) {
      iframe.contentWindow.document.open();
      iframe.contentWindow.document.write(htmlContent);
      iframe.contentWindow.document.close();
    }

    // Viewport Width Resizer
    const widthBtns = document.querySelectorAll("[data-viewport-width]");
    const wrapper = document.getElementById("email-wrapper");
    widthBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        widthBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const w = btn.getAttribute("data-viewport-width");
        if (wrapper) wrapper.setAttribute("data-width", w);
      });
    });

    // Dark Mode Simulator
    const darkBtn = document.getElementById("toggle-dark-sim");
    const stage = document.getElementById("email-stage");
    if (darkBtn && stage) {
      darkBtn.addEventListener("click", () => {
        const dark = stage.classList.toggle("dark-mode-sim");
        darkBtn.classList.toggle("active", dark);
        darkBtn.setAttribute("aria-pressed", String(dark));
      });
    }

    // Block Images Simulator
    const noImgBtn = document.getElementById("toggle-no-img");
    if (noImgBtn && iframe) {
      initImagePreview(iframe.contentDocument, noImgBtn);
    }

    if (previousWidth) {
      container.querySelector(`[data-viewport-width="${previousWidth}"]`)?.click();
    }
    if (wasDark) darkBtn?.click();
    if (imagesWereBlocked) noImgBtn?.click();
  } else {
    // Copy SMS Button
    const copySmsBtn = document.getElementById("copy-sms-btn");
    if (copySmsBtn) {
      copySmsBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(smsContent).then(() => {
          copySmsBtn.textContent = "✓ Copied SMS!";
          setTimeout(() => copySmsBtn.textContent = "Copy SMS Text", 2000);
        });
      });
    }
  }
}
