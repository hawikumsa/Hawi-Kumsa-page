CREATE TABLE "consents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid NOT NULL,
	"text_version" text NOT NULL,
	"checked" boolean NOT NULL,
	"recorded_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "inputs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid NOT NULL,
	"business_name" text,
	"business_type" text NOT NULL,
	"rooms" integer,
	"covers_per_day" integer,
	"price_or_spend" numeric(14, 2),
	"currency" text NOT NULL,
	"occupancy_band" text,
	"nights" numeric(6, 2),
	"fb_spend_per_stay" numeric(14, 2),
	"days_open_per_year" integer
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"kind" text NOT NULL,
	"name" text,
	"role" text,
	"business_name" text,
	"business_type" text,
	"message" text,
	"email" text,
	"score_total" integer,
	"score_band" text,
	"score_json" jsonb,
	"simulation_seed" text,
	"consent_version" text,
	"consent_at" timestamp with time zone,
	"marketing_consent" boolean DEFAULT false NOT NULL,
	"turnstile_ok" boolean DEFAULT false NOT NULL,
	"source_ip_hash" text
);
--> statement-breakpoint
CREATE TABLE "reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lead_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"prompt_version" text NOT NULL,
	"model_name" text,
	"narrative_source" text NOT NULL,
	"pdf" "bytea",
	"email_status" text DEFAULT 'pending' NOT NULL,
	"email_sent_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "inputs" ADD CONSTRAINT "inputs_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reports" ADD CONSTRAINT "reports_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");