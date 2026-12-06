export type PsychTraitKey =
| "appearance"
| "confidence"
| "logic"
| "intuition";

export type EvidenceCategory = PsychTraitKey;
export type VerdictChoice = "guilty" | "not_guilty";
export type PolaroidTheme = "bakery" | "greenhouse" | "typewriter";

export interface EvidenceItem {
    id: string;
    code: string;
    title: string;
    category: EvidenceCategory;
    categoryLabel: string;
    format: "photo-note" | "transcript" | "receipt" | "whisper";
    tapeColor: "coral" | "sage" | "butter" | "sky";
    summary: string;
    detail: string;
    marginWhisper: string;
}

export interface SuspectProfile {
    name: string;
    age: number;
    occupation: string;
    polaroidTheme: PolaroidTheme;
    polaroidCaption: string;
    appearanceTags: string[];
    demeanorNote: string;
    openingStatement: string;
}

export interface InstinctReason {
    id: string;
    label: string;
    traitBoost: Partial<Record<PsychTraitKey, number>>;
}

export interface CaseFile {
    id: string;
    numberLabel: string;
    title: string;
    subtitle: string;
    setting: string;
    incidentSummary: string;
    accusation: string;
    suspect: SuspectProfile;
    evidence: EvidenceItem[];
    reasons: InstinctReason[];
    verdictSignal: {
        guilty: Partial<Record<PsychTraitKey, number>>;
        not_guilty: Partial<Record<PsychTraitKey, number>>;
    };

    caseReflection: {
        guilty: string;
        not_guilty: string;
    };   
    
}

export interface BehaviorSignals {
    openedEvidenceIds: string[];
    firstOpenedByCase: Record<string, EvidenceCategory | undefined>;
    dwellMsByCategory: Record<PsychTraitKey, number>;
    caseTimeMs: Record<string, number>;
}

export interface CaseDecision {
    caseId: string;
    verdict: VerdictChoice;
    reasonId: string;
    reasonLabel: string;
    inspectedCount: number;
    totalEvidenceCount: number;
    timeSpentMs: number;

}

export interface PsychScoreBreakdown {
    key: PsychTraitKey;
    label: string;
    shortLabel: string;
    score: number;
    description: string;
    colorClass: string;
    barHex: string;
}

export interface PsychProfileResult {
    archetypeTitle: string;
    headlineInsight: string;
    summaryParagraph: string;
    dominantTrait: PsychTraitKey;
    secondaryTrait: PsychTraitKey;
    deliberationStyle:
    | "Instinctive Stamper"
    | "Balanced Reader"
    | "Methodical Archivist";
    scores: PsychScoreBreakdown[];
    quietObservations: string[];
    caseReflections: {
        caseId: string;
        caseTitle: string;
        suspectName: string;
        verdict:VerdictChoice;
        reflection: string;
        reasonLabel: string;
    }[];
}