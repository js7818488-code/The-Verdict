"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useRef,
    useSyncExternalStore,
} from "react";
import {
    BehaviorSignals,
    CaseDecision,
    EvidenceCategory,
    PsychTraitKey,
} from "@/types/verdict";

interface VerdictState {
    decisions: CaseDecision[];
    signals: BehaviorSignals;
}

const INITIAL_SIGNALS: BehaviorSignals = {
    openedEvidenceIds: [],
    firstOpenedByCase: {},
    dwellMsByCategory: {
        appearance: 0,
        confidence: 0,
        logic: 0,
        intuition: 0,
    },
    caseTimeMs: {},
    };

    const INITIAL_STATE: VerdictState = {
        decisions: [],
        signals: INITIAL_SIGNALS,
    };

    const STORAGE_KEY = "the_verdict_notebook_v1";

    let memoryState: VerdictState | null = null;
    const listeners = new Set<() => void>();

    function readStore(): VerdictState {
        if (memoryState) return memoryState;
        if (typeof window === "undefined") return INITIAL_STATE;
        try {
            const saved =
            window.sessionStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved) as VerdictState;
                if (parsed && Array.isArray(parsed.decisions) && parsed.signals) {
                    memoryState = parsed;
                    return memoryState;
                }
            
           }
        
      } catch {
        // Ignore storage read errors
      }
      memoryState = INITIAL_STATE;
      return memoryState;
    }

    function writeStore(updater: (prev: VerdictState) => VerdictState) {
        const prev = readStore();
        const next = updater(prev);
        if (next === prev) return;
        memoryState = next;
        if (typeof window !== "undefined") {
            try {
                window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
                // Ignore storage write errors
            }
        }
        listeners.forEach((listener) => listener());
    }

    function subscribe(listener: () => void) {
        listeners.add(listener);
        return () => listeners.delete(listener);
    }

    const emptySubscribe = () => () => {};

    interface VerdictContextValue {
        decisions: CaseDecision[];
        signals: BehaviorSignals;
        hydrated: boolean;
        markCaseStarted: (caseId: string) => void;
        getCaseStartedAt: (caseId: string) => number | null;
        recordEvidenceOpened: (
            caseId: string,
            evidenceId: string,
           category: EvidenceCategory 
        )  => void;
        addDwellTime: (category: PsychTraitKey, ms: number) => void;
        recordDecision: (decision: CaseDecision) => void;
        resetNotebook: () => void; 
    }

    const VerdictContext = createContext<VerdictContextValue | null>(null);

    export function VerdictProvider({ children }: { children: React.ReactNode }) {
        const state = useSyncExternalStore(subscribe, readStore, () => INITIAL_STATE);
        const hydrated = useSyncExternalStore(
            emptySubscribe,
            () => true,
            () => false
        );
        const caseStartRef = useRef<Record<string, number>>({});

        const markCaseStarted = useCallback((caseId: string) =>
        {
            caseStartRef.current[caseId] = Date.now();
        }, []);
        const getCaseStartedAt = useCallback((caseId: string) => 
        {
            return caseStartRef.current[caseId] ?? null;
        }, []);
        
   const recordEvidenceOpened = useCallback(
    (caseId: string, evidenceId: string, category:
        EvidenceCategory) => {
            writeStore((prev) => {
                const alreadyOpened =
                prev.signals.openedEvidenceIds.includes(evidenceId);
                const hasFirstForCase =
                Boolean(prev.signals.firstOpenedByCase[caseId]);

                if (alreadyOpened && hasFirstForCase) return prev;

                return {
                    ...prev,
                    signals: {
                        ...prev.signals,
                        openedEvidenceIds: alreadyOpened
                        ? prev.signals.openedEvidenceIds
                        : [...prev.signals.openedEvidenceIds, evidenceId],  
                        firstOpenedByCase: hasFirstForCase
                        ? prev.signals.firstOpenedByCase
                        : {
                            
                            ...prev.signals.firstOpenedByCase,
                            [caseId]: category,
                        },
                    },
                };
            });
        },
        []
    );

    const addDwellTime = useCallback((category:
        PsychTraitKey, ms: number) => {
            if (ms <= 0) return;

            writeStore((prev) => ({
                ...prev,
                signals: {
                    ...prev.signals,
                    dwellMsByCategory: {
                        ...prev.signals.dwellMsByCategory,
                        [category]:
                        prev.signals.dwellMsByCategory[category] + Math.min(ms, 45000),
                    },
                },
            }));
        }, []);

        const recordDecision = useCallback((decision: CaseDecision) => {
            writeStore((prev) => {
                const filtered = prev.decisions.filter((d) =>
                    d.caseId !== decision.caseId);
                return {
                    ...prev,
                    decisions: [...filtered, decision],
                    signals: {
                        ...prev.signals,
                        caseTimeMs: {
                            ...prev.signals.caseTimeMs,
                            [decision.caseId]: decision.timeSpentMs,
                        },
                    },
                };
        });
            }, []);
        
        const resetNotebook = useCallback(() => {
            caseStartRef.current = {};
            memoryState = INITIAL_STATE;
            if (typeof window !== "undefined") {
                try {
                    window.sessionStorage.removeItem(STORAGE_KEY);
                } catch {
                    // Ignore
                }
            }
            listeners.forEach((listener) => listener());
            }, []);

            return (
                <VerdictContext.Provider
                  value={{
                    decisions: state.decisions,
                    signals: state.signals,
                    hydrated,
                    markCaseStarted,
                    getCaseStartedAt,
                    recordEvidenceOpened,
                    addDwellTime,
                    recordDecision,
                    resetNotebook,
                  }}
                >
                    {children}
                </VerdictContext.Provider>
            );
        }

        export function useVerdict() {
            const ctx = useContext(VerdictContext);
            if (!ctx) {
                throw new Error("useVerdict must be used within a VerdictProvider");
            }
            return ctx;
        }