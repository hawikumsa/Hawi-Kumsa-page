export interface ScopeBand {
  id: "small" | "medium" | "large";
  name: string;
  subtitle: string;
  fits: string;
  scope: string;
}

/* Public fees are deliberately not printed on the site. The bands describe
   size and scope only; the fee is quoted in the written proposal. */
export const scopeBands: ScopeBand[] = [
  {
    id: "small",
    name: "Single-site",
    subtitle: "Single-initiative",
    fits:
      "A single-location business or one public-facing initiative: a boutique hotel up to 40 rooms, a standalone restaurant or café, a private clinic, a boutique brokerage, a single event hall, or a single-initiative programme.",
    scope:
      "1 discreet on-site assessment, full website & mobile journey audit, up to 3 directory/review profiles (Google Maps, TripAdvisor, social), and up to 20 pages of menus, service brochures, listings or programme material.",
  },
  {
    id: "medium",
    name: "Multi-outlet",
    subtitle: "Multi-partner",
    fits:
      "A mid-sized operation with several touchpoints or partners: a 41 to 120 room hotel, a restaurant group up to 4 outlets, a multi-department clinic, an active residential development, a multi-hall venue, or a multi-partner programme.",
    scope:
      "1 comprehensive on-site assessment across up to 4 touchpoints or outlets, full digital & enquiry pipeline audit, up to 6 listings/profiles, and up to 40 pages of collateral, menus, listings or programme material.",
  },
  {
    id: "large",
    name: "Portfolio",
    subtitle: "Flagship programme",
    fits:
      "A large or mixed-use enterprise or flagship programme: a 120+ room hotel, 5 or more food and drink outlets, a multi-branch clinic network, a multi-phase development, a convention complex, or a portfolio of initiatives.",
    scope:
      "Multi-touchpoint on-site assessment across 5+ outlets/sites, full digital & cross-channel response audit, up to 10 listings/profiles, and up to 60 pages of collateral, menus, listings or programme material.",
  },
];

export interface ScopeExtra {
  id: string;
  label: string;
  note?: string;
}

export const scopeExtras: ScopeExtra[] = [
  { id: "touchpoint", label: "An additional touchpoint or outlet" },
  { id: "visit", label: "A second visit" },
  { id: "recheck", label: "The 90-day recheck", note: "Included in the Portfolio band." },
];

export const paymentTerms = [
  "50% on signature.",
  "50% on delivery of the report.",
];

export const creditTerms =
  "The assessment fee is credited against advisory signed within 30 days of the report.";

export const shortfallRule =
  "If the report falls short of the finding count stated in the written scope, nothing further is payable, and the instalment is returned.";

export const scopeNote =
  "Every fee is quoted in the written proposal, with the scope, the finding count and the payment terms on one page.";

export const advisoryNote =
  "Advisory is scoped per initiative: after a short briefing, the phases, the fee and what you receive are set out in one written proposal.";

/* The choices behind the Scope Builder. */
export interface CalculatorOption {
  id: string;
  label: string;
  /* Counted items in this sector that decide the band. */
  unit: string;
  choices: { value: number; label: string; band: ScopeBand["id"] }[];
}

export const calculatorOptions: CalculatorOption[] = [
  {
    id: "hotel",
    label: "Hotel or guest house",
    unit: "rooms",
    choices: [
      { value: 40, label: "Up to 40 rooms", band: "small" },
      { value: 120, label: "41 to 120 rooms", band: "medium" },
      { value: 121, label: "120 rooms or more", band: "large" },
    ],
  },
  {
    id: "food",
    label: "Restaurant, café or food group",
    unit: "outlets",
    choices: [
      { value: 1, label: "One outlet", band: "small" },
      { value: 4, label: "Up to 4 outlets", band: "medium" },
      { value: 5, label: "5 outlets or more", band: "large" },
    ],
  },
  {
    id: "clinic",
    label: "Clinic or wellness centre",
    unit: "sites",
    choices: [
      { value: 1, label: "One location", band: "small" },
      { value: 4, label: "Multi-department, one building", band: "medium" },
      { value: 5, label: "Multi-branch network", band: "large" },
    ],
  },
  {
    id: "property",
    label: "Real estate developer or brokerage",
    unit: "sites",
    choices: [
      { value: 1, label: "One office or one listing set", band: "small" },
      { value: 4, label: "An active residential development", band: "medium" },
      { value: 5, label: "A multi-phase portfolio", band: "large" },
    ],
  },
  {
    id: "events",
    label: "Event or conference venue",
    unit: "halls",
    choices: [
      { value: 1, label: "One hall", band: "small" },
      { value: 4, label: "Multi-hall venue", band: "medium" },
      { value: 5, label: "A convention complex", band: "large" },
    ],
  },
  {
    id: "initiative",
    label: "Organisation, initiative or brand-led programme",
    unit: "initiatives",
    choices: [
      { value: 1, label: "Single-site or single initiative", band: "small" },
      { value: 4, label: "Multi-outlet or multi-partner", band: "medium" },
      { value: 5, label: "Portfolio or flagship programme", band: "large" },
    ],
  },
];

export const calculatorExtras = scopeExtras;

export function bandById(id: ScopeBand["id"]): ScopeBand {
  return scopeBands.find((band) => band.id === id) ?? scopeBands[0];
}
