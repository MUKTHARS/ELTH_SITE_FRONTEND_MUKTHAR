// ─────────────────────────────────────────────────────────────────────────────
// Facts the site depends on that the team still has to confirm.
//
// Every value here is the safe default from the website brief (Dec 2026).
// The pages read these values, so when the team confirms a fact, change it
// here and the copy on every page follows. Nothing else needs editing.
// ─────────────────────────────────────────────────────────────────────────────

export const FACTS = {
  // ABDM production certification. While false, every mention says
  // "ABDM-integrated (in testing)". Never show an ABDM badge.
  abdmCertified: false,

  // Health-data migration to India. While false, the site does not say
  // "Data stored in India" anywhere.
  dataStoredInIndia: false,
  // Name the provider and region once the migration is done, e.g. 'AWS Mumbai'.
  dataStorageProvider: null as string | null,

  // App store listings. Store buttons only appear for a listing set here.
  // Set a value to null to hide that button.
  appStoreUrl: 'https://apps.apple.com/us/app/myelth/id6805315945' as string | null,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.myelth.elthmobile' as string | null,
  // Web version of MyElth ("Open MyElth on the web"). Button hidden while null.
  myElthWebUrl: null as string | null,

  // Where "Start free trial" goes. While null it opens the contact form
  // with "Start a free trial" preselected.
  trialSignupUrl: null as string | null,

  // Where the contact form sends its data (an HTTPS endpoint that accepts a
  // JSON POST). While null, the form opens the visitor's email app with the
  // message filled in, addressed to the contact email below.
  contactFormEndpoint: null as string | null,

  // Pricing details the brief left in brackets.
  clinicPlanMaxDoctors: 6,              // "Up to [6] doctors at one site"
  soloScribeLimit: null as string | null, // e.g. '300 notes a month'; null shows "Included"
  groupOnsiteOnboarding: false,         // true shows "On-site" for the Group plan

  // Contact details.
  // Public contact email. While null, no email address is shown anywhere.
  email: null as string | null,             // e.g. 'hello@saple.ai'
  securityEmail: null as string | null,       // e.g. 'security@saple.ai'; falls back to email
  securityReplyTime: null as string | null,   // e.g. 'two working days'
  whatsappNumber: null as string | null,      // e.g. '+91 90000 00000'
  llpin: null as string | null,

  // People and clinics. Each list stays hidden until it has entries, and a
  // clinic or doctor is added only with their written permission.
  team: [] as { name: string; role: string; line: string; photo?: string }[],
  clinicsUsingSaple: [] as { name: string; logo?: string }[],
  clinicQuote: null as { quote: string; name: string; clinic: string } | null,

  // Real product screenshots, by slot. Put the file in public/images/screens/
  // and set its path here, e.g. lookup: '/images/screens/lookup.png'.
  // While a slot is null, the page shows a drawn version of that screen with
  // synthetic patient data.
  screenshots: {
    lookup: null,
    chart: null,
    scribe: null,
    prescription: null,
    reports: null,
    followup: null,
    ayurveda: null,
    myelthHome: null,
    groupsAdmin: null,
  } as Record<ScreenKey, string | null>,
}

export type ScreenKey =
  | 'lookup'
  | 'chart'
  | 'scribe'
  | 'prescription'
  | 'reports'
  | 'followup'
  | 'ayurveda'
  | 'myelthHome'
  | 'groupsAdmin'

export const ABDM_LABEL = FACTS.abdmCertified ? 'ABDM-integrated' : 'ABDM-integrated (in testing)'
export const TRIAL_HREF = FACTS.trialSignupUrl ?? '/contact?type=trial'
export const SECURITY_EMAIL = FACTS.securityEmail ?? FACTS.email
