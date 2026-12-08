# 9. Build-along: SlotSnap, step by step

> **Goal:** see a real app grow sprint by sprint, with the prompts, the checks and the commits, so you can repeat the process on your own idea.

SlotSnap was built in four steps. Each one is a **git tag** in this repository, so you can jump to it and look around:

```bash
git switch --detach step-1     # time-travel to step 1
git switch main                # come back to the latest version
```

For each step you'll see: **the goal**, **the prompt** you could give your AI, **what was built**, **how it was checked**, and **the lesson**.

> Two ways to use this module: (1) **read and explore** each tag, or (2) **rebuild it yourself** in a new folder, using the prompts with Claude Code or Antigravity CLI and comparing your result with the tag.

---

## Step 1: The landing page (`step-1`)

**Goal:** a good-looking, responsive page explaining what SlotSnap is, with a header, hero, three feature cards and a footer.

**Setup commands:**

```bash
npm create vite@latest sample-app -- --template react-ts
cd sample-app
npm install
npm install tailwindcss @tailwindcss/vite
```

**Prompt:**

```text
This is a new Vite + React + TypeScript project. Set up Tailwind CSS v4
using the @tailwindcss/vite plugin. Replace the starter page with a landing
page for "SlotSnap", a booking page for coaches, tutors and therapists:
- sticky header: logo text on the left, "Features" link and a "Book now"
  CTA button on the right
- hero: eyebrow, h1 "Let clients book you in 30 seconds", subheading, CTA
- features section: 3 cards in a grid (1 column on mobile, 3 from sm:)
- footer with copyright
Define brand colours as design tokens in index.css with @theme.
Keep everything in App.tsx for now. Run the build and lint when done.
```

**What was built:** `src/index.css` (tokens), `src/App.tsx` (everything in one file, on purpose).

**Checks:** `npm run build`, `npm run lint`, then look at it on desktop *and* a narrow window.

![Step 1 landing page](./images/landing-desktop.png)

**Lesson:** starting in one file is fine. The linter caught a real issue here: `new Date()` called during render (an "impure function"). Moving it to a module-level constant fixed it. **Read the warnings; they're free code review.**

```bash
git add -A && git commit -m "feat: step 1 - Tailwind landing page"
```

---

## Step 2: The booking form (`step-2`)

**Goal:** clients can pick a date and a free time, enter their details and book. No double-booking. Data saved in the browser for now.

**Prompt (plan first!):**

```text
Plan only, don't edit yet. Add a booking feature:
- A Booking type (name, email, date YYYY-MM-DD, time HH:MM, notes, id, createdAt)
  in src/domain/booking.ts, with fixed TIME_SLOTS
- A pure validateBooking() function in src/domain/validation.ts
  (name 2-80 chars, valid email, date not in the past, time must be a slot,
  notes max 500) that returns field -> message
- A BookingRepository INTERFACE (create, takenTimes, listAll, remove) and a
  LocalBookingRepository using localStorage that refuses double bookings
- BookingForm component (accessible labels, errors under fields, taken slots
  disabled) and a BookingsPanel listing bookings with Cancel
- A toast for success/error
- Vitest + Testing Library tests for validation, the repository and the form
List the files and the tests you'll write.
```

Then *"Looks good, go ahead"*, and review the diff.

**What was built:**

```text
src/domain/booking.ts            types, TIME_SLOTS, SlotTakenError
src/domain/validation.ts         validateBooking()  ← pure function, easy to test
src/data/bookingRepository.ts    the interface       ← the important idea
src/data/localBookingRepository.ts
src/components/BookingForm.tsx, BookingsPanel.tsx, Toast.tsx
*.test.ts(x)                     15 tests
```

**Checks:** `npm test` (all green), then a manual run-through: submit empty (errors show), book a slot, try the same slot again (blocked).

**Lessons:**

- **Validation lives in `domain/`, not in the form.** The same rules can be reused by the database layer, and they're trivial to test.
- **The repository interface** means the UI never knows *where* data is stored. That pays off massively in step 3.
- TypeScript 7 rejected a shortcut (`constructor(private storage)`, "erasableSyntaxOnly"). The fix was a normal field. Tools have opinions; follow them.

---

## Step 3: Pick your data path (`step-3`)

**Goal:** the same app can store bookings in **localStorage**, **Supabase** or **Firebase**, chosen with one environment variable. Add logging and an error screen.

This is the choose-your-own-adventure step. Read [Module 10](./10-pick-your-data-path.md) to choose your route, then follow A, B or C.

**Prompt:**

```text
Plan first. Add two more implementations of BookingRepository:
SupabaseBookingRepository and FirebaseBookingRepository. Choose one at
start-up from VITE_DATA_BACKEND = local | supabase | firebase in ONE place
(src/data/index.ts). Validate env vars at start-up and show a friendly
setup screen listing missing variables. Load the Supabase/Firebase SDKs
with dynamic import() so local-mode users don't download them.
Security: the public may create bookings and see which TIMES are taken,
but never read names/emails. Write the Supabase SQL migration with RLS and
a taken_times() function, and firestore.rules with a slots collection.
Add a small structured logger (no personal data) and an ErrorBoundary.
```

