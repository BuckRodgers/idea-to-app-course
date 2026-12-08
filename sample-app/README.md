# SlotSnap: sample app

The follow-along project for the **Idea to App** course (see `../course`). Module 9 walks through it step by step.

```bash
npm install
npm run dev      # open http://localhost:5173
npm test         # run the tests
```

It runs in **local mode** out of the box (no accounts needed). To use a real database, pick a route in course Module 10:

| Route | Guide | Files |
|-------|-------|-------|
| A: Supabase | `course/10a-route-supabase.md` | `supabase/migrations/001_bookings.sql` |
| B: Firebase Firestore | `course/10b-route-firebase.md` | `firestore.rules`, `firebase.json` |
| C: Local only ⚠️ | `course/10c-route-local-only.md` | nothing to set up |

Copy `.env.example` to `.env.local` and fill in your route.

## Steps (git tags)

| Tag | What you get |
|-----|--------------|
| `step-1` | Tailwind landing page (header, hero, features, footer) |
| `step-2` | Booking form, validation, localStorage repository, tests |
| `step-3` | Pick your data path: local, Supabase or Firebase, plus logging and an error boundary |
| `step-4` | Refactor into components and hooks, UX fixes, `/anatomy` page, security headers, AI instruction files |

```bash
git switch --detach step-2   # look around at step 2
git switch main              # come back
```

## Handy URLs while running
- `/anatomy`: the UI vocabulary page (course Module 7)
- `/?crash`: triggers the error screen in development (course Module 12)

## For AI assistants
See `AGENTS.md` (read via `CLAUDE.md` and `GEMINI.md`) and the example skill in `.claude/skills/`.

---

## 🐞 You are on the `bug-hunt` branch

Three bugs have been planted in this branch. Find and fix them using course Module 12.
Hints: one breaks a test, one only shows up when you use the app, and one is purely visual.
Answers: `course/12-bugs-and-logging.md`, "Bug hunt answers" (try first!).
