/**
 * Green Delta Insurance PLC — Shared Transactional Template Data
 * Single source of truth shared between Email and SMS templates.
 */

export const BRAND_DATA = {
  companyName: "Green Delta Insurance PLC",
  tagline: "Customer-First Always",
  rating: "AAA Credit Rated",
  established: "Est. 1985",
  address: "Green Delta AIMS Tower, 51-52 Mohakhali C/A, Dhaka-1212",
  idraNotice: "Regulated by Insurance Development and Regulatory Authority (IDRA) Bangladesh",
  hotline: "16516",
  supportEmail: "support@green-delta.com",
  websiteUrl: "https://green-delta.com",
  portalUrl: "https://portal.green-delta.com",
  colors: {
    primaryBlue: "#0A3B74",
    darkNavy: "#001D3D",
    primaryYellow: "#F2A900",
    darkYellow: "#C47D00",
    lightYellow: "#FFF8E5",
    lightBlue: "#EBF3FA",
    slateText: "#0F172A",
    bodyText: "#334155",
    mutedText: "#64748B",
    white: "#FFFFFF",
    bgPage: "#F8FAFC"
  }
};

export const TEMPLATES_CATALOG = [
  {
    id: "otp",
    title: "OTP Verification",
    category: "Security",
    description: "One-time password for account authentication and transaction authorization. Validity: 2 minutes.",
    hasEmail: true,
    hasSms: true,
    badge: "2-Min Expiry"
  },
  {
    id: "forgot-password",
    title: "Forgot Password",
    category: "Security",
    description: "Secure password reset request link with 15-minute expiration notice.",
    hasEmail: true,
    hasSms: true,
    badge: "15-Min Expiry"
  },
  {
    id: "purchase-confirmation",
    title: "Purchase Confirmation",
    category: "Transaction",
    description: "Payment successful order summary, insured person details, premium breakdown, and policy notice.",
    hasEmail: true,
    hasSms: true,
    badge: "Ref Match"
  },
  {
    id: "purchase-failed",
    title: "Purchase Failed",
    category: "Transaction",
    description: "Transaction failure notification with bank error reason and quick payment retry link.",
    hasEmail: true,
    hasSms: true,
    badge: "Retry CTA"
  },
  {
    id: "registration-success",
    title: "User Registration Success",
    category: "Account",
    description: "Welcome onboard email with customer account credentials summary and portal access button.",
    hasEmail: true,
    hasSms: true,
    badge: "Welcome"
  },
  {
    id: "registration-failed",
    title: "User Registration Failed",
    category: "Account",
    description: "Account registration failure notification with instructions to review and verify information.",
    hasEmail: true,
    hasSms: true,
    badge: "Action Required"
  },
  {
    id: "policy-issued",
    title: "Policy Issued Successfully",
    category: "Policy",
    description: "Official policy schedule generation notification with digital PDF download link.",
    hasEmail: true,
    hasSms: true,
    badge: "Policy Issued"
  },
  {
    id: "policy-rejected",
    title: "Policy Rejected / Refund",
    category: "Policy",
    description: "Policy application decline alert with refund initiation details and IDRA reference.",
    hasEmail: true,
    hasSms: true,
    badge: "Refund Active"
  }
];

