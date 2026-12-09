---
name: evidence-based-qa
description: >-
  Project-agnostic verification discipline. Load BEFORE claiming any code
  change "works", "is fixed", "is tested", or "is done". Matches required
  evidence to the claim type (type-safety, logic, UI layout, DB/RLS/rules,
  webhooks/money paths, deploys) and prevents false-green verification traps.
---

# Evidence-Based QA — What Counts as Proof

Never say "done", "fixed", or "verified" without matching the proof to the actual claim.

## When NOT to Use This Skill

- A project has its own repo-specific QA skill (e.g., `qa-and-visual-verification` or `validation-and-qa`) → load that too; its exact commands take precedence over these general tiers.

## 1. Evidence Ladder by Claim Type

| Claim | Minimum Acceptable Proof | NOT Sufficient |
| :--- | :--- | :--- |
| **"Types are clean"** | The repo's real type-check / full build command exits 0 (watch out for solution `tsconfig.json` files where `tsc --noEmit` checks nothing) | Vitest/Jest passing (test runners strip types) or "looks right" |
| **"Logic / bug is fixed"** | A failing regression test that reproduces the bug, then passes after the fix + existing suite green | Reading the diff and reasoning about it |
| **"Security rule / RLS / grant is safe"** | Rule/migration test **plus** consumer sweep (grep every caller against the touched collection/table) **plus** live negative check (e.g., anon key returns permission denied) | Only checking the policy/SQL text |
| **"UI layout / visual fix works"** | Component test **plus** actually rendering and visually inspecting in a real browser/preview against the app's real theme | jsdom unit tests alone (jsdom cannot detect overflow, overlap, or contrast bugs) |
| **"External webhook / payment works"** | Unit tests for handler logic **plus** explicit handoff checklist for live/test-mode trigger verification | Unit test alone (proves parsing, not delivery/signature/config) |
| **"It's live in production"** | Explicit deploy confirmation or live health/log verification | "Merged to `main`" (**merged ≠ deployed**) |

## 2. Pre-Completion Discipline

Before reporting completion to the user:
1. **Run the commands in this turn**—never cite stale test runs from before your final edit.
2. **Report exact counts and scope**—state what you ran (e.g., `npm run build`, `npm test -- --run`, targeted spec) and explicitly call out anything you could *not* verify (e.g., live Stripe webhook, native iOS build, unpushed migration).
3. **Check `git status` / `git diff`**—verify no leftover debug logs, throwaway preview files, or unintended edits.
4. **Never soften a failure**—if a check failed or was skipped due to environment limits, say so plainly.
