export type PillarId =
  | "one_clear_story"
  | "online_first_impression"
  | "reviews_reputation"
  | "pricing_bookings"
  | "food_menu"
  | "guest_experience"
  | "team_ownership"
  | "systems_numbers";

export interface Question {
  id: `q${number}`;
  pillar: PillarId;
  text: string;
  explanation: string;
}

export interface Pillar {
  id: PillarId;
  order: number;
  name: string;
  shortName: string;
}

export const pillars: Pillar[] = [
  { id: "one_clear_story", order: 1, name: "One clear story", shortName: "Story" },
  {
    id: "online_first_impression",
    order: 2,
    name: "Online first impression",
    shortName: "First impression",
  },
  {
    id: "reviews_reputation",
    order: 3,
    name: "Reviews and reputation",
    shortName: "Reputation",
  },
  {
    id: "pricing_bookings",
    order: 4,
    name: "Pricing and bookings",
    shortName: "Bookings",
  },
  { id: "food_menu", order: 5, name: "Food and menu", shortName: "Menu" },
  {
    id: "guest_experience",
    order: 6,
    name: "Guest experience and standards",
    shortName: "Experience",
  },
  {
    id: "team_ownership",
    order: 7,
    name: "Team and ownership",
    shortName: "Ownership",
  },
  {
    id: "systems_numbers",
    order: 8,
    name: "Systems and numbers",
    shortName: "Numbers",
  },
];

export const pillarOrder: PillarId[] = pillars.map((pillar) => pillar.id);

export function getPillar(id: PillarId): Pillar {
  const pillar = pillars.find((entry) => entry.id === id);
  if (!pillar) throw new Error(`Unknown pillar: ${id}`);
  return pillar;
}
