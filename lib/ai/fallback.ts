import fallbackFile from "@/content/fallback.json";
import { pillarOrder, type PillarId } from "@/content/pillars";
import { pillarName, sectorProfile, type SectorProfile } from "@/content/sectors";
import type { BusinessType, GuestType, NarrativeOutput, ScoreResult } from "@/lib/types";
import { GUEST_TYPE_IDS } from "@/lib/ai/validate";

interface FallbackPillarSentence {
  low: string;
  mid: string;
  high: string;
}

interface FallbackIssue {
  what: string;
  why_guests_care: string;
  action_this_month: string;
}

const fallback = fallbackFile as {
  draft: boolean;
  pillar_sentences: Record<PillarId, FallbackPillarSentence>;
  guest_reasons: Record<GuestType, string>;
  burning_issues: Record<PillarId, FallbackIssue[]>;
  impact_summary: string;
  next_step_text: string;
};

function fill(text: string, profile: SectorProfile): string {
  return text
    .replaceAll("{people}", profile.people)
    .replaceAll("{person}", profile.person)
    .replaceAll("{outcome_never_heard}", profile.outcomes.never_heard.toLowerCase())
    .replaceAll("{outcome_heard_not_booked}", profile.outcomes.heard_not_booked.toLowerCase())
    .replaceAll("{outcome_booked_happy}", profile.outcomes.booked_happy.toLowerCase())
    .replaceAll("{outcome_booked_unhappy}", profile.outcomes.booked_unhappy.toLowerCase());
}

export function fallbackNarrative(
  score: ScoreResult,
  counts: { never_heard: number; heard_not_booked: number; booked_happy: number; booked_unhappy: number },
  sector: BusinessType | null,
): NarrativeOutput {
  const profile = sectorProfile(sector);

  const pillarSentences = {} as Record<PillarId, string>;
  for (const pillar of pillarOrder) {
    const value = score.pillars[pillar];
    const entry = fallback.pillar_sentences[pillar];
    pillarSentences[pillar] = fill(
      value <= 1 ? entry.low : value === 2 ? entry.mid : entry.high,
      profile,
    );
  }

  const guestReasons = {} as Record<GuestType, string>;
  for (const type of GUEST_TYPE_IDS) {
    guestReasons[type] = fill(fallback.guest_reasons[type], profile);
  }

  const burningIssues = score.weakest.map((pillar, index) => {
    const value = score.pillars[pillar];
    if (value >= 4) {
      return {
        pillar,
        what: fill(
          "This area scored full marks. The work now is to hold the standard as the business grows.",
          profile,
        ),
        why_guests_care: fill(
          "A {person} notices when a standard slips, so consistency is the thing worth protecting.",
          profile,
        ),
        action_this_month:
          "Name one person to review this area each month and record what changed.",
      };
    }
    const options = fallback.burning_issues[pillar];
    const template = options[index % options.length];
    return {
      pillar,
      what: fill(template.what, profile),
      why_guests_care: fill(template.why_guests_care, profile),
      action_this_month: fill(template.action_this_month, profile),
    };
  });

  const impactSummary = fill(
    fallback.impact_summary
      .replaceAll("{never_heard}", String(counts.never_heard))
      .replaceAll("{heard_not_booked}", String(counts.heard_not_booked))
      .replaceAll("{booked_happy}", String(counts.booked_happy))
      .replaceAll("{booked_unhappy}", String(counts.booked_unhappy)),
    profile,
  );

  const first = pillarName(score.weakest[0], sector);

  return {
    headline: `A score of ${score.total} out of 32: the first place to look is ${first.toLowerCase()}.`,
    guest_reasons: guestReasons,
    pillar_sentences: pillarSentences,
    burning_issues: burningIssues,
    impact_summary: impactSummary,
    next_step_text: fill(fallback.next_step_text, profile),
  };
}

export function fallbackIsDraft(): boolean {
  return fallback.draft === true;
}
