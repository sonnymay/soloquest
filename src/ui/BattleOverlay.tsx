import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Modal, StyleSheet, Text, View } from 'react-native';
import { MonsterSprite } from './Sprite';
import type { MonsterId } from '@/game/monsters';
import { C } from './colors';

type Props = {
  visible: boolean;
  monsterId: MonsterId | null;
  monsterName: string;
  xpGained: number;
  onDone: () => void;
};

const HOLD_MS = 1900;

export function BattleOverlay({ visible, monsterId, monsterName, xpGained, onDone }: Props) {
  const shake = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible || !monsterId) return;
    shake.setValue(0);
    fade.setValue(0);

    Animated.sequence([
      Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(shake, { toValue: -8, duration: 70, useNativeDriver: true, easing: Easing.linear }),
          Animated.timing(shake, { toValue: 8, duration: 70, useNativeDriver: true, easing: Easing.linear }),
          Animated.timing(shake, { toValue: 0, duration: 70, useNativeDriver: true, easing: Easing.linear }),
        ]),
        { iterations: 4 },
      ),
      Animated.timing(fade, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => onDone());

    const fallback = setTimeout(onDone, HOLD_MS + 800);
    return () => clearTimeout(fallback);
  }, [visible, monsterId, shake, fade, onDone]);

  if (!visible || !monsterId) return null;

  return (
    <Modal transparent animationType="none" visible={visible} statusBarTranslucent>
      <Animated.View style={[styles.backdrop, { opacity: fade }]}>
        <View style={styles.panel}>
          <Text style={styles.label}>A wild {monsterName} appeared</Text>
          <Animated.View style={{ transform: [{ translateX: shake }] }}>
            <MonsterSprite id={monsterId} size={140} />
          </Animated.View>
          <Text style={styles.reward}>+{xpGained} XP</Text>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    backgroundColor: C.card,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
  },
  label: { color: C.textDim, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 },
  reward: { color: C.gold, fontSize: 26, fontWeight: '700', marginTop: 16, letterSpacing: 1 },
});
