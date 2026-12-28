import { z } from "zod";

export const answerSchema = z.union([z.literal(0), z.literal(1), z.literal(2)]);

export const answersSchema = z.object({
  q1: answerSchema,
  q2: answerSchema,
  q3: answerSchema,
  q4: answerSchema,
  q5: answerSchema,
  q6: answerSchema,
  q7: answerSchema,
  q8: answerSchema,
  q9: answerSchema,
  q10: answerSchema,
  q11: answerSchema,
  q12: answerSchema,
  q13: answerSchema,
  q14: answerSchema,
  q15: answerSchema,
  q16: answerSchema,
});

export const businessTypeSchema = z.enum([
  "hotel",
  "restaurant",
  "clinic",
  "real_estate",
  "event_venue",
  "other",
]);

export const currencySchema = z.enum(["ETB", "USD"]);

export const occupancySchema = z.enum([
  "under_40",
  "40_60",
  "60_80",
  "over_80",
  "dont_know",
]);

export const businessSchema = z.object({
  name: z.string().trim().max(80).optional(),
  type: businessTypeSchema,
  rooms: z.number().int().min(1).max(1000).optional(),
  covers_per_day: z.number().int().min(1).max(2000).optional(),
  price_or_spend: z.number().positive().max(10_000_000),
  currency: currencySchema,
  occupancy_band: occupancySchema.optional(),
  nights: z.number().min(1).max(60).optional(),
  fb_spend_per_stay: z.number().min(0).max(10_000_000).optional(),
  days_open_per_year: z.number().int().min(1).max(366).optional(),
  deals_per_year: z.number().int().min(1).max(100_000).optional(),
  events_per_year: z.number().int().min(1).max(100_000).optional(),
});

export const selfCheckSchema = z.object({
  answers: answersSchema,
  business: businessSchema.nullable(),
  sector: businessTypeSchema.nullable().optional(),
  consent_to_simulation: z.boolean(),
});

export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  role: z.string().trim().max(120).optional(),
  business_name: z.string().trim().min(1).max(120),
  business_type: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(3000),
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
  marketing_consent: z.boolean().optional(),
  score_total: z.number().int().min(0).max(32).optional(),
  score_band: z.string().max(40).optional(),
  turnstileToken: z.string().max(2048).optional(),
  source: z.string().max(40).optional(),
});

export const quickEnquirySchema = z.object({
  kind: z.literal("quick"),
  name: z.string().trim().min(1).max(120),
  business_name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  note: z.string().trim().max(500).optional(),
  consent: z.literal(true),
  marketing_consent: z.boolean().optional(),
  turnstileToken: z.string().max(2048).optional(),
  source: z.string().max(40).optional(),
});

export const reportRequestSchema = z.object({
  report: z.object({
    business_name: z.string().max(80),
    sector: businessTypeSchema.nullable().optional(),
    score: z.object({
      pillars: z.record(z.string(), z.number()),
      total: z.number(),
      band: z.string(),
      weakest: z.array(z.string()).length(3),
    }),
    simulation: z.unknown().nullable(),
    money: z.unknown().nullable(),
    narrative: z.unknown().nullable(),
    narrative_source: z.enum(["ai", "fallback"]),
    prompt_version: z.string(),
    generated_at: z.string(),
    rate_source: z.unknown().nullable(),
    business: z.unknown().nullable(),
    simulation_enabled: z.boolean(),
  }),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
  marketing_consent: z.boolean().optional(),
});

export function oversized(payload: unknown, limit = 64_000): boolean {
  try {
    return JSON.stringify(payload).length > limit;
  } catch {
    return true;
  }
}
