import { TEMPLATES_CATALOG, TEMPLATES_DATA } from '../data/templates-data.js';
import { analyzeSmsMessage } from '../engine/sms-calculator.js';

import { getBrandGuidelinesEmail } from '../templates/brand-guidelines.js';
import { getOtpEmail, getOtpSms } from '../templates/otp.js';
import { getForgotPasswordEmail, getForgotPasswordSms } from '../templates/forgot-password.js';
import { getPurchaseConfirmationEmail, getPurchaseConfirmationSms } from '../templates/purchase-confirm.js';
import { getPurchaseFailedEmail, getPurchaseFailedSms } from '../templates/purchase-failed.js';
import { getRegistrationSuccessEmail, getRegistrationSuccessSms } from '../templates/reg-success.js';
import { getRegistrationFailedEmail, getRegistrationFailedSms } from '../templates/reg-failed.js';
import { getPolicyIssuedEmail, getPolicyIssuedSms } from '../templates/policy-issued.js';
import { getPolicyRejectedEmail, getPolicyRejectedSms } from '../templates/policy-rejected.js';

const emailGenerators = {
  "brand-guidelines": getBrandGuidelinesEmail,
  "otp": getOtpEmail,
  "forgot-password": getForgotPasswordEmail,
  "purchase-confirmation": getPurchaseConfirmationEmail,
  "purchase-failed": getPurchaseFailedEmail,
  "registration-success": getRegistrationSuccessEmail,
  "registration-failed": getRegistrationFailedEmail,
  "policy-issued": getPolicyIssuedEmail,
  "policy-rejected": getPolicyRejectedEmail
};

const smsGenerators = {
  "otp": getOtpSms,
  "forgot-password": getForgotPasswordSms,
  "purchase-confirmation": getPurchaseConfirmationSms,
  "purchase-failed": getPurchaseFailedSms,
  "registration-success": getRegistrationSuccessSms,
  "registration-failed": getRegistrationFailedSms,
  "policy-issued": getPolicyIssuedSms,
  "policy-rejected": getPolicyRejectedSms
};

export function renderTemplateViewer(templateId, viewType = "email") {
  const meta = TEMPLATES_CATALOG.find(t => t.id === templateId) || TEMPLATES_CATALOG[1];
  const isEmail = viewType === "email";

  let htmlContent = "";
  let smsContent = "";

  if (emailGenerators[templateId]) {
    htmlContent = emailGenerators[templateId]();
  }

  if (smsGenerators[templateId]) {
    smsContent = smsGenerators[templateId]();
  }

  const smsStats = isEmail ? null : analyzeSmsMessage(smsContent);

  const container = document.getElementById("app-root");
  if (!container) return;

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

          <button id="toggle-dark-sim" class="control-btn">🌙 Dark Mode</button>
          <button id="toggle-no-img" class="control-btn">🖼️ Block Images</button>
          <button id="toggle-code-view" class="control-btn">‹/› View HTML Source</button>
          <button id="copy-template-btn" class="control-btn" style="background: #F2A900; color: #001D3D; font-weight: bold;">Copy HTML</button>
          ` : `
          <button id="copy-sms-btn" class="control-btn" style="background: #F2A900; color: #001D3D; font-weight: bold;">Copy SMS Text</button>
          `}
        </div>
      </div>

      <!-- Viewer Main Content Area -->
      ${isEmail ? `
      <!-- Email Viewport Stage -->
      <div id="email-stage" class="email-viewport-stage">
        <div id="email-wrapper" class="email-frame-wrapper" data-width="desktop">
          <iframe id="email-iframe" class="email-iframe" title="${meta.title}"></iframe>
        </div>
      </div>

      <!-- Raw HTML Source Container (Hidden by default) -->
      <div id="code-view-box" class="code-view-container" style="display: none; margin-top: 16px;">
        <pre><code id="code-content"></code></pre>
      </div>
      ` : `
      <!-- SMS Viewport Stage -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-top: 24px;">
        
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
                ${JSON.stringify(TEMPLATES_DATA[templateId] || {}, null, 2).substring(0, 140)}...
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

  // Attach Email Viewer Event Listeners
  if (isEmail) {
    const iframe = document.getElementById("email-iframe");
    const codeContent = document.getElementById("code-content");
    if (iframe) {
      iframe.contentWindow.document.open();
      iframe.contentWindow.document.write(htmlContent);
      iframe.contentWindow.document.close();
    }
    if (codeContent) {
      codeContent.textContent = htmlContent;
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
        stage.classList.toggle("dark-mode-sim");
        darkBtn.classList.toggle("active");
      });
    }

    // Block Images Simulator
    const noImgBtn = document.getElementById("toggle-no-img");
    if (noImgBtn && iframe) {
      noImgBtn.addEventListener("click", () => {
        noImgBtn.classList.toggle("active");
        const isBlocked = noImgBtn.classList.contains("active");
        const imgs = iframe.contentWindow.document.querySelectorAll("img");
        imgs.forEach(img => {
          if (isBlocked) {
            img.style.display = "none";
          } else {
            img.style.display = "block";
          }
        });
      });
    }

    // Toggle Source Code View
    const codeBtn = document.getElementById("toggle-code-view");
    const codeBox = document.getElementById("code-view-box");
    const emailStage = document.getElementById("email-stage");
    if (codeBtn && codeBox && emailStage) {
      codeBtn.addEventListener("click", () => {
        const isShowing = codeBox.style.display !== "none";
        codeBox.style.display = isShowing ? "none" : "block";
        emailStage.style.display = isShowing ? "flex" : "none";
        codeBtn.classList.toggle("active");
      });
    }

    // Copy HTML Button
    const copyBtn = document.getElementById("copy-template-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(htmlContent).then(() => {
          copyBtn.textContent = "✓ Copied HTML!";
          setTimeout(() => copyBtn.textContent = "Copy HTML", 2000);
        });
      });
    }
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
