# SlotSnap: instructions for AI coding assistants

This file is read by AI tools (Claude Code via CLAUDE.md, and Antigravity CLI
and others that read AGENTS.md directly). Keep it short, true and up to date: it is the project's "onboarding doc".

## What this is
A one-page booking site for coaches. Vite + React 19 + TypeScript + Tailwind CSS v4.
Data goes through ONE interface, `BookingRepository` (src/data/bookingRepository.ts), with three
adapters: local (localStorage), Supabase, Firebase. `VITE_DATA_BACKEND` picks one in src/data/index.ts.

## Commands
- `npm run dev`: dev server on http://localhost:5173
- `npm test`: Vitest unit and component tests (must pass before every commit)
- `npm run lint`: oxlint
- `npm run build`: type-check and production build

## Folder map
- src/domain/: business rules (types, validation). No React, no database code.
- src/data/: repository interface + adapters. The ONLY place that talks to a database.
- src/components/: UI pieces. src/components/landing/: marketing sections.
- src/hooks/: reusable React state (useToast, useBookings).
- src/pages/: whole pages (HomePage, AnatomyPage).
- src/lib/: config, logger, formatting helpers.
- supabase/migrations/: SQL, including Row Level Security. firestore.rules: Firebase security.

## Rules
1. Plan first. For anything bigger than a one-file change, describe the plan and wait for "go".
2. Small steps. One feature or fix per change; run `npm test && npm run lint` after each.
3. New behaviour needs a test. Bug fixes start with a failing test that reproduces the bug.
4. UI never imports Supabase or Firebase. Go through BookingRepository.
5. Never put secrets in VITE_ variables: they are shipped to every browser.
6. Never log personal data (names, emails, notes). Log ids, dates and error codes.
7. Changing a booking field? Update domain, validation, ALL three adapters, the SQL migration,
   firestore.rules and the tests. Use the `add-booking-field` skill.
8. Tailwind: use the brand-* colour tokens in src/index.css, not raw hex values.
9. Keep components under ~150 lines and files under ~300; split when they grow.

## Known issues (left in on purpose as course exercises)
- You can book a time earlier today that has already passed (course Module 12, exercise 4).
