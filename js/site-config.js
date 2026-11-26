/**
 * Centralized Site Configuration (V2.0)
 *
 * Manage operational mode, corporate identity, contact channels, and launch settings
 * in one place without editing individual HTML pages.
 *
 * Modes:
 *  - 'pre-launch' : Business launch in preparation. Disables commercial intake,
 *                   hides unconfirmed registration/contact placeholders, and shows
 *                   Pre-Launch status notices.
 *  - 'active'     : Open for B2B inquiries. Displays confirmed entity name, domain,
 *                   contact email, U.S. registration + Taiwan delivery details,
 *                   and activates the contact workflow.
 */

window.SITE_CONFIG = {
  // Switch between 'pre-launch' and 'active'
  mode: 'pre-launch',

  // Corporate Identity (leave "" while unconfirmed; raw bracketed placeholders are never shown)
  companyName: '',
  companyShortName: 'Independent CAE Advisory',
  founderName: '',
  founderTitle: 'Principal Structural CAE Consultant',
  registrationState: '', // e.g. 'Delaware, United States' (shown only in 'active' mode when set)
  deliveryBase: 'Taiwan',

  // Domain & Contact Endpoints
  domain: '', // Leave '' to default to GitHub Pages URL (ceri1126.github.io/my-LLC)
  contactEmail: '', // e.g. 'contact@yourdomain.com' (shown only in 'active' mode when set)
  formEndpoint: '', // Optional real form backend URL (e.g. Formspree / Cloudflare Worker). Leave '' if none.

  // Industry Classification (displayed strictly in Footer / Governance metadata)
  naicsCode: '541330',
  naicsLabel: 'NAICS 541330 — Engineering Services',

  // Legal Notice Metadata
  legalLastUpdated: 'November 2026'
};
