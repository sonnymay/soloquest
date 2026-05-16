import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';

import { CharacterScreen } from '@/ui/CharacterScreen';
import { HistoryScreen } from '@/ui/HistoryScreen';
import { TimerScreen } from '@/ui/TimerScreen';
import { Tabs, type TabId } from '@/ui/Tabs';
import { BattleOverlay } from '@/ui/BattleOverlay';
import { ClassChoiceModal } from '@/ui/ClassChoiceModal';
import { C } from '@/ui/colors';

import { newPlayer, type Player } from '@/game/player';
import { checkAndResetIfMissed } from '@/game/streak';
import { completeSession, failSession } from '@/game/engine';
import { needsClassChoice, type ClassId } from '@/game/classes';
import { newSession, type FocusSession } from '@/game/session';
import { appendSession, loadPlayer, loadSessions, savePlayer } from '@/store/save';

const DURATIONS = [15, 25, 45] as const;

type BattleState = {
  visible: boolean;
  monsterId: FocusSession['monsterId'];
  monsterName: string;
  xpGained: number;
};

const HIDDEN_BATTLE: BattleState = { visible: false, monsterId: null, monsterName: '', xpGained: 0 };

export default function App() {
  const [ready, setReady] = useState(false);
  const [player, setPlayer] = useState<Player>(() => newPlayer());
  const [sessions, setSessions] = useState<FocusSession[]>([]);
  const [tab, setTab] = useState<TabId>('focus');
  const [battle, setBattle] = useState<BattleState>(HIDDEN_BATTLE);
  const [showClassPicker, setShowClassPicker] = useState(false);
  const [saving, setSaving] = useState(false);

  // Hydrate from disk.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [p, hist] = await Promise.all([loadPlayer(), loadSessions()]);
      if (cancelled) return;
      const next: Player = { ...p, streak: checkAndResetIfMissed(p.streak) };
      setPlayer(next);
      setSessions(hist);
      setReady(true);
      // Auto-open class picker if user already qualifies and never picked.
      if (needsClassChoice(next.level, next.chosenClass)) {
        setShowClassPicker(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSessionComplete = useCallback(
    async (durationMin: number, startedAt: Date) => {
      setSaving(true);
      const result = completeSession(player, durationMin, startedAt);
      setPlayer(result.player);
      setSessions((prev) => [result.session, ...prev].slice(0, 500));
      setBattle({
        visible: true,
        monsterId: result.session.monsterId,
        monsterName: result.monsterName,
        xpGained: result.xpGained,
      });
      try {
        await Promise.all([savePlayer(result.player), appendSession(result.session)]);
      } finally {
        setSaving(false);
      }
      if (result.unlockedClassChoice) {
        setTimeout(() => setShowClassPicker(true), 2400);
      }
    },
    [player],
  );

  const handleSessionFail = useCallback(
    async (durationMin: number, startedAt: Date) => {
      setSaving(true);
      const failed = failSession(durationMin, startedAt);
      // Carry levelAtCompletion = current player level for context.
      const withCtx: FocusSession = { ...failed, levelAtCompletion: player.level };
      setSessions((prev) => [withCtx, ...prev].slice(0, 500));
      try {
        await appendSession(withCtx);
      } finally {
        setSaving(false);
      }
    },
    [player.level],
  );

  const pickClass = useCallback(
    async (id: ClassId) => {
      const next: Player = { ...player, chosenClass: id };
      setPlayer(next);
      setShowClassPicker(false);
      await savePlayer(next);
    },
    [player],
  );

  if (!ready) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={C.accent} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" />
      <View style={styles.body}>
        {tab === 'focus' && (
          <TimerScreen
            busy={saving}
            durations={DURATIONS}
            defaultDuration={25}
            onSessionComplete={handleSessionComplete}
            onSessionFail={handleSessionFail}
          />
        )}
        {tab === 'character' && (
          <CharacterScreen player={player} onPickClass={() => setShowClassPicker(true)} />
        )}
        {tab === 'history' && <HistoryScreen sessions={sessions} />}
      </View>
      <Tabs active={tab} onChange={setTab} />
      <BattleOverlay
        visible={battle.visible}
        monsterId={battle.monsterId}
        monsterName={battle.monsterName}
        xpGained={battle.xpGained}
        onDone={() => setBattle(HIDDEN_BATTLE)}
      />
      <ClassChoiceModal visible={showClassPicker} onPick={pickClass} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  center: { alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
});
