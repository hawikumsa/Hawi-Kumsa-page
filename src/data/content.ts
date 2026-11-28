import type {
  EngagementTier,
  FaqItem,
  IllustrativeFinding,
  ProcessStep,
  SectorOption,
  ServicePillar,
} from '../types/navigation';

export const BRAND_CONTACT = {
  email: 'hawi@lucidelegance.et',
  phone: '+251 995 100 999',
  phoneHref: 'tel:+251995100999',
  whatsappHref: 'https://wa.me/251995100999',
  telegramHandle: '@LucideleganceET',
  telegramHref: 'https://t.me/LucideleganceET',
  location: 'Addis Ababa, Ethiopia',
};

export const SECTORS: SectorOption[] = [
  'Luxury Hotels & Resorts',
  'Fine Dining',
  'Premium Real Estate',
  'Serviced Residences',
  'Other',
];

export const IMPROVEMENT_OPTIONS: string[] = [
  'Brochures, website & written brand copy',
  'Website, enquiry & booking journey',
  'Customer service & mystery shopping audit',
  'Complete 360° brand & experience audit',
];

export const ILLUSTRATIVE_FINDINGS: IllustrativeFinding[] = [
  {
    id: 'enquiry-journey',
    lens: 'The enquiry journey',
    sectorRelevance: ['Premium Real Estate', 'Luxury Hotels & Resorts', 'Serviced Residences'],
    observation:
      'An interested buyer or client finds an appealing offer online, but the next step to enquire, book or arrange a viewing is unclear.',
    fix: 'A clear path from interest to enquiry, appointment or reservation, with a direct messaging option.',
    dossierExcerpt: {
      beforeLabel: 'Current Listing Footer',
      beforeText: 'Contact our sales office for further details during business hours.',
      afterLabel: 'Dossier Fix — Direct Conversion Path',
      afterText:
        'Arrange a private viewing in Bole — select a morning or afternoon slot, or message our senior advisor directly on WhatsApp.',
    },
  },
  {
    id: 'brand-voice',
    lens: 'Your brand’s voice',
    sectorRelevance: ['Premium Real Estate', 'Fine Dining', 'Serviced Residences'],
    observation:
      'A property brochure or service description lists features without conveying the distinctive value of the offer.',
    fix: 'Incisive, benefit-led copy that brings your offer to life and gives prospective clients a compelling reason to choose you.',
    dossierExcerpt: {
      beforeLabel: 'Current Brochure Spec',
      beforeText: '3 bedrooms, 240 sqm, backup generator, marble tiles, underground parking.',
      afterLabel: 'Dossier Fix — Value-Led Copy',
      afterText:
        'A light-filled 240 sqm corner residence engineered for uninterrupted calm—pairing acoustic glazing, full-load power redundancy, and private subterranean arrival.',
    },
  },
  {
    id: 'final-impression',
    lens: 'The final impression',
    sectorRelevance: ['Premium Real Estate', 'Luxury Hotels & Resorts', 'Fine Dining'],
    observation:
      'A positive viewing, consultation or visit ends without a clear next step or a thoughtful follow-up.',
    fix: 'A polished closing sequence and practical follow-up scripts that sustain confidence beyond the first interaction.',
    dossierExcerpt: {
      beforeLabel: 'Current Handoff',
      beforeText: 'Verbal "we will call you" at reception with no printed brief or timeline.',
      afterLabel: 'Dossier Fix — 24h Closing SOP',
      afterText:
        'Same-evening tailored summary message with floorplan or table confirmation, named point of contact, and scheduled 48-hour check-in.',
    },
  },
  {
    id: 'online-reputation',
    lens: 'The online reputation',
    sectorRelevance: ['Luxury Hotels & Resorts', 'Fine Dining', 'Serviced Residences'],
    observation:
      'Reviews praise the quality of your space or offer, while quieter signals about response times and communication remain unexplored.',
    fix: 'A ranked action plan that protects what customers value and strengthens the moments that build trust.',
    dossierExcerpt: {
      beforeLabel: 'Unaddressed Review Pattern',
      beforeText: '7 mentions across 4-star reviews noting slow concierge WhatsApp replies.',
      afterLabel: 'Dossier Fix — Ranked Priority #1',
      afterText:
        'Introduce a 15-minute acknowledgement standard for pre-arrival enquiries and a bilingual response template for front-desk leads.',
    },
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01.',
    title: 'Brand & Digital Audits',
    summary:
      'We sharpen your brochures, property listings, website copy and other brand communications, while elevating your mobile experience and enquiry journey so every touchpoint builds confidence in your offer.',
    deliverables: [
      'Brochure, property listing, menu and signage copy shaped to inspire confidence',
      'Translation and tone shaped around your brand voice',
      'Website speed and mobile experience enhancement',
      'Enquiry, appointment and booking journeys made effortless',
    ],
  },
  {
    number: '02.',
    title: 'Reputation & Review Mining',
    summary:
      'We uncover the customer signals in online reviews that shape trust in your business, strengthen your reputation and inspire repeat business and referrals.',
    deliverables: [
      'Customer themes across Google Maps and relevant review platforms',
      'Recurring experience signals ranked by opportunity',
      'Insights from buyers, guests and service clients, including international audiences',
      'Clear priorities to elevate your ranking',
    ],
  },
  {
    number: '03.',
    title: 'Secret Shopper Service Flow',
    summary:
      'We conduct discreet on-site visits to assess the welcome, consultation or viewing, service handoffs and follow-up, delivering polished SOP scripts that help your team express your brand consistently.',
    deliverables: [
      'Anonymous, unannounced on-site visits',
      'Welcome, consultation, viewing and wait-time experience mapping',
      'Service handoffs, closing moments and follow-up refined',
      'Ready-to-use SOP scripts for your team',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    days: 'Day 1–2',
    title: 'Digital & Textual Diagnostic',
    description:
      'Full review of your brochures, brand copy, website experience and online reviews.',
    deliverableDetail:
      'Every customer-facing brochure, property listing, menu, mobile enquiry path, and Google Maps review theme is audited line by line for clarity, credibility, and friction.',
  },
  {
    number: '02',
    days: 'Day 3–4',
    title: 'Anonymous On-Site Visit',
    description:
      'Discreet evaluation of your welcome, consultation or viewing, service flow and closing experience.',
    deliverableDetail:
      'Operating quietly as a prospective buyer, hotel guest, or diner, we record arrival poise, response cadence, handoff continuity, and post-visit follow-up without disrupting daily service.',
  },
  {
    number: '03',
    days: 'Day 5–6',
    title: 'Blueprint & SOP Assembly',
    description:
      'Translating every finding into rewritten copy, technical fixes, and staff scripts.',
    deliverableDetail:
      'Findings are compiled into your confidential Audit Dossier—complete with side-by-side rewritten copy, prioritised mobile journey blueprints, and front-of-house scripts.',
  },
  {
    number: '04',
    days: 'Day 7',
    title: 'Executive Debrief',
    description:
      'Private walkthrough of your complete Audit Dossier with actionable next steps.',
    deliverableDetail:
      'A personal session with you and your key leads to walk through every documented finding and agree on immediate day-one implementations for your internal team.',
  },
];

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    number: '01',
    name: 'Copy & Enquiry Check',
    rateLabel: 'Pilot rate from',
    rateValue: '35,000 ETB',
    description:
      'A focused refinement of your brand copy and digital steps that turn interest into an enquiry, viewing or booking.',
    features: [
      'Brochure, website and customer-facing copy refinement',
      'Mobile enquiry, appointment and booking journey review',
      'Prioritized fixes your team can apply immediately',
    ],
    defaultImprovement: 'Brochures, website & written brand copy',
  },
  {
    number: '02',
    name: 'Guest Experience Audit',
    rateLabel: 'Pilot rate from',
    rateValue: '65,000 ETB',
    recommended: true,
    description:
      'A complete outside-eye review of how buyers, guests and clients discover, contact and experience your brand.',
    features: [
      'Digital, copy and online reputation diagnostic',
      'One anonymous guest-experience visit',
      'Confidential dossier with practical staff scripts',
    ],
    defaultImprovement: 'Customer service & mystery shopping audit',
  },
  {
    number: '03',
    name: '360° Audit',
    rateLabel: 'Pilot rate from',
    rateValue: '95,000 ETB',
    description:
      'Our most complete engagement, with a wider view of service across distinct guest moments.',
    features: [
      'Two visits: weekday lunch and weekend evening',
      'Front-of-house scripts and complete action dossier',
      'A 90-day re-check of your priority improvements',
    ],
    defaultImprovement: 'Complete 360° brand & experience audit',
  },
];

