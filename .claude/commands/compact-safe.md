---
description: Persist session state to docs before /compact wipes context.
---

Before any /compact, capture this session's progress so the next session can resume cold.

1. **Append a "Session log" entry to `HANDOFF.md`** with today's date. Include:
   - Files modified this session (list paths)
   - What's working now that wasn't before
   - What's broken or in-progress
   - Any decisions worth a `docs/DECISIONS.md` entry

2. **Update `TASKS.md`** — tick off any boxes that genuinely shipped; add new boxes for follow-ups uncovered this session.

3. **If any architectural fact changed** (stack version bump, new top-level folder, new boundary), update `ARCHITECTURE.md`. Otherwise leave it.

4. **If a non-trivial trade-off was decided** (X over Y, with rationale), add a numbered entry to `docs/DECISIONS.md`. Use the existing ADR format.

5. **Commit** the doc updates with message `docs: session checkpoint YYYY-MM-DD`.

6. **Only then** run `/compact`.

The goal: a fresh session reading `CLAUDE.md` + `HANDOFF.md` + `TASKS.md` should be able to resume without losing context.
