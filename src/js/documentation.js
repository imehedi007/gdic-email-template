import { RENEWAL_REMINDERS, TEMPLATES_CATALOG } from '../data/templates-data.js';

const templateChecks = {
  otp: "Code, validity, request time, and expiry display",
  "forgot-password": "Reset URL, account email, and expiry",
  "purchase-confirmation": "Order and premium values, profile verification, and dashboard URLs",
  "purchase-failed": "Order reference, attempted amount, failure reason, and retry URL",
  "registration-success": "Account ID, registration details, and portal URL",
  "registration-failed": "Verification reason, resubmission URL, and support contact",
  "policy-issued": "Policy number and coverage, premium, and PDF URL",
  "policy-rejected": "Application reference, underwriting decision, decline reason, and support contact",
  "policy-refund": "Confirmed refund initiation, amount, reference, method, and estimated processing time",
  "refund-confirmation": "Confirmed completion, amount, reference, method, and actual completion date",
  "renewal-reminder": "Policy number, coverage expiry date, approved renewal URL, and selected reminder timing",
  "policy-expired": "Confirmed expiry status, policy number, actual expiry date, and approved policy portal URL",
  "renewal-follow-up": "360-day timing, previous policy number, actual expiry date, and approved coverage options URL"
};

const renewalStageNotes = {
  15: "Give the customer time to review the policy and their renewal options.",
  10: "Prompt the customer to check the information they need for renewal.",
  5: "Remind the customer to submit their renewal before the policy expires.",
  0: "Send the final reminder while the current cover is still active."
};

const renewalTimeline = [
  ...RENEWAL_REMINDERS.map(({ id, daysBeforeExpiry }) => ({
    id,
    timing: daysBeforeExpiry ? `${daysBeforeExpiry} days before expiry` : "Expiry day (0 days)",
    title: "Renewal Reminder",
    note: renewalStageNotes[daysBeforeExpiry]
  })),
  {
    id: "policy-expired",
    timing: "1 day after expiry",
    title: "Policy Expired",
    note: "Confirm expiry only if the policy is still marked expired at send time."
  },
  {
    id: "renewal-follow-up",
    timing: "360 days after expiry",
    title: "Renewal Follow-up",
    note: "Offer coverage options if the policy has not been renewed."
  }
];

