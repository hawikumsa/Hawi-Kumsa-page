import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { pillarOrder } from "@/content/pillars";
import { pillarName, sectorProfile } from "@/content/sectors";
import { site } from "@/content/site";
import { archetypesFor, OUTCOMES } from "@/lib/model/simulation";
import type { ReportModel } from "@/lib/types";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#F8F7F4",
    color: "#141413",
    paddingTop: 44,
    paddingBottom: 44,
    paddingHorizontal: 46,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.5,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#004225",
    paddingBottom: 8,
    marginBottom: 22,
  },
  brand: {
    fontFamily: "Times-Roman",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  brandMeta: { fontFamily: "Courier", fontSize: 7, color: "#5F5C55" },
  eyebrow: {
    fontFamily: "Courier",
    fontSize: 7,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: "#004225",
    marginBottom: 6,
  },
  title: {
    fontFamily: "Times-Roman",
    fontSize: 34,
    lineHeight: 1.02,
    marginBottom: 8,
  },
  subtitle: { fontSize: 11, color: "#4F4B44", marginBottom: 18 },
  scoreRow: { flexDirection: "row", alignItems: "flex-end", marginBottom: 18 },
  scoreValue: { fontFamily: "Times-Roman", fontSize: 64, lineHeight: 1 },
  scoreOutOf: { fontFamily: "Courier", fontSize: 10, color: "#5F5C55", marginBottom: 10 },
  bandPill: {
    borderWidth: 1,
    borderColor: "#141413",
    paddingVertical: 4,
    paddingHorizontal: 8,
    fontSize: 8,
    fontFamily: "Courier",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginLeft: 14,
    marginBottom: 12,
  },
  headline: { fontFamily: "Times-Roman", fontSize: 16, lineHeight: 1.25, marginBottom: 12 },
  sectionTitle: {
    fontFamily: "Times-Roman",
    fontSize: 19,
    marginBottom: 10,
    marginTop: 4,
  },
  rule: { height: 1, backgroundColor: "#004225", marginBottom: 14, width: 46 },
  pillarRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 0.5,
    borderBottomColor: "#D8D3CA",
    paddingVertical: 7,
  },
  pillarName: { width: "42%", fontFamily: "Times-Roman", fontSize: 11 },
  pillarText: { width: "48%", fontSize: 8.5, color: "#4F4B44" },
  pillarScore: { width: "10%", fontFamily: "Courier", fontSize: 11, textAlign: "right" },
  issue: {
    borderWidth: 0.5,
    borderColor: "#C9C3B8",
    padding: 11,
    marginBottom: 10,
  },
  issueTitle: { fontFamily: "Times-Roman", fontSize: 13, marginBottom: 5 },
  issueLabel: {
    fontFamily: "Courier",
    fontSize: 6.5,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#004225",
    marginTop: 5,
    marginBottom: 1,
  },
  twoCol: { flexDirection: "row", gap: 14 },
  col: { flex: 1 },
  countBox: {
    borderWidth: 0.5,
    borderColor: "#C9C3B8",
    padding: 8,
    marginBottom: 7,
  },
  countValue: { fontFamily: "Times-Roman", fontSize: 26, lineHeight: 1 },
  countLabel: { fontFamily: "Courier", fontSize: 6.5, letterSpacing: 0.8, textTransform: "uppercase" },
  body: { fontSize: 9, color: "#24231F", lineHeight: 1.55 },
  small: { fontSize: 7.5, color: "#5F5C55", lineHeight: 1.5 },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#D8D3CA",
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 46,
    right: 46,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 0.5,
    borderTopColor: "#D8D3CA",
    paddingTop: 6,
    fontFamily: "Courier",
    fontSize: 6.5,
    color: "#5F5C55",
  },
});

function bandLabel(band: string): string {
  if (band === "needs_urgent_attention") return "Needs urgent attention";
  if (band === "uneven") return "Uneven";
  return "Strong foundations";
}

function Footer({ page }: { page: string }) {
  return (
    <View style={styles.footer} fixed>
      <Text>Lucid Elegance · lucidelegance.et</Text>
      <Text>{page}</Text>
    </View>
  );
}

