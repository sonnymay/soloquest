import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { MONSTERS, type Monster } from '@/game/monsters';
import { MonsterSprite } from './Sprite';
import type { FocusSession } from '@/game/session';
import { C } from './colors';

const MONSTER_BY_ID = Object.fromEntries(MONSTERS.map((m) => [m.id, m])) as Record<string, Monster>;

type Props = { sessions: FocusSession[] };

export function HistoryScreen({ sessions }: Props) {
  const data = useMemo(() => sessions.slice(0, 60), [sessions]);

  if (data.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No sessions yet</Text>
        <Text style={styles.emptyBody}>Start your first focus session. Each one logs a battle here.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(s) => s.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <Row session={item} />}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
    />
  );
}

function Row({ session }: { session: FocusSession }) {
  const monster = session.monsterId ? MONSTER_BY_ID[session.monsterId] : null;
  const failed = session.outcome === 'failed';
  const date = new Date(session.endedAtISO);
  const dateLabel = date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  return (
    <View style={styles.row}>
      <View style={styles.spriteBox}>
        {monster ? <MonsterSprite id={monster.id} size={48} /> : <Text style={styles.brokenIcon}>×</Text>}
      </View>
      <View style={styles.middle}>
        <Text style={styles.rowTitle}>
          {failed ? 'Focus broken' : monster ? `Defeated ${monster.name}` : 'Session'}
        </Text>
        <Text style={styles.rowMeta}>
          {dateLabel} · {session.durationMin}m
        </Text>
      </View>
      <Text style={[styles.xp, failed && styles.xpFailed]}>
        {failed ? '—' : `+${session.xpEarned}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 40 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
  },
  sep: { height: 10 },
  spriteBox: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: C.bgSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brokenIcon: { color: C.danger, fontSize: 30, fontWeight: '300' },
  middle: { flex: 1, marginLeft: 14 },
  rowTitle: { color: C.text, fontWeight: '600', fontSize: 15 },
  rowMeta: { color: C.textDim, fontSize: 12, marginTop: 2 },
  xp: { color: C.gold, fontWeight: '700', fontSize: 16, marginLeft: 12 },
  xpFailed: { color: C.danger },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyTitle: { color: C.text, fontSize: 18, fontWeight: '700' },
  emptyBody: { color: C.textDim, fontSize: 13, marginTop: 8, textAlign: 'center', lineHeight: 19 },
});
