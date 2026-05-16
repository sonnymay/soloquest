# TASKS — Active Sprint

Rolling checklist for the current sprint. Tick off as you finish. When the sprint closes, archive the completed list to the bottom under a dated heading and start fresh.

Sprint goal: **v1 ship to App Store within 8 weeks of 2026-05-15.**

---

## Week 1 — Scaffold + core loop (current)

- [x] Expo SDK 54 + TS scaffold at `~/SoloQuest`
- [x] Port game logic from SoloQuestApp Swift sources
- [x] Replace Quest model with FocusSession
- [x] Timer screen + AppState background-fail
- [x] Battle overlay (5-sec animation)
- [x] Character screen + XP bar + stats
- [x] History screen
- [x] Class change modal (Lv 10)
- [x] AsyncStorage persistence
- [x] Type-check clean, logic smoke-tested via bun
- [x] CLAUDE.md + ARCHITECTURE.md + DECISIONS.md docs
- [ ] **Hardware test on iPhone via Expo Go** (this is the week-1 ship test from the plan)
- [ ] GitHub remote connected + initial push to https://github.com/sonnymay/soloquest

## Week 2 — Polish to match render vibe (planned)

- [ ] Reusable `<Frame>` ornate-border component (used on TimerScreen + ClassChoiceModal)
- [ ] Gold "FOCUSING" label + diamond divider under titles
- [ ] Lock icon inside "Focus active" button (SVG)
- [ ] Radial-gradient + soft shadow upgrade for all 6 monsters in Sprite.tsx
- [ ] Glow halo on timer ring (SVG filter blur)
- [ ] Class accent shadows on ClassChoiceModal cards
- [ ] Diamond emblems above each class card (sword-down / orb / arrow-up)
- [ ] Tab icons as SVG (replace text-only tabs)
- [ ] Tune XP curve from real focus sessions if balance feels off
- [ ] Add Settings screen (duration default, haptics on/off)

## Week 3-8 — Per plan

See `~/.claude/plans/i-love-ragnarok-online-ticklish-thimble.md` for the full week-3 through week-8 schedule (App Store icon, TestFlight, friend feedback, submission, etc.). Pulled into this file when each week becomes active.

---

## Out of scope for v1 — DO NOT ADD

If any of these come up mid-build, see CLAUDE.md scope-creep rule first.

- 2nd job change (Lv 40+)
- Skill trees / stat allocation
- Cosmetics / IAP / subscriptions
- Friends / leaderboards / cloud sync
- Step counter / sleep tracking / habit checkboxes
- Web target / Android target
- Custom sound packs / music
- Custom monster art per class
- Stories / dialogue / quest narrative
