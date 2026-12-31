export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDocument {
  slug: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

export const privacy: LegalDocument = {
  slug: "privacy",
  title: "Privacy notice",
  intro:
    "This notice explains what Lucid Elegance collects, why it is collected, how long it is kept and how to ask for it to be deleted. It covers the website, the Self-Check, the report and enquiries.",
  updated: "6 December 2026",
  sections: [
    {
      heading: "Who is responsible",
      paragraphs: [
        "Lucid Elegance is an independent practice led by Hawi Kumsa, based in Addis Ababa, Ethiopia. The contact address for privacy questions is hawi@lucidelegance.et.",
      ],
    },
    {
      heading: "What is collected",
      list: [
        "Enquiry details: your name and role, your business and its type, what you want to improve, and your email address.",
        "Self-Check answers: sixteen answers scored from zero to two. These are not free text.",
        "Optional business figures: business type, rooms or covers, a typical price, currency, occupancy band, nights per stay and food and drink spend per stay.",
        "Report details: the score, the band, the simulation counts, the narrative, the PDF and the email delivery status.",
        "Consent records: the version of the consent text you agreed to, the boxes you checked and the time you agreed.",
        "Technical data: a salted hash of your IP address for rate limiting and abuse prevention. The raw address is not stored.",
      ],
    },
    {
      heading: "Why it is collected",
      list: [
        "To produce your Self-Check result, simulation and report.",
        "To send the report to the address you provide, when you ask for it.",
        "To reply to an enquiry or prepare a briefing.",
        "To keep a record of consent, as required by data protection law.",
        "To prevent abuse of the forms and the AI route.",
      ],
    },
    {
      heading: "AI processing",
      paragraphs: [
        "The explanations in the report are drafted with an AI service from your scores, the counts and the optional business figures. The AI service does not receive your name, your email address or any free-text answer. Scores, counts and money figures are calculated by fixed rules in code.",
        "The AI provider is Google, through its paid developer service. The account's data terms are reviewed before production use. If the AI service is unavailable, a fixed template is used and the report says so.",
      ],
    },
    {
      heading: "Storage and retention",
      paragraphs: [
        "Leads, consent records, business inputs and reports are stored in a managed Postgres database. The PDF is stored with the report so it can be resent without running the AI again.",
        "Records are deleted after 365 days by a scheduled job, unless a longer period is required for a live engagement or by law. You can ask for earlier deletion at any time.",
      ],
    },
    {
      heading: "Sharing",
      paragraphs: [
        "Data is not sold. It is shared only with the service providers needed to run the site: the database host, the email provider, the AI provider and the hosting provider. Each is bound by its own terms. Data may be disclosed if the law requires it.",
      ],
    },
    {
      heading: "Your rights",
      list: [
        "Ask what is held about you.",
        "Ask for a copy.",
        "Ask for a correction.",
        "Ask for deletion.",
        "Withdraw consent for updates at any time.",
      ],
      paragraphs: [
        "Write to hawi@lucidelegance.et. A deletion request is processed with the documented procedure and confirmed in writing.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "The site uses only essential storage. The Self-Check keeps your answers in your browser's session storage so you can move between questions. No analytics or advertising cookies are set at launch.",
      ],
    },
    {
      heading: "Complaints",
      paragraphs: [
        "If you are not satisfied with the response, you may raise the matter with the relevant data protection authority in Ethiopia. This notice is a draft and is awaiting legal review.",
      ],
    },
  ],
};

export const terms: LegalDocument = {
  slug: "terms",
  title: "Terms of use",
  intro:
    "These terms cover the website, the free Self-Check and any assessment or engagement with Lucid Elegance. They are a draft and require legal review before launch.",
  updated: "31 December 2026",
  sections: [
    {
      heading: "The Self-Check",
      paragraphs: [
        "The Self-Check is free. It gives a score, a band, three weakest areas and, when enabled, a guest simulation. It is a model, not an audit. It does not confirm what is happening in your business and it is not a forecast of sales.",
      ],
    },
    {
      heading: "The assessment",
      paragraphs: [
        "An assessment is provided under a written scope and a fixed price for the band you choose. The scope, the number of findings and the price are agreed before work starts.",
      ],
    },
    {
      heading: "Fees and payment",
      list: [
        "The fee is quoted in writing after a short briefing and agreed before work starts.",
        "Invoices are raised in US dollars, or the local equivalent agreed in the proposal.",
        "The birr equivalent is calculated at the National Bank of Ethiopia rate on the invoice date.",
        "50% is payable on signature and 50% on delivery of the report.",
        "Additional outlets, visits and rechecks are itemised in the written proposal.",
        "Advisory work is scoped per initiative and set out in a separate written proposal.",
      ],
    },
    {
      heading: "The shortfall rule",
      paragraphs: [
        "If the report falls short of the finding count stated in the written scope, nothing further is payable, and the instalment is returned.",
      ],
    },
    {
      heading: "Cancellation",
      paragraphs: [
        "If you cancel before the visit, work already carried out is charged at the daily rate stated in the proposal and the balance is returned. If the visit has taken place, the first instalment is not returned.",
      ],
    },
    {
      heading: "What is not promised",
      paragraphs: [
        "No assessment, report or recommendation promises a particular financial result. The money figures shown in a report are arithmetic from the figures you enter, or clearly labelled examples. They are not a forecast.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "The report is prepared with reasonable care from the material available. It is not legal, tax, accounting or safety advice. Liability is limited to the fee paid for the assessment, except where the law does not allow that limit.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of Ethiopia. Any dispute is subject to the courts of Addis Ababa. This clause is a draft and will be reviewed with local counsel.",
      ],
    },
  ],
};

export const cookies: LegalDocument = {
  slug: "cookies",
  title: "Cookies notice",
  intro:
    "This site uses no analytics and no advertising cookies at launch. The storage it does use is essential to make the Self-Check work.",
  updated: "6 December 2026",
  sections: [
    {
      heading: "What is stored",
      list: [
        "Session storage for your Self-Check answers, so you can go back and change an answer without losing the rest.",
        "A short-lived security token if bot protection is active on a form.",
        "No analytics identifier, no advertising identifier and no cross-site tracking.",
      ],
    },
    {
      heading: "Third parties",
      paragraphs: [
        "The booking calendar is embedded from Cal.com. When the calendar loads, Cal.com may set its own cookies. The calendar is only loaded on the enquiry page, and only when you choose to open it.",
        "The bot protection widget is provided by Cloudflare Turnstile. It runs only on forms, and it is designed not to track you across sites.",
      ],
    },
    {
      heading: "Changing your mind",
      paragraphs: [
        "You can clear session storage in your browser at any time. The Self-Check will start again. If you have asked for updates, you can withdraw that consent by writing to hawi@lucidelegance.et.",
      ],
    },
  ],
};

export const nda: LegalDocument = {
  slug: "nda",
  title: "Mutual non-disclosure agreement",
  intro:
    "This is a plain-language draft of the confidentiality terms used before an assessment. It is signed before any material is shared. It is not legal advice, and either side may ask for a lawyer's version.",
  updated: "6 December 2026",
  sections: [
    {
      heading: "The parties",
      paragraphs: [
        "Lucid Elegance, represented by Hawi Kumsa, and the business named in the engagement letter.",
      ],
    },
    {
      heading: "What is confidential",
      list: [
        "Financial figures, occupancy, rates and supplier terms.",
        "Staff names, rotas and internal procedures.",
        "Guest data and complaint records.",
        "Plans, designs and unpublished menu or marketing material.",
        "The report itself, until the client chooses to share it.",
      ],
    },
    {
      heading: "What is not confidential",
      list: [
        "Information already public.",
        "Information the receiving party already held lawfully.",
        "Information that must be disclosed by law, after notice where possible.",
        "Information developed independently without using the shared material.",
      ],
    },
    {
      heading: "How the material is used",
      paragraphs: [
        "Material is used only to carry out the assessment and to write the report. It is shared with a partner only if the client agrees in writing and the partner is named in the proposal. It is not sold or used for another client's work.",
      ],
    },
    {
      heading: "How long it lasts",
      paragraphs: [
        "The duty lasts for three years from the end of the engagement, or longer where the law requires it. At the end of the engagement, material is returned or deleted on request, except for the report copy kept for the retention period.",
      ],
    },
    {
      heading: "Signatures",
      paragraphs: [
        "Signed copies are held by both parties. The signed version replaces this draft.",
      ],
    },
  ],
};
