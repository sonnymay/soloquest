# ARCHITECTURE

Stable reference for stack, structure, and wiring. Update only when the stack itself changes — not for session status (that lives in `HANDOFF.md`) or sprint tasks (`TASKS.md`).

## Stack

- **Runtime:** Expo SDK 54 / React Native 0.81 / React 19
- **Language:** TypeScript strict mode (`noUncheckedIndexedAccess`, `noImplicitOverride`)
- **Persistence:** `@react-native-async-storage/async-storage` — plain JSON blobs, no DB
- **Graphics:** `react-native-svg` only. No PNG/JPG sprite assets in-app.
- **System APIs:** `expo-keep-awake` (prevent sleep during timer), `expo-haptics` (feedback), `AppState` (background-fail detection)
- **Navigation:** None. Single `App.tsx` with `tab` state, three views. No `expo-router`, no `react-navigation`.
- **State management:** None. `useState` + AsyncStorage. No Redux, no Zustand, no Jotai.
- **Testing:** Smoke-test the game logic via `bun run smoke.ts` when scripted. No Jest yet.

## Folder structure

```
App.tsx                          orchestrator: load player+sessions, manage tabs/modals, wire callbacks
index.js                         Expo registerRootComponent entry
app.json                         Expo config
tsconfig.json                    paths: "@/*" -> "src/*"

src/game/                        pure logic, no React, no I/O
  xp.ts                          curve, streak multiplier, level math
  streak.ts                      day-counting state machine
  classes.ts                     RO 1st-job table (Swordsman / Mage / Archer), Lv 10 unlock
  monsters.ts                    6-monster catalog + level-weighted picker
  player.ts                      Player shape + newPlayer()
  session.ts                     FocusSession shape + newSession()
  engine.ts                      completeSession() + failSession() orchestration

src/store/                       I/O boundary
  save.ts                        AsyncStorage adapter (player + session list)

src/ui/                          React Native presentation
  TimerScreen.tsx                ring countdown + AppState background-fail
  CharacterScreen.tsx            hero sprite + XP bar + stats + class CTA
  HistoryScreen.tsx              session log list
  BattleOverlay.tsx              5-sec battle animation modal
  ClassChoiceModal.tsx           Lv 10 ceremony modal
  Sprite.tsx                     all SVG art (6 monsters + hero with class variants)
  Tabs.tsx                       bottom 3-tab nav
  colors.ts                      theme palette
```

## Data flow

```
User taps Start
  → TimerScreen sets phase='running', startRef/endRef
  → setInterval (250ms) updates `now`, re-renders countdown
  → AppState 'background' fires → handleFail → App.handleSessionFail → appendSession → setState
  OR
  → now >= endRef → handleComplete → App.handleSessionComplete
    → engine.completeSession (pure): streak +1, xp = minutes * 1.4 * streakMult, level math
    → App.setPlayer, App.setSessions
    → BattleOverlay shows monster + XP
    → savePlayer + appendSession to AsyncStorage in parallel
    → if level crossed 10 and class still null → ClassChoiceModal opens
```

## Key wiring decisions

(For the *why*, see `docs/DECISIONS.md`.)

1. **Pure-functions-only game logic** — `engine.completeSession()` takes player + duration + dates, returns new player + session + result. No mutation, no I/O. UI layer holds React state and persists.
2. **Wall-clock timer, not tick counts** — TimerScreen stores `endRef = startTime + duration*60_000` and compares against `Date.now()` each tick. JS thread pauses don't drift the countdown.
3. **AppState background = fail, no grace window** — Forest's exact mechanic. Mid-session phone-pickups also fail. Strictness is the moat.
4. **Single-file SVG art** — `Sprite.tsx` contains every monster and every hero variant. One file to edit when adding a new class variant or polishing.
5. **AsyncStorage with versioned keys** — `soloquest:player:v1`, `soloquest:sessions:v1`. Bumping the suffix is the migration path. Sessions capped at 500 entries.

## Boundaries

- **No backend.** All state is local. No network calls.
- **No analytics, no telemetry.** Privacy is a feature.
- **No auth.** No account, no cloud sync, no friends.
- **No web target shipped.** `npm run web` works for dev preview only — App Store submission is iOS-only.
