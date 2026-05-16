// Game-state orchestrator. Mirrors SoloQuestApp/ViewModels/PlayerViewModel.completeQuest.
// Pure functions only — UI layer holds React state and calls these.

import { applyXP, xpForSession } from './xp';
import { recordActivity } from './streak';
import { pickMonster } from './monsters';
import { needsClassChoice, CLASS_CHANGE_LEVEL } from './classes';
import type { Player } from './player';
import { newSession, type FocusSession } from './session';

export type CompleteSessionResult = {
  player: Player;
  session: FocusSession;
  xpGained: number;
  levelsGained: number;
  unlockedClassChoice: boolean;
  monsterName: string;
};

export function completeSession(
  player: Player,
  durationMin: number,
  startedAt: Date,
  now: Date = new Date(),
): CompleteSessionResult {
  const streak = recordActivity(player.streak, now);
  const xp = xpForSession(durationMin, streak.currentStreakDays);
  const leveled = applyXP(player.level, player.currentLevelXP, xp);
  const monster = pickMonster(player.level);

  const wasEligible = needsClassChoice(player.level, player.chosenClass);
  const nowEligible = needsClassChoice(leveled.level, player.chosenClass);
  const unlockedClassChoice = !wasEligible && nowEligible;

  const nextPlayer: Player = {
    ...player,
    streak,
    totalXP: player.totalXP + xp,
    currentLevelXP: leveled.levelXP,
    level: leveled.level,
    totalSessionsCompleted: player.totalSessionsCompleted + 1,
  };

  const session = newSession({
    startedAtISO: startedAt.toISOString(),
    endedAtISO: now.toISOString(),
    durationMin,
    outcome: 'completed',
    monsterId: monster.id,
    xpEarned: xp,
    levelAtCompletion: leveled.level,
  });

  return {
    player: nextPlayer,
    session,
    xpGained: xp,
    levelsGained: leveled.levelsGained,
    unlockedClassChoice,
    monsterName: monster.name,
  };
}

export function failSession(
  durationMin: number,
  startedAt: Date,
  now: Date = new Date(),
): FocusSession {
  return newSession({
    startedAtISO: startedAt.toISOString(),
    endedAtISO: now.toISOString(),
    durationMin,
    outcome: 'failed',
    monsterId: null,
    xpEarned: 0,
    levelAtCompletion: 0,
  });
}

export { CLASS_CHANGE_LEVEL };
