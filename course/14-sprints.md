# 14. Planning sprints (and when to refactor)

> **Goal:** a simple, repeatable rhythm for a solo builder (or a tiny team) working with AI: what to build next, how much fits in a week, and when to stop and tidy up.

## Why sprints?

AI makes it easy to work on *everything* at once: start a feature, notice a bug, chase a refactor, try a new idea. A **sprint** is a short, fixed period (usually **one week** when you're solo) with a small, agreed goal. It forces focus and gives you a regular moment to look back.

## The pieces

| Piece | What it is | Where to keep it |
|-------|-----------|-----------------|
| **Backlog** | Everything you *might* do, roughly ordered | GitHub Issues + GitHub Projects board, Trello, Linear, or a `BACKLOG.md` |
| **Sprint goal** | One sentence: what's different for users by Friday? | Top of the board |
| **Sprint backlog** | The 3–6 items you commit to this sprint | "This sprint" column |
| **Definition of done** | The checklist every item must pass | `AGENTS.md` / this module |
| **Review & retro** | End-of-sprint demo plus "what went well / badly" | A note per sprint |

## Writing backlog items

Write items as **user stories** with **acceptance criteria**, which double as a perfect AI prompt:

```markdown
### Owner can cancel a booking from the email link
As a coach, I want a cancel link in my booking notification email,
so that I can cancel without logging in.

Acceptance criteria
- [ ] Email contains a unique cancel link
- [ ] Link works once, expires after the session time
- [ ] Cancelled slot becomes available again
- [ ] Test: expired link shows a friendly message

Size: M · Type: feature · Route: A
```

### Labels that help

`feature` · `bug` · `refactor` · `security` · `ux` · `chore` · size `S / M / L`

**Sizing for one AI-assisted person** (rough):

| Size | Meaning | Rule |
|------|---------|------|
| **S** | Under 2 hours, one area | |
| **M** | Half a day to a day | |
| **L** | More than a day | **Split it** before it enters a sprint |

## The weekly rhythm

| When | What | Time |
|------|------|------|
| **Monday: Plan** | Pick the sprint goal and 3–6 items from the top of the backlog. Check sizes. | 30 min |
| **Tue–Thu: Build** | One item at a time through the AI loop (plan → build → check → commit). Merge small PRs daily. | |
| **Daily: Check-in** | Two lines in your notes: what I shipped, what's blocking me | 5 min |
| **Friday: Review** | Demo the sprint to yourself (or a user!) on the **production** site. Did we hit the goal? | 20 min |
| **Friday: Retro** | Keep / stop / try. Turn repeated AI mistakes into `AGENTS.md` rules or skills. | 15 min |
| **Friday: Tidy** | Close done issues, re-order the backlog, run the weekly security checks ([Module 15](./15-security.md)) | 15 min |

### How much fits?

Leave **20–30% slack** for bugs, support and surprises. If you consistently finish everything early, add more next time; if you never finish, plan less. That's **velocity**: learn it from real sprints, don't guess.

## Definition of done

An item isn't done until:

- [ ] Acceptance criteria met, checked by *you* in the browser (desktop + phone)
- [ ] Tests added/updated; `npm test`, `npm run lint`, `npm run build` all pass
- [ ] Diff reviewed (by you, plus the second AI for anything risky)
- [ ] No secrets, no personal data in logs
- [ ] Loading, empty and error states handled ([Module 7](./07-frontend-vocabulary.md))
- [ ] Deployed to preview and checked; then merged to production
- [ ] Docs/`AGENTS.md` updated if behaviour or structure changed

## When to refactor: build it into the calendar

"We'll clean it up later" never happens unless it's scheduled. Use **both** of these:

### 1. Continuous (every sprint)

- The **boy-scout rule**: small tidy-ups in files you're already touching
- **"Make the change easy, then make the easy change"**: if a feature lands in a messy area, the first task is a small refactor (separate commit)
- Reserve about **15–20%** of each sprint for this

### 2. A maintenance sprint every 3–4 sprints

A whole sprint with **no new features**:

| Area | Tasks |
|------|-------|
| **Refactor** | Files over the size limit, repeated code, smells from [Module 13](./13-principles.md) |
| **Dependencies** | `npm outdated`, update packages, read changelogs for major versions |
| **Security** | The monthly/quarterly checks from [Module 15](./15-security.md) |
| **Tests** | Add tests to areas that keep breaking |
| **Performance** | Bundle size (`npm run build` output), Lighthouse |
| **Docs** | Refresh `AGENTS.md`, README, skills |
| **Backlog** | Delete stale items; re-prioritise from user feedback |

### Triggers to refactor *now* (don't wait for the maintenance sprint)

- The AI breaks the same area twice in a sprint
- A "small" change touched more than 5 files
- You're scared to change a file
- A file passed the size limit in `AGENTS.md`
- A bug was caused by duplicated logic getting out of sync

> **From the author:** I started with a requirements list and ticked items off as I went. Now I write up a feature or idea, discuss it with the AI and get it to plan the work. When I'm happy with the plan, I let it run. While it's busy, I write down any ideas that come up and tell the AI about them when the time is right. Sometimes that means stopping it and getting it to make a new plan.

That's lighter than the sprints above, and it works well when you're building alone. Use the amount of structure that keeps you shipping, and add more when customers or teammates depend on your schedule.

## Prioritising the backlog

When everything feels important, score items quickly:

| Item | Impact for users (1–5) | Effort (S/M/L) | Confidence it matters (1–5) | Do next? |
|------|------------------------|----------------|-----------------------------|----------|

Order: **bugs affecting paying users → security issues → the one feature most requested by paying users → everything else.** Requests from people who'd pay beat requests from people who wouldn't.

## GitHub setup in 10 minutes

```bash
gh issue create --title "Owner can cancel from email" --label feature --body-file story.md
gh issue list --label bug
```

1. Repo → **Projects → New project → Board**. Columns: *Backlog · This sprint · In progress · Done*.
2. Create **labels** (feature, bug, refactor, security, ux, S, M, L).
3. One **milestone** per sprint (`Sprint 7, 3–7 March`).
4. Reference the issue in commits and PRs: `fix: clear stale errors (#12)`. GitHub links them, and `Closes #12` in a PR description closes the issue on merge.

Your AI can work from issues directly: *"Read issue #12 with `gh issue view 12` and propose a plan."*

## A sample 4-sprint plan for SlotSnap → real product

| Sprint | Goal | Items |
|--------|------|-------|
| 1 | Real bookings reach the coach | Route A set up, owner login, production deploy, domain |
| 2 | Coach gets notified | Email notification on booking, past-times-today fix, cancel button |
| 3 | Coach gets paid | Stripe Payment Link after booking, pricing page |
| 4 | **Maintenance** | Refactor `BookingForm`, dependency updates, security review, Lighthouse, docs |

## 🧪 Exercise

1. Create a GitHub Project board for your app with 10 backlog items written as user stories.
2. Plan sprint 1: one goal, 3–6 items, 20% slack.
3. Put a maintenance sprint in your calendar for 4 weeks from now.

**Next:** [Module 15: Security checks & cadence →](./15-security.md)
