import { CASES } from "@/data/cases";
import {
    BehaviorSignals,
    CaseDecision,
    PsychProfileResult,
    PsychScoreBreakdown,
    PsychTraitKey,
} from "@/types/verdict";

const TRAIT_META: Record<
PsychTraitKey,
{
    label: string;
    shortLabel: string;
    description: string;
    colorClass: string;
    barHex: string;
}
> = {
    appearance: {
        label: "Appearance & Surface Impressions",
        shortLabel: "Surface Reader",
        description:
        "You notice first impressions-wardrobe details, posture, tears, or composure-and let visual warmth or unease weigh in.",
        colorClass: "text-stamp-guilty",
        barHex: "#c9644a",
    },
    confidence: {
        label: "Demeanor & Poise Bias",
        shortLabel: "Poise Watcher",
        description:
        "You read how steady, rehearsed, or rattled a person sounds under pressure before trusting their story.",
        colorClass: "text-[#9c7316]",
        barHex: "#d6a43c",
    },
    logic: {

    label: "Physical & Timeline Logic",
    shortLabel: "Ledger Analyst",
    description: 
    "You gravitate toward receipts, timestamps, lock logs, and physical mismatches rather than how someone looks.",
    colorClass: "text-[#3d6d85]",
    barHex: "#558aa5"
},
intuition: {
    label: "Subtext & Margin Intuition",
    shortLabel: "Subtext Whisperer",
    description:
    "You tune into quiet motives, emotional undertones, and the small human details tucked between the lines.",
    colorClass: "text-stamp-innocent",
    barHex: "#537a5a"
},
};

const ARCHETYPE_BY_PAIR: Record<
PsychTraitKey,
{ title: string; headline: string; summary: string }
> = {
    appearance: {
        title: "The Velvet Lens",
        headline: "You read faces before alibis.",
        summary:
        "Your notebook habits show a strong sensitivity to presentation, warmth, and visible polish. Even when numbers compete for your attention, the Polaroid in front of you sets the emotional tone of the room.",
    },
    confidence: {
        title: "The Cadence Listener",
        headline: "You measure truth by steadiness.",
        summary:
        "You watch how people carry themselves when accused-spotting overly smooth answers or quiet sincerity faster than most. Composure carries real courtroom weight in your verdicts.",
    },
    logic: {
        title: "The Brass Ledger",
        headline: "Paper trails speak louder than charm.",
        summary:
        "You instinctively double-check locks, ink, weights, and clocks. While suspects try to win the room with charm or nerves, your pen quietly circles the contradictions on the desk.",
    },
    intuition: {
        title: "The Margin Reader",
    headline: "You trust the quiet motive underneath.",
    summary:
      "Rather than stopping at literal facts or polished smiles, you linger over handwritten notes, personal keepsakes, and unspoken history. You judge stories by why people hurt, hide, or protect.",
    },
};

