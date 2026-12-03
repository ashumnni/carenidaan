# Placeholders to Replace Before Launch

Every placeholder below is also marked with `[BRACKETS]` or comments in the source files (`src/config.js` and `src/i18n/{en,hi,hinglish}.js`).

## 1. Site Config, Emails & Legal Entity (`src/config.js`)
- `emails.hello`, `emails.careers`, `emails.partners`, `emails.privacy`, `emails.safety` — confirm these real inboxes exist and route to your team (including Grievance Officer for `privacy@carenidaan.ai`).
- `phone` — optional public phone number (leave `''` to hide).
- `address`: `[REGISTERED OFFICE ADDRESS], India`
- `legalName`: configured as `Carenidaan.ai` (update to your incorporated entity name once registered).
- `legalUpdated`: update whenever Privacy Policy or Terms change.

## 2. Social Links (`src/config.js`)
- `social.x`: configured as `https://x.com/carenidaan`
- `social.facebook`: configured as `https://www.facebook.com/profile.php?id=61597160189985`
- `social.linkedin`: configured as `https://www.linkedin.com/company/144210369/`
- `social.instagram`: configured as `https://www.instagram.com/carenidaan.ai/`

## 3. Integrations (`src/config.js`)
- `submitUrl`: set to your deployed Supabase Edge Function URL (`https://<project>.supabase.co/functions/v1/submit`) or Google Apps Script URL for waitlist-only. Until set, forms run in Demo Mode.
- `calLink`: set to your Cal.com event slug (`username/event-slug`), with timezone locked to `Asia/Kolkata` (IST).
- `plausibleDomain`: confirm `carenidaan.ai` is added in your Plausible dashboard.
- `adminPasscode`: configured in `src/config.js` alongside `adminEmail` (`admin@carenidaan.com`) to reveal the Careers "Add a role" UI in the browser; permanent roles live in `src/roles.json`.

## 4. About, Partners & Blog Content (`src/i18n/en.js`, `hi.js`, `hinglish.js`)
- **About us**: `[TEAM MEMBER NAME] · [ROLE]`, `[ADVISOR NAMES AND CREDENTIALS]` (publish advisor names only with written consent).
- **Partners**: `[CONFIRM VERIFICATION PROCESS]`, `[HOSPITAL PARTNER NAME]`, `[AMBULANCE PARTNER NAME]`, `[OPERATOR NAME]` / `[HOSPITAL NAME]` in the interactive phone mockup once real partners sign in writing.
- **Reply SLAs**: `[X]` working days in Partner, Contact, and Role application auto-reply messages.
- **FAQ pricing**: `[CONFIRM PRICING MODEL]`.
- **Blog posts (3 placeholders)**: `[AUTHOR NAME]`, `[ADD A PERSONAL NOTE FROM THE FOUNDERS HERE.]`, `[LINK TO TESTING NOTE WHEN READY]`, `[CONFIRM WITH COUNSEL]`.

## 5. Careers (`src/i18n/en.js`, `hi.js`, `hinglish.js`)
- `[PILOT CITY]` for City Operations Lead. Confirm or edit the 4 sample roles under `roles` (all other roles are marked open to remote across India).

## 6. Legal Policies (`src/i18n/en.js`, `hi.js`, `hinglish.js`)
- **Privacy Policy**: `[REPLACE WITH FINAL POLICY TEXT APPROVED BY YOUR COUNSEL.]` and all `[LEGAL TEXT: ...]` blocks (including DPDP Act 2023 details and Grievance Officer name).
- **Terms of Use**: `[REPLACE WITH FINAL TERMS APPROVED BY YOUR COUNSEL.]`, `[CONFIRM JURISDICTION CITY]`, and `[LEGAL TEXT]` blocks.
