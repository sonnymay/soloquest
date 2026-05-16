# SoloQuest — HANDOFF

Focus-timer RPG. Pomodoro session → battle monster → XP → level up → class change at Lv 10.

Plan: `~/.claude/plans/i-love-ragnarok-online-ticklish-thimble.md`

## Stack

- Expo SDK 54 / RN 0.81 / React 19 / TypeScript strict
- AsyncStorage for persistence
- react-native-svg for procedural sprites (no asset pipeline)
- expo-keep-awake, expo-haptics
- No backend, no auth, no analytics

## v1 scope locked

- 3 screens: Focus (timer), Character, History
- 3 durations: 15 / 25 / 45 min
- 6 monsters: Poring, Lunatic, Fabre, Pupa, Drops, Picky
- 3 classes at Lv 10: Swordsman, Mage, Archer (one-time permanent)
- Forest-style background-fail (AppState change → session fails)
- Streak with 7/14/30-day XP multipliers (1.1× / 1.25× / 1.5×)
- Paid app $4.99 upfront, no IAP, no subscription

## Run

```
cd ~/SoloQuest
npm run ios       # requires Xcode → use Expo Go on iPhone instead
npm run web       # fastest preview
npx expo start    # interactive
```

Type check: `npx tsc --noEmit`
Smoke: `bun run smoke.ts` (logic-only sanity)

## XP balance (verified)

- 25 min, no streak: 35 XP
- 25 min, 7-day streak: 39 XP
- 45 min, 30-day streak: 94 XP
- Lv 10 reached after ~129 × 25-min sessions (~54 focus hours) — ≈ 2-3 weeks moderate use

## File map

```
App.tsx                          orchestrator + AsyncStorage hydration
src/game/xp.ts                   curve, streak multiplier, level math
src/game/streak.ts               day-counting state machine
src/game/classes.ts              RO 1st-job table (Swordsman / Mage / Archer)
src/game/monsters.ts             6-monster catalog + level-weighted picker
src/game/player.ts               Player shape
src/game/session.ts              FocusSession shape
src/game/engine.ts               completeSession + failSession (pure fns)
src/store/save.ts                AsyncStorage adapter
src/ui/TimerScreen.tsx           ring countdown + AppState background-fail
src/ui/CharacterScreen.tsx       hero sprite, XP bar, stats, class CTA
src/ui/HistoryScreen.tsx         session log list
src/ui/BattleOverlay.tsx         5-sec battle animation
src/ui/ClassChoiceModal.tsx      Lv 10 ceremony
src/ui/Sprite.tsx                all SVG art (monsters + hero)
src/ui/Tabs.tsx                  bottom tab nav (3 tabs)
src/ui/colors.ts                 theme palette
```

## Anti-graveyard rules (from plan)

- No png/jpg sprite assets (Wall 1 from prior attempts)
- No web preview, no Android target during v1 build (Wall 2)
- No 2nd job change in v1
- No skill tree, no IAP, no cloud, no friends
- Scope-creep tax: add a feature = remove a feature
- Week 1 ship test: timer → XP → sprite must work end-to-end. ✓ shipped today.

## Status

- [x] Scaffold + deps installed
- [x] Game logic ported + verified
- [x] Timer + battle + character + history + class-change ceremony built
- [x] AsyncStorage persistence
- [x] TypeScript strict, clean type-check
- [ ] Hardware test on iPhone via Expo Go
- [ ] App icon + splash (replace defaults)
- [ ] Privacy policy + support page
- [ ] TestFlight build
- [ ] App Store submit

## Next

Install Expo Go on iPhone → run `npx expo start` → scan QR → verify end-to-end on hardware. Specifically: phone-down-fail behavior cannot be tested on web/simulator.
