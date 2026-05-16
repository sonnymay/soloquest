import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from 'react-native-svg';
import { CLASSES, type ClassId } from '@/game/classes';
import type { MonsterId } from '@/game/monsters';

const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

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
  animated?: boolean;
};

// Novice + 1st-job sprites. Procedural — no asset files.
// When `animated` is true: idle bob, eye blink, and platform-glow pulse run on loop.
export function HeroSprite({ classId, level, size = 140, animated = false }: HeroProps) {
  const s = size;
  const accent = classId ? CLASSES[classId].accent : '#7A6FE2';
  const cloak = '#3A2F5C';
  const cloakEdge = '#1F1A38';
  const tunic = '#E7DCC2';
  const skin = '#F2D6B5';
  const skinEdge = '#B88A66';
  const hair = '#2A2238';
  const boot = '#5A3A22';
  const pants = '#6F4A2C';

  const bob = useRef(new Animated.Value(0)).current;
  const lid = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    if (!animated) return;

    const bobLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: -2.2, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    bobLoop.start();

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 0.65, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
        Animated.timing(glow, { toValue: 0.3, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: false }),
      ]),
    );
    glowLoop.start();

    let blinkTimer: ReturnType<typeof setTimeout> | null = null;
    const scheduleBlink = (): void => {
      const delay = 3200 + Math.random() * 3200;
      blinkTimer = setTimeout(() => {
        Animated.sequence([
          Animated.timing(lid, { toValue: 0.05, duration: 70, useNativeDriver: false }),
          Animated.timing(lid, { toValue: 1, duration: 110, useNativeDriver: false }),
        ]).start(() => scheduleBlink());
      }, delay);
    };
    scheduleBlink();

    return () => {
      bobLoop.stop();
      glowLoop.stop();
      if (blinkTimer) clearTimeout(blinkTimer);
    };
  }, [animated, bob, lid, glow]);

  const eyeRy = lid.interpolate({ inputRange: [0, 1], outputRange: [0.4, 2.6] });

  return (
    <Animated.View style={{ transform: [{ translateY: bob }] }}>
      <Svg width={s} height={s} viewBox="0 0 120 140">
        {/* Platform glow at feet (pulses when animated) */}
        <AnimatedEllipse cx="60" cy="128" rx="26" ry="4" fill={accent} opacity={animated ? glow : 0.35} />
        {/* Cloak back — visible behind shoulders and as collar behind head */}
        <Path
          d="M22 130 L26 70 Q26 52 36 50 L36 60 Q26 64 26 80 L26 130 Z"
          fill={cloak}
          stroke={cloakEdge}
          strokeWidth="1.5"
        />
        <Path
          d="M98 130 L94 70 Q94 52 84 50 L84 60 Q94 64 94 80 L94 130 Z"
          fill={cloak}
          stroke={cloakEdge}
          strokeWidth="1.5"
        />
        {/* Cloak collar behind head (low z-order — drawn before head) */}
        <Path
          d="M34 56 Q34 38 60 36 Q86 38 86 56 L86 68 L34 68 Z"
          fill={cloak}
          stroke={cloakEdge}
          strokeWidth="1.5"
        />
        {/* Tunic — chibi short body */}
        <Path d="M40 64 Q40 60 60 60 Q80 60 80 64 L82 112 L38 112 Z" fill={tunic} stroke="#A89878" strokeWidth="1.5" />
        {/* Class accent stripe down chest */}
        <Path d="M60 62 L60 112" stroke={accent} strokeWidth="3" />
        {/* Belt */}
        <Rect x="36" y="94" width="48" height="5" fill={boot} stroke="#3A220E" strokeWidth="1" />
        <Rect x="57" y="93" width="6" height="7" fill="#C9A24A" stroke="#7A5A1F" strokeWidth="0.8" />
        {/* Pants peeking below tunic */}
        <Path d="M42 112 L40 124 L58 124 L60 112 Z" fill={pants} />
        <Path d="M60 112 L62 124 L80 124 L78 112 Z" fill={pants} />
        {/* Boots */}
        <Rect x="38" y="122" width="20" height="7" rx="2" fill={boot} stroke="#3A220E" strokeWidth="1" />
        <Rect x="62" y="122" width="20" height="7" rx="2" fill={boot} stroke="#3A220E" strokeWidth="1" />
        {/* Head — chibi big round */}
        <Circle cx="60" cy="40" r="24" fill={skin} stroke={skinEdge} strokeWidth="1.5" />
        {/* Hair — messy chibi mop on top of head */}
        <Path
          d="M34 42 Q32 14 60 10 Q88 14 86 42 Q84 26 78 20 Q74 32 60 22 Q46 32 42 20 Q36 26 34 42 Z"
          fill={hair}
        />
        {/* Hair tuft sticking up */}
        <Path d="M54 12 Q60 0 68 10 Q64 16 54 12 Z" fill={hair} />
        {/* Side hair tufts framing the face */}
        <Path d="M36 42 Q34 52 38 58 Q42 52 40 42 Z" fill={hair} />
        <Path d="M84 42 Q86 52 82 58 Q78 52 80 42 Z" fill={hair} />
        {/* Eyes — blink when animated. cy=44 sits below the hair fringe. */}
        <AnimatedEllipse cx="50" cy="44" rx="3" ry={animated ? eyeRy : 3} fill="#1F1530" />
        <AnimatedEllipse cx="70" cy="44" rx="3" ry={animated ? eyeRy : 3} fill="#1F1530" />
        {/* Eye highlights */}
        <Circle cx="51" cy="43" r="1" fill="#FFFFFF" />
        <Circle cx="71" cy="43" r="1" fill="#FFFFFF" />
        {/* Mouth */}
        <Path d="M55 53 Q60 56 65 53" stroke="#5A2A22" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Class weapon */}
        {classId === 'swordsman' && (
          <>
            <Rect x="88" y="62" width="4" height="44" fill="#C0C9D6" stroke="#3A3F4A" strokeWidth="1.3" />
            <Rect x="82" y="104" width="16" height="5" fill="#7A4F2A" />
            <Polygon points="90,56 86,66 94,66" fill="#C0C9D6" stroke="#3A3F4A" strokeWidth="1.3" />
          </>
        )}
        {classId === 'mage' && (
          <>
            <Rect x="22" y="56" width="3" height="70" fill="#7A5A30" />
            <Circle cx="23.5" cy="52" r="8" fill={accent} stroke="#1F2A52" strokeWidth="1.3" />
            <Circle cx="23.5" cy="52" r="3" fill="#FFFFFF" opacity={0.85} />
          </>
        )}
        {classId === 'archer' && (
          <>
            <Path d="M22 66 Q12 90 22 116" stroke="#7A4F2A" strokeWidth="3" fill="none" strokeLinecap="round" />
            <Path d="M22 66 L22 116" stroke="#E0E4EC" strokeWidth="1.2" />
          </>
        )}
        {/* Level pip if 10+ */}
        {level >= 10 && (
          <AnimatedCircle cx="60" cy="14" r="5" fill="#FFD86B" stroke="#A87B14" strokeWidth="1.3" opacity={animated ? glow : 0.9} />
        )}
      </Svg>
    </Animated.View>
  );
}
