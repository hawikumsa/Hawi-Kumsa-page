import {
  boolean,
  customType,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "bytea";
  },
});

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    kind: text("kind").notNull(),
    name: text("name"),
    role: text("role"),
    businessName: text("business_name"),
    businessType: text("business_type"),
    message: text("message"),
    email: text("email"),
    scoreTotal: integer("score_total"),
    scoreBand: text("score_band"),
    scoreJson: jsonb("score_json"),
    simulationSeed: text("simulation_seed"),
    consentVersion: text("consent_version"),
    consentAt: timestamp("consent_at", { withTimezone: true }),
    marketingConsent: boolean("marketing_consent").default(false).notNull(),
    turnstileOk: boolean("turnstile_ok").default(false).notNull(),
    sourceIpHash: text("source_ip_hash"),
  },
  (table) => [index("leads_created_at_idx").on(table.createdAt)],
);

export const consents = pgTable("consents", {
  id: uuid("id").defaultRandom().primaryKey(),
  leadId: uuid("lead_id")
    .notNull()
    .references(() => leads.id, { onDelete: "cascade" }),
  textVersion: text("text_version").notNull(),
  checked: boolean("checked").notNull(),
  recordedAt: timestamp("recorded_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const reports = pgTable("reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  leadId: uuid("lead_id")
    .notNull()
    .references(() => leads.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  promptVersion: text("prompt_version").notNull(),
  modelName: text("model_name"),
  narrativeSource: text("narrative_source").notNull(),
  pdf: bytea("pdf"),
  emailStatus: text("email_status").default("pending").notNull(),
  emailSentAt: timestamp("email_sent_at", { withTimezone: true }),
});

export const inputs = pgTable("inputs", {
  id: uuid("id").defaultRandom().primaryKey(),
  leadId: uuid("lead_id")
    .notNull()
    .references(() => leads.id, { onDelete: "cascade" }),
  businessName: text("business_name"),
  businessType: text("business_type").notNull(),
  rooms: integer("rooms"),
  coversPerDay: integer("covers_per_day"),
  priceOrSpend: numeric("price_or_spend", { precision: 14, scale: 2 }),
  currency: text("currency").notNull(),
  occupancyBand: text("occupancy_band"),
  nights: numeric("nights", { precision: 6, scale: 2 }),
  fbSpendPerStay: numeric("fb_spend_per_stay", { precision: 14, scale: 2 }),
  daysOpenPerYear: integer("days_open_per_year"),
  dealsPerYear: integer("deals_per_year"),
  eventsPerYear: integer("events_per_year"),
});
