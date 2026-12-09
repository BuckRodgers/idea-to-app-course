# 13. Principles: patterns, refactoring & UI/UX

> **Goal:** know the handful of principles that keep an AI-built app maintainable, recognise when it's time to refactor, and apply basic UI/UX heuristics.

AI can produce a lot of code very quickly. Without principles, it quickly becomes code that nobody, including the AI, can safely change. You don't need to memorise computer science; you need to recognise a few shapes and smells.

## Core principles in plain English

| Principle | Means | SlotSnap example |
|-----------|-------|------------------|
| **KISS**: Keep it simple | The simplest thing that works | Two pages don't need a routing library; `App.tsx` checks the URL |
| **YAGNI**: You aren't gonna need it | Don't build for imagined futures | No multi-staff support until someone needs it |
| **DRY**: Don't repeat yourself | One source of truth for each rule | Validation rules live in `validation.ts` only, not copied into the form |
| **Separation of concerns** | Each part does one kind of job | `domain/` (rules) · `data/` (storage) · `components/` (UI) |
| **Single responsibility** | A file/function has one reason to change | `Toast.tsx` only shows messages |
| **Fail fast** | Catch problems early with clear messages | `config.ts` checks env vars at start-up |
| **Immutability** | Create new values instead of changing existing ones | `setValues(prev => ({ ...prev, [field]: value }))` |

> DRY has a twin warning: **don't abstract too early.** Two similar bits of code is fine. Three is a pattern worth extracting (the *rule of three*).

## Patterns worth knowing

A **pattern** is a proven shape for solving a common problem. Naming them helps you talk to your AI: *"use the repository pattern"* is a complete instruction.

### Repository pattern (the big one in SlotSnap)

The UI talks to an **interface**, never to the database directly:

```ts
export interface BookingRepository {
  create(input: NewBooking): Promise<Booking>
  takenTimes(date: string): Promise<string[]>
  listAll(): Promise<Booking[]>
  remove(id: string): Promise<void>
}
```

Three implementations (local, Supabase, Firebase) all fulfil it. Benefits you've already seen: **swap databases by changing one env var**, **test the UI with a fake**, and keep database quirks (snake_case columns, Postgres error codes) out of components.

### Other patterns in SlotSnap

| Pattern | Where | Why |
|---------|-------|-----|
| **Pure functions** for business rules | `validateBooking(input, now)` | Same input → same output; trivial to test (note `now` is passed in, not read inside) |
| **Dependency injection** | `BookingForm` receives `repository` as a prop | Tests pass in a local repository; production passes the real one |
| **Custom hooks** | `useToast`, `useBookings` | Reusable state logic, out of the page component |
| **Composition** | `HomePage` = `SiteHeader` + `Hero` + `Features` + … | Small pieces assembled, each easy to read |
| **Error boundary** | `ErrorBoundary.tsx` | One place to handle crashes |
| **Config object** | `config.ts` | Environment read once, validated, typed |
| **Factory** | `createRepository(config)` | One place decides which implementation to build |

## Refactoring: changing structure, not behaviour

**Refactoring** means improving the *structure* of code without changing *what it does*. Tests are what make it safe: green before, green after.

### Smells: signs it's time

| Smell | Looks like | Typical refactor |
|-------|-----------|------------------|
| **Big file** | A component over ~200–300 lines; `App.tsx` doing everything | Extract components / hooks |
| **Long function** | Over ~50 lines, lots of `if`s | Split into named helper functions |
| **Deep nesting** | `if` inside `if` inside `map` inside `if` | Early returns, extract functions |
| **Copy-paste** | The same block in 3+ places | Extract a component or function |
| **Shotgun surgery** | One small change needs edits in 7 files | Centralise (or write a skill, as with `add-booking-field`) |
| **Magic values** | `4000`, `'#4f46e5'` scattered around | Named constants, design tokens |
| **Mixed concerns** | A component that fetches, validates *and* renders | Move fetching to the repository/hook, rules to `domain/` |
| **Fear** | "I don't want to touch that file" | Add tests first, then refactor in small steps |
| **AI keeps breaking it** | The same area causes repeated bugs | Usually a structure problem, not a prompt problem |

### When to refactor (and when not to)

| ✅ Refactor | ❌ Don't refactor |
|------------|------------------|
| **Before** adding a feature to a messy area ("make the change easy, then make the easy change") | During a production emergency (fix first, tidy later) |
| When you hit the **rule of three** | Code that works, rarely changes and isn't in your way |
| In a planned **maintenance sprint** every 3–4 sprints ([Module 14](./14-sprints.md)) | Without tests covering the area (write them first) |
| When a file crosses your size limit | Mixed in with a feature in the same commit |
| When onboarding a new person (human or AI) is getting harder | Because a new framework came out |

