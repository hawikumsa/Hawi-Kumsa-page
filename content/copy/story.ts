export const storyIntro = {
  eyebrow: "05 · Inside the assessment",
  heading: "One stay. Six moments.",
  standfirst:
    "An Illustrative Standard Specimen: one customer moving through a single-hotel stay, built to show the standard rather than to report a business. The same six moments run through a clinic enquiry, a property viewing, a table booking and an event enquiry, and the same discipline runs through a campaign, where every promise made in public has to survive the handover to delivery.",
  note: "Specimen customer, specimen hotel. The standards and the findings are real.",
};

export type StoryArtifactKind =
  | "message"
  | "arrival"
  | "key"
  | "menu"
  | "bill"
  | "review";

export interface StoryChapter {
  id: string;
  number: string;
  time: string;
  title: string;
  standard: string;
  body: string;
  finding: string;
  artifact: StoryArtifactKind;
}

export const storyChapters: StoryChapter[] = [
  {
    id: "first-message",
    number: "01",
    time: "21:40",
    title: "The first message",
    standard: "Response",
    body: "A guest asks for a room for two nights, arriving on Friday. The reply arrives before the guest has opened another tab. It gives the rate, the room and a way to hold it.",
    finding: "The guest does not have to ask twice.",
    artifact: "message",
  },
  {
    id: "the-arrival",
    number: "02",
    time: "06:15",
    title: "The arrival",
    standard: "Continuity",
    body: "The flight lands late. The driver is waiting with the guest's name and flight number. The guest is not asked to explain the booking again.",
    finding: "The first promise survives the handover.",
    artifact: "arrival",
  },
  {
    id: "the-room",
    number: "03",
    time: "14:00",
    title: "The room",
    standard: "Continuity",
    body: "The room is ready at the time promised. The person at the desk knows the late arrival was agreed by message the night before.",
    finding: "The second person knows what the first one promised.",
    artifact: "key",
  },
  {
    id: "the-table",
    number: "04",
    time: "20:15",
    title: "The table",
    standard: "Clarity",
    body: "The menu shows one price for each dish, in one currency. Allergens are marked. The guest orders without asking what the market price means.",
    finding: "A guest should not have to guess what dinner costs.",
    artifact: "menu",
  },
  {
    id: "the-goodbye",
    number: "05",
    time: "11:00",
    title: "The goodbye",
    standard: "Closing",
    body: "The bill matches the rate. The transfer is confirmed for a named time. Nothing is left open.",
    finding: "Every conversation ends with a name and a time.",
    artifact: "bill",
  },
  {
    id: "the-review",
    number: "06",
    time: "Three days later",
    title: "The review",
    standard: "Recovery",
    body: "Three days later the guest writes about the one thing that went wrong. The reply is written by a person, that day. The guest books again.",
    finding: "Recovery is what a guest remembers longest.",
    artifact: "review",
  },
];

export const storyArtifacts = {
  message: {
    label: "WhatsApp · 21:40",
    incoming: "Hello. Do you have a room for two nights from Friday?",
    outgoing:
      "Yes. ETB 6,800 a night, breakfast included. Room 402 is free. I can hold it until 18:00.",
    stamp: "Replied in 11 minutes",
    caption: "A rate, a room and a next step. In that order.",
  },
  arrival: {
    label: "Arrival card",
    role: "MEET AND GREET",
    name: "GUEST NAME",
    flight: "Flight ET 701",
    time: "Landed 06:15",
    driver: "Driver named in the booking",
    caption: "The guest is met, not found.",
  },
  key: {
    label: "Key card",
    role: "ROOM",
    room: "402",
    ready: "Ready 14:00",
    promise: "Late checkout agreed by message. Written in the booking notes.",
    caption: "One promise, carried from one shift to the next.",
  },
  menu: {
    label: "Dinner menu",
    role: "MAIN",
    dish: "Grilled tilapia",
    price: "ETB 1,450",
    allergen: "Contains fish",
    note: "One currency. One price. No market price.",
    caption: "A menu is a promise a guest can read before ordering.",
  },
  bill: {
    label: "The bill",
    role: "FINAL",
    lines: [
      { label: "Room, two nights", value: "ETB 13,600" },
      { label: "Breakfast", value: "Included" },
      { label: "Airport transfer", value: "ETB 1,200" },
    ],
    total: "ETB 14,800",
    transfer: "Transfer confirmed for 11:00. Driver named.",
    caption: "The number on the bill is the number the guest agreed to.",
  },
  review: {
    label: "Review · three days later",
    role: "PUBLIC",
    stars: "Four stars out of five",
    quote: "The room was lovely. The transfer was late.",
    reply:
      "Thank you. I checked the transfer log, refunded the ride and briefed the morning team. If you come back, write to me directly.",
    signed: "The owner",
    caption: "A complaint answered that day is a guest who may return.",
  },
} as const;

export const storyInterlude = {
  eyebrow: "The gap",
  heading: "A customer does not see eight departments. They see one evening.",
  body: "A stay is not judged in one moment. It is judged in the gaps between them. The message that is not answered. The promise that is not passed on. The price that is not written down. Those gaps are what an assessment looks for.",
  facts: [
    {
      figure: "8",
      unit: "areas",
      text: "One clear story, the first impression, reviews, pricing, food, service, team and numbers.",
    },
    {
      figure: "3",
      unit: "burning issues",
      text: "The three problems costing you most, each with one action for this month.",
    },
    {
      figure: "7",
      unit: "working days",
      text: "From kick-off handover to debrief, inside one working week.",
    },
  ],
};

export const storyProcess = {
  eyebrow: "04 · The assessment",
  heading: "I look from the outside, then write down what a customer sees.",
  standfirst:
    "The second door. An assessment is not a mystery shop for its own sake: it is an independent reading of your business from the outside, followed by a plan you can use.",
  steps: [
    {
      number: "01",
      title: "The public view",
      body: "Your website, listings, reviews and booking path, read the way a first-time customer reads them. I record what is clear, what is missing and what contradicts itself.",
    },
    {
      number: "02",
      title: "The visit",
      body: "A visit as a customer, paid at point of sale. I watch the arrival, the service and the recovery when something goes wrong. Roles and shifts are described, never individuals.",
    },
    {
      number: "03",
      title: "The report",
      body: "A score for eight areas, the three issues costing you most, and one action for this month on each. The report is written, not a dashboard you have to interpret.",
    },
  ],
};

export const storySimulation = {
  eyebrow: "07 · The Self-Check",
  heading: "See where your business stands before we speak.",
  standfirst:
    "Sixteen questions. A score out of 32, your three weakest areas, and an optional customer simulation built from a few business figures. It takes about ten minutes and needs no account.",
  note: "The simulation is a model, not a forecast of sales or a measure of real customers.",
  cta: "Take the free Self-Check",
  secondaryCta: "How the score works",
  sampleLabel: "Illustrative Standard Specimen · Hotel A",
  sampleNote:
    "One hundred simulated customers, split by type and outcome. Hotel A is a benchmark scenario, not a client. This is not a result.",
};

export const storyClosing = {
  eyebrow: "12 · Enquire",
  heading: "Tell me what is not working, or what you are launching.",
  standfirst:
    "Three fields, one honest answer, and a reply by 18:00 East Africa Time on the next working day. If you would rather talk first, the calendar and WhatsApp are on the enquiry page.",
  formHeading: "A short enquiry",
  privacy: "Your details are used to answer this enquiry and kept for the retention period in the privacy notice.",
};
