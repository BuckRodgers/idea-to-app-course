---
name: research-methodology
description: >-
  Project-agnostic investigation discipline: move from hunch to accepted result
  using a falsifiable hypothesis with a predicted number BEFORE running
  experiments, checking prior-art/failure-archaeology first, climbing the
  cheapest sufficient evidence tier, and enforcing explicit stop criteria. Load
  when investigating uncertain bugs, performance claims, "is this real or an
  artifact?", root-cause hunts, or before proposing a fix based on suspicion.
---

# Research Methodology — Hunch to Accepted Result

Discipline for turning uncertain hunches into settled engineering facts without wasting cycles or shipping speculative fixes.

## When NOT to Use This Skill

- Clear, deterministic changes with an obvious repro and known root cause → fix and verify with `evidence-based-qa`.
- Repo-specific domain rules → load the project's own domain skills first.

## 1. Check Prior Art First (Mandatory)

Before running any experiment or reading deep into code:
1. Check the project's `failure-archaeology` skill (if present), `AGENTS.md`/`CLAUDE.md`, and recent `git log` for the subsystem.
2. Do **not** reopen a settled investigation unless you have **new evidence** that invalidates the original premise.

## 2. State the Hypothesis Before Measuring

Write down three lines **before** running a command or proposing a fix:
- **Hunch / Question:** One concrete sentence.
- **Falsifiable Prediction:** What exact output, count, status code, or diff you expect if the hunch is true vs. false.
- **Cheapest Disconfirming Check:** The fastest read-only command or test that can prove you wrong.

If you cannot state what result would *disprove* your theory, you are guessing, not investigating.

## 3. Evidence Hierarchy (Climb Only as High as Needed)

Prefer the cheapest tier that actually tests the mechanism in question:
1. **Static read / grep / git blame** — verifies code paths, contracts, and history (zero side effects).
2. **Isolated unit test / fake / pure script** — verifies logic, edge cases, and regressions deterministically.
3. **Local emulator / local DB / preview build** — verifies integration, rules/RLS, routing, and rendered UI.
   - *Emulator caveat:* Local emulators can exhibit double-triggers or relaxed auth/timing that differ from production—confirm whether an oddity is an emulator artifact before "fixing" production code.
4. **Live/staging logs or read-only prod inspection** — verifies deployed reality (remember: **merged ≠ deployed**).
5. **Production state/money mutation** — last resort; always requires explicit owner approval and a rollback plan.

## 4. Stop Criteria

Stop investigating and decide when ANY of these is met:
- The disconfirming check refutes the hunch cleanly → record the negative finding so nobody repeats it.
- A minimal reproduction proves the exact root cause → move to fix + regression test.
- Two consecutive experiments yield no new information → step back, re-read the boundary assumptions, and ask what layer you haven't inspected.

## 5. Record Settled Findings

If an investigation disproved a tempting myth or uncovered a subtle trap, add a concise 1-row entry to the project's `failure-archaeology` skill (symptom → root cause → durable rule).
