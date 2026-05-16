@AGENTS.md

# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## Project-specific addenda (SoloQuest v1)

In addition to the four guidelines above, this project has hard scope rules from the approved plan at `~/.claude/plans/i-love-ragnarok-online-ticklish-thimble.md`:

- **No PNG/JPG sprite assets.** All in-app art is procedural SVG (`react-native-svg`). Marketing/App Store images can be raster. The two must stay separate. This closes the "art pipeline" wall that killed 8 prior attempts.
- **No web preview directory, no Android-specific code paths during v1.** iOS first via Expo Go / TestFlight.
- **One class change ceremony at Lv 10 only.** No 2nd job. No skill tree. No IAP. No cloud sync. No friends. No leaderboard.
- **Scope-creep tax:** every new feature added during build = an equal-size feature removed first.
- **Stack is locked:** Expo SDK 54, RN 0.81, React 19, TypeScript strict, AsyncStorage. No state libraries, no nav libraries beyond what's already installed.
- **Read `https://docs.expo.dev/versions/v54.0.0/` before touching Expo APIs.** Versions matter; older docs lie.

When asked to add anything, first ask: does this trace to a line in the plan, or am I being talked out of scope?

---

## Token & context discipline

Context quality degrades around 50% full. Conserve actively, not after the fact:

- Read only the files directly relevant to the task. Do not scan the whole repo.
- Prefer line-range reads on large files: `Read api/routes.ts lines 40-120` not the whole file.
- Prefer `grep` over full file reads when searching for symbols, strings, or call sites.
- Cap bash output at ~20,000 chars. For test runs, pipe to filter before reading:
  `npx tsc --noEmit 2>&1 | head -50`
  `npm test 2>&1 | grep -E "FAIL|PASS|ERROR" | head -50`
- Never re-explain context that is already written in `CLAUDE.md`, `ARCHITECTURE.md`, `TASKS.md`, or `docs/DECISIONS.md`. Read the file instead.
- Before running `/compact`, invoke `/compact-safe` to record decisions and state into the docs first.
