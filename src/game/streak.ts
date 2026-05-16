// Streak tracking. Ported from SoloQuestApp/Utilities/StreakManager.swift.

export type StreakState = {
  currentStreakDays: number;
  longestStreak: number;
  lastActivityISO: string | null;
};

function daysBetween(a: Date, b: Date): number {
  const ms = b.setHours(0, 0, 0, 0) - new Date(a).setHours(0, 0, 0, 0);
  return Math.round(ms / 86_400_000);
}

export function recordActivity(state: StreakState, now: Date = new Date()): StreakState {
  if (!state.lastActivityISO) {
    return {
      currentStreakDays: 1,
      longestStreak: Math.max(state.longestStreak, 1),
      lastActivityISO: now.toISOString(),
    };
  }
  const last = new Date(state.lastActivityISO);
  const gap = daysBetween(last, new Date(now));
  if (gap === 0) return state;
  if (gap === 1) {
    const next = state.currentStreakDays + 1;
    return {
      currentStreakDays: next,
      longestStreak: Math.max(state.longestStreak, next),
      lastActivityISO: now.toISOString(),
    };
  }
  return {
    currentStreakDays: 1,
    longestStreak: state.longestStreak,
    lastActivityISO: now.toISOString(),
  };
}

export function checkAndResetIfMissed(state: StreakState, now: Date = new Date()): StreakState {
  if (!state.lastActivityISO) return state;
  const gap = daysBetween(new Date(state.lastActivityISO), new Date(now));
  if (gap >= 2) return { ...state, currentStreakDays: 0 };
  return state;
}
