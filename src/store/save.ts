import AsyncStorage from '@react-native-async-storage/async-storage';
import { newPlayer, type Player } from '@/game/player';
import type { FocusSession } from '@/game/session';

const KEY_PLAYER = 'soloquest:player:v1';
const KEY_SESSIONS = 'soloquest:sessions:v1';
const MAX_SESSIONS_KEPT = 500;

export async function loadPlayer(): Promise<Player> {
  try {
    const raw = await AsyncStorage.getItem(KEY_PLAYER);
    if (!raw) return newPlayer();
    return JSON.parse(raw) as Player;
  } catch {
    return newPlayer();
  }
}

export async function savePlayer(p: Player): Promise<void> {
  await AsyncStorage.setItem(KEY_PLAYER, JSON.stringify(p));
}

export async function loadSessions(): Promise<FocusSession[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY_SESSIONS);
    if (!raw) return [];
    return JSON.parse(raw) as FocusSession[];
  } catch {
    return [];
  }
}

export async function appendSession(s: FocusSession): Promise<void> {
  const existing = await loadSessions();
  const next = [s, ...existing].slice(0, MAX_SESSIONS_KEPT);
  await AsyncStorage.setItem(KEY_SESSIONS, JSON.stringify(next));
}

export async function wipeAll(): Promise<void> {
  await AsyncStorage.multiRemove([KEY_PLAYER, KEY_SESSIONS]);
}
