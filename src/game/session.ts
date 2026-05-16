// Focus session record. Replaces SoloQuestApp/Models/Quest.swift for the timer-driven loop.

import type { MonsterId } from './monsters';

export type SessionOutcome = 'completed' | 'failed';

export type FocusSession = {
  id: string;
  startedAtISO: string;
  endedAtISO: string;
  durationMin: number;       // requested duration, not actual
  outcome: SessionOutcome;
  monsterId: MonsterId | null;
  xpEarned: number;          // 0 if failed
  levelAtCompletion: number;
};

export function newSession(input: Omit<FocusSession, 'id'>): FocusSession {
  return {
    id: `${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
    ...input,
  };
}
