// XP curve + streak multipliers. Ported from SoloQuestApp/Utilities/XPCalculator.swift.
// Adapted: input is focus-session minutes, not "quest completion."

export const XP_PER_MINUTE = 1.4;

export function streakMultiplier(streakDays: number): number {
  if (streakDays >= 30) return 1.5;
  if (streakDays >= 14) return 1.25;
  if (streakDays >= 7) return 1.1;
  return 1.0;
}

export function xpForSession(minutes: number, streakDays: number): number {
  const base = minutes * XP_PER_MINUTE;
  return Math.round(base * streakMultiplier(streakDays));
}

// XP needed to go from level N to N+1.
export function xpThreshold(level: number): number {
  return level * 100;
}

// Total cumulative XP needed to reach a given level from Lv 1.
export function totalXPForLevel(level: number): number {
  let sum = 0;
  for (let n = 1; n < level; n++) sum += xpThreshold(n);
  return sum;
}

// Apply XP gain. Returns new level state.
export function applyXP(
  currentLevel: number,
  currentLevelXP: number,
  gained: number,
): { level: number; levelXP: number; levelsGained: number } {
  let level = currentLevel;
  let levelXP = currentLevelXP + gained;
  let levelsGained = 0;
  while (levelXP >= xpThreshold(level)) {
    levelXP -= xpThreshold(level);
    level += 1;
    levelsGained += 1;
  }
  return { level, levelXP, levelsGained };
}