**The boy-scout rule:** leave each file a little tidier than you found it (rename a confusing variable, extract one function). Small, continuous tidying beats a giant rewrite.

### How SlotSnap's step 4 refactor was done

1. Confirm tests are green (`npm test`).
2. Ask for **behaviour-preserving** changes only, in one area at a time:
   *"Move the hero section from App.tsx into components/landing/Hero.tsx. No visual or behaviour changes."*
3. Run tests and click through after each move.
4. Commit each refactor **separately** from features (`refactor: extract Hero component`).

Result: `App.tsx` went from 188 lines doing everything to 23 lines that only choose a page.

> **From the author:** refactoring is something you don't see. It's ordering the code so parts can be reused or switched out. Say your chat system is kept separate from the rest of your code: when a better chat system comes along, the switch is easy and not many lines change. The more lines of code that change, the more likely something breaks, and refactoring with clean-code principles reduces that risk.
>
> It can also be painful. A refactor can take a couple of weeks or more, depending on how big the project is and how far down the rabbit hole it goes. It feels like you're accomplishing nothing while features pile up. On cheaper AI memberships I'd use up my tokens halfway through the day and have to wait a day or two to continue, and when the context gets too big, the AI has difficulty remembering everything. So I write **refactoring plans and do them in phases**.

## UI/UX principles

**UI** (user interface) is how it looks. **UX** (user experience) is how it *works and feels*. Users judge both in seconds.

### Ten heuristics (adapted from Jakob Nielsen's usability heuristics)

| # | Heuristic | SlotSnap example |
|---|-----------|------------------|
| 1 | **Show what's happening** | "Booking…" on the button while saving; a toast on success |
| 2 | **Speak the user's language** | "Tue, 15 Dec 2026", not `2026-12-15` |
| 3 | **Let people undo / escape** | Cancel button; toasts can be dismissed |
| 4 | **Be consistent** | One primary button style everywhere (`brand-600`) |
| 5 | **Prevent errors** | Taken slots are disabled; date picker blocks past dates |
| 6 | **Recognition over recall** | Show available times instead of asking people to type one |
| 7 | **Flexible for experts** | Keyboard works throughout; autofill for name/email |
| 8 | **Minimal design** | One CTA per section, short copy |
| 9 | **Help people recover from errors** | Error text says what to do: "Please choose a time." |
| 10 | **Help when needed** | "Pick a date first." hint under the times |

### Real UX fixes from SlotSnap

| Before | After |
|--------|-------|
| ![Before: slots look crossed out before a date is picked](./images/ux-before-validation-errors.png) | ![After: slots only faded until a date is chosen](./images/ux-after-validation-errors.png) |

- **Misleading state:** every slot looked "taken" (struck through) before a date was even chosen. Now only *taken* slots are struck through.
- **Stale errors:** errors stayed after the field was fixed ([Module 12](./12-bugs-and-logging.md)).
- **Layout:** the sidebar stretched to the form's height, leaving an awkward empty box.

None of these showed up in the code. They showed up by **using the app**. Click through every flow yourself, on a phone too, before calling a feature done.

### Accessibility basics (non-negotiable)

- Every input has a **label** (`<label htmlFor="email">`)
- Errors are linked to fields (`aria-invalid`, `aria-describedby`)
- Everything works with the **keyboard** (Tab, Enter, Space) and focus is **visible**
- **Colour contrast** is sufficient; never rely on colour alone (SlotSnap's taken slots are struck through, not just faded)
- Buttons are `<button>`, links are `<a>`
- Run Lighthouse: SlotSnap scores 100 for accessibility

### Mobile first

Most of your users' first visit will be on a phone. Design the phone layout first; then widen it with `sm:`/`md:` ([Module 8](./08-tailwind-basics.md)). Test with DevTools' device toolbar (Ctrl+Shift+M) *and* a real phone.

## Keeping code maintainable: a checklist

- [ ] Folders by purpose (`domain`, `data`, `components`, `hooks`, `pages`, `lib`)
- [ ] Files under ~300 lines; functions under ~50 lines
- [ ] Business rules in pure, tested functions
- [ ] One place for each decision (which database, which colours, which env vars)
- [ ] Tests for every feature and every bug fixed
- [ ] `AGENTS.md` up to date
- [ ] Refactors committed separately from features
- [ ] Lint and type-check clean

## 🧪 Exercise

1. `BookingForm.tsx` is 157 lines, just over the ~150-line guideline in SlotSnap's own `AGENTS.md`. Ask your AI to *suggest* (not do) one refactor (e.g. extract a `TimeSlotPicker` component or a `useBookingForm` hook), and judge whether it's worth doing now.
2. Review your own app against the 10 heuristics. Write down 3 improvements.
3. Do a keyboard-only run-through of SlotSnap's booking flow.

**Next:** [Module 14: Planning sprints →](./14-sprints.md)
