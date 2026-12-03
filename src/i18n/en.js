/**
 * English content for every page. Hindi (hi.js) and Hinglish (hinglish.js) mirror
 * this exact structure. Strings may contain simple inline HTML (<strong>, <a>) and
 * {placeholders} filled in by templates. Keep sentences short, plain and active.
 *
 * CONTENT RULES: no diagnosis or cure claims, no "100% accurate", no invented
 * testimonials, statistics, partners or awards. Use [BRACKETED] placeholders.
 */
export default {
  meta: {
    langName: 'English',
    ogLocale: 'en_IN',
    siteTagline: 'Healthcare coordination for India',
  },

  common: {
    skip: 'Skip to main content',
    emergency: {
      text: 'In an emergency, call 112',
      short: 'Emergency? Call 112',
      cta: 'Call 112',
      aria: 'Call 112, India’s emergency number',
    },
    nav: {
      label: 'Main',
      home: 'Home',
      product: 'What CareOS does',
      safety: 'Safety promise',
      partners: 'Doctors & Hospitals',
      about: 'About us',
      careers: 'Careers',
      articles: 'Articles',
      blog: 'Updates',
      ads: 'Launch Ad Kit',
      faq: 'FAQ',
      contact: 'Contact',
      book: 'Book a call',
      early: 'Early access',
      privacy: 'Privacy Policy',
      terms: 'Terms',
      menu: 'Menu',
      close: 'Close menu',
    },
    theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
    lang: { label: 'Language', choose: 'Choose language' },
    homeLabel: 'Carenidaan.ai home',
    status: {
      pilot: 'Pilot city: coming soon',
      inDev: 'In development',
      planned: 'Planned',
      illustration: 'Illustration',
      notLive: 'Not live yet',
    },
    cta: {
      early: 'Join early access',
      book: 'Book a call',
      learn: 'See what CareOS does',
      safety: 'Read our safety promise',
      partner: 'Partner with us',
      contact: 'Contact us',
      readMore: 'Read more',
      allPosts: 'All updates',
      viewRole: 'View role',
      apply: 'Apply for this role',
      back: 'Back',
    },
    ctaBand: {
      title: 'Be first to try CareOS in your city',
      body: 'Join the early access list. We will write when a pilot opens near you. No spam.',
    },
    footer: {
      tagline: 'CareOS helps families in India find the right care, faster. It does not replace a doctor.',
      company: 'Company',
      product: 'Product',
      legal: 'Legal',
      follow: 'Follow us',
      newsTitle: 'Get product updates',
      newsBody: 'One short email when something real ships. Unsubscribe anytime.',
      newsLabel: 'Email address',
      newsBtn: 'Subscribe',
      newsSuccess: 'Thank you. Please check your inbox to confirm.',
      rights: '© {year} {legalName}. All rights reserved.',
      notMedical: 'CareOS is not an emergency service. In an emergency, call 112.',
      social: { x: 'Carenidaan on X', facebook: 'Carenidaan on Facebook', linkedin: 'Carenidaan on LinkedIn', instagram: 'Carenidaan on Instagram' },
      cookies: 'Cookie settings',
    },
    cookie: {
      title: 'Your privacy',
      body: 'We do not use advertising or tracking cookies. With your OK, we count visits with Plausible, a privacy-friendly tool that does not use cookies or track you across sites.',
      accept: 'Allow analytics',
      decline: 'No, thanks',
      more: 'Privacy Policy',
    },
    promo: {
      badge: 'Launching soon · Pilot city',
      title: 'CareOS is coming soon',
      body: 'Find a doctor, book an ambulance, check hospital readiness and manage lab tests in one calm app — in 20+ Indian languages.',
      cta: 'Join early access',
      later: 'Maybe later',
      close: 'Close announcement',
      note: 'CareOS does not replace a doctor. In an emergency, call 112.',
    },
    forms: {
      required: 'Required',
      optional: '(optional)',
      sending: 'Sending…',
      errorTitle: 'Please fix the following:',
      errGeneric: 'Something went wrong. Please try again, or email us at {email}.',
      errRequired: 'Please fill in this field.',
      errEmail: 'Please enter a valid email address, like name@example.com.',
      errPhone: 'Please enter a 10-digit Indian mobile number.',
      errUrl: 'Please enter a full link starting with https://',
      errConsent: 'Please tick this box to continue.',
      errChoice: 'Please choose an option.',
      errFileType: 'Please upload a PDF, DOC or DOCX file.',
      errFileSize: 'The file is larger than 5 MB. Please upload a smaller file.',
      errMin: 'Please write at least {n} characters.',
      demo: 'Demo mode: the form backend is not connected yet, so nothing was sent or saved.',
      name: 'Full name',
      email: 'Email',
      phone: 'Mobile number',
      phoneHint: '10 digits. We only call about your request.',
      city: 'City',
      message: 'Message',
      consentData: 'I agree that Carenidaan.ai may store these details to reply to me, as described in the <a href="{privacy}">Privacy Policy</a>.',
      notEmergency: 'This form is not for emergencies. If someone needs urgent help, call 112.',
    },
    breadcrumbHome: 'Home',
    placeholderPost: 'Placeholder post',
    lastUpdated: 'Last updated: {date}',
    onThisPage: 'On this page',
  },

  /* Shared, interactive "How CareOS works" section */
  how: {
    eyebrow: 'How CareOS works',
    title: 'From SOS to the right hospital, one step at a time',
    intro: 'Click through the steps to see the planned emergency flow. The phone is an illustration, not a live app.',
    tablistLabel: 'Steps in the emergency flow',
    stepWord: 'Step',
    prev: 'Previous step',
    next: 'Next step',
    count: 'Step {n} of {total}',
    phoneLabel: 'Illustration of the planned CareOS app. Not a live service.',
    steps: [
      {
        label: 'SOS',
        title: 'Tap SOS',
        body: 'One tap starts help. CareOS shows a button to call 112 straight away. With your consent, it shares your location with the family members you choose.',
        note: 'Calling 112 always comes first. CareOS adds coordination; it does not replace emergency services.',
        screen: { top: 'Emergency', sub: 'Need help right now?', btn: 'Call 112', line: 'Share your location with 2 family contacts?', share: 'Share', skip: 'Not now' },
      },
      {
        label: 'Urgency check',
        title: 'Answer a few quick questions',
        body: 'An AI-assisted check asks simple questions in Hindi, Hinglish or English. It helps sort how urgent things are. It does not diagnose.',
        note: 'If any red-flag sign appears, such as chest pain or trouble breathing, CareOS tells you to call 112 now. It never talks you out of urgent care.',
        screen: { top: 'Quick check', q1: 'Is the person breathing normally?', yes: 'Yes', no: 'No', q2: 'Chest pain or pressure?', flag: 'Red-flag sign. Call 112 now.', disclaimer: 'This is not a diagnosis.' },
      },
      {
        label: 'Ambulance',
        title: 'Book an ambulance and follow it',
        body: 'CareOS sends the request to a verified ambulance partner nearby. When live tracking is available in your city, you see the ambulance on a map.',
        note: 'Ambulance booking is not live yet. Partners will be listed only after they are verified and connected.',
        screen: { top: 'Ambulance', status: 'Request sent', operator: '[OPERATOR NAME]', eta: 'Arrival time shows when tracking is live', mapLabel: 'Sample route' },
      },
      {
        label: 'Hospital',
        title: 'Reach a hospital that is ready',
        body: 'CareOS suggests nearby hospitals by specialty and emergency readiness. With your consent, it shares the key details with the care team before you arrive.',
        note: 'You choose what is shared. Every access to your health data is logged, and you can see the log.',
        screen: { top: 'Hospitals near you', h1: '[HOSPITAL NAME]', h1meta: 'Emergency · Cardiology', h2: '[HOSPITAL NAME]', h2meta: 'Emergency · Trauma', consent: 'Share summary with the hospital?', share: 'Share with consent' },
      },
    ],
  },

  /* Module names + short descriptions, used on Home and What CareOS does */
  modules: {
    doctor: { title: 'Find a doctor', body: 'Book a clinic visit, a video consult or a home visit with a verified doctor.' },
    sos: { title: 'Emergency SOS', body: 'A clear path to 112, plus an AI-assisted urgency check that sends red flags to urgent care.' },
    ambulance: { title: 'Ambulance booking', body: 'Request a verified ambulance and follow it on a map where live tracking is available.' },
    hospital: { title: 'Hospital discovery', body: 'Compare hospitals by specialty, price range and emergency readiness.' },
    diagnostics: { title: 'Diagnostics', body: 'Book lab tests with home sample collection and get reports in the app.' },
    medicine: { title: 'Medicine delivery', body: 'Order prescribed medicines from licensed pharmacies.' },
    nursing: { title: 'Home nursing', body: 'Arrange trained, verified nurses and caregivers at home.' },
    payments: { title: 'Payments', body: 'Pay for visits, tests and services in one place, with clear receipts.' },
    followup: { title: 'Follow-up reminders', body: 'Reminders for medicines, check-ups and test results, so nothing slips.' },
    language: { title: 'Hindi, Hinglish, English', body: 'Use CareOS in the language you think in. Switch anytime.' },
  },

  audiences: {
    families: { title: 'Patients and families', body: 'One place to find care, handle emergencies and keep track of follow-ups for the people you look after.' },
    doctors: { title: 'Doctors', body: 'Clinic, video and home-visit bookings with clean patient context, shared only with consent.' },
    hospitals: { title: 'Hospitals', body: 'Show your specialties and emergency readiness, and get advance notice of incoming patients.' },
    ambulance: { title: 'Ambulance operators', body: 'Receive verified requests with location and clear handover details.' },
    employers: { title: 'Employers', body: 'Give your teams and their families a simple way to reach care.' },
    hotels: { title: 'Hotels', body: 'Help guests find a doctor or an ambulance quickly, in their language.' },
  },

  pages: {
    /* ---------------- HOME ---------------- */
    home: {
      title: 'Carenidaan.ai — CareOS, healthcare coordination for India',
      description: 'CareOS brings doctors, emergency SOS, ambulances, hospitals, tests, medicines and home nursing into one calm app for Indian families. In Hindi, Hinglish and English.',
      hero: {
        eyebrow: 'CareOS by Carenidaan.ai',
        title: 'The right care, without the running around',
        lead: 'CareOS connects doctors, ambulances, hospitals, tests and medicines in one app. Built for Indian families, in Hindi, Hinglish and English.',
        note: 'CareOS does not give a final diagnosis and does not replace a doctor. In an emergency, always call 112 first.',
        artLabel: 'Illustration: a heart with a pulse line passing through it, surrounded by leaves.',
      },
      problem: {
        eyebrow: 'Why CareOS',
        title: 'Getting care should not feel like a second emergency',
        body: 'Today a family might call five numbers to find a doctor, an ambulance and a hospital bed. Each step has a new form, a new language and a new wait. CareOS puts these steps in one place, so you can focus on the person you care for.',
        points: [
          'One app for doctors, emergencies, tests, medicines and nursing.',
          'Plain questions in the language you speak at home.',
          'Your health data is shared only with your consent. Every access is logged.',
        ],
      },
      modulesTitle: 'Everything around care, in one place',
      modulesIntro: 'CareOS is being built in stages. Each card shows its honest status today.',
      safety: {
        eyebrow: 'Our safety promise',
        title: 'AI helps sort. People decide.',
        body: 'Our urgency check helps you understand how fast to act. It does not diagnose, and it does not replace a doctor. Red-flag signs always lead to urgent care.',
      },
      status: {
        eyebrow: 'Where we are',
        title: 'We are building CareOS now',
        body: 'CareOS is not live yet. We are preparing a first pilot city and talking to doctors, hospitals and ambulance operators. We will only show a service as available once it is truly connected.',
      },
      audienceTitle: 'Built for everyone in the care journey',
      articles: {
        eyebrow: 'Medical News & Articles',
        title: 'Plain-language health reads and medical news',
        lead: 'Short guides for Indian families and curated public-health summaries. General information only — not medical advice.',
        viewAll: 'All medical news & articles',
      },
    },

    /* ---------------- ABOUT ---------------- */
    about: {
      title: 'About us — Carenidaan.ai',
      description: 'Carenidaan.ai builds CareOS, a calm healthcare coordination app for India. Learn why we started, what we believe and how we work.',
      hero: { eyebrow: 'About us', title: 'We are building the calm path to care', lead: 'Carenidaan.ai makes CareOS. Our goal is simple: when someone in your family needs care, you should know what to do next.' },
      story: {
        title: 'Why we started',
        body: [
          'In India, finding care often means many phone calls, many apps and a lot of guessing. In an emergency, that lost time matters.',
          'We started Carenidaan.ai because finding care in India should not feel like a scramble. When someone you love is unwell, you should not need ten apps and a dozen phone calls to find help. CareOS brings doctors, ambulances and hospitals together in one place, so families know what to do next.',
          '“Nidaan” means finding the cause, or a solution. We use the name as a promise to help families find the right next step. Diagnosis stays with doctors.',
        ],
      },
      values: {
        title: 'What we believe',
        items: [
          { title: 'Safety before speed', body: 'We would rather send someone to urgent care when unsure than risk missing a red flag.' },
          { title: 'Consent, always', body: 'Your health data is yours. We share it only when you say yes, and we log every access.' },
          { title: 'Plain language', body: 'Short sentences in Hindi, Hinglish and English. No jargon, no fine-print tricks.' },
          { title: 'Honest status', body: 'We never show a service as live until it is truly connected and verified.' },
        ],
      },
      team: {
        title: 'The team',
        body: 'We are a small team of engineers, designers and clinicians. [Add team names, roles and short bios here once you are ready to publish them.]',
        placeholder: '[TEAM MEMBER NAME] · [ROLE]',
      },
      advisors: { title: 'Clinical advisors', body: '[ADVISOR NAMES AND CREDENTIALS — add only with their written permission.]' },
    },

    /* ---------------- PRODUCT ---------------- */
    product: {
      title: 'What CareOS does — doctors, SOS, ambulances, hospitals and more',
      description: 'See every part of CareOS: find a doctor, emergency SOS with an AI-assisted urgency check, ambulance booking, hospital discovery, diagnostics, medicines, home nursing and reminders.',
      hero: { eyebrow: 'What CareOS does', title: 'One app for the whole care journey', lead: 'CareOS links the steps families usually handle alone. Here is what each part does, and where it stands today.' },
      modulesTitle: 'The parts of CareOS',
      aiTitle: 'What the AI urgency check does, and does not do',
      aiDoes: { title: 'It does', items: ['Ask short, plain questions in your language.', 'Help you judge how quickly to get care.', 'Send any red-flag sign straight to urgent care and 112.', 'Hand a clear summary to the doctor, with your consent.'] },
      aiDoesNot: { title: 'It does not', items: ['Give a final diagnosis.', 'Replace a doctor, nurse or emergency service.', 'Prescribe medicines.', 'Promise any outcome.'] },
      audienceTitle: 'Who CareOS is for',
    },

    /* ---------------- SAFETY ---------------- */
    safety: {
      title: 'Our safety promise — Carenidaan.ai',
      description: 'How CareOS keeps people safe: AI never gives a final diagnosis, red-flag symptoms always go to urgent care, and health data is shared only with consent, with every access logged.',
      hero: { eyebrow: 'Safety promise', title: 'Our safety promise, in plain words', lead: 'These are the rules CareOS is built on. If we ever fall short, we want to hear about it.' },
      promises: [
        { title: 'AI does not give a final diagnosis', body: 'The urgency check helps you decide how fast to act. Only a qualified doctor can diagnose. CareOS does not replace a doctor.' },
        { title: 'Red flags always lead to urgent care', body: 'Signs like chest pain, trouble breathing, heavy bleeding, fainting or stroke signs send you to 112 and the nearest emergency department. The app never tells you to wait them out.' },
        { title: 'Your data moves only with your consent', body: 'We share health data with a doctor, hospital or family member only when you agree. You can withdraw consent at any time.' },
        { title: 'Every access is logged', body: 'Each time someone views or receives your health data, we record who, when and why. You can see this log in the app.' },
        { title: 'Verified providers only', body: 'Doctors, hospitals, labs, pharmacies, nurses and ambulance operators are checked before they appear in CareOS.' },
        { title: 'Honest about what is live', body: 'We label services as “in development” or “coming soon” until they truly work in your city.' },
      ],
      relay: {
        title: 'Community Emergency Relay',
        badge: 'Planned · opt-in',
        body: [
          'Community Emergency Relay is a planned feature. It may alert nearby responders while an ambulance is on the way.',
          'It is opt-in. Only trained and verified responders can join, for example people with current first-aid or CPR certification that we have checked.',
          'CareOS will never ask untrained people to perform medical procedures. If you are not trained, the app will only ask you to call 112, stay safe and stay with the person.',
        ],
      },
      redFlags: {
        title: 'Call 112 now if you notice',
        items: ['Chest pain or pressure', 'Trouble breathing', 'Sudden weakness, face drooping or slurred speech', 'Fainting or not waking up', 'Heavy bleeding', 'A seizure', 'Severe allergic reaction'],
        note: 'This list is not complete. If you are worried, call 112.',
      },
      report: { title: 'Report a safety concern', body: 'Seen something unsafe in CareOS or on this website? Email {email}. We read every message.' },
    },

    /* ---------------- PARTNERS ---------------- */
    partners: {
      title: 'For doctors, hospitals and ambulance operators — partner with CareOS',
      description: 'Join CareOS as a doctor, hospital, ambulance operator, lab, pharmacy, employer or hotel. Get verified patient requests with consent-based records.',
      hero: { eyebrow: 'For doctors & hospitals', title: 'Partner with CareOS', lead: 'We are looking for doctors, hospitals and ambulance operators who want a calmer, clearer way to receive patients. Join us before our first pilot.' },
      groups: [
        { key: 'doctors', title: 'For doctors', items: ['Clinic, video and home-visit bookings in one calendar.', 'A short, structured patient summary before the visit, shared with consent.', 'Reminders that help patients come back for follow-ups.'] },
        { key: 'hospitals', title: 'For hospitals', items: ['Show your specialties, price ranges and emergency readiness.', 'Advance notice when a patient is on the way.', 'Consent-based record sharing, with every access logged.'] },
        { key: 'ambulance', title: 'For ambulance operators', items: ['Verified requests with location and contact.', 'Live tracking shared with the family, when integrated.', 'Clear handover details to the receiving hospital.'] },
        { key: 'others', title: 'Labs, pharmacies, nurses, employers and hotels', items: ['Labs: home sample collection bookings.', 'Pharmacies: prescription orders.', 'Employers and hotels: simple care access for teams and guests.'] },
      ],
      verify: {
        title: 'How verification works',
        steps: [
          { title: 'Tell us about you', body: 'Share your registration, licences and service area.' },
          { title: 'We check', body: 'We verify documents with the issuing bodies where possible. [CONFIRM VERIFICATION PROCESS]' },
          { title: 'Agree the terms', body: 'Clear service levels, fees and data rules, in writing.' },
          { title: 'Go live, carefully', body: 'You appear in CareOS only when your integration is tested.' },
        ],
      },
      pilotTitle: 'Pilot partners',
      pilotBody: 'We will list partners here only after they agree in writing.',
      form: {
        title: 'Tell us about your organisation',
        intro: 'We reply within [X] working days.',
        org: 'Organisation or clinic name',
        type: 'You are a',
        types: { doctor: 'Doctor', hospital: 'Hospital', ambulance: 'Ambulance operator', lab: 'Diagnostic lab', pharmacy: 'Pharmacy', nursing: 'Nursing agency', employer: 'Employer', hotel: 'Hotel', other: 'Other' },
        role: 'Your role',
        message: 'What would you like to explore?',
        submit: 'Send',
        successTitle: 'Thank you, we have your details',
        successBody: 'Our partnerships team will reply by email. A copy of your message is on its way to your inbox.',
      },
    },

    /* ---------------- CAREERS ---------------- */
    careers: {
      title: 'Careers at Carenidaan.ai — build CareOS with us',
      description: 'Open roles at Carenidaan.ai across engineering, design, clinical safety and operations. Help build calm, safe healthcare coordination for India.',
      hero: { eyebrow: 'Careers', title: 'Help build calmer care for India', lead: 'We are a small team. Every role shapes how millions of families could find care one day. Here is how we work, and who we are looking for.' },
      how: {
        title: 'How we work',
        items: [
          { title: 'Safety first', body: 'We ship carefully. A clinician reviews anything that touches patient decisions.' },
          { title: 'Plain and kind', body: 'We write simply, give direct feedback and assume good intent.' },
          { title: 'Close to users', body: 'Everyone spends time with patients, doctors or operators.' },
          { title: 'Open to remote', body: 'Remote-first across India for engineering, design and clinical roles, with flexible hours and on-ground city teams where needed.' },
        ],
      },
      remoteBadge: 'Open to remote (India)',
      openTitle: 'Open roles',
      filterLabel: 'Filter roles by team',
      all: 'All teams',
      teams: { engineering: 'Engineering', design: 'Design', clinical: 'Clinical', operations: 'Operations' },
      count: '{n} roles shown',
      countOne: '1 role shown',
      none: 'No open roles in this team right now.',
      general: { title: 'Don’t see your role?', body: 'Write to {email} with what you would like to work on. We read every note.' },
      addRole: {
        toggle: '+ Add a role',
        intro: 'Add a new open role to this list (saved in your browser). Copy the JSON into src/roles.json and rebuild to publish permanently.',
        title: 'Role title',
        team: 'Team',
        location: 'Location',
        type: 'Employment type',
        types: { full: 'Full-time', part: 'Part-time', contract: 'Contract' },
        summary: 'Short summary',
        doList: 'What they will do (one item per line)',
        needList: 'What they bring (one item per line)',
        submit: 'Publish to list',
        copyJson: 'Copy JSON',
        copied: 'Copied!',
        remove: 'Remove',
        customBadge: 'Added locally',
        adminBtn: 'Admin access',
        adminLock: 'Lock admin',
        adminPrompt: 'Sign in with admin email and passcode to manage roles',
        adminEmailLabel: 'Admin email',
        adminPassPlaceholder: 'Passcode',
        adminUnlock: 'Unlock',
        adminError: 'Incorrect admin email or passcode.',
      },
    },

    /* Role detail page labels */
    role: {
      titleSuffix: 'Careers at Carenidaan.ai',
      team: 'Team',
      location: 'Location',
      type: 'Type',
      about: 'About the role',
      do: 'What you will do',
      need: 'What you bring',
      nice: 'Nice to have',
      process: { title: 'Our hiring process', steps: ['A 30-minute intro call.', 'A short, paid take-home task or a portfolio walk-through.', 'Meet the team.', 'Offer and references.'] },
      form: {
        title: 'Apply for this role',
        intro: 'It takes about five minutes. We reply to every applicant.',
        dataNote: 'Where your data is saved: when live, applications and resumes are stored securely in our private recruitment database (Supabase) and used only to review your application. Email {careers} anytime to request deletion.',
        link: 'LinkedIn or portfolio link',
        resume: 'Resume',
        resumeHint: 'PDF, DOC or DOCX, up to 5 MB.',
        note: 'Why this role? A few lines is enough.',
        submit: 'Send application',
        successTitle: 'Application received. Thank you!',
        successBody: 'Hi {name}, thanks for applying for {role}. We have emailed you a confirmation. We review every application and will reply within [X] working days, whatever the outcome.',
      },
      backToRoles: 'All open roles',
    },

    /* ---------------- BOOK A CALL ---------------- */
    book: {
      title: 'Book a call with the Carenidaan.ai team',
      description: 'Pick a time for a 30-minute call with the CareOS team. All times are in India Standard Time (IST). You get a confirmation email straight away.',
      hero: { eyebrow: 'Book a call', title: 'Talk to the team', lead: 'Pick a free slot for a 30-minute video call. Good for partners, investors, press and anyone curious about CareOS.' },
      expect: {
        title: 'What to expect',
        items: ['A 30-minute video call with someone from the team.', 'Times shown in IST (India Standard Time, UTC+5:30).', 'Taken slots are hidden, so you only see free times.', 'A confirmation email with the call link, right after you book.'],
      },
      tz: 'All times are in IST (UTC+5:30)',
      load: 'Show available times',
      loadNote: 'The calendar is provided by Cal.com. It loads only when you click.',
      notConfigured: 'Online booking is being set up. Please email {email} and we will find a time.',
      loading: 'Loading the calendar…',
      fail: 'The calendar could not load. Please email {email} and we will find a time.',
      notMedical: 'This is not a medical consultation. For health concerns, please see a doctor. In an emergency, call 112.',
    },

    /* ---------------- EARLY ACCESS ---------------- */
    early: {
      title: 'Join CareOS early access — Carenidaan.ai',
      description: 'Join the CareOS waiting list. We will email you when a pilot opens in your city. Free, no spam, and you can leave anytime.',
      hero: { eyebrow: 'Early access', title: 'Join the early access list', lead: 'Be among the first to try CareOS when a pilot opens near you. It is free, and you can leave the list anytime.' },
      why: {
        title: 'What you get',
        items: ['An email when a pilot opens in your city.', 'A chance to shape CareOS through short feedback calls.', 'Updates only when something real ships. No spam.'],
      },
      form: {
        title: 'Your details',
        role: 'I am joining as',
        roles: { family: 'Patient or family member', doctor: 'Doctor', hospital: 'Hospital', ambulance: 'Ambulance operator', employer: 'Employer', hotel: 'Hotel', other: 'Other' },
        lang: 'Preferred language',
        langs: { en: 'English', hi: 'हिन्दी (Hindi)', hinglish: 'Hinglish' },
        cityHint: 'So we can tell you when a pilot opens near you.',
        updates: 'Send me occasional product updates by email.',
        submit: 'Join the list',
        successTitle: 'You are on the list',
        successBody: 'Thank you, {name}. We have sent a confirmation to {email}. We will write when a pilot opens in {city}.',
        successNext: 'While you wait, read our safety promise.',
      },
    },

    /* ---------------- CONTACT ---------------- */
    contact: {
      title: 'Contact Carenidaan.ai',
      description: 'Get in touch with the CareOS team about partnerships, press, careers, privacy or general questions.',
      hero: { eyebrow: 'Contact', title: 'Get in touch', lead: 'Questions, ideas or partnership requests? Send us a note and we will reply by email.' },
      details: { title: 'Other ways to reach us', general: 'General', partners: 'Partnerships', careers: 'Careers', privacy: 'Privacy and grievances', address: 'Registered office', phone: 'Phone' },
      form: {
        title: 'Send a message',
        topic: 'Topic',
        topics: { general: 'General question', partner: 'Partnership', press: 'Press', careers: 'Careers', privacy: 'Privacy or data request', other: 'Other' },
        submit: 'Send message',
        successTitle: 'Message sent',
        successBody: 'Thank you, {name}. We have emailed you a copy and will reply within [X] working days.',
      },
    },

    /* ---------------- FAQ ---------------- */
    faq: {
      title: 'FAQ — CareOS questions answered',
      description: 'Answers about CareOS: what it does, the AI urgency check, emergencies, privacy and consent, pricing, availability and partnering.',
      hero: { eyebrow: 'FAQ', title: 'Questions, answered simply', lead: 'Search or browse the most common questions. Cannot find yours? Contact us.' },
      searchLabel: 'Search questions',
      searchPlaceholder: 'Try “consent” or “ambulance”',
      results: '{n} questions match',
      resultsOne: '1 question matches',
      none: 'No questions match “{q}”. Try another word, or contact us.',
      groups: [
        {
          title: 'About CareOS',
          items: [
            { q: 'What is CareOS?', a: 'CareOS is an app that helps families in India find and coordinate care: doctors, emergency help, ambulances, hospitals, lab tests, medicines and home nursing, in one place.' },
            { q: 'Is CareOS available now?', a: 'Not yet. We are preparing our first pilot city. Join the early access list and we will email you when it opens near you.' },
            { q: 'Which languages does CareOS support?', a: 'Hindi, Hinglish and English. You can switch at any time.' },
            { q: 'How much will CareOS cost?', a: 'Pricing is not final. [CONFIRM PRICING MODEL]. We will show prices clearly before you pay for anything.' },
          ],
        },
        {
          title: 'Emergencies and safety',
          items: [
            { q: 'Is CareOS an emergency service?', a: 'No. In an emergency, call 112 first. CareOS helps you coordinate the next steps, such as an ambulance and a hospital, but it does not replace emergency services.' },
            { q: 'What happens if I report a serious symptom?', a: 'Red-flag symptoms, such as chest pain or trouble breathing, always lead to urgent care. CareOS will ask you to call 112 and go to the nearest emergency department.' },
            { q: 'What is the Community Emergency Relay?', a: 'A planned, opt-in feature that may alert nearby trained and verified responders. CareOS will never ask untrained people to perform medical procedures.' },
          ],
        },
        {
          title: 'The AI urgency check',
          items: [
            { q: 'Does the AI diagnose me?', a: 'No. The AI urgency check helps you understand how quickly to get care. It does not give a final diagnosis and does not replace a doctor.' },
            { q: 'How accurate is the urgency check?', a: 'No tool is perfect, and ours is no exception. That is why it is built to lean towards safety: when in doubt, it points you to a doctor or to urgent care. We will publish how we test it once testing is complete.' },
          ],
        },
        {
          title: 'Privacy and data',
          items: [
            { q: 'Who can see my health data?', a: 'Only people you allow. We share health data only with your consent, and every access is logged so you can see who viewed it and when.' },
            { q: 'Can I delete my data?', a: 'Yes. You will be able to ask us to delete your data, subject to any records the law requires us to keep. Email {privacy} for now.' },
            { q: 'Do you sell my data?', a: 'No. We do not sell personal data.' },
          ],
        },
        {
          title: 'Partners',
          items: [
            { q: 'How can my hospital or clinic join?', a: 'Fill in the form on our partner page or book a call. We verify every partner before they appear in CareOS.' },
            { q: 'Can ambulance operators join?', a: 'Yes. We are speaking with ambulance operators ahead of our pilot. Licensed, verified operators can apply through the partner page.' },
          ],
        },
      ],
      stillTitle: 'Still have a question?',
      stillBody: 'Write to us and a person will reply.',
    },

    /* ---------------- PRIVACY ---------------- */
    privacy: {
      title: 'Privacy Policy — Carenidaan.ai',
      description: 'How Carenidaan.ai collects, uses, shares and protects personal and health data, and how you can use your rights.',
      hero: { eyebrow: 'Legal', title: 'Privacy Policy', lead: 'A plain-language summary first. The full legal text follows each summary.' },
      draft: 'Draft for legal review. [REPLACE WITH FINAL POLICY TEXT APPROVED BY YOUR COUNSEL.]',
      sections: [
        { id: 'who', title: 'Who we are', summary: '{legalName} (“Carenidaan.ai”, “we”) runs this website and the CareOS app.', legal: '[LEGAL TEXT: data fiduciary details, registered address, contact.]' },
        { id: 'collect', title: 'What we collect', summary: 'On this website: the details you type into forms (such as name, email, phone, city, resume) and, if you allow it, anonymous visit counts. In the app: the health details you choose to enter.', legal: '[LEGAL TEXT: categories of personal data and sensitive personal data.]' },
        { id: 'use', title: 'How we use it', summary: 'To reply to you, run the early access list, review job applications, and improve the service. Never for advertising.', legal: '[LEGAL TEXT: purposes and lawful basis for each.]' },
        { id: 'share', title: 'When we share it', summary: 'Health data is shared only with your consent. Every access is logged. We use a small number of service providers (for example, hosting and email) under contract. We do not sell personal data.', legal: '[LEGAL TEXT: list of processors, cross-border transfers, legal disclosures.]' },
        { id: 'keep', title: 'How long we keep it', summary: 'Only as long as needed for the purpose, or as the law requires.', legal: '[LEGAL TEXT: retention periods by category.]' },
        { id: 'rights', title: 'Your rights', summary: 'You can ask to see, correct or delete your data, withdraw consent, or raise a grievance. Email {privacy}.', legal: '[LEGAL TEXT: rights under India’s Digital Personal Data Protection Act, 2023, and how to use them. Grievance Officer name and contact.]' },
        { id: 'cookies', title: 'Cookies and analytics', summary: 'We do not use advertising or tracking cookies. With your permission, we use Plausible Analytics, which does not use cookies and does not collect personal data. We store your language, theme and cookie choice in your browser.', legal: '[LEGAL TEXT: technologies used and how to change your choice.]' },
        { id: 'security', title: 'Security', summary: 'We use encryption in transit, access controls and access logs. No system is perfectly secure; we will tell you promptly if a breach affects you.', legal: '[LEGAL TEXT: security measures and breach notification.]' },
        { id: 'changes', title: 'Changes', summary: 'If we change this policy, we will update the date above and tell you about important changes.', legal: '[LEGAL TEXT]' },
      ],
    },

    /* ---------------- TERMS ---------------- */
    terms: {
      title: 'Terms of Use — Carenidaan.ai',
      description: 'The terms for using the Carenidaan.ai website and CareOS, including important limits: CareOS is not an emergency service and does not give a diagnosis.',
      hero: { eyebrow: 'Legal', title: 'Terms of Use', lead: 'Please read these terms. The most important points are in the box below.' },
      draft: 'Draft for legal review. [REPLACE WITH FINAL TERMS APPROVED BY YOUR COUNSEL.]',
      key: {
        title: 'The most important points',
        items: ['CareOS is not an emergency service. In an emergency, call 112.', 'CareOS does not give a final diagnosis and does not replace a doctor.', 'Doctors, hospitals and other providers are responsible for the care they give.', 'Services shown as “coming soon” or “in development” are not available yet.'],
      },
      sections: [
        { id: 'accept', title: 'Using this website', summary: 'By using this website you agree to these terms.', legal: '[LEGAL TEXT]' },
        { id: 'medical', title: 'No medical advice', summary: 'Content on this website is general information. It is not medical advice.', legal: '[LEGAL TEXT: medical disclaimer.]' },
        { id: 'providers', title: 'Third-party providers', summary: 'Care is given by independent, verified providers, not by Carenidaan.ai.', legal: '[LEGAL TEXT: role as a technology platform/intermediary.]' },
        { id: 'conduct', title: 'Your responsibilities', summary: 'Give accurate information and do not misuse the service.', legal: '[LEGAL TEXT]' },
        { id: 'ip', title: 'Intellectual property', summary: 'The CareOS name, logo and content belong to {legalName}.', legal: '[LEGAL TEXT]' },
        { id: 'liability', title: 'Limitation of liability', summary: 'Our liability is limited as far as the law allows.', legal: '[LEGAL TEXT]' },
        { id: 'law', title: 'Governing law', summary: 'These terms are governed by the laws of India. [CONFIRM JURISDICTION CITY].', legal: '[LEGAL TEXT]' },
        { id: 'contact', title: 'Contact', summary: 'Questions about these terms? Email {hello}.', legal: '' },
      ],
    },

    /* ---------------- BLOG ---------------- */
    blog: {
      title: 'Updates — news from the CareOS team',
      description: 'Short updates from the Carenidaan.ai team on building CareOS: product progress, safety and privacy.',
      hero: { eyebrow: 'Updates', title: 'Notes from the team', lead: 'Short, honest updates on what we are building and why.' },
      by: 'By {author}',
      minutes: '{n} min read',
    },

    articles: {
      title: 'Medical News & Health Articles — Carenidaan.ai',
      description: 'Plain-language medical news summaries and care guides for Indian families. General information only; does not replace a doctor.',
      hero: { eyebrow: 'Medical News & Articles', title: 'Medical news and care guides', lead: 'Clear, plain-language summaries for families. General information only — never a diagnosis or substitute for a doctor.' },
      disclaimer: 'These articles and news summaries are for general awareness only. They do not give a diagnosis or replace a qualified doctor. In an emergency, call 112.',
      filterLabel: 'Filter by category',
      all: 'All',
      categories: { news: 'Medical News', guides: 'Care Guides', safety: 'Safety & AI' },
      sourceLabel: 'Source: {source}',
      count: '{n} articles shown',
      countOne: '1 article shown',
      backToAll: 'All medical news & articles',
    },

    notFound: {
      title: 'Page not found — Carenidaan.ai',
      description: 'This page could not be found.',
      hero: { eyebrow: '404', title: 'We could not find that page', lead: 'The link may be old or mistyped. Try one of these instead.' },
    },
  },

  /* ---------------- MEDICAL NEWS & ARTICLES ----------------
     [SAMPLE ITEMS — replace [SOURCE NAME] / [REVIEWED BY] before publishing.] */
  articles: {
    'recognising-stroke-warning-signs-fast': {
      category: 'news',
      date: '2026-11-28',
      minutes: 3,
      source: '[PUBLIC HEALTH BULLETIN / SOURCE NAME]',
      title: 'Spotting stroke signs early: why minutes matter',
      excerpt: 'Public health advisories remind families to watch for face drooping, arm weakness and slurred speech — and call 112 at once.',
      body: [
        'Sudden weakness on one side of the face, trouble lifting an arm, or slurred speech are red-flag warning signs of a stroke.',
        'Do not wait to see if symptoms pass, and do not drive yourself. Call 112 or go to the nearest emergency-ready hospital immediately.',
        'Note the exact time the symptoms started — hospital teams use this to decide the safest next step.',
        '[REPLACE WITH VERIFIED PUBLIC HEALTH REFERENCE OR CLINICIAN REVIEW NOTE.]',
      ],
    },
    'heatwave-hydration-and-urgent-signs': {
      category: 'news',
      date: '2026-11-22',
      minutes: 3,
      source: '[INDIAN HEALTH ADVISORY / SOURCE NAME]',
      title: 'Summer heat illness: when rest is enough and when to get urgent care',
      excerpt: 'High heat affects older adults and outdoor workers first. Learn the difference between mild exhaustion and heat stroke.',
      body: [
        'Mild heat exhaustion causes heavy sweating, thirst and tiredness. Moving to shade, loosening clothes and sipping oral rehydration fluids often helps.',
        'Confusion, hot dry skin, fainting or a very high fever are red-flag signs of heat stroke. Call 112 immediately.',
        'Check on elderly neighbours and family members who live alone during peak afternoon hours.',
      ],
    },
    'digital-health-consent-india-update': {
      category: 'news',
      date: '2026-11-15',
      minutes: 4,
      source: '[POLICY & HEALTH NEWS / SOURCE NAME]',
      title: 'Consent-first health records: what families should expect',
      excerpt: 'Across India, digital health standards are moving toward explicit patient consent and clear access logs.',
      body: [
        'Patients should always know who is viewing their medical history, why, and for how long.',
        'Under India’s Digital Personal Data Protection Act, 2023, consent must be clear, specific and easy to withdraw.',
        'CareOS is being built so every record share requires your approval and leaves an entry in your access log.',
      ],
    },
    'home-emergency-card-for-elders': {
      category: 'guides',
      date: '2026-11-12',
      minutes: 4,
      source: '[CLINICAL CARE TEAM]',
      title: 'How to prepare a one-page emergency card for older parents',
      excerpt: 'Keeping allergies, current medicines and doctor contacts on one sheet saves precious minutes during a sudden illness.',
      body: [
        'Write down full name, blood group, known conditions (such as diabetes or blood pressure), and drug allergies.',
        'List every daily medicine with its dose and timing, or keep a clear photo of the latest prescription.',
        'Add two family emergency contacts and keep a copy near the front door and on your phone.',
      ],
    },
    'when-to-call-112-vs-clinic-visit': {
      category: 'safety',
      date: '2026-11-05',
      minutes: 3,
      source: '[CLINICAL SAFETY TEAM]',
      title: '112 emergency vs. a same-day clinic visit: a simple guide',
      excerpt: 'How CareOS separates red-flag symptoms that need immediate emergency care from issues suited for a doctor appointment.',
      body: [
        'Call 112 right away for chest pain, trouble breathing, heavy bleeding, seizures, fainting or sudden weakness.',
        'Book a clinic, video or home visit for mild fever, routine follow-ups, skin rashes without breathing trouble, or prescription refills.',
        'If you are ever unsure, choose urgent care. Automated checks never replace a doctor’s judgement.',
      ],
    },
    'preparing-for-home-lab-sample-collection': {
      category: 'guides',
      date: '2026-10-28',
      minutes: 3,
      source: '[CLINICAL CARE TEAM]',
      title: 'Getting ready for a home blood test: five quick checks',
      excerpt: 'Simple steps before a phlebotomist arrives so your lab results are accurate and stress-free.',
      body: [
        'Confirm whether your test requires fasting (usually 8–12 hours with plain water allowed).',
        'Keep your doctor’s prescription and photo ID handy if the lab requests them.',
        'Drink a glass of water before the visit unless told otherwise, and sit comfortably for five minutes beforehand.',
      ],
    },
  },

  /* ---------------- CAREERS: ROLES ----------------
     [SAMPLE ROLES — confirm or replace before publishing.] */
  roles: {
    'senior-full-stack-engineer': {
      team: 'engineering',
      title: 'Senior Full-Stack Engineer',
      location: 'Remote (India)',
      type: 'Full-time',
      summary: 'Build the core booking and emergency coordination flows in CareOS.',
      about: 'You will design and build reliable services that connect patients, doctors, hospitals and ambulance partners. Reliability and privacy matter more than speed.',
      do: ['Build APIs and app features for booking, payments and coordination.', 'Design consent and access-logging into every data flow.', 'Work with clinicians to turn safety rules into tested code.', 'Help set up monitoring so we know when something breaks.'],
      need: ['5+ years building production web or mobile products.', 'Strong skills in TypeScript or a similar language, and SQL.', 'Care for privacy, security and testing.', 'Clear, simple writing.'],
      nice: ['Experience with healthcare, payments or maps.', 'Speaks Hindi.'],
    },
    'product-designer': {
      team: 'design',
      title: 'Product Designer',
      location: 'Remote (India)',
      type: 'Full-time',
      summary: 'Design calm, clear flows for families under stress, in three languages.',
      about: 'You will shape how CareOS feels at the hardest moments. Your work must be clear on a small phone, in bright sunlight, in Hindi, Hinglish and English.',
      do: ['Design end-to-end flows, from research to shipped screens.', 'Test with families, doctors and operators across India.', 'Build and care for our design system.', 'Write interface copy with our language team.'],
      need: ['3+ years designing digital products.', 'A portfolio that shows your process.', 'Strong accessibility skills.', 'Comfort designing for low-end Android phones.'],
      nice: ['Experience designing in Devanagari.', 'Healthcare or public-service design experience.'],
    },
    'clinical-safety-lead': {
      team: 'clinical',
      title: 'Clinical Safety Lead',
      location: 'Remote / Hybrid (India)',
      type: 'Full-time',
      summary: 'Own the clinical safety of the urgency check and red-flag rules.',
      about: 'You will make sure CareOS always errs on the side of safety. You will review every flow that touches clinical decisions.',
      do: ['Own the red-flag symptom rules and their review cycle.', 'Run safety reviews before any release that affects care.', 'Work with engineers to test the urgency check.', 'Train partners on safe handover.'],
      need: ['Registered medical practitioner (MBBS or higher) with emergency or primary care experience.', 'Experience with clinical governance or patient safety.', 'Clear, calm communication.'],
      nice: ['Experience with digital health tools.', 'Knowledge of Indian health data rules.'],
    },
    'city-operations-lead': {
      team: 'operations',
      title: 'City Operations Lead',
      location: '[PILOT CITY]',
      type: 'Full-time',
      summary: 'Prepare our pilot city: partners, verification and on-ground quality.',
      about: 'You will bring CareOS to its first city. You will meet hospitals, clinics and ambulance operators and make sure every partner is verified.',
      do: ['Build relationships with hospitals, clinics, labs and ambulance operators.', 'Run partner verification and onboarding.', 'Track service quality and fix problems on the ground.', 'Share what you learn with the product team.'],
      need: ['4+ years in operations, ideally in healthcare or mobility.', 'Strong local network in [PILOT CITY].', 'Speaks Hindi and English.'],
      nice: ['Experience launching a service in a new city.'],
    },
  },

  /* ---------------- BLOG POSTS ----------------
     [PLACEHOLDER POSTS — rewrite in your own voice before publishing.] */
  posts: {
    'why-we-are-building-careos': {
      date: '2026-11-10',
      author: '[AUTHOR NAME]',
      minutes: 3,
      title: 'Why we are building CareOS',
      excerpt: 'Finding care in India often means many calls and a lot of guessing. Here is the problem we want to solve.',
      body: [
        'When someone at home falls ill, the first hour is often spent on the phone. Which doctor is free? Is the hospital ready? Who has an ambulance nearby?',
        'CareOS is our attempt to put these steps in one calm place. You should be able to find a doctor, book a test, order medicines or get emergency help without repeating your story five times.',
        'We are early. We are not live yet, and we will say so clearly until we are. Over the next months we will share what we learn as we prepare our first pilot city.',
        '[ADD A PERSONAL NOTE FROM THE FOUNDERS HERE.]',
      ],
    },
    'what-our-urgency-check-does-not-do': {
      date: '2026-11-20',
      author: '[AUTHOR NAME]',
      minutes: 4,
      title: 'What our AI urgency check does — and does not do',
      excerpt: 'AI can help sort how urgent things are. It cannot diagnose. Here is how we draw the line.',
      body: [
        'The urgency check in CareOS asks a few plain questions. Its only job is to help you decide how fast to get care.',
        'It does not give a final diagnosis. It does not replace a doctor. It does not prescribe.',
        'Red-flag signs, like chest pain or trouble breathing, always lead to urgent care. The check is designed so that when it is unsure, it points you to a doctor or to 112, not away from them.',
        'Before launch, a clinician will review every rule. We will publish how we test the check once that work is done. [LINK TO TESTING NOTE WHEN READY]',
      ],
    },
    'consent-and-access-logs': {
      date: '2026-12-01',
      author: '[AUTHOR NAME]',
      minutes: 3,
      title: 'Consent first: how CareOS shares health data',
      excerpt: 'Your health data moves only when you say yes, and every access is written down.',
      body: [
        'Health data is personal. In CareOS, it moves only when you give consent: for example, to share a summary with a doctor before a visit.',
        'Every time someone views or receives your data, we log who, when and why. You will be able to see this log in the app.',
        'You can withdraw consent at any time. We do not sell personal data.',
        'We are designing this with India’s Digital Personal Data Protection Act, 2023 in mind, and with advice from our legal team. [CONFIRM WITH COUNSEL]',
      ],
    },
  },
};
