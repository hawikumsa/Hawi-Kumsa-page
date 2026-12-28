import { getPillar, type PillarId } from "@/content/pillars";
import type { BusinessType, GuestType, Outcome } from "@/lib/types";

export interface SectorMoney {
  volume: "rooms" | "covers" | "deals" | "events";
  volumeLabel: string;
  volumeHint: string;
  priceLabel: string;
  perBookingLabel: string;
  perBookingNote: string;
  annualNote: string;
}

export interface SectorProfile {
  id: BusinessType;
  label: string;
  example: string;
  people: string;
  person: string;
  headline: string;
  converted: string;
  archetypes: Record<GuestType, string>;
  weights: Record<GuestType, number>;
  outcomes: Record<Outcome, string>;
  pillarNames: Partial<Record<PillarId, string>>;
  money: SectorMoney;
  popups: boolean;
}

const baseOutcomes: Record<Outcome, string> = {
  never_heard: "Never heard of you",
  heard_not_booked: "Heard, did not book",
  booked_happy: "Booked, happy",
  booked_unhappy: "Booked, unhappy",
};

export const sectors: SectorProfile[] = [
  {
    id: "hotel",
    label: "Hotel or lodge",
    example: "Hotels, lodges and guest houses",
    people: "guests",
    person: "guest",
    headline: "100 guests set out to find you.",
    converted: "booked",
    archetypes: {
      international_visitor: "International visitor",
      diaspora_family: "Diaspora family",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Business or event buyer",
      local_leisure_guest: "Local leisure guest",
    },
    weights: {
      international_visitor: 0.25,
      diaspora_family: 0.2,
      expat_resident: 0.15,
      business_or_event_buyer: 0.25,
      local_leisure_guest: 0.15,
    },
    outcomes: baseOutcomes,
    pillarNames: {},
    money: {
      volume: "rooms",
      volumeLabel: "Rooms",
      volumeHint: "Rooms available to sell.",
      priceLabel: "Price per room per night",
      perBookingLabel: "One booking",
      perBookingNote: "Room price times nights, plus food and drink per stay.",
      annualNote: "Room nights times the room rate, from your figures.",
    },
    popups: true,
  },
  {
    id: "restaurant",
    label: "Restaurant or café",
    example: "Dining rooms, cafés and bars",
    people: "diners",
    person: "diner",
    headline: "100 diners set out to find you.",
    converted: "came",
    archetypes: {
      international_visitor: "International visitor",
      diaspora_family: "Diaspora family",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Business or event diner",
      local_leisure_guest: "Local leisure diner",
    },
    weights: {
      international_visitor: 0.15,
      diaspora_family: 0.25,
      expat_resident: 0.2,
      business_or_event_buyer: 0.15,
      local_leisure_guest: 0.25,
    },
    outcomes: {
      ...baseOutcomes,
      heard_not_booked: "Heard, did not come",
      booked_happy: "Came, happy",
      booked_unhappy: "Came, unhappy",
    },
    pillarNames: {},
    money: {
      volume: "covers",
      volumeLabel: "Covers per day",
      volumeHint: "Meals served on an average day.",
      priceLabel: "Average spend per meal",
      perBookingLabel: "One diner",
      perBookingNote: "Average spend per meal, from your figures.",
      annualNote: "Covers per day times days open times average spend.",
    },
    popups: false,
  },
  {
    id: "clinic",
    label: "Clinic or wellness practice",
    example: "Medical, dental and wellness practices",
    people: "patients",
    person: "patient",
    headline: "100 patients set out to find you.",
    converted: "booked",
    archetypes: {
      international_visitor: "International patient",
      diaspora_family: "Diaspora family patient",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Corporate or insurer buyer",
      local_leisure_guest: "Local self-pay patient",
    },
    weights: {
      international_visitor: 0.25,
      diaspora_family: 0.2,
      expat_resident: 0.2,
      business_or_event_buyer: 0.2,
      local_leisure_guest: 0.15,
    },
    outcomes: {
      ...baseOutcomes,
      booked_happy: "Booked and satisfied",
      booked_unhappy: "Booked, not satisfied",
    },
    pillarNames: {
      food_menu: "Services and what they include",
      guest_experience: "Patient experience and standards",
      pricing_bookings: "Fees and appointments",
      systems_numbers: "Records and numbers",
    },
    money: {
      volume: "covers",
      volumeLabel: "Appointments per day",
      volumeHint: "Appointments booked on an average day.",
      priceLabel: "Average spend per visit",
      perBookingLabel: "One appointment",
      perBookingNote: "Average spend per visit, from your figures.",
      annualNote: "Appointments per day times days open times average spend.",
    },
    popups: false,
  },
  {
    id: "real_estate",
    label: "Property developer or broker",
    example: "Developers, agencies and property managers",
    people: "buyers",
    person: "buyer",
    headline: "100 buyers set out to find you.",
    converted: "proceeded",
    archetypes: {
      international_visitor: "International investor",
      diaspora_family: "Diaspora buyer",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Corporate or relocation buyer",
      local_leisure_guest: "Local first-time buyer",
    },
    weights: {
      international_visitor: 0.15,
      diaspora_family: 0.3,
      expat_resident: 0.15,
      business_or_event_buyer: 0.25,
      local_leisure_guest: 0.15,
    },
    outcomes: {
      ...baseOutcomes,
      heard_not_booked: "Enquired, did not view",
      booked_happy: "Viewed, satisfied",
      booked_unhappy: "Viewed, not satisfied",
    },
    pillarNames: {
      food_menu: "Listings and what they include",
      guest_experience: "Viewing experience and standards",
      pricing_bookings: "Prices and enquiries",
      systems_numbers: "Pipeline and numbers",
    },
    money: {
      volume: "deals",
      volumeLabel: "Deals per year",
      volumeHint: "Sales or leases completed in a year.",
      priceLabel: "Average commission per deal",
      perBookingLabel: "One deal",
      perBookingNote: "Average commission per deal, from your figures.",
      annualNote: "Deals per year times average commission.",
    },
    popups: false,
  },
  {
    id: "event_venue",
    label: "Event or conference venue",
    example: "Halls, gardens and meeting spaces",
    people: "organisers",
    person: "organiser",
    headline: "100 organisers set out to find you.",
    converted: "booked",
    archetypes: {
      international_visitor: "International delegate group",
      diaspora_family: "Diaspora family celebration",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Corporate event planner",
      local_leisure_guest: "Local host",
    },
    weights: {
      international_visitor: 0.15,
      diaspora_family: 0.2,
      expat_resident: 0.15,
      business_or_event_buyer: 0.35,
      local_leisure_guest: 0.15,
    },
    outcomes: {
      ...baseOutcomes,
      heard_not_booked: "Enquired, did not book",
      booked_happy: "Booked, satisfied",
      booked_unhappy: "Booked, not satisfied",
    },
    pillarNames: {
      food_menu: "Packages and what they include",
      guest_experience: "Event-day experience and standards",
      pricing_bookings: "Hire rates and bookings",
      systems_numbers: "Bookings and numbers",
    },
    money: {
      volume: "events",
      volumeLabel: "Events per year",
      volumeHint: "Events hosted in a year.",
      priceLabel: "Average spend per event",
      perBookingLabel: "One event",
      perBookingNote: "Average spend per event, from your figures.",
      annualNote: "Events per year times average spend.",
    },
    popups: false,
  },
  {
    id: "other",
    label: "Something else",
    example: "Another business that serves customers",
    people: "customers",
    person: "customer",
    headline: "100 customers set out to find you.",
    converted: "bought",
    archetypes: {
      international_visitor: "International customer",
      diaspora_family: "Diaspora customer",
      expat_resident: "Expat resident",
      business_or_event_buyer: "Business customer",
      local_leisure_guest: "Local customer",
    },
    weights: {
      international_visitor: 0.2,
      diaspora_family: 0.2,
      expat_resident: 0.2,
      business_or_event_buyer: 0.2,
      local_leisure_guest: 0.2,
    },
    outcomes: baseOutcomes,
    pillarNames: {
      food_menu: "Offer and what it includes",
      guest_experience: "Customer experience and standards",
    },
    money: {
      volume: "covers",
      volumeLabel: "Customers per day",
      volumeHint: "Customers served on an average day.",
      priceLabel: "Average spend per customer",
      perBookingLabel: "One customer",
      perBookingNote: "Average spend per customer, from your figures.",
      annualNote: "Customers per day times days open times average spend.",
    },
    popups: false,
  },
];

const byId = new Map(sectors.map((sector) => [sector.id, sector]));

export function sectorProfile(id: BusinessType | null | undefined): SectorProfile {
  if (id && byId.has(id)) return byId.get(id) as SectorProfile;
  return byId.get("other") as SectorProfile;
}

export function pillarName(id: PillarId, sector: BusinessType | null | undefined): string {
  return sectorProfile(sector).pillarNames[id] ?? getPillar(id).name;
}

export function weightsSum(id: BusinessType): number {
  const profile = sectorProfile(id);
  return Object.values(profile.weights).reduce((sum, value) => sum + value, 0);
}
