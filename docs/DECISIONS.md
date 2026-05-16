# DECISIONS

ADR-style log of *why* we chose X over Y. Append-only — never delete or rewrite past entries. If a decision is later reversed, add a new entry that supersedes the old one.

Format:
```
## NNN — Title (YYYY-MM-DD)
Status: accepted | superseded by NNN | reversed
Context: what was at stake
Decision: what we chose
Alternatives considered: what we rejected and why
Consequences: what this locks us into
```

---

## 001 — Pivot from SwiftUI native to Expo + RN (2026-05-15)

**Status:** accepted

**Context:** Plan approved a SwiftUI iOS app resurrected from `~/Desktop/SoloQuestApp/`. Verification turned up no Xcode installed locally — only Command Line Tools. SwiftUI iOS apps cannot be built without Xcode. This is the actual cause of 4 prior abandoned attempts (every SwiftUI graveyard stalled at "open in Xcode").

**Decision:** Build v1 on Expo SDK 54 + React Native + TypeScript. Port Swift game logic to TS.

**Alternatives considered:**
- Install full Xcode (~30 GB, 2-4 hr). Rejected: pre-shipping friction is a known motivation killer; this is the exact pattern that has killed momentum 8 times.
- Stay SwiftUI, ship later. Rejected: extends timeline past the 8-week ship gate.
- Build on Tauri / Capacitor. Rejected: stranger stack, no warm tooling on this machine.

**Consequences:** Native-quality animations capped; cannot ship to App Store from this Mac without EAS Build remote service; iPad-specific features harder; React 19 + RN 0.81 quirks now in our problem space.

---

## 002 — Pomodoro focus-timer as the only real-world input (2026-05-15)

**Status:** accepted

**Context:** Prior 8 attempts used habit checkboxes ("I drank water," "I worked out") as the XP input. Easy to cheat by lying. Doesn't match Forest's mechanic (the only mobile productivity app with proven $4 paid revenue at scale).

**Decision:** Focus-timer (Pomodoro, 15/25/45 min) is the sole real-world input that earns XP. No habit checkboxes, no step counter, no sleep tracking.

**Alternatives considered:**
- Habit checkboxes (Habitica's model). Rejected: 12-year evidence that Habitica's loop is niche, not paid-app material.
- Multi-input (steps + sleep + focus). Rejected: scope explosion + every input is a new failure surface.

**Consequences:** AppState background-fail is the entire moat (must work reliably on real hardware). Game cannot reward time-not-focused. Users without phone-down discipline get zero value — by design.

---

## 003 — AsyncStorage over MMKV / expo-sqlite (2026-05-15)

**Status:** accepted

**Context:** Need to persist player state + session log. v1 expects <500 session records per user. Plain JSON, single writer (the app itself), no concurrent access.

**Decision:** `@react-native-async-storage/async-storage` with versioned keys (`soloquest:player:v1`, `soloquest:sessions:v1`).

**Alternatives considered:**
- `react-native-mmkv`. Rejected: native module = harder Expo Go preview; performance not needed at this scale.
- `expo-sqlite`. Rejected: SQL schema for two row types is overkill; migrations add lift; we don't need queries beyond "load all."

**Consequences:** Future cloud sync would require a separate sync layer; key bumping is the only migration path; corruption of the JSON blob loses all history (no transactions).

---

## 004 — Procedural SVG sprites, no PNG/JPG (2026-05-15)

**Status:** accepted

**Context:** Wall 1 from the 8-attempt graveyard: every prior attempt died on the art pipeline. RPG-App-2's commit log literally shows `rename Novice.png → temp.png` three times.

**Decision:** All in-app art is procedural `react-native-svg` in a single `Sprite.tsx` file. Marketing/App Store images can be raster (commissioned or AI-generated) — they are a separate non-runtime pipeline.

**Alternatives considered:**
- Hand-drawn pixel-art PNGs. Rejected: reopens Wall 1 the moment you ship one.
- AI-generated PNG sprite sheet. Rejected: same as above, plus inconsistent style across regenerations.
- Spine/Lottie animations. Rejected: bloat + complexity for static cute monsters.

**Consequences:** In-app art will look ~70% as polished as the marketing renders. Acceptable for v1. Documented in CLAUDE.md as a hard rule. Reversing this decision must address Wall 1 mitigation.

---

## 005 — No expo-router, no navigation library (2026-05-15)

**Status:** accepted

**Context:** Three flat tabs (Focus / Character / History) + two modals (Battle, ClassChoice). Trivial nav surface.

**Decision:** Single `App.tsx` orchestrator. `tab` is a `useState`. Modals are `Modal` components keyed by booleans. `expo-router` was installed by `npx expo install` but unused; plugin removed from `app.json`.

**Alternatives considered:**
- `expo-router` file-based routing. Rejected: overhead and file proliferation for 3 routes.
- `@react-navigation/native` stack. Rejected: same; no real screens stack here.

**Consequences:** If v1.x adds onboarding / deep links / share extensions, this decision must be revisited. v1 alone does not need it.

---

## 006 — Class change locked to Lv 10, one ceremony only (2026-05-15)

**Status:** accepted

**Context:** RO has class change at job Lv 10 (1st job), Lv 40 (2nd job), Lv 99 (transcendent), Lv 100 (3rd job). Solo Leveling has continuous rank-up. Want a ceremonial moment that justifies the price tag and shares well.

**Decision:** v1 has exactly one class change at Lv 10 (Novice → Swordsman | Mage | Archer). Permanent. No 2nd job change in v1.

**Alternatives considered:**
- 2nd job at Lv 40. Rejected: doubles the art surface, doubles the balance work, weeks more build.
- Continuous rank-up like Solo Leveling. Rejected: less ceremonial, no decision moment.
- Class change every 5 levels. Rejected: dilutes the meaning of each choice.

**Consequences:** Lv 50+ users have nothing new to look forward to in v1 except higher numbers. v2 ships 2nd job change as the marquee feature.

---

## 007 — XP curve = minutes × 1.4 × streak-multiplier (2026-05-16)

**Status:** accepted

**Context:** Need a curve that takes a committed user ~2-3 weeks to reach Lv 10 class change. Too fast = ceremony loses weight. Too slow = users churn before the payoff.

**Decision:** `xp = round(minutes × 1.4 × streakMultiplier)` where streak multiplier is 1.0 / 1.1 (≥7d) / 1.25 (≥14d) / 1.5 (≥30d). Level-N → Level-N+1 threshold = `N × 100`. Cumulative XP to Lv 10 = 4500.

**Alternatives considered:**
- Quadratic threshold (`N²×50`). Rejected: too punishing at higher levels for v1.
- Flat XP per session regardless of duration. Rejected: removes the strategic choice between 15/25/45.

**Consequences:** Verified via smoke test — 129 × 25-min sessions = Lv 10 = ~54 focus hours = ~2-3 weeks moderate use. Adjust the 1.4 multiplier if real testing shows the curve feels wrong; do not change the threshold formula in v1.