**What was built:**

```text
src/lib/config.ts                     reads + validates env vars (tested)
src/lib/logger.ts                     structured logging, keeps recent entries
src/data/index.ts                     THE one place that picks the database
src/data/supabaseBookingRepository.ts + supabase/migrations/001_bookings.sql
src/data/firebaseBookingRepository.ts + firestore.rules
src/components/ErrorBoundary.tsx, ConfigErrorScreen.tsx, LocalModeBanner.tsx
.env.example
```

![Setup screen shown when environment variables are missing](./images/config-error-screen.png)

**Lessons:**

- **Bundle size is a real cost.** The first version imported both SDKs everywhere: a **954 kB** bundle. Switching to `import()` brought the main bundle down to **~238 kB** (75 kB gzipped); Firestore only loads for route B. Always look at the build output.
- **Fail fast, kindly.** Missing env vars produce a clear setup screen instead of a cryptic crash.
- **Security lives in the database**, not the front end. Anyone can open DevTools and call your database directly with your public key; RLS / security rules are what actually protect data.

---

## Step 4: Refactor and polish (`step-4`)

**Goal:** split `App.tsx` up, fix UX problems found by actually using the app, and get production-ready.

**How the problems were found:** by clicking through the app and taking screenshots. Two real issues showed up:

| Before | After |
|--------|-------|
| ![Before: time slots all struck through before a date is picked, and the sidebar stretches the full height](./images/ux-before-validation-errors.png) | ![After: slots only faded until a date is picked; sidebar sized to its content](./images/ux-after-validation-errors.png) |

1. Before picking a date, **every time slot was struck through**, so it looked fully booked. Now only *taken* slots are struck through (and announced as "(taken)" to screen readers).
2. The **sidebar stretched** to the form's height. Fixed with `items-start` on the grid.

And a real bug, found while filling the form for a screenshot:

![Bug: error messages still showing under fields that have been corrected](./images/bug-stale-errors.png)

3. **Error messages stayed after the field was fixed.** It was fixed the proper way: first a test that reproduced it (it failed ❌), then the fix (it passed ✅). See [Module 12](./12-bugs-and-logging.md).

**Prompt for the refactor:**

```text
Refactor without changing behaviour: move the landing sections out of
App.tsx into src/components/landing/ (SiteHeader, Hero, Features,
SiteFooter); move toast state into a useToast hook and booking loading into
useBookings; create pages/HomePage.tsx. App.tsx should only choose the page.
Run tests before and after. They must stay green.
```

**Also added in step 4:**

- `/anatomy` page, the visual dictionary from [Module 7](./07-frontend-vocabulary.md)
- Friendly dates ("Tue, 15 Dec 2026") using the visitor's locale
- `autoComplete` on name/email (browsers can fill them in)
- `robots.txt` and `llms.txt` (Lighthouse flagged robots.txt: on a single-page app, missing files return the app's HTML!)
- `vercel.json` with security headers ([Module 15](./15-security.md))
- `AGENTS.md`, `CLAUDE.md`, `.agents/skills.json` and the `add-booking-field` skill ([Module 6](./06-ai-skills.md))

![The finished booking flow: form filled, taken 10:00 slot struck through, 14:00 selected](./images/booking-form-filled.png)

![Success toast and the new booking in the owner panel](./images/booking-success-toast.png)

**Final checks:** 27 tests green, lint clean, build OK, Lighthouse **100** for Accessibility, Best Practices and SEO.

![Lighthouse scores: Accessibility 100, Best Practices 100, SEO 100](./images/lighthouse-scores.png)

---

## What a "sprint" looked like here

| Step | Plan | Build | Check | Commit |
|------|------|-------|-------|--------|
| 1 | Layout sketch | One prompt | Build, lint, look at mobile | `feat: step 1` |
| 2 | Plan mode, file list | Plan approved, built | 15 tests + manual run | `feat: step 2` |
| 3 | Module 10 decision | 3 adapters, config, logging | 23 tests, bundle size check, error screens | `feat: step 3` |
| 4 | Click through + screenshots | Refactor + fixes | 27 tests, Lighthouse | `feat: step 4` |

[Module 14](./14-sprints.md) turns this rhythm into a repeatable sprint process.

## 🧪 Exercise

1. Check out each tag and run the app. What changed?
2. Rebuild step 1 yourself from the prompt, in a new folder. Compare with the tag.
3. Find the **known issue** listed in `AGENTS.md` (booking a time that has already passed today). Don't fix it yet; that's Module 12.

**Next:** [Module 10: Pick your data path →](./10-pick-your-data-path.md)
