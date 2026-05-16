import React from 'react';
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from 'react-native-svg';
import { CLASSES, type ClassId } from '@/game/classes';
import type { MonsterId } from '@/game/monsters';

type MonsterProps = { id: MonsterId; size?: number };

export function MonsterSprite({ id, size = 96 }: MonsterProps) {
  const s = size;
  switch (id) {
    case 'poring':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Ellipse cx="50" cy="58" rx="34" ry="30" fill="#F8B7C9" stroke="#B86A82" strokeWidth="2.5" />
          <Ellipse cx="50" cy="50" rx="10" ry="6" fill="#FFFFFF" opacity={0.55} />
          <Circle cx="40" cy="56" r="3.5" fill="#3A1F26" />
          <Circle cx="60" cy="56" r="3.5" fill="#3A1F26" />
          <Path d="M42 68 Q50 74 58 68" stroke="#3A1F26" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </Svg>
      );
    case 'lunatic':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Circle cx="50" cy="58" r="30" fill="#E8D6A7" stroke="#8C6F3D" strokeWidth="2.5" />
          <Polygon points="30,38 38,18 46,38" fill="#E8D6A7" stroke="#8C6F3D" strokeWidth="2" />
          <Polygon points="54,38 62,18 70,38" fill="#E8D6A7" stroke="#8C6F3D" strokeWidth="2" />
          <Circle cx="42" cy="58" r="3" fill="#3C2A1F" />
          <Circle cx="58" cy="58" r="3" fill="#3C2A1F" />
          <Ellipse cx="50" cy="70" rx="3.5" ry="2" fill="#D14F4F" />
        </Svg>
      );
    case 'fabre':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Ellipse cx="50" cy="62" rx="36" ry="22" fill="#7FB856" stroke="#3F6B2C" strokeWidth="2.5" />
          <Circle cx="22" cy="58" r="9" fill="#7FB856" stroke="#3F6B2C" strokeWidth="2" />
          <Circle cx="18" cy="55" r="2" fill="#3F6B2C" />
          <Path d="M30 62 L46 62" stroke="#3F6B2C" strokeWidth="2" />
          <Path d="M50 62 L66 62" stroke="#3F6B2C" strokeWidth="2" />
          <Path d="M70 62 L80 62" stroke="#3F6B2C" strokeWidth="2" />
        </Svg>
      );
    case 'pupa':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Ellipse cx="50" cy="60" rx="28" ry="34" fill="#B6E37C" stroke="#3D5D2A" strokeWidth="2.5" />
          <Path d="M28 50 Q50 42 72 50" stroke="#3D5D2A" strokeWidth="2.5" fill="none" />
          <Path d="M28 64 Q50 56 72 64" stroke="#3D5D2A" strokeWidth="2.5" fill="none" />
          <Path d="M28 78 Q50 70 72 78" stroke="#3D5D2A" strokeWidth="2.5" fill="none" />
          <Circle cx="44" cy="50" r="2.5" fill="#1F2D14" />
          <Circle cx="56" cy="50" r="2.5" fill="#1F2D14" />
        </Svg>
      );
    case 'drops':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Path d="M50 18 C28 40 28 70 50 86 C72 70 72 40 50 18 Z" fill="#F2B65C" stroke="#A87325" strokeWidth="2.5" />
          <Ellipse cx="44" cy="40" rx="6" ry="4" fill="#FFFFFF" opacity={0.6} />
          <Circle cx="42" cy="60" r="3" fill="#3A1F0E" />
          <Circle cx="58" cy="60" r="3" fill="#3A1F0E" />
          <Path d="M44 72 Q50 78 56 72" stroke="#3A1F0E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </Svg>
      );
    case 'picky':
      return (
        <Svg width={s} height={s} viewBox="0 0 100 100">
          <Ellipse cx="50" cy="60" rx="28" ry="26" fill="#F5D04A" stroke="#A87B14" strokeWidth="2.5" />
          <Polygon points="50,34 44,46 56,46" fill="#D14F4F" stroke="#A8392D" strokeWidth="1.5" />
          <Polygon points="46,76 50,84 54,76" fill="#A87B14" />
          <Circle cx="42" cy="56" r="3" fill="#3A1F0E" />
          <Circle cx="58" cy="56" r="3" fill="#3A1F0E" />
          <Polygon points="60,66 70,68 60,70" fill="#E0902A" stroke="#A87B14" strokeWidth="1" />
        </Svg>
      );
  }
}

type HeroProps = {
  classId: ClassId | null;
  level: number;
  size?: number;
};

// Novice + 1st-job sprites. Procedural — no asset files.
export function HeroSprite({ classId, level, size = 140 }: HeroProps) {
  const s = size;
  const accent = classId ? CLASSES[classId].accent : '#7A6FE2';
  const cloth = classId ? '#3A3550' : '#8E7CC3';
  const skin = '#F2D6B5';

  return (
    <Svg width={s} height={s} viewBox="0 0 120 140">
      {/* Body / cloak */}
      <Path d="M60 50 L40 100 L40 132 L80 132 L80 100 Z" fill={cloth} stroke="#2A2536" strokeWidth="2.5" />
      {/* Class accent stripe down the chest */}
      <Path d="M60 50 L60 132" stroke={accent} strokeWidth="4" />
      {/* Head */}
      <Circle cx="60" cy="38" r="20" fill={skin} stroke="#5A4030" strokeWidth="2" />
      {/* Hair */}
      <Path d="M40 38 Q40 18 60 18 Q80 18 80 38 L80 32 Q70 26 60 26 Q50 26 40 32 Z" fill="#2F2438" />
      {/* Eyes */}
      <Circle cx="53" cy="40" r="2.4" fill="#1F1530" />
      <Circle cx="67" cy="40" r="2.4" fill="#1F1530" />
      {/* Class weapon */}
      {classId === 'swordsman' && (
        <>
          <Rect x="86" y="58" width="4" height="50" fill="#C0C9D6" stroke="#3A3F4A" strokeWidth="1.5" />
          <Rect x="80" y="106" width="16" height="5" fill="#7A4F2A" />
          <Polygon points="88,52 84,62 92,62" fill="#C0C9D6" stroke="#3A3F4A" strokeWidth="1.5" />
        </>
      )}
      {classId === 'mage' && (
        <>
          <Rect x="88" y="48" width="3" height="74" fill="#8A6A40" />
          <Circle cx="89.5" cy="44" r="8" fill={accent} stroke="#1F2A52" strokeWidth="1.5" />
          <Circle cx="89.5" cy="44" r="3" fill="#FFFFFF" opacity={0.8} />
        </>
      )}
      {classId === 'archer' && (
        <>
          <Path d="M86 60 Q100 80 86 110" stroke="#7A4F2A" strokeWidth="3" fill="none" />
          <Path d="M86 60 L86 110" stroke="#E0E4EC" strokeWidth="1.2" />
        </>
      )}
      {/* Level pip if 10+ */}
      {level >= 10 && (
        <Circle cx="60" cy="18" r="6" fill="#FFD86B" stroke="#A87B14" strokeWidth="1.5" />
      )}
    </Svg>
  );
}