export const TEMPLATES_DATA = {
  "otp": {
    customerName: "Ali Imran",
    otpCode: "884920",
    validityMinutes: 2,
    validityText: "2 minutes",
    requestTime: "Aug 11, 2026 09:20 PM",
    requestIp: "103.205.71.14",
    emailSubject: "884920 is your Green Delta Insurance OTP (Valid for 2 minutes)",
    smsMessage: "GDIC OTP: 884920 is your verification code for Green Delta Insurance portal. Valid for 2 minutes. Do NOT share this code with anyone. Ref: 884920"
  },

  "forgot-password": {
    customerName: "Tariqul Islam",
    email: "tariqul.islam@example.com",
    phone: "01711223344",
    resetToken: "rst_99401a8b72e104f",
    resetUrl: "https://portal.green-delta.com/reset-password?token=rst_99401a8b72e104f",
    expiryMinutes: 15,
    requestTime: "Aug 11, 2026 09:15 PM",
    emailSubject: "Reset Your Password — Green Delta Insurance PLC",
    smsMessage: "Green Delta Insurance: Password reset requested for tariqul.islam@example.com. Click link to reset: https://gdic.link/rst99401 (Valid 15 mins). Ignore if not requested."
  },

  "purchase-confirmation": {
    customerName: "Ali Imran",
    orderNumber: "ORD-HLT-6A796C641803F",
    dateTime: "Aug 10, 2026 06:15 AM",
    paymentStatus: "Paid",
    insuranceType: "Health Insurance",
    insuredPerson: "Ali Imran",
    email: "kikem@mailinator.com",
    phone: "01757647319",
    dateOfBirth: "Jul 05, 1994",
    gender: "Male",
    sumInsured: "100,000.00 BDT",
    policyPeriod: "Aug 10, 2026 – Aug 09, 2027",
    grossPremium: "234.60 BDT",
    totalAmountPaid: "234.60 BDT",
    verifyProfileUrl: "https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=ORD-HLT-6A796C641803F",
    dashboardUrl: "https://websitetest.green-delta.com/gdic-website/frontend/dashboard",
    emailSubject: "Payment Successful! Complete Profile & View Policy Details — GDIC",
    smsMessage: "GDIC Payment Received: BDT 234.60 for Order ORD-HLT-6A796C641803F. Complete/verify profile info: https://websitetest.green-delta.com/gdic-website/frontend/verify-profile/?order_id=ORD-HLT-6A796C641803F"
  },

  "purchase-failed": {
    customerName: "Mahmud Hasan",
    orderNumber: "ORD-MOT-88912C5011A",
    dateTime: "Aug 11, 2026 04:30 PM",
    paymentStatus: "Failed",
    insuranceType: "Comprehensive Motor Insurance",
    attemptedAmount: "4,250.00 BDT",
    failureReason: "Payment gateway timeout / Insufficient funds response from issuing bank.",
    retryUrl: "https://portal.green-delta.com/checkout/retry?order=ORD-MOT-88912C5011A",
    emailSubject: "Action Required: Payment Failed for Order ORD-MOT-88912C5011A",
    smsMessage: "Green Delta Insurance: Payment of 4,250.00 BDT failed for Order ORD-MOT-88912C5011A. Click to retry payment: https://gdic.link/pay-retry or call 16516."
  },

  "registration-success": {
    customerName: "Nusrat Jahan",
    userId: "GDIC-USR-2026-9912",
    registeredEmail: "nusrat.jahan@example.com",
    phone: "01819887766",
    registrationDate: "Aug 11, 2026 11:00 AM",
    portalUrl: "https://portal.green-delta.com/login",
    emailSubject: "Welcome to Green Delta Insurance PLC — Account Registration Successful",
    smsMessage: "Welcome to Green Delta Insurance! Your account (ID: GDIC-USR-2026-9912) is active. Login to buy policies & track claims: https://portal.green-delta.com"
  },

  "registration-failed": {
    customerName: "Kamrul Ahsan",
    registeredEmail: "kamrul.ahsan@example.com",
    phone: "01912345678",
    failureReason: "Your account registration could not be verified with the submitted information.",
    supportContact: "16516",
    reuploadUrl: "https://portal.green-delta.com/register/verify?ref=REG-ERR-9941",
    emailSubject: "Account Registration Verification Failed — Green Delta Insurance",
    smsMessage: "Green Delta Insurance: Account registration for Kamrul Ahsan failed verification. Please review your information at https://gdic.link/verify or call 16516."
  },

  "policy-issued": {
    customerName: "Farhana Yasmin",
    policyNumber: "POL-FIRE-2026-88401",
    orderNumber: "ORD-FIR-99102A77",
    insuranceType: "Fire & Special Perils Insurance",
    sumInsured: "25,000,000.00 BDT",
    effectiveDate: "Aug 11, 2026 – Aug 10, 2027",
    totalPremium: "18,750.00 BDT",
    downloadUrl: "https://portal.green-delta.com/policies/download/POL-FIRE-2026-88401.pdf",
    emailSubject: "Policy Schedule Issued: POL-FIRE-2026-88401 — Green Delta Insurance PLC",
    smsMessage: "Green Delta Insurance: Policy POL-FIRE-2026-88401 (Fire & Perils) has been issued. Sum Insured: BDT 25,000,000. Download PDF schedule: https://gdic.link/pol-88401"
  },

  "policy-rejected": {
    customerName: "Tanvir Rahman",
    applicationId: "APP-IND-2026-7712",
    insuranceType: "Industrial Risk Management Policy",
    declineReason: "High-risk structural audit evaluation without secondary fire suppression infrastructure.",
    refundAmount: "45,000.00 BDT",
    refundStatus: "Initiated to Bank Account (Ref: BFT-991208)",
    refundEstDays: "3-5 Working Days",
    emailSubject: "Application Status Update & Refund Notification — APP-IND-2026-7712",
    smsMessage: "Green Delta Insurance: Application APP-IND-2026-7712 declined due to risk compliance. Refund of 45,000 BDT initiated (Ref: BFT-991208) to your bank account."
  }
};
