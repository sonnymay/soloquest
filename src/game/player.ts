// Player state shape. Ported from SoloQuestApp/Models/Player.swift.
// SwiftData @Model → plain TS object, persisted via AsyncStorage (see store/save.ts).

import type { ClassId } from './classes';
import type { StreakState } from './streak';

export type Player = {
  name: string;
  totalXP: number;          // lifetime, never resets
  currentLevelXP: number;   // resets at each level-up
  level: number;
  chosenClass: ClassId | null;
  streak: StreakState;
  totalSessionsCompleted: number;
  createdAtISO: string;
};

export function newPlayer(name: string = 'Adventurer'): Player {
  return {
    name,
    totalXP: 0,
    currentLevelXP: 0,
    level: 1,
    chosenClass: null,
    streak: { currentStreakDays: 0, longestStreak: 0, lastActivityISO: null },
    totalSessionsCompleted: 0,
    createdAtISO: new Date().toISOString(),
  };
}
