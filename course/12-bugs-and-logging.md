# 12. Bugs, debugging & logging

> **Goal:** find and fix bugs calmly with a repeatable method, write bug reports an AI can act on, and add logging so production problems leave clues.
> **Practice:** the `bug-hunt` branch has three planted bugs. Answers at the end.

Every app has bugs. Good builders aren't the ones without bugs; they're the ones with a **process**.

## The debugging loop

```text
1. Reproduce  →  2. Isolate  →  3. Understand  →  4. Test  →  5. Fix  →  6. Verify
```

| Step | Question | Example (SlotSnap stale errors bug) |
|------|----------|-------------------------------------|
| **Reproduce** | Can I make it happen on purpose? | Submit empty form → type a name → "Please enter your name" is still there |
| **Isolate** | Where exactly? What's the smallest case? | Only after a failed submit; any field |
| **Understand** | *Why* does it happen? | Errors are set on submit and never cleared when a field changes |
| **Test** | Can a test prove it? | "clears a field error as soon as the user edits that field": **fails** ❌ |
| **Fix** | Smallest change for the root cause | Clear that field's error inside `update()` |
| **Verify** | Test passes? Nothing else broke? | 27/27 tests pass ✅; checked in the browser |

This bug was real: found while taking screenshots for this course.

![Real bug: error messages still showing under corrected fields](./images/bug-stale-errors.png)

**Why write the test first?** It proves you understood the bug, proves the fix works, and stops the bug coming back silently later (a *regression*).

## Reading error messages

Errors look scary but follow a pattern: **what went wrong**, then **where**.

![A failing test in the terminal: expected "That date is in the past." but received undefined, at validation.test.ts line 34](./images/terminal-test-failure.png)

Read it like this:

1. **Which test?** `validateBooking > rejects a date in the past`
2. **What was expected vs received?** Expected the message `"That date is in the past."`, got `undefined` (no error at all)
3. **Where?** `validation.test.ts:34`, the line with the `^` pointer

So: *a date in the past is being accepted.* Now you know what to look for.

**Browser errors** look similar:

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'map')
    at BookingsPanel (BookingsPanel.tsx:22:20)
```

→ Something you called `.map` on was `undefined`, in `BookingsPanel.tsx` line 22. Usually data hasn't loaded yet or has a different shape than expected.

## Your debugging tools

| Tool | Open with | Use for |
|------|-----------|---------|
| **Console** | F12 → Console | Errors, warnings, log messages |
| **Elements** | Right-click → Inspect | Which classes/styles apply; why something's invisible |
| **Network** | F12 → Network | Failed requests (red), status codes (401/403 = permissions, 404 = wrong URL, 500 = server) |
| **Application** | F12 → Application | localStorage, cookies |
| **Terminal** | where `npm run dev` runs | Build errors, type errors |
| **Tests** | `npm test` | Proving behaviour |
| **git** | `git diff`, `git log`, `git bisect` | "It worked yesterday": what changed since? |

**`git bisect`** is magic for "it used to work": it binary-searches your commits to find the one that introduced a bug. Ask your AI to walk you through it the first time.

## Asking AI to fix a bug: the bug report template

Vague: *"the booking doesn't work, fix it"* → the AI guesses, often wrongly. Use this (it's also in the [prompt library](./appendix-prompt-library.md)):

```markdown
## Bug
<one sentence>

## Steps to reproduce
1. …
2. …

## Expected
…

## Actual
… (paste the FULL error message / screenshot)

## Environment
Local / production · browser · data route (A/B/C) · commit or tag

## What I've tried / suspect
…