const sections = [
  {
    id: "getting-started",
    title: "Using this guide",
    content: `
      <p>Use this site as the design reference for GDIC’s transactional messages and the customer dashboard.</p>
      <ol>
        <li>Choose the customer event in <a href="#/">All Templates</a> and open its Email or SMS preview. Use the <a href="#/documentation/renewal-timeline">renewal timeline</a> for messages before and after policy expiry.</li>
        <li>Match the preview’s copy, content order, status labels, and actions. Use the <a href="#/documentation/brand-and-accessibility">brand rules</a> for fonts, colors, and contrast.</li>
        <li>Replace the sample values with data from your own system. Check the finished message against the <a href="#/documentation/client-testing">client testing checklist</a> before release.</li>
        <li>Use the <a href="#/documentation/user-profile">User profile and completion</a> guide to walk through registration, profile updates, and saved details for future purchases.</li>
      </ol>
    `
  },
  {
    id: "user-profile",
    title: "User profile and completion",
    content: `
      <h3>Customer journey</h3>
      <ol>
        <li>Open the <a href="#/dashboard">User Dashboard</a> and sign in with <code>admin</code> for both fields to start with an empty profile. To see registration prefill, <a href="#/dashboard/register">create a demo account</a> with sample data. The dashboard carries over the first name, email, and mobile number, plus any last name, date of birth, NID, or passport number entered during sign-up.</li>
        <li>Open <a href="#/dashboard/profile">Profile</a> to edit personal, contact, identity, and nominee details. The dashboard ring updates as entries become valid or are removed. It shows the overall percentage and the number of fields remaining. The <strong>Next</strong> link opens Profile and focuses the first incomplete field. When one field remains, it is labelled <strong>Missing</strong>.</li>
        <li>Upload, change, or remove a profile picture under <strong>Personal details</strong>. A successfully saved picture adds 5 percentage points. At 100%, the ring turns green and the remaining-fields prompt disappears.</li>
        <li>Open a product under <strong>Saved product details</strong>. Add or remove records as needed. Each product can hold multiple records, and each record shows its own completion percentage.</li>
        <li>In the purchase journey, let customers select a saved record for the relevant product, prefill matching fields, and review or edit them before submitting. The hosted demo covers the profile editor and saved records. Checkout prefill is part of the implementation handoff.</li>
      </ol>
      <h3>How completion is calculated</h3>
      <p>Add the percentage points for valid inputs across the four sections. Each section contributes up to 25 points toward the overall 100%. A valid NID or a valid passport fills the identity section once. For example, entering a valid email adds 10 percentage points to the overall ring.</p>
      <div class="docs-table-scroll" role="region" aria-label="Profile completion weights" tabindex="0">
        <table class="docs-table">
          <thead><tr><th scope="col">Section</th><th scope="col">Fields and contribution to the overall percentage</th></tr></thead>
          <tbody>
            <tr><th scope="row">Personal details</th><td>First name, last name, date of birth, gender, and profile picture add 5 percentage points each.</td></tr>
            <tr><th scope="row">Contact information</th><td>Email address adds 10, contact phone adds 10, and the complete present address adds 5.</td></tr>
            <tr><th scope="row">Identity document</th><td>One valid NID or passport adds 25. Entering both still adds 25.</td></tr>
            <tr><th scope="row">Nominee information</th><td>Full name adds 10, relationship adds 10, and date of birth adds 5.</td></tr>
          </tbody>
        </table>
      </div>
      <p>The present address starts with Bangladesh as the fixed country. Select a division, choose its district in <strong>Area</strong>, and enter the street or local address. Changing the division clears the Area selection and keeps the address text. The address counts as one remaining item until all three editable fields are complete.</p>
      <p>Blank or invalid entries contribute zero. The demo accepts birth dates from 1 January 1900 through today, NIDs with 10–17 digits, and passports with 6–16 letters or digits. The identity section counts as one remaining item until either document is valid. These checks determine completion in the demo. Use your account and identity verification rules for production.</p>
      <h3>Example milestones</h3>
      <p>Starting with an empty profile, this is one way to reach each milestone. Customers can complete sections in any order.</p>
      <ol>
        <li><strong>25% complete.</strong> Fill the five Personal details fields, including the profile picture. A new demo account can also reach 25% from first name, email, and mobile alone (5 + 10 + 10).</li>
        <li><strong>50% complete.</strong> Add a valid email, phone, and address to the finished Personal details section (25 + 25).</li>
        <li><strong>75% complete.</strong> Add a valid NID or passport (50 + 25).</li>
        <li><strong>100% complete.</strong> Add the nominee’s name, relationship, and date of birth (75 + 25). Removing the profile picture brings completion back to 95% and shows it as the missing field.</li>
      </ol>
      <h3>Saved product details</h3>
      <p>Each record has four fields worth 25% each. Its percentage belongs to that individual record. The overall profile ring uses the four core sections above.</p>
      <div class="docs-table-scroll" role="region" aria-label="Saved details by product" tabindex="0">
        <table class="docs-table docs-product-table">
          <thead><tr><th scope="col">Product</th><th scope="col">Details saved per record</th></tr></thead>
          <tbody>
            <tr><th scope="row">Travel Insurance</th><td>Traveller name as shown on the passport, date of birth, passport number, and contact phone.</td></tr>
            <tr><th scope="row">Motor Insurance</th><td>Registration number, make and model, model year, and engine capacity (cc).</td></tr>
            <tr><th scope="row">Peoples Personal Accident</th><td>Insured person’s name, date of birth, relationship to the customer, and contact phone.</td></tr>
            <tr><th scope="row">Nibedita</th><td>Insured woman’s name, relationship to the customer, date of birth, and contact phone. The customer can select herself or add another person such as her mother, sister, or wife.</td></tr>
            <tr><th scope="row">Pet Insurance</th><td>Pet name, species (cat or dog), age in years, and photo. A record with the first three fields filled shows 75% until a readable photo is selected.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="docs-note">
        <h3>Demo data and images</h3>
        <p>Use sample information. Profile edits and saved record fields are saved in the current browser tab for the demo session. Profile pictures and pet photos accept JPG, PNG, or WebP up to 5 MB. The profile picture is saved as a thumbnail. Pet photos are previews that reset on page reload. Signing out clears profile edits and product records. Signing back in with a demo registration restores the sign-up details.</p>
      </div>
    `
  },
  {
    id: "email-integration",
    title: "Email layout and content",
    content: `
      <h3>Frame and hierarchy</h3>
      <p>Use a centered, fluid email card with a maximum width of 600 px. Match the preview’s deep blue logo header, yellow divider, message body, and pale blue contact footer. Use presentation tables and inline styles for critical layout and colors. Give classic Outlook for Windows a 600 px conditional table wrapper.</p>
      <h3>Message and actions</h3>
      <p>Use the event’s subject and a short inbox preheader. Preserve the order of key details and notices shown in the preview. Keep instructions and button labels as text, give long URLs room to wrap, and use approved HTTPS destinations for actions.</p>
      <div class="docs-note">
        <h3>Replace preview values before sending</h3>
        <p>Show the actual expiry time in OTP emails. Use approved production links for purchase verification and the customer dashboard. Connect the footer’s notification preferences and unsubscribe links to the appropriate destinations in your sending system.</p>
      </div>
    `
  },
  {
    id: "template-reference",
    title: "Template reference",
    content: `
      <p>Open an event’s previews to see the intended content and layout. Check the listed details against live event data before sending.</p>
      <div class="docs-table-scroll" role="region" aria-label="Transactional templates" tabindex="0">
        <table class="docs-table">
          <thead><tr><th scope="col">Event</th><th scope="col">Details to verify</th><th scope="col">Previews</th></tr></thead>
          <tbody>
            ${TEMPLATES_CATALOG.map(({ id, title, hasEmail, hasSms }) => `
              <tr>
                <th scope="row">${title}</th>
                <td>${templateChecks[id] ?? ""}</td>
                <td>
                  ${hasEmail ? `<a href="#/templates/${id}/email" aria-label="${title} email preview">Email</a>` : ""}
                  ${hasSms ? `<a href="#/templates/${id}/sms" aria-label="${title} SMS preview">SMS</a>` : ""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <p>Use <strong>Policy Rejected</strong> when underwriting records a decline. Send <strong>Refund Initiated</strong> when processing starts and <strong>Refund Confirmation</strong> once your payment system confirms completion. Keep the application and refund references consistent across the refund updates.</p>
      <p>The <a href="#/documentation/renewal-timeline">renewal timeline</a> has direct links to every reminder, expiry confirmation, and follow-up stage.</p>
    `
  },
  {
    id: "renewal-timeline",
    title: "Renewal timeline",
    content: `
      <p>Count calendar days from the actual expiry date in the policy’s time zone. Use the same policy reference, expiry date, and approved destination in the email and SMS for each step.</p>
      <ol class="docs-timeline" role="list" aria-label="Renewal messages in sending order">
        ${renewalTimeline.map(({ id, timing, title, note }) => `
          <li>
            <div class="docs-timeline-details">
              <p class="docs-timeline-timing">${timing}</p>
              <h3>${title}</h3>
              <p>${note}</p>
            </div>
            <div class="docs-timeline-links">
              <a href="#/templates/${id}/email" aria-label="${title}, ${timing}, email preview">Email preview</a>
              <a href="#/templates/${id}/sms" aria-label="${title}, ${timing}, SMS preview">SMS preview</a>
            </div>
          </li>
        `).join("")}
      </ol>
      <p>Check the policy status before sending. Skip any remaining messages if the policy has been renewed or cancelled.</p>
    `
  },
  {
    id: "brand-and-accessibility",
    title: "Brand guidelines and accessibility",
    content: `
      <p>Use Anek Bangla as the primary and secondary typeface in both Bangla and English. See <a href="#/brand">Brand System</a> for the full type scale, bilingual contrast specimens, and component examples.</p>
      <h3>Email typography</h3>
      <p>Match the email previews with 24 px bold titles, 16 px body text, and 14 px semibold button labels. Use a 1.5 line height for body copy. The email font stack is Anek Bangla, Arial, Helvetica, Nirmala UI, then system sans-serif. Classic Outlook uses the fallback stack.</p>
      <h3>Palette and contrast</h3>
      <ul class="docs-palette">
        <li><span style="background: var(--color-blue-dark);" aria-hidden="true"></span><strong>Deep Blue</strong><code>#001D3D</code></li>
        <li><span style="background: var(--color-blue-primary);" aria-hidden="true"></span><strong>Brand Blue</strong><code>#0A3B74</code></li>
        <li><span style="background: var(--color-yellow-primary);" aria-hidden="true"></span><strong>Brand Yellow</strong><code>#F2A900</code></li>
        <li><span style="background: var(--color-blue-light);" aria-hidden="true"></span><strong>Pale Blue</strong><code>#EBF3FA</code></li>
        <li><span style="background: var(--color-yellow-light);" aria-hidden="true"></span><strong>Pale Yellow</strong><code>#FFF8E5</code></li>
      </ul>
      <ul>
        <li>Use Pale Blue text on Brand Blue for standard buttons. Use Deep Blue text on Brand Yellow for priority actions. These pairs measure 9.91:1 and 8.41:1 respectively.</li>
        <li>Use Deep Blue for reading text and pale blue or pale yellow for notices. Brand Yellow on Pale Yellow measures 1.90:1 and fails the minimum for text.</li>
      </ul>
      <h3>Email status panels</h3>
      <ul>
        <li><strong>Success.</strong> Use Dark Green <code>#065F46</code> on Pale Green <code>#ECFDF5</code> for confirmed payments, policy issuance, successful registration, and completed refunds. Contrast 7.29:1.</li>
        <li><strong>Red status.</strong> Use Dark Red <code>#991B1B</code> on Pale Red <code>#FEF2F2</code> for failed payments, unsuccessful registration verification, policy rejection, renewal reminders, and expiry confirmations. Contrast 7.60:1 in light mode, with a 10.13:1 red pairing in the defined dark palette.</li>
        <li><strong>Warning.</strong> Use Deep Blue <code>#001D3D</code> on Pale Yellow <code>#FFF8E5</code> for password reset requests, expiry notices, and follow-up actions. Contrast 15.94:1.</li>
        <li><strong>Information.</strong> Use Deep Blue <code>#001D3D</code> on Pale Blue <code>#EBF3FA</code> for OTP delivery, refund initiation, document updates, and renewal follow-up. Contrast 15.07:1.</li>
      </ul>
      <p>Put the outcome or purpose in the heading so the message can be understood without its color.</p>
    `
  },
  {
    id: "image-fallback",
    title: "Image fallback",
    content: `
      <h3>In the preview</h3>
      <p>Use <strong>Block Images</strong> to hide the logo and display its alt text, “Green Delta Insurance PLC”. The browser preview also shows the alt text when the image fails to load or cannot be decoded. Toggle the control again to restore images that are available.</p>
      <h3>In delivered email</h3>
      <p>The HTML uses a standard <code>img</code> element with alt text. The receiving client decides how to render blocked or broken images. Some show the alt text and others show an empty placeholder. Keep the message, instructions, and actions in HTML text so they remain readable either way.</p>
      <h3>Set the logo source for production</h3>
      <p>Use the approved white logo on the deep blue header. Display it at 180 px wide and set its alt text to “Green Delta Insurance PLC”. Use a publicly accessible HTTPS image URL and confirm that it loads a valid PNG without signing in.</p>
    `
  },
  {
    id: "sms-integration",
    title: "SMS design and delivery",
    content: `
      <p>Use the SMS preview as the copy reference. Include the sender name, the event update, and any action the recipient needs to take. Keep order references, amounts, and destinations consistent with the email for the same event.</p>
      <p>Use the SMS preview to estimate encoding and segment count. Bangla text can switch the message to Unicode. Check the final text with your provider before sending, since encoding and segment count affect delivery and billing.</p>
    `
  },
  {
    id: "client-testing",
    title: "Client testing and release",
    content: `
      <p>The desktop, mobile, compact, Dark Mode, and Block Images controls help find layout issues before an inbox test. The 640, 375, and 320 px settings are browser preview widths. The email card caps at 600 px and has a fixed-width wrapper for classic Outlook.</p>
      <p>Dark Mode previews the defined dark canvas and status colors. Gmail mobile and some Outlook versions may recolor messages automatically. Check both themes in the receiving client and keep the status explicit in the heading.</p>
      <ol>
        <li>Compare your implementation with the hosted desktop, mobile, and compact previews. Check long links, Bangla and English text, and action labels.</li>
        <li>Check with images blocked and with the logo URL unavailable. Confirm that recipients can identify the sender and complete the action. Review the fallback font and dark-mode readability.</li>
        <li>Send to approved test inboxes through your integration. Check Gmail web and mobile, classic Outlook for Windows, and Outlook mobile. Inspect the received subject, preheader, wrapping, actions, footer links, and image behavior.</li>
        <li>Verify the production URLs, sender configuration, and event details before enabling sends. For renewal messages, check timing and policy status against the <a href="#/documentation/renewal-timeline">renewal timeline</a>. Confirm SMS encoding and segment count with your gateway.</li>
      </ol>
      <p>Client references are available in <a href="https://developers.google.com/workspace/gmail/design/css">Google’s Gmail CSS guide</a> and <a href="https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/email-troubleshoot-rendering">Microsoft’s email rendering guide</a>.</p>
    `
  }
];

function focusSection(heading) {
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ behavior: "instant" });
}

export function renderDocumentation(sectionId) {
  const root = document.getElementById("app-root");
  if (!root) return;

  if (!root.querySelector(".docs-page")) {
    root.innerHTML = `
      <div class="docs-page">
        <header class="docs-hero">
          <div class="container">
            <h1>Developer Documentation</h1>
            <p>Implementation guide for Green Delta Insurance PLC’s email and SMS templates, customer dashboard, and profile completion.</p>
          </div>
        </header>
        <div class="container docs-layout">
          <nav class="docs-sidebar" aria-label="Documentation sections">
            <p>On this page</p>
            <ul>
              ${sections.map(({ id, title }) => `<li><a href="#/documentation/${id}">${title}</a></li>`).join("")}
            </ul>
          </nav>
          <div class="docs-content">
            ${sections.map(({ id, title, content }) => `
              <section aria-labelledby="docs-${id}">
                <h2 id="docs-${id}" tabindex="-1">${title}</h2>
                ${content}
              </section>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

  const headings = [...root.querySelectorAll(".docs-content h2")];
  const links = [...root.querySelectorAll(".docs-sidebar a")];
  const observer = new AbortController();
  let currentLink = links.find(link => link.hasAttribute("aria-current"));

  function syncActiveSection() {
    const offset = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 2;
    const next = headings.findIndex(heading => heading.getBoundingClientRect().top > offset);
    const page = document.documentElement;
    const atBottom = window.scrollY + page.clientHeight >= page.scrollHeight - 2;
    const index = atBottom || next === -1 ? headings.length - 1 : Math.max(0, next - 1);
    const link = links[index];
    if (link === currentLink) return;

    currentLink?.removeAttribute("aria-current");
    link.setAttribute("aria-current", "location");
    currentLink = link;
  }

  const requested = sections.findIndex(section => section.id === sectionId);
  if (requested >= 0) {
    const heading = headings[requested];
    focusSection(heading);
    links[requested].addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      focusSection(heading);
      syncActiveSection();
    }, { signal: observer.signal });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  syncActiveSection();
  window.addEventListener("scroll", syncActiveSection, { passive: true, signal: observer.signal });
  window.addEventListener("resize", syncActiveSection, { signal: observer.signal });
  return () => observer.abort();
}
