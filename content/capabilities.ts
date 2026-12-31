export interface Capability {
  title: string;
  text: string;
}

export const capabilities = {
  eyebrow: "02 · What I bring",
  heading: "What I bring to a brief.",
  lede: "Sixteen years of London research, brand tracking and business development, applied to briefs in Addis. These are the methods; the mix is set by the question.",
  note: "An engagement is not a deck of options. It is a written answer with the evidence behind it, and an owner and a date against each step.",
  items: [
    {
      title: "Market understanding",
      text: "What the market already believes, what it has never been told, and where the opening is.",
    },
    {
      title: "Early-stage research",
      text: "The questions worth asking before the brand, the offer or the price is fixed.",
    },
    {
      title: "Segmentation & audience definition",
      text: "Groups defined by behaviour and belief, so each message has a person it is written for.",
    },
    {
      title: "Brand perception & tracking",
      text: "How the brand is seen today, and the same questions asked again later so any movement is real.",
    },
    {
      title: "Positioning & message testing",
      text: "One line worth owning, tested against the alternatives before it goes public.",
    },
    {
      title: "Customer voice & sentiment analysis",
      text: "Reviews, feedback and open-ended answers read for themes, with natural language processing where the volume calls for it.",
    },
    {
      title: "Pre- and post-launch research",
      text: "What to test before launch and what to measure after it, so the launch is judged on evidence rather than opinion.",
    },
    {
      title: "Brand planning & packaging",
      text: "Architecture, naming hierarchy and packaging choices that make the position visible.",
    },
    {
      title: "KOL & patient research",
      text: "Interviews with the people who shape a decision (key opinion leaders, consultants, patients), run to ethics and consent standards.",
    },
    {
      title: "Advisory boards & stakeholder insight",
      text: "Structured input from the people who can open doors or close them, summarised without attribution.",
    },
    {
      title: "Launch & initiative planning",
      text: "Milestones, owners, partners and dates on one page, reviewed at an agreed rhythm and handed over cleanly.",
    },
    {
      title: "International communication standards",
      text: "Web, press, partner decks and showcase touchpoints held to the standard an international audience expects.",
    },
  ] satisfies Capability[],
};
