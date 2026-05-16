import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { HeroSprite } from './Sprite';
import { C } from './colors';
import { CLASSES, classDisplayName, needsClassChoice, type ClassId } from '@/game/classes';
import { xpThreshold } from '@/game/xp';
import type { Player } from '@/game/player';

type Props = {
  player: Player;
  onPickClass: () => void;
};

export function CharacterScreen({ player, onPickClass }: Props) {
  const className = classDisplayName(player.chosenClass, player.level);
  const xpNeeded = xpThreshold(player.level);
  const ratio = Math.min(1, player.currentLevelXP / xpNeeded);
  const showClassCTA = needsClassChoice(player.level, player.chosenClass);
  const streakHot = player.streak.currentStreakDays >= 7;
  const accent = player.chosenClass ? CLASSES[player.chosenClass].accent : C.accent;

  return (
    <View style={styles.root}>
      <View style={styles.heroWrap}>
        <HeroSprite classId={player.chosenClass} level={player.level} size={170} animated />
      </View>

      <Text style={styles.classLabel}>{className}</Text>
      <Text style={styles.levelLabel}>Lv {player.level}</Text>

      <View style={styles.barOuter}>
        <View style={[styles.barInner, { width: `${ratio * 100}%`, backgroundColor: accent }]} />
      </View>
      <Text style={styles.xpText}>
        {player.currentLevelXP} / {xpNeeded} XP
      </Text>

      <View style={styles.row}>
        <Stat label="Sessions" value={player.totalSessionsCompleted.toString()} />
        <Stat label="Streak" value={`${player.streak.currentStreakDays}d`} accent={streakHot ? C.gold : undefined} />
        <Stat label="Best" value={`${player.streak.longestStreak}d`} />
      </View>

      {showClassCTA && (
        <Pressable onPress={onPickClass} style={styles.cta}>
          <Text style={styles.ctaText}>Choose your class →</Text>
        </Pressable>
      )}
    </View>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={[styles.statValue, accent ? { color: accent } : null]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 12 },
  heroWrap: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: C.bgSoft,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  classLabel: { color: C.text, fontSize: 24, fontWeight: '700', marginTop: 16 },
  levelLabel: { color: C.textDim, fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', marginTop: 2 },
  barOuter: {
    marginTop: 18,
    width: '100%',
    height: 10,
    borderRadius: 5,
    backgroundColor: C.bgSoft,
    overflow: 'hidden',
  },
  barInner: { height: '100%', borderRadius: 5 },
  xpText: { color: C.textDim, fontSize: 12, marginTop: 6 },
  row: { flexDirection: 'row', gap: 14, marginTop: 22 },
  statBox: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: C.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
  },
  statValue: { color: C.text, fontSize: 20, fontWeight: '700' },
  statLabel: { color: C.textDim, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 },
  cta: {
    marginTop: 26,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: C.gold,
  },
  ctaText: { color: '#3A2A0A', fontWeight: '700', fontSize: 15, letterSpacing: 0.5 },
});
