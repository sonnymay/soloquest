import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { C } from './colors';

export type TabId = 'focus' | 'character' | 'history';

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: 'focus', label: 'Focus' },
  { id: 'character', label: 'Character' },
  { id: 'history', label: 'History' },
];

type Props = {
  active: TabId;
  onChange: (id: TabId) => void;
  disabled?: boolean;
};

export function Tabs({ active, onChange, disabled = false }: Props) {
  return (
    <View style={styles.row}>
      {TABS.map((t) => {
        const isActive = t.id === active;
        return (
          <Pressable
            key={t.id}
            disabled={disabled}
            onPress={() => onChange(t.id)}
            style={[styles.btn, isActive && styles.btnActive, disabled && styles.btnDisabled]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: C.border,
    backgroundColor: C.bg,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: C.bgSoft,
  },
  btnActive: { backgroundColor: C.card, borderWidth: 1, borderColor: C.accent },
  btnDisabled: { opacity: 0.35 },
  label: { color: C.textDim, fontSize: 13, fontWeight: '600', letterSpacing: 0.5 },
  labelActive: { color: C.text },
});