export function analyzePsychology(
    decisions: CaseDecision[],
    signals: BehaviorSignals
): PsychProfileResult {
    const raw: Record<PsychTraitKey, number> = {
        appearance: 18,
        confidence: 18,
        logic: 18,
        intuition: 18,
    };

    for (const decision of decisions) {
        const c = CASES.find((item) => item.id === decision.caseId);
        if (!c) continue;

        const verdictBoost = c.verdictSignal[decision.verdict];
        (Object.keys(verdictBoost) as PsychTraitKey[]).forEach((trait) => {
            raw[trait] += verdictBoost[trait] ?? 0;
        });

        const reason = c.reasons.find((r) => r.id === decision.reasonId);
        if (reason) {
            (Object.keys(reason.traitBoost) as PsychTraitKey[]).forEach((trait) => {
                raw[trait] += reason.traitBoost[trait] ?? 0;
            });
        }

        const firstCat = signals.firstOpenedByCase[c.id];
        if (firstCat) {
            raw[firstCat] += 10;
        }
    }

    (Object.keys(signals.dwellMsByCategory) as PsychTraitKey[]).forEach(
        (trait) => {
            const seconds = signals.dwellMsByCategory[trait] / 1000;
            raw[trait] += Math.min(20, Math.round(seconds * 1.4));
        }
    );

    const totalInspected = decisions.reduce(
        (acc, d) => acc + d.inspectedCount,
        0
    );
    const totalEvidence = decisions.reduce(
        (acc, d) => acc + d.totalEvidenceCount,
        0
    );
    const avgTimeSec =
    decisions.length > 0
    ? decisions.reduce((acc, d) => acc + d.timeSpentMs, 0) /
    decisions.length /
    1000
    : 0;

    let deliberationStyle: PsychProfileResult["deliberationStyle"] = "Balanced Reader";
    const inspectRatio = totalEvidence > 0 ? totalInspected / totalEvidence : 0;

    if (inspectRatio < 0.55 || avgTimeSec < 18) {
        deliberationStyle = "Instinctive Stamper";
        raw.appearance += 6;
        raw.intuition += 4;
    } else if (inspectRatio >= 0.9 && avgTimeSec >= 30) {
        deliberationStyle = "Methodical Archivist";
        raw.logic += 8;
    }

    const maxRaw = Math.max(...Object.values(raw), 1);

    const scores: PsychScoreBreakdown[] = (
        Object.keys(raw) as PsychTraitKey[]
    )
    .map((key) => ({
        key,
        ...TRAIT_META[key],
        score: Math.min(98, Math.max(22, Math.round((raw[key] / maxRaw) * 92))),
    }))
    .sort((a, b) => b.score - a.score);

    const dominantTrait = scores[0]?.key ?? "intuition";
    const secondaryTrait = scores[1]?.key ?? "logic";
    const archetype = ARCHETYPE_BY_PAIR[dominantTrait];

    const firstCats = Object.values(signals.firstOpenedByCase).filter(Boolean);
    const topDwellTrait = (
        Object.keys(signals.dwellMsByCategory) as PsychTraitKey[] ).sort(
            (a, b) => signals.dwellMsByCategory[b] - signals.dwellMsByCategory[a] )[0];

            const guiltyCount = decisions.filter((d) => d.verdict === "guilty").length;

  const quietObservations: string[] = [
    `You opened ${totalInspected} of ${Math.max(
      totalEvidence,
      1
    )} evidence slips before stamping your final verdicts.`,
    `Your longest reading dwell time landed on ${TRAIT_META[topDwellTrait].shortLabel.toLowerCase()} clues (${Math.round(
      signals.dwellMsByCategory[topDwellTrait] / 1000
    )}s total).`,
    firstCats.length > 0
      ? `Across cases, your first instinct tended to open "${TRAIT_META[firstCats[0]!].shortLabel}" slips first.`
      : "You moved straight to the verdict desk without lingering on clue order.",
    guiltyCount === decisions.length && decisions.length > 0
      ? "You stamped Guilty on every suspect—holding a firm bar when stories felt incomplete."
      : guiltyCount === 0 && decisions.length > 0
        ? "You refused to stamp Guilty on anyone—giving the benefit of the doubt when proof stayed ambiguous."
        : `You split your desk ${guiltyCount} Guilty to ${
            decisions.length - guiltyCount
          } Not Guilty, judging each notebook separately.`,
  ];

  const caseReflections = decisions
    .map((d) => {
      const c = CASES.find((item) => item.id === d.caseId);
      if (!c) return null;
      return {
        caseId: c.id,
        caseTitle: `${c.numberLabel} · ${c.title}`,
        suspectName: c.suspect.name,
        verdict: d.verdict,
        reflection: c.caseReflection[d.verdict],
        reasonLabel: d.reasonLabel,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return {
    archetypeTitle: archetype.title,
    headlineInsight: archetype.headline,
    summaryParagraph: archetype.summary,
    dominantTrait,
    secondaryTrait,
    deliberationStyle,
    scores,
    quietObservations,
    caseReflections,
  };
}