import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CLASSES, type ClassId } from '@/game/classes';
import { HeroSprite } from './Sprite';
import { C } from './colors';

type Props = {
  visible: boolean;
  onPick: (id: ClassId) => void;
};

const ORDER: ClassId[] = ['swordsman', 'mage', 'archer'];

export function ClassChoiceModal({ visible, onPick }: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.panel}>
          <Text style={styles.kicker}>Lv 10 reached</Text>
          <Text style={styles.title}>Choose your path</Text>
          <Text style={styles.subtitle}>One choice. Permanent.</Text>
          <View style={styles.row}>
            {ORDER.map((id) => {
              const c = CLASSES[id];
              return (
                <Pressable key={id} onPress={() => onPick(id)} style={[styles.card, { borderColor: c.accent }]}>
                  <HeroSprite classId={id} level={10} size={92} />
                  <Text style={styles.cardName}>{c.name}</Text>
                  <Text style={styles.cardDesc}>{c.description}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  panel: {
    width: '100%',
    backgroundColor: C.bg,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: C.border,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  kicker: { color: C.gold, fontSize: 12, letterSpacing: 3, textTransform: 'uppercase' },
  title: { color: C.text, fontSize: 26, fontWeight: '800', marginTop: 4 },
  subtitle: { color: C.textDim, fontSize: 13, marginTop: 4, marginBottom: 18 },
  row: { flexDirection: 'row', gap: 10, width: '100%' },
  card: {
    flex: 1,
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  cardName: { color: C.text, fontWeight: '700', fontSize: 14, marginTop: 6 },
  cardDesc: { color: C.textDim, fontSize: 11, lineHeight: 15, marginTop: 6, textAlign: 'center' },
});
