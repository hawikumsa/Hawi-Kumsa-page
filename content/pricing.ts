export interface PriceBand {
  id: "small" | "medium" | "large";
  name: string;
  subtitle: string;
  usd: number;
  usdLabel: string;
  etbLabel: string;
  fits: string;
  scope: string;
}

/* One named rate, used everywhere the birr equivalent is shown. The invoice
   itself uses the National Bank of Ethiopia rate on the invoice date. */
export const indicativeRate = {
  etbPerUsd: 128,
  label: "128 ETB to the US dollar",
} as const;

export function etbEquivalent(usd: number): string {
  const rounded = Math.round((usd * indicativeRate.etbPerUsd) / 1000) * 1000;
  return `≈ ETB ${rounded.toLocaleString("en-GB")}`;
}

export const priceBands: PriceBand[] = [
  {
    id: "small",
    name: "Small",
    subtitle: "Single-site / focused practice",
    usd: 750,
    usdLabel: "$750",
    etbLabel: etbEquivalent(750),
    fits:
      "Single-location venue or specialist practice (e.g., boutique hotel up to 40 rooms, standalone restaurant or café, private clinic, boutique brokerage, or single event hall).",
    scope:
      "1 discreet on-site assessment, full website & mobile journey audit, up to 3 directory/review profiles (Google Maps, TripAdvisor, social), and up to 20 pages of menus, service brochures, or property listings.",
  },
  {
    id: "medium",
    name: "Medium",
    subtitle: "Multi-outlet / multi-department operation",
    usd: 1450,
    usdLabel: "$1,450",
    etbLabel: etbEquivalent(1450),
    fits:
      "Mid-sized operation with multiple customer touchpoints (e.g., 41–120 room hotel, restaurant group up to 4 outlets, multi-department clinic, active residential development, or multi-hall event venue).",
    scope:
      "1 comprehensive on-site assessment across up to 4 touchpoints/outlets, full digital & enquiry pipeline audit, up to 6 listings/profiles, and up to 40 pages of collateral/menus/listings.",
  },
  {
    id: "large",
    name: "Large",
    subtitle: "Flagship / multi-site portfolio",
    usd: 2200,
    usdLabel: "$2,200",
    etbLabel: etbEquivalent(2200),
    fits:
      "Large-scale or mixed-use enterprise (e.g., 120+ room flagship hotel, 5+ food and drink outlets, multi-branch clinic network, multi-phase real estate portfolio, or major convention complex).",
    scope:
      "Multi-touchpoint on-site assessment across 5+ outlets/sites, full digital & cross-channel response audit, up to 10 listings/profiles, and up to 60 pages of collateral/menus/listings.",
  },
];

export interface Extra {
  name: string;
  usd: number;
  usdLabel: string;
  etbLabel: string;
  note?: string;
}

export const extras: Extra[] = [
  {
    name: "Additional touchpoint or outlet",
    usd: 200,
    usdLabel: "$200",
    etbLabel: etbEquivalent(200),
  },
  {
    name: "Additional visit",
    usd: 250,
    usdLabel: "$250",
    etbLabel: etbEquivalent(250),
  },
  {
    name: "90-day recheck",
    usd: 350,
    usdLabel: "$350",
    etbLabel: etbEquivalent(350),
    note: "Included in the Large band.",
  },
];

export const paymentTerms = [
  "50% on signature.",
  "50% on delivery of the report.",
];

export const creditTerms =
  "The assessment fee is credited against Tier 2 or Tier 3 if signed within 30 days of the report.";

export const shortfallRule =
  "If the report falls short of the number of findings this band promises, nothing further is payable, and the instalment is returned.";

export const currencyLine =
  "Prices are in US dollars. The birr figure is shown for reference at an indicative rate of " +
  `${indicativeRate.label}. The birr equivalent on the invoice is calculated at the National Bank of Ethiopia rate on the day I invoice.`;

export const tierNote = "Quoted after your assessment. Here is how the price is built.";

export const tierBuild = [
  {
    name: "Tier 2",
    text: "Days at a day rate, partner costs at cost plus a disclosed management fee, and expenses at cost. The day rate is not published; it is stated in the proposal.",
  },
  {
    name: "Tier 3",
    text: "A monthly agreement, built the same way, with a written scope and a review at the end of each month.",
  },
];

/* The choices behind the homepage Scope Calculator. */
export interface CalculatorOption {
  id: string;
  label: string;
  /* Counted items in this sector that decide the band. */
  unit: string;
  choices: { value: number; label: string; band: PriceBand["id"] }[];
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
];

export const calculatorExtras = [
  { id: "touchpoint", label: "Add a touchpoint or outlet", usd: 200 },
  { id: "visit", label: "Add a second visit", usd: 250 },
  { id: "recheck", label: "Add the 90-day recheck", usd: 350 },
] as const;

export function bandById(id: PriceBand["id"]): PriceBand {
  return priceBands.find((band) => band.id === id) ?? priceBands[0];
}
