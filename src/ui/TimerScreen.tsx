import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, StyleSheet, Text, View } from 'react-native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import { C } from './colors';

type Phase = 'idle' | 'running' | 'completed' | 'failed';

type Props = {
  busy: boolean;
  durations: ReadonlyArray<number>; // minutes
  defaultDuration: number;
  onSessionComplete: (durationMin: number, startedAt: Date) => void;
  onSessionFail: (durationMin: number, startedAt: Date) => void;
};

const TICK_MS = 250;

export function TimerScreen({ busy, durations, defaultDuration, onSessionComplete, onSessionFail }: Props) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [duration, setDuration] = useState(defaultDuration);
  const [now, setNow] = useState(() => Date.now());
  const startRef = useRef<number | null>(null);
  const endRef = useRef<number | null>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const finishedRef = useRef(false);

  const stopTick = useCallback(() => {
    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
  }, []);

  const begin = useCallback(async () => {
    if (phase === 'running' || busy) return;
    const start = Date.now();
    const end = start + duration * 60_000;
    startRef.current = start;
    endRef.current = end;
    finishedRef.current = false;
    setPhase('running');
    setNow(start);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    activateKeepAwakeAsync('soloquest-timer').catch(() => undefined);
    stopTick();
    tickRef.current = setInterval(() => setNow(Date.now()), TICK_MS);
  }, [phase, busy, duration, stopTick]);

  const handleComplete = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopTick();
    deactivateKeepAwake('soloquest-timer');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    const startedAt = new Date(startRef.current ?? Date.now());
    setPhase('completed');
    onSessionComplete(duration, startedAt);
  }, [duration, stopTick, onSessionComplete]);

  const handleFail = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopTick();
    deactivateKeepAwake('soloquest-timer');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => undefined);
    const startedAt = new Date(startRef.current ?? Date.now());
    setPhase('failed');
    onSessionFail(duration, startedAt);
  }, [duration, stopTick, onSessionFail]);

  // Auto-finish when wall clock crosses end.
  useEffect(() => {
    if (phase !== 'running' || !endRef.current) return;
    if (now >= endRef.current) handleComplete();
  }, [now, phase, handleComplete]);

  // AppState background = session fails (Forest mechanic).
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (phase !== 'running') return;
      if (state === 'background' || state === 'inactive') handleFail();
    });
    return () => sub.remove();
  }, [phase, handleFail]);

  useEffect(() => () => stopTick(), [stopTick]);

  // Snap back to idle a moment after completion/failure so user can start again.
  useEffect(() => {
    if (phase !== 'completed' && phase !== 'failed') return;
    const t = setTimeout(() => setPhase('idle'), phase === 'completed' ? 1200 : 2200);
    return () => clearTimeout(t);
  }, [phase]);

  const remainingMs = useMemo(() => {
    if (phase !== 'running' || !endRef.current) return duration * 60_000;
    return Math.max(0, endRef.current - now);
  }, [phase, duration, now]);

  const progress = useMemo(() => {
    if (phase !== 'running' || !startRef.current || !endRef.current) return 0;
    const total = endRef.current - startRef.current;
    return Math.min(1, Math.max(0, 1 - remainingMs / total));
  }, [phase, remainingMs]);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Focus to Level Up</Text>
      <Text style={styles.subtitle}>
        {phase === 'idle' && 'Lock in. Leave the phone alone. Earn XP and slay a monster.'}
        {phase === 'running' && 'Stay on this screen. Backgrounding the app fails the session.'}
        {phase === 'completed' && 'Victory.'}
        {phase === 'failed' && 'You broke focus. The monster fled.'}
      </Text>

      <View style={styles.ringWrap}>
        <Ring progress={progress} />
        <View style={styles.ringInner} pointerEvents="none">
          <Text style={styles.time}>{formatTime(remainingMs)}</Text>
          <Text style={styles.timeLabel}>{labelFor(phase)}</Text>
        </View>
      </View>

      <View style={styles.durationsRow}>
        {durations.map((d) => {
          const active = d === duration;
          return (
            <Pressable
              key={d}
              disabled={phase === 'running'}
              onPress={() => setDuration(d)}
              style={[
                styles.durationChip,
                active && styles.durationChipActive,
                phase === 'running' && styles.durationChipLocked,
              ]}
            >
              <Text style={[styles.durationChipText, active && styles.durationChipTextActive]}>{d}m</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        disabled={phase === 'running' || busy}
        onPress={begin}
        style={[styles.startBtn, (phase === 'running' || busy) && styles.startBtnDisabled]}
      >
        {busy ? (
          <ActivityIndicator color={C.text} />
        ) : (
          <Text style={styles.startBtnText}>{phase === 'running' ? 'Focus active' : 'Start session'}</Text>
        )}
      </Pressable>
    </View>
  );
}

function labelFor(phase: Phase): string {
  switch (phase) {
    case 'idle': return 'ready';
    case 'running': return 'focusing';
    case 'completed': return 'cleared';
    case 'failed': return 'broken';
  }
}

function formatTime(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function Ring({ progress }: { progress: number }) {
  const r = 110;
  const stroke = 14;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - progress);
  return (
    <Svg width={r * 2 + stroke * 2} height={r * 2 + stroke * 2}>
      <Circle
        cx={r + stroke}
        cy={r + stroke}
        r={r}
        stroke={C.bgSoft}
        strokeWidth={stroke}
        fill="none"
      />
      <Circle
        cx={r + stroke}
        cy={r + stroke}
        r={r}
        stroke={C.accent}
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${r + stroke} ${r + stroke})`}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 24, paddingTop: 8, alignItems: 'center' },
  title: { color: C.text, fontSize: 22, fontWeight: '700', marginTop: 8 },
  subtitle: { color: C.textDim, fontSize: 13, marginTop: 6, textAlign: 'center', maxWidth: 320 },
  ringWrap: { marginTop: 18, alignItems: 'center', justifyContent: 'center' },
  ringInner: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  time: { color: C.text, fontSize: 56, fontWeight: '300', letterSpacing: 2 },
  timeLabel: { color: C.textDim, fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', marginTop: 2 },
  durationsRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  durationChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  durationChipActive: { borderColor: C.accent, backgroundColor: '#2C2F5C' },
  durationChipLocked: { opacity: 0.35 },
  durationChipText: { color: C.textDim, fontSize: 14, fontWeight: '600' },
  durationChipTextActive: { color: C.text },
  startBtn: {
    marginTop: 24,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: C.accent,
  },
  startBtnDisabled: { backgroundColor: '#3F3E68' },
  startBtnText: { color: C.text, fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
});