export const DIAGNOSTIC_FEATURES: string[] = [
  'Brochure, Website & Brand Copy Refinement',
  'Website Speed & Enquiry Journey Blueprint',
  'Online Review & Customer Sentiment Analysis',
  'Anonymous Secret Shopper Report & Staff SOPs',
];

export const GUIDING_PRINCIPLES = [
  {
    title: 'Discretion',
    description:
      'We work quietly and anonymously. Every inquiry, visit and finding stays strictly confidential.',
  },
  {
    title: 'Objectivity',
    description:
      'We are an independent outside eye — never another vendor competing with your marketing or IT teams.',
  },
  {
    title: 'Precision',
    description:
      'No vague theory. Documented evidence, rewritten copy and clear priorities your team can act on immediately.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-audit',
    question: 'What is a brand and experience audit?',
    answer:
      'A brand and experience audit is an independent, objective review of how customers actually perceive and interact with your business—from the first time they visit your website or read your menu to how they are greeted, served, and followed up with. We identify the small inconsistencies, broken links, copy errors, and service friction that internal teams often overlook during busy daily operations.',
  },
  {
    id: 'preliminary-call',
    question: 'Is the preliminary 10-minute audit the full service?',
    answer:
      'No. The 10-minute conversation is a brief, complimentary introductory call to learn about your business, discuss any immediate challenges you are facing, and determine whether a formal audit would add real value. If we are a good fit, we will recommend a tailored scope and timeline before any paid engagement begins.',
  },
  {
    id: 'who-is-it-for',
    question: 'Who is this service for?',
    answer:
      'Our audits are built for hospitality, dining, real estate, and service-driven leaders in Addis Ababa who have invested heavily in their physical space or product—and want to ensure their written copy, digital booking experience, and customer service match that exact same standard of excellence. It is especially valuable for businesses with internal marketing or IT teams that need an objective outside eye and clear priorities rather than another vendor competing for their turf.',
  },
  {
    id: 'what-will-i-receive',
    question: 'What will I receive?',
    answer:
      'At the close of your audit, you receive a confidential, easy-to-follow Audit Dossier organized by priority. Rather than vague theory, your dossier includes documented evidence of every friction point we found, ready-to-use rewritten copy for your menus or webpages, and a practical step-by-step action checklist your internal team can implement right away—followed by a private debrief walkthrough with you and your key leads.',
  },
];