## Instructions
Find the ROOT CAUSE and explain it before changing code.
Write a failing test that reproduces it, then make the smallest fix.
Run all tests and show me the real output.
```

**If the AI goes in circles** (third attempt, same bug): stop. `git restore .` to undo its attempts, start a **new session**, and give it the bug report plus what *didn't* work.

## Logging: leave clues for future you

When a customer says "it didn't work" in production, you can't press F12 on their computer. Logs are how you find out what happened.

SlotSnap's tiny logger ([`src/lib/logger.ts`](../sample-app/src/lib/logger.ts)) writes **structured** entries: a timestamp, a level, an **event name** and **context**:

```ts
logger.info('booking.created', { date: booking.date, time: booking.time })
logger.error('supabase.create_failed', { code: error.code, message: error.message })
```

```text
[2026-12-08T14:01:30.234Z] INFO booking.created { date: '2026-12-15', time: '10:00' }
```

### Log levels

| Level | When | In production? |
|-------|------|----------------|
| `debug` | Detailed step-by-step info while developing | ❌ off |
| `info` | Normal important events ("booking created") | Usually off in the browser |
| `warn` | Something odd but handled ("corrupted local data ignored") | ✅ |
| `error` | Something failed ("could not save booking") | ✅ always |

### Logging rules

- ✅ **Event names** you can search: `area.what_happened` (`booking.created`, `supabase.list_failed`)
- ✅ **Ids, dates, error codes**, which browser/route
- ❌ **Never** passwords, tokens, API keys, full card numbers
- ❌ **Avoid personal data** (names, emails, notes). SlotSnap logs the date and time of a booking, not who made it
- ❌ Don't log inside tight loops (noise and cost)
- ❌ Never swallow errors silently: `catch {}` with nothing inside hides bugs forever

### When things crash: the error boundary

React's **error boundary** catches a crash and shows a friendly screen instead of a blank white page. SlotSnap's also logs the crash and offers **Copy details** (the recent log entries, URL and browser) so a customer can send you something useful. Try it in development with <http://localhost:5173/?crash>:

![SlotSnap's error screen with Reload and Copy details buttons](./images/error-boundary.png)

### Going further in production

The browser console only helps when *you* are the user. For real customers, send errors somewhere you can see them:

| Tool | What it does |
|------|-------------|
| [Sentry](https://sentry.io) | Error tracking with stack traces, browser info, release tracking (free tier) |
| Vercel Logs / Observability | Logs from serverless functions and deployments |
| Supabase **Logs** / Firebase **Cloud Logging** | Database, auth and API logs, great for permission errors |

A good first step: ask your AI to *"send logger.error entries to Sentry, without personal data."*

## How much can you trust your tests?

AI writes tests quickly, and AI-written tests have a known weakness: **coding models are trained to make the suite pass**, so they tend to test the inputs the code already handles. "All 30 tests pass" and "100% coverage" only mean the code ran with the inputs *someone picked*. Bugs hide in the inputs nobody picked: zero, empty, very long, the day boundary, the last item.

Daniel Moka's *Formal Verification 101* ([craftbettersoftware.com](https://craftbettersoftware.com)) sorts testing into five levels:

| Level | What checks the code | Use it for |
|-------|----------------------|------------|
| 1. **Example tests** (unit, integration, end-to-end) | Inputs you or your AI chose | Everything. Cheap, fast, readable |
| 2. **Property tests** | A rule checked against hundreds of generated inputs | Validation, parsing, money maths, sorting |
| 3. **Bounded checking** | A tool checks *every* input up to a size limit | Low-level size and offset maths |
| 4. **Full proof** | A tool proves the rule for every input | Auth rules, ledgers, crypto |
| 5. **Design checking** | A model checker tries every order of steps | Retries, queues, webhooks, double payments |

Most apps need levels 1 and 2. Levels 3–5 are for code where one bug costs real money or real trust, and they need specialist tools (Kani, Verus, Dafny, TLA+).

### Level 2 in SlotSnap: property tests

SlotSnap now has property tests ([`validation.property.test.ts`](../sample-app/src/domain/validation.property.test.ts)) using [fast-check](https://fast-check.dev). Instead of "the name `Sam` is accepted", each test states a **rule**, and fast-check tries hundreds of random inputs:

```ts
it('rejects every name longer than the maximum', () => {
  fc.assert(
    fc.property(lettersOfLength(LIMITS.nameMax + 1, LIMITS.nameMax * 3), (name) => {
      expect(validateBooking(valid({ name }), NOW).name).toBeDefined()
    }),
    { examples: [['a'.repeat(LIMITS.nameMax + 1)]] }, // always try the boundary
  )
})
```

The other rules: every in-range name is accepted, every time that isn't an offered slot is rejected, every past date is rejected while today and future dates are accepted, and **no input in any field crashes the validator**. When a property fails, fast-check *shrinks* the input to the smallest one that breaks it, which makes a perfect bug report.

> We hit a classic trap writing these. A generator filtered random strings down to "longer than 80 characters", but fast-check makes short strings by default, so it almost never found one and the test hung. Generate the input you want (`minLength: 81`) instead of filtering for it.

Ask your AI: *"Write property tests for `validateBooking` with fast-check. State each rule in plain English first, include the boundary values as explicit examples, and don't filter for rare inputs."*

### Testing the tests: mutation testing

**Mutation testing** plants one small bug at a time (`>=` becomes `>`, a condition is deleted) and reruns your tests. If the tests still pass, that "mutant" survived: a real bug your suite would let through. For JavaScript and TypeScript the tool is [Stryker](https://stryker-mutator.io):

```bash
npm install -D @stryker-mutator/core @stryker-mutator/vitest-runner
npx stryker run --testRunner vitest --mutate src/domain/validation.ts
```

Start with one business-critical file (money, permissions, data writes), not the whole repo. Daniel Moka's [`mutation-testing` skill](https://github.com/dmoka/skills/tree/main/skills/mutation-testing) walks an AI agent through the whole loop: baseline, one module, explain each survivor in plain words, then add the missing tests.

### We tested SlotSnap's tests: 3 out of 5

We used the `plant-mutant.sh` script from Daniel Moka's [`property-testing` skill](https://github.com/dmoka/skills/tree/main/skills/property-testing) to plant five small bugs in SlotSnap's validator, one at a time. Each was a one-character change, and the script restores the file every time:

| Planted bug | Example tests (before) | Property tests (before) | After adding boundary tests |
|-------------|:---:|:---:|:---:|
| An 80-character name is rejected (`>` → `>=`) | ❌ missed | ❌ missed | ✅ caught |
| A 2-character name is rejected (`<` → `<=`) | ❌ missed | ✅ caught | ✅ caught |
| Today counts as "in the past" | ✅ caught | ✅ caught | ✅ caught |
| 500-character notes are rejected (`>` → `>=`) | ❌ missed | ❌ missed | ✅ caught |
| The time check is inverted | ✅ caught | ✅ caught | ✅ caught |

Every test was green, and two real bugs would still have shipped. Every miss sat **exactly on a limit**. The property tests missed the 80-character name because random lengths between 2 and 80 almost never land on exactly 80. The fix was to add the boundaries as explicit cases (`'a'.repeat(80)` accepted, `'a'.repeat(81)` rejected, and the same for notes). Now every planted bug turns the tests red, in both suites.

Try it on your own code:

```bash
# plant one bug, run the tests, restore the file: KILLED is good, SURVIVED means a gap
bash plant-mutant.sh src/domain/validation.ts 19 '>' '>=' -- npx vitest run src/domain/validation.test.ts
```

### "Don't unit tests just lock in bad code?"

Sometimes, yes. It's a fair worry, and it happens in two ways:

1. **Tests written from the code instead of from the requirement.** Ask an AI to "write tests for this file" and it reads the code and asserts *what the code does*, bugs included. Those tests don't check the code; they freeze it. (Testers call these *characterisation tests*. They're useful as a safety net before changing legacy code, as long as you know that's what they are.)
2. **Tests tied to *how* the code works instead of *what* it does.** Tests that mock your own internal functions, or snapshot whole components, break whenever you restructure, even when the behaviour is identical. Then refactoring feels like fighting the tests, and people stop refactoring.

Good tests lock in **behaviour**, the rules a customer would recognise ("an 80-character name is accepted"), and leave the implementation free to change. That's exactly what makes the refactoring in [Module 13](./13-principles.md) safe.

How to keep your tests honest:

| Do | Because |
|----|---------|
| Write the rule **before** the code (TDD), or at least before reading the code | The expected value comes from the requirement, not from today's behaviour |
| Ask the AI: *"Write tests for these rules **without reading** `src/domain/validation.ts`. Include the exact limits."* | Stops it copying the code's bugs into the tests |
| Test through the public behaviour: the function's inputs and outputs, or what the user sees on screen (Testing Library) | Restructuring doesn't break the tests; changing behaviour does |
| Mock only at system boundaries (network, database, clock), never your own functions | Mocks of internals lock in the structure |
| When a test fails, ask **"which one is wrong, the test or the code?"** and answer from the requirement | Never let anyone (or any AI) just update the expected value to make it pass |
| Prove tests can fail: plant a bug (above) or run mutation testing | A test that can't fail is decoration |
| Delete tests that only pin implementation details when you refactor | Keep the behaviour tests green throughout instead |

Both failure modes happened while building this course:

- **Changing the test to fit the code.** A date-format test expected one format, and the browser's formatter produced `Tue, 15 Dec 2026`. We changed the test to match the code. That was right here, because the actual format was fine and our guess was wrong, but it's exactly the moment tests get bent around code. Decide from the requirement, not from wanting green.
- **Green tests, broken behaviour.** Every test passed while the booking form kept showing old error messages after you'd fixed a field (we found it by clicking through, in [Module 9](./09-build-along.md)). The fix started with a failing test that described the *expected* behaviour, and only then changed the code.

### Four guards against an AI "cheating" to green

An agent under pressure to make checks pass may weaken the rule or skip the hard case. Put four guards between the agent and the merge:

1. **Your rule:** you write (or approve) what must be true; the agent reads it.
2. **A hook** that blocks edits weakening tests (deleting assertions, adding `.skip`).
3. **CI** that fails the PR when any check fails ([Module 17](./17-after-launch.md)).
4. **Plant a bug and make sure CI turns red.** If it stays green, your tests are too weak. Try it on the `bug-hunt` branch below: after you find each planted bug, check whether a test would have caught it, and add one if not.

---

## 🐞 Bug hunt

```bash
git switch bug-hunt
cd sample-app && npm test && npm run dev
```

Three bugs are planted:

1. **One breaks a test.** Read the failure carefully.
2. **One only shows when you use the app.** Make a booking, then try booking the *same time* on a *different* date.
3. **One is purely visual.** Scroll to the form. Something's missing.

![Spot the bug: the booking form with no visible submit button](./images/bug-hunt-spot-the-bug.png)

Use the loop: reproduce → isolate → understand → **test** → fix → verify. Try writing a bug report for #2 and give it to your AI.

Also in the main branch, a **real known issue** listed in `AGENTS.md`:

4. **You can book a time earlier today that has already passed** (e.g. 09:00 when it's 15:00).

Come back to `main` with `git switch main` when you're done.

<details>
<summary><strong>Bug hunt answers (try first!)</strong></summary>

**Bug 1: date validation off by one month.**
`src/domain/booking.ts` → `toLocalISODate` uses `now.getMonth()` without `+ 1`. JavaScript months start at **0** (January = 0), so "today" was calculated as a month earlier and past dates were accepted. The test `rejects a date in the past` caught it.
*Fix:* `String(now.getMonth() + 1).padStart(2, '0')`. *Lesson:* run the tests; read expected vs received.

**Bug 2: booking a time blocks that time on every date.**
`src/data/localBookingRepository.ts` → the clash check uses `||` (OR) instead of `&&` (AND): `b.date === input.date || b.time === input.time`. **No test caught it**, because none booked the same time on two different dates.
*Fix:* use `&&`, **and add the missing test**: "allows the same time on different dates". *Lesson:* passing tests don't prove there are no bugs; every bug you find should leave a new test behind.

**Bug 3: the Confirm booking button is invisible.**
`src/components/BookingForm.tsx` → `bg-brand-60` instead of `bg-brand-600`. Tailwind ignores class names it doesn't know, so the button has white text on no background. Inspecting the element shows the class with no matching style; `getComputedStyle` shows `background-color: rgba(0, 0, 0, 0)`.
*Fix:* `bg-brand-600`. *Lesson:* for visual bugs, Inspect first. (Ask your AI to add a test that the submit button is visible, or rely on a visual regression tool.)

**Issue 4: past times today can be booked.**
`validateBooking` only compares *dates*. *Fix idea:* if `date === today`, reject times earlier than now (plus a buffer), and grey them out in the form. Write the test first with a fixed `now`, like the existing validation tests do.

</details>

**Next:** [Module 13: Principles: patterns, refactoring, UI/UX →](./13-principles.md)
