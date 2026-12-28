export const checkCopy = {
  eyebrow: "The Self-Check",
  heading: "See where your business stands in ten minutes.",
  intro:
    "Sixteen questions about how customers find you, book, arrive and come back. The questions change with the business you choose. You see your result straight away, and you can receive the full report by email.",
  startLabel: "Start the sixteen questions",
  resumeLabel: "Continue",
  questionOf: "Question",
  of: "of",
  back: "Back",
  next: "Next",
  seeResult: "See my result",
  answers: [
    { value: 2, label: "Yes", hint: "This is how it works today." },
    { value: 1, label: "Partly", hint: "Sometimes, or in some places." },
    { value: 0, label: "No", hint: "Not yet." },
  ],
  bands: {
    needs_urgent_attention: {
      label: "Needs urgent attention",
      explanation:
        "Several basic issues are likely costing you customers now. Start with the two lowest areas.",
    },
    uneven: {
      label: "Uneven",
      explanation:
        "Good foundations, but delivery varies. The gaps are fixable, and an assessment would show exactly where.",
    },
    strong_foundations: {
      label: "Strong foundations",
      explanation:
        "The basics are in place. Next steps are about consistency and scale.",
    },
  },
  disclaimer:
    "This is a self-check, not an audit. It shows where to look. It does not confirm what is happening in your business.",
  modelDisclaimer:
    "This is a self-check and a model. It shows where to look. It does not confirm what is happening in your business.",
  businessStep: {
    eyebrow: "Optional · thirty seconds",
    heading: "Help me show what this is worth to you.",
    skip: "Skip this step",
    submit: "Run my simulation",
  },
  sectorStep: {
    eyebrow: "First · one question",
    heading: "Which business are you in?",
    body: "The questions, the simulation and the money figures change with the type you choose. Pick the closest one. It takes a moment and you can start again at any time.",
    cta: "Continue to the questions",
  },
  simulation: {
    label:
      "A model of how people with different expectations might respond to what I found. This is a model, not a forecast of your sales or a measure of real customers.",
    loading: "Your hundred are on their way.",
    slow: "Still gathering the details for your report.",
    skip: "Show me the result",
    legend: "Customer types",
    outcomes: {
      never_heard: "Never heard of you",
      heard_not_booked: "Heard, did not book",
      booked_happy: "Booked, happy",
      booked_unhappy: "Booked, unhappy",
    },
    reducedMotion:
      "Reduced motion is on, so the final frame and the four counts are shown without the walk.",
  },
  impact: {
    eyebrow: "The impact",
    simulationOff:
      "The simulation is switched off on this preview. Your score and your three weakest areas are ready now, and the full explanation will be in your emailed report.",
    moneyMissing:
      "Add your business figures and prices to see what your customers are worth to you.",
    moneyMissingCta: "Add business figures",
    countsHeading: "The four outcomes",
    guestHeading: "Why they chose you, and why they did not",
    worthHeading: "What each person is worth to you",
    yearHeading: "What your year looks like, and what one percent is worth",
    leaksHeading: "Where the money is leaking",
    actionsHeading: "What you could do this month",
    assumptionsHeading: "Assumptions",
    resultCta: "See my full result",
  },
  result: {
    eyebrow: "Your result",
    heading: "Your Self-Check result",
    pillarsHeading: "The eight areas",
    issuesHeading: "The three burning issues",
    nextStepsHeading: "Three next steps",
    nextSteps: [
      {
        title: "Request a full assessment",
        text: "Opens the enquiry form with your score and band attached.",
        href: "/enquire?from=check",
      },
      {
        title: "Ask for a review of my results",
        text: "A short written reply from Hawi, by 18:00 East Africa Time on the next working day. It is a conversation, not a full audit.",
        href: "/enquire?from=check&intent=review",
      },
      {
        title: "Book a 15-minute follow-up call",
        text: "Opens the calendar. Monday to Friday, 09:00 to 17:00 East Africa Time.",
        href: "/enquire?from=check&intent=call",
      },
    ],
    emailHeading: "Where should I send your full report?",
    emailBody:
      "The PDF holds the same score, the same counts and the same next steps. It is sent once, and stored for the retention period described in the privacy notice.",
    nameLabel: "Name",
    emailLabel: "Email address",
    consent:
      "I agree that Lucid Elegance may send my Self-Check report to the email address I have entered.",
    updates: "I would also like occasional updates from Lucid Elegance.",
    send: "Send my report",
    sending: "Preparing your report",
    sent: "Your report is on its way.",
    emailFailed:
      "Your report is ready. I could not send the email. Download the PDF.",
    download: "Download the PDF",
    aiDisclosure:
      "The explanations in this report were drafted with AI from your answers. The scores and the counts were calculated by fixed rules.",
    fallbackNote:
      "The explanations are drawn from a fixed template while the AI service is unavailable.",
  },
  nextStepLinks: [
    { label: "Request a full assessment", href: "/enquire?from=check" },
    {
      label: "Ask for a review of my results",
      href: "/enquire?from=check&intent=review",
    },
    {
      label: "Book a 15-minute follow-up call",
      href: "/enquire?from=check&intent=call",
    },
  ],
};
