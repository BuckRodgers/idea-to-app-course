---
name: change-control-discipline
description: >-
  Project-agnostic risk classification and gating discipline. Load before
  making, reviewing, or preparing to ship non-trivial changes—especially those
  touching auth, database rules/RLS, migrations, payments/billing, secrets,
  config/env vars, or production deploys. Prevents silent regressions and
  defines human-handoff boundaries.
---

# Change Control Discipline

Classify every change by its blast radius **before** editing, then apply the matching gate.

## 1. Change Risk Classes

| Class | Examples | Mandatory Gate |
| :--- | :--- | :--- |
| **Low — Docs / Comments / Tests** | Markdown, comments, test-only additions | Verify links/commands and run affected tests. |
| **Medium — UI / Pure Logic** | Components, hooks, formatters, pure utils | Full type-check/build + unit tests + lint; visual check for layout/theme changes. |
| **High — Data Model / Schema / Migrations** | SQL migrations, Firestore indexes, localStorage schemas | Backward-compatibility check for existing stored/cached records; rollback or backfill plan; verify migration applies cleanly. |
| **Critical — Auth / RLS / Security Rules** | `firestore.rules`, Postgres RLS, `SECURITY DEFINER` grants, route guards | Negative tests (unauthorized/anon must fail) + grep all client consumers + never bypass auth in dev mode. |
| **Critical — Money / Billing / Webhooks** | Stripe checkout, Connect, webhooks, trials, quotas, credits | Idempotency check, dual-mode/env-key check, unit tests on every branch, **owner-run live verification checklist** (never touch live money autonomously). |
| **High — Config / Secrets / Deploy / Deps** | `.env*`, secrets, CI, hosting rewrites, build scripts, package upgrades | Verify secret isolation (never in client bundle or git), test clean build, confirm deploy order if frontend & backend deploy separately. |

## 2. Human-Handoff Boundary

Agents prepare code, migrations, tests, and checklists. Unless the user explicitly authorizes it in the current request, **always pause and hand off to the owner** for:
- Production deploys, database migrations against live prod, or DNS/hosting cutovers.
- Live Stripe/payment dashboard edits, refunds, or key rotations.
- Destructive data cleanups/backfills on production databases (always require a `--dry-run` first).

## 3. Pre-PR Checklist

- [ ] Scope is focused (no unrelated refactors mixed with bug fixes).
- [ ] All checks for the highest touched risk class ran green *after* the final edit.
- [ ] No secrets, scratch files, or throwaway preview scripts in `git status`.
- [ ] Any changed architectural invariant or deploy step is reflected in `AGENTS.md` / repo skills in the same PR.
- [ ] PR summary clearly states: **Why**, **What changed**, **Verification run**, and **Post-merge deploy/manual steps (if any)**.
