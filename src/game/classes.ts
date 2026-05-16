// Class paths. Rethemed from Solo Leveling (Shadow Hunter / Mage / Ranger) to Ragnarok Online.
// v1: only 1st job change unlocked at Lv 10. 2nd job is v2.

export const CLASS_CHANGE_LEVEL = 10;

export type ClassId = 'swordsman' | 'mage' | 'archer';

export type ClassInfo = {
  id: ClassId;
  name: string;
  icon: string;
  description: string;
  accent: string; // hex color
};

export const CLASSES: Record<ClassId, ClassInfo> = {
  swordsman: {
    id: 'swordsman',
    name: 'Swordsman',
    icon: 'sword',
    description: 'Stand your ground. Strength grows from steady focus, hour by hour.',
    accent: '#D14F4F',
  },
  mage: {
    id: 'mage',
    name: 'Mage',
    icon: 'staff',
    description: 'Master the arcane. Wisdom compounds when the mind stays unbroken.',
    accent: '#5470E0',
  },
  archer: {
    id: 'archer',
    name: 'Archer',
    icon: 'bow',
    description: 'Patient and precise. Every deep session sharpens your aim.',
    accent: '#3FAF6A',
  },
};

export function classDisplayName(classId: ClassId | null, level: number): string {
  if (level < CLASS_CHANGE_LEVEL || !classId) return 'Novice';
  return CLASSES[classId].name;
}

export function needsClassChoice(level: number, classId: ClassId | null): boolean {
  return level >= CLASS_CHANGE_LEVEL && classId === null;
}