export function ReportDocument({ report }: { report: ReportModel }) {
  const { score, narrative, simulation, money } = report;
  const issues = narrative?.burning_issues ?? [];
  const sector = report.sector ?? report.business?.type ?? null;
  const profile = sectorProfile(sector);
  const archetypes = archetypesFor(sector);
  const generated = new Date(report.generated_at).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Document title={`Lucid Elegance report · ${report.business_name}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.brandRow}>
          <Text style={styles.brand}>Lucid Elegance</Text>
          <Text style={styles.brandMeta}>ADDIS ABABA · LONDON STANDARDS</Text>
        </View>
        <Text style={styles.eyebrow}>Self-Check report</Text>
        <Text style={styles.title}>{report.business_name}</Text>
        <Text style={styles.subtitle}>
          Prepared {generated}. Scores calculated by fixed rules. Explanations drafted from your answers.
        </Text>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreValue}>{score.total}</Text>
          <Text style={styles.scoreOutOf}>/ 32</Text>
          <Text style={styles.bandPill}>{bandLabel(score.band)}</Text>
        </View>
        <View style={styles.rule} />
        <Text style={styles.headline}>{narrative?.headline ?? "Your score is ready."}</Text>
        <Text style={styles.body}>
          {narrative?.next_step_text ??
            "A full assessment looks at the same eight areas in person and gives you the written report in seven working days."}
        </Text>
        <View style={{ marginTop: 18 }}>
          <Text style={styles.eyebrow}>Three next steps</Text>
          <Text style={styles.body}>1. Request a full assessment.</Text>
          <Text style={styles.body}>2. Ask for a review of my results.</Text>
          <Text style={styles.body}>3. Book a 15-minute follow-up call.</Text>
        </View>
        <Text style={[styles.small, { marginTop: 18 }]}>
          This is a self-check and a model. It shows where to look. It does not confirm what is happening in your business.
        </Text>
        <Footer page="1 / 5" />
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>The eight areas</Text>
        <Text style={styles.sectionTitle}>Your scorecard</Text>
        <View style={styles.rule} />
        {pillarOrder.map((pillar) => (
          <View key={pillar} style={styles.pillarRow} wrap={false}>
            <Text style={styles.pillarName}>{pillarName(pillar, sector)}</Text>
            <Text style={styles.pillarText}>
              {narrative?.pillar_sentences[pillar] ?? ""}
            </Text>
            <Text style={styles.pillarScore}>{score.pillars[pillar]} / 4</Text>
          </View>
        ))}
        <Footer page="2 / 5" />
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>The three burning issues</Text>
        <Text style={styles.sectionTitle}>Where to look first</Text>
        <View style={styles.rule} />
        {issues.map((issue, index) => (
          <View key={issue.pillar} style={styles.issue} wrap={false}>
            <Text style={styles.issueTitle}>
              {index + 1}. {pillarName(issue.pillar, sector)} · {score.pillars[issue.pillar]} / 4
            </Text>
            <Text style={styles.issueLabel}>What is happening</Text>
            <Text style={styles.body}>{issue.what}</Text>
            <Text style={styles.issueLabel}>Why it matters</Text>
            <Text style={styles.body}>{issue.why_guests_care}</Text>
            <Text style={styles.issueLabel}>Action this month</Text>
            <Text style={styles.body}>{issue.action_this_month}</Text>
          </View>
        ))}
        <Footer page="3 / 5" />
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>The simulation</Text>
        <Text style={styles.sectionTitle}>{profile.headline}</Text>
        <View style={styles.rule} />
        {simulation ? (
          <>
            <View style={styles.twoCol}>
              {OUTCOMES.map((key) => (
                <View key={key} style={styles.col}>
                  <View style={styles.countBox}>
                    <Text style={styles.countValue}>{simulation.counts[key]}</Text>
                    <Text style={styles.countLabel}>{profile.outcomes[key]}</Text>
                  </View>
                </View>
              ))}
            </View>
            <Text style={[styles.small, { marginTop: 4, marginBottom: 12 }]}>
              Simulated {profile.people}: a model, not a forecast of your sales.
            </Text>
            <Text style={styles.body}>
              {narrative?.impact_summary ??
                `Of 100 simulated ${profile.people}, ${simulation.counts.never_heard} never heard of the business.`}
            </Text>
            <View style={{ marginTop: 12 }}>
              {archetypes.map((type) => {
                const counts = simulation.by_type[type.id];
                const booked = counts.booked_happy + counts.booked_unhappy;
                return (
                  <View key={type.id} style={styles.tableRow}>
                    <Text style={{ width: "40%", fontFamily: "Times-Roman", fontSize: 10 }}>
                      {type.label}
                    </Text>
                    <Text style={{ width: "18%", fontFamily: "Courier", fontSize: 8 }}>
                      {counts.never_heard +
                        counts.heard_not_booked +
                        counts.booked_happy +
                        counts.booked_unhappy}{" "}
                      {profile.people}
                    </Text>
                    <Text style={{ width: "16%", fontFamily: "Courier", fontSize: 8 }}>
                      {booked} {profile.converted}
                    </Text>
                  </View>
                );
              })}
            </View>
            {money ? (
              <View style={{ marginTop: 16 }}>
                <Text style={styles.eyebrow}>What each {profile.person} is worth</Text>
                <Text style={styles.body}>
                  Each {profile.person} is worth {money.formatted.value_per_booking}. If all 100{" "}
                  {profile.converted}, the value would be {money.formatted.value_if_all_booked}.
                  In this simulation, {simulation.counts.booked_happy + simulation.counts.booked_unhappy}{" "}
                  {profile.converted}, and the gap is {money.formatted.gap}.
                </Text>
                <Text style={styles.body}>
                  One percent of annual revenue is {money.formatted.scale_1pct}. Five percent
                  is {money.formatted.scale_5pct}. Ten percent is {money.formatted.scale_10pct}.
                </Text>
                <Text style={[styles.small, { marginTop: 6 }]}>
                  Arithmetic from the figures you entered. A comparison of sizes, not a promise
                  of return.
                </Text>
              </View>
            ) : null}
          </>
        ) : (
          <Text style={styles.body}>
            The simulation is being prepared. Your score and three weakest areas are included
            in this report.
          </Text>
        )}
        <Footer page="4 / 5" />
      </Page>

      <Page size="A4" style={styles.page}>
        <Text style={styles.eyebrow}>Assumptions and disclaimers</Text>
        <Text style={styles.sectionTitle}>How to read this report</Text>
        <View style={styles.rule} />
        <Text style={styles.body}>
          Scores come from sixteen answers, each scored 0, 1 or 2, grouped into eight areas of
          four points. Bands are 0 to 10, 11 to 21 and 22 to 32.
        </Text>
        <Text style={[styles.body, { marginTop: 8 }]}>
          The simulation uses starting values that are not measured against real bookings. The
          same answers always produce the same 100 {profile.people}. Money figures are arithmetic
          from the figures you entered, in the currency you chose.
        </Text>
        <Text style={[styles.body, { marginTop: 8 }]}>
          {report.narrative_source === "ai"
            ? "The explanations were drafted with AI from your answers. The scores, counts and money figures were calculated by fixed rules."
            : "The explanations were drawn from a fixed template because the AI service was unavailable. The scores, counts and money figures were calculated by fixed rules."}
        </Text>
        <View style={{ marginTop: 18 }}>
          <Text style={styles.eyebrow}>Contact</Text>
          <Text style={styles.body}>{site.email}</Text>
          <Text style={styles.body}>{site.phoneAddis} · WhatsApp</Text>
          <Text style={styles.body}>{site.phoneLondon} · London</Text>
          <Text style={styles.body}>{site.deskHours}</Text>
        </View>
        <Text style={[styles.small, { marginTop: 18 }]}>
          This is a self-check and a model. It shows where to look. It does not confirm what is
          happening in your business. It is not a forecast of sales.
        </Text>
        <Footer page="5 / 5" />
      </Page>
    </Document>
  );
}
