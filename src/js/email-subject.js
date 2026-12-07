import { TEMPLATES_DATA } from '../data/templates-data.js';

export function renderEmailSubject(templateId) {
  const subject = TEMPLATES_DATA[templateId]?.emailSubject;
  if (!subject) return "";

  const text = subject.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `
    <div class="template-subject">
      <p id="subject-${templateId}"><strong>Subject:</strong> <span>${text}</span></p>
      <button type="button" class="template-subject-copy" data-copy-subject="${templateId}" aria-describedby="subject-${templateId}">Copy subject</button>
    </div>
  `;
}

export function initEmailSubjectCopy(scope, copyStatus) {
  if (!scope || !copyStatus) return;

  const feedbackTimers = new WeakMap();
  scope.addEventListener("click", async event => {
    const button = event.target.closest("[data-copy-subject]");
    if (!button) return;

    const subject = TEMPLATES_DATA[button.dataset.copySubject]?.emailSubject;
    if (!subject) return;

    clearTimeout(feedbackTimers.get(button));
    copyStatus.textContent = "";
    let copied = false;
    try {
      await navigator.clipboard.writeText(subject);
      copied = true;
    } catch {
      // The subject remains selectable if clipboard access is blocked.
    }

    if (!button.isConnected) return;
    button.textContent = copied ? "Copied" : "Copy failed";
    copyStatus.textContent = copied ? "Email subject copied." : "Could not copy the subject. Select the subject text to copy it.";
    feedbackTimers.set(button, setTimeout(() => {
      button.textContent = "Copy subject";
      feedbackTimers.delete(button);
    }, 2000));
  });
}
