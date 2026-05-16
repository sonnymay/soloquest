// Monster catalog. 6 total per v1 scope lock. All drawn procedurally with SVG primitives —
// no png/jpg/asset pipeline allowed (anti-graveyard wall 1).

export type MonsterId = 'poring' | 'lunatic' | 'fabre' | 'pupa' | 'drops' | 'picky';

export type Monster = {
  id: MonsterId;
  name: string;
  body: string;   // primary fill
  accent: string; // secondary fill (eyes / spots)
  minLevel: number;
};

export const MONSTERS: Monster[] = [
  { id: 'poring',  name: 'Poring',  body: '#F8B7C9', accent: '#FFFFFF', minLevel: 1 },
  { id: 'lunatic', name: 'Lunatic', body: '#E8D6A7', accent: '#3C2A1F', minLevel: 3 },
  { id: 'fabre',   name: 'Fabre',   body: '#7FB856', accent: '#FFE066', minLevel: 5 },
  { id: 'pupa',    name: 'Pupa',    body: '#B6E37C', accent: '#3D5D2A', minLevel: 7 },
  { id: 'drops',   name: 'Drops',   body: '#F2B65C', accent: '#FFFFFF', minLevel: 9 },
  { id: 'picky',   name: 'Picky',   body: '#F5D04A', accent: '#D14F4F', minLevel: 10 },
];

// Pick a monster appropriate for the player's level. Skew slightly toward the highest
// available so each session feels like progress, with a small chance of an easier kill.
export function pickMonster(playerLevel: number, rng: () => number = Math.random): Monster {
  const available = MONSTERS.filter((m) => m.minLevel <= playerLevel);
  const safe = available.length === 0 ? MONSTERS.slice(0, 1) : available;
  // 70% top 2 of pool, 30% anywhere
  if (rng() < 0.7 && safe.length >= 2) {
    const top = safe.slice(-2);
    return top[Math.floor(rng() * top.length)]!;
  }
  return safe[Math.floor(rng() * safe.length)]!;
}
