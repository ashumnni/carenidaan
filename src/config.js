/**
 * Site configuration — the ONE place to change URLs, emails and integrations.
 * Every value wrapped in [BRACKETS] or marked TODO is a placeholder you must replace
 * before going live. See PLACEHOLDERS.md for the full list.
 */
export default {
  // Public URL of the site (no trailing slash). Used for canonical URLs, sitemap and Open Graph.
  siteUrl: 'https://carenidaan.ai',
  siteName: 'Carenidaan.ai',
  productName: 'CareOS',

  // Contact addresses shown on the site (TODO: replace with real inboxes).
  emails: {
    hello: 'hello@carenidaan.ai',      // [CONFIRM INBOX]
    careers: 'careers@carenidaan.ai',  // [CONFIRM INBOX]
    partners: 'partners@carenidaan.ai',// [CONFIRM INBOX]
    privacy: 'privacy@carenidaan.ai',  // [CONFIRM INBOX] — also your Grievance Officer contact
    safety: 'safety@carenidaan.ai',    // [CONFIRM INBOX]
  },
  phone: '', // e.g. '+91 00000 00000' — leave empty to hide. [OPTIONAL PHONE]
  address: '[REGISTERED OFFICE ADDRESS], India',
  legalName: 'Carenidaan.ai',

  // Social profiles (TODO: replace with your real profile URLs).
  social: {
    x: 'https://x.com/carenidaan',
    facebook: 'https://www.facebook.com/profile.php?id=61597160189985',
    linkedin: 'https://www.linkedin.com/company/144210369/',
    instagram: 'https://www.instagram.com/carenidaan.ai/',
  },

  /**
   * Forms backend: URL of the Supabase Edge Function in /supabase/functions/submit.
   * Example: 'https://abcdefgh.supabase.co/functions/v1/submit'
   * While this is empty the site runs in DEMO MODE: forms validate and show a success
   * state, plus a visible "Demo mode — nothing was sent" note. Nothing is stored.
   */
  submitUrl: '',

  /**
   * Booking: your Cal.com link, e.g. 'carenidaan/intro-call' (username/event-slug).
   * In Cal.com → Event type → Advanced, turn on "Lock timezone on booking page" and
   * pick Asia/Kolkata so every visitor books in IST. Cal.com hides taken slots and
   * sends the confirmation email.
   */
  calLink: '',
  calOrigin: 'https://app.cal.com',

  // Privacy-friendly analytics (Plausible). Loaded only after the visitor accepts.
  plausibleDomain: 'carenidaan.ai',
  plausibleSrc: 'https://plausible.io/js/script.tagged-events.js',

  // Date the legal pages were last updated (shown on Privacy and Terms).
  legalUpdated: '2026-12-03',

  // Admin credentials to reveal the "Add a role" admin panel on /careers/ [CHANGE PASSCODE BEFORE LAUNCH].
  // Note: browser-side check hides UI for visitors; permanent roles live in src/roles.json.
  adminEmail: 'admin@carenidaan.com',
  adminPasscode: 'Correct21@',
};
