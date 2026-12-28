import type { PillarId } from "@/content/pillars";

export type AnswerValue = 0 | 1 | 2;
export type QuestionId = `q${number}`;
export type Answers = Record<QuestionId, AnswerValue>;

export type BusinessType =
  | "hotel"
  | "restaurant"
  | "clinic"
  | "real_estate"
  | "event_venue"
  | "other";
export type Currency = "ETB" | "USD";
export type OccupancyBand =
  | "under_40"
  | "40_60"
  | "60_80"
  | "over_80"
  | "dont_know";

export interface BusinessInputs {
  name?: string;
  type: BusinessType;
  rooms?: number;
  covers_per_day?: number;
  price_or_spend: number;
  currency: Currency;
  occupancy_band?: OccupancyBand;
  nights?: number;
  fb_spend_per_stay?: number;
  days_open_per_year?: number;
  deals_per_year?: number;
  events_per_year?: number;
}

export type ScoreBand =
  | "needs_urgent_attention"
  | "uneven"
  | "strong_foundations";

export interface ScoreResult {
  pillars: Record<PillarId, number>;
  total: number;
  band: ScoreBand;
  weakest: [PillarId, PillarId, PillarId];
}

export type Outcome =
  | "never_heard"
  | "heard_not_booked"
  | "booked_happy"
  | "booked_unhappy";

export type GuestType =
  | "international_visitor"
  | "diaspora_family"
  | "expat_resident"
  | "business_or_event_buyer"
  | "local_leisure_guest";

export type OutcomeCounts = Record<Outcome, number>;

export interface SimulationDot {
  id: number;
  guest_type: GuestType;
  outcome: Outcome;
  weakest_pillar: PillarId;
}

export interface SimulationResult {
  seed: string;
  counts: OutcomeCounts;
  by_type: Record<GuestType, OutcomeCounts>;
  dots: SimulationDot[];
  weights: Record<GuestType, number>;
  calibrated_on: string | null;
}

export interface MoneyResult {
  currency: Currency;
  value_per_booking: number;
  value_if_all_booked: number;
  value_of_simulated_bookings: number;
  gap: number;
  annual_revenue: number;
  annual_room_nights: number | null;
  scale_1pct: number;
  scale_5pct: number;
  scale_10pct: number;
  occupancy_band_used: OccupancyBand | null;
  occupancy_defaulted: boolean;
  days_open_per_year: number | null;
  formatted: Record<string, string>;
  conversion: {
    target: Currency;
    rate: number;
    date: string;
    scale_1pct: number;
    annual_revenue: number;
  } | null;
}

export interface NarrativeBurningIssue {
  pillar: PillarId;
  what: string;
  why_guests_care: string;
  action_this_month: string;
}

export interface NarrativeOutput {
  headline: string;
  guest_reasons: Record<GuestType, string>;
  pillar_sentences: Record<PillarId, string>;
  burning_issues: NarrativeBurningIssue[];
  impact_summary: string;
  next_step_text: string;
}

export interface ReportModel {
  id?: string;
  business_name: string;
  sector: BusinessType | null;
  business: BusinessInputs | null;
  score: ScoreResult;
  simulation: SimulationResult | null;
  money: MoneyResult | null;
  narrative: NarrativeOutput | null;
  narrative_source: "ai" | "fallback";
  prompt_version: string;
  generated_at: string;
  rate_source: { rate: number; date: string } | null;
  simulation_enabled: boolean;
}

export interface SelfCheckSubmission {
  answers: Answers;
  business: BusinessInputs | null;
  consent_to_simulation: boolean;
}

export type LeadKind = "enquiry" | "self_check" | "booking_note";

export interface EnquiryPayload {
  name: string;
  role?: string;
  business_name: string;
  business_type: string;
  message: string;
  email: string;
  consent: boolean;
  marketing_consent?: boolean;
  score_total?: number;
  score_band?: string;
  turnstileToken?: string;
  source?: string;
}

export interface Reference {
  name: string;
  role: string;
  company: string;
  consent_recorded_on: string | null;
  quote: string | null;
  link: string | null;
  link_approved: boolean;
}
