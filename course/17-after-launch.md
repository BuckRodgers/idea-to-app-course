# 17. After launch: shipping without upsetting customers

> **Goal:** keep improving a live product, every week, without breaking things for the people paying for it.
> **Before this:** [4b. Version control with GitHub](./04b-github-version-control.md) and [16. Launch](./16-launch.md).

Before launch, a broken build annoys only you. After launch, it interrupts someone booking a client, on their phone, between meetings. Nothing about building changes, except **how changes reach customers**.

> **From the author:** deploys can get problematic. I've had a few times when the app was deployed and simply didn't work. It's always a stressful moment, and finding out why can be a hairy experience. My advice: never deploy when your app is used most. Know when your quiet time is, test your deploys, and put up guardrails so you know it's working as well as you can tell.

## The pipeline

```text
branch ─► pull request ─► CI checks ─► preview URL ─► merge ─► production ─► watch
            (4b)          (robot)      (you click)    (you)    (Vercel)      (logs, inbox)
```

Each stage catches a different kind of problem:

| Stage | Catches | Who |
|-------|---------|-----|
| **CI** | Broken tests, type errors, lint, build failures, known-vulnerable packages | A robot, on every push |
| **Preview deployment** | "It works but looks wrong", mobile layout, real browser behaviour | You (and maybe a friendly customer) |
| **Review** | Logic mistakes, security holes, scope creep | You + a second AI |
| **Post-deploy watch** | Things only real data and real users trigger | Logs, error alerts, your inbox |

## CI: the robot that checks every change

**Continuous integration (CI)** runs your checks automatically on every pull request and every push to `main`. If a check fails, the PR shows a red ✗ and (with [branch protection](./04b-github-version-control.md#protect-main)) can't be merged.

This repo's CI is [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). The important part:

```yaml
on:
  pull_request:          # every PR
  push:
    branches: [main]     # and every merge to main

concurrency:             # a newer push cancels the older run
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  sample-app:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: sample-app
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 24, cache: npm, cache-dependency-path: sample-app/package-lock.json }
      - run: npm ci                          # exact versions from package-lock.json
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - run: npm audit --audit-level=high    # fail on known high/critical vulnerabilities
```

![GitHub Actions run for PR #1: both jobs passed in 38 seconds](./images/github-ci-checks.png)

### Why the robot and not "I ran the tests"

- It runs on a **clean machine**, so "works on my laptop" problems (a file you forgot to commit, a package only installed globally) show up.
- It runs **every time**, including the "tiny" change at 11 p.m. you would have skipped.
- It checks the AI: *"all tests pass"* in a chat is a claim; a green check is evidence.

### It found a real problem straight away

When we added `npm audit` to CI, it failed: `firebase` pulled in an old `@grpc/grpc-js` with known high-severity vulnerabilities. The fix was a one-line `overrides` entry in `sample-app/package.json` forcing a patched version. Without CI, nobody would have looked.

### Ask your AI to set it up

> *"Add a GitHub Actions workflow that runs on pull requests and pushes to main: npm ci, lint, test, build and npm audit --audit-level=high. Use the Node version from our project, cache npm, and cancel superseded runs. Then open a PR so I can see it run."*

### Keep dependencies fresh, safely

[`.github/dependabot.yml`](../.github/dependabot.yml) opens **one grouped PR per week** with minor and patch updates. CI tests it; you merge when green. Major versions come as separate PRs. Read their changelog, or ask your AI to: *"Summarise the breaking changes between Vite 7 and 8 that affect this project."* [Module 4c](./04c-npm-and-versions.md#updating-dependencies-when) has the full "when and how" for updates.

## CD: Vercel deploys, CI guards

**Continuous deployment (CD)** means every merge to `main` goes live automatically. Vercel does this when you connect your GitHub repo:

- Every PR gets its own **preview URL**: a real deployment of that branch. Click through it on your phone before merging.
- A merge to `main` deploys to **production**.
- Each deployment is kept, so you can **roll back** (see below).

CI and Vercel run side by side. Branch protection is what ties them together: nothing reaches `main` (and therefore production) unless CI is green.

### Separate data for previews

⚠️ By default, a preview deployment uses whatever environment variables you give it. If those point at your **production database**, testing a preview creates real bookings for real customers.

| Route | Safe setup |
|-------|------------|
| A: Supabase | A second Supabase project for development and previews (or Supabase branching). In Vercel, set the **Preview** environment variables to that project. |
| B: Firebase | A second Firebase project (`my-app-dev`). Same idea: preview env vars point at it. |
| C: Local | Nothing to do: data never leaves the browser. |

## Deploying without irritating customers

### 1. Ship small and often

A 20-line change that breaks is easy to spot and undo. A two-week bundle of 40 changes that breaks is a crisis. Aim for several small deploys a week over one big monthly release.

### 2. Pick your moment

- Deploy when **you can watch for an hour** afterwards, not just before a flight, a weekend or bed.
- Avoid your customers' busiest hours. For a coaching booking tool that might be Monday morning; check your analytics.
- "No deploys on Friday afternoon" is a cliché because it's true.

### 3. Database changes: expand, then contract

Code can be rolled back in seconds. **Data can't.** And during a deploy, old and new versions of your app run at the same time (old tabs keep running old code). So never change the database in a way the *currently live* code can't handle.

Renaming `client_name` to `full_name`, the safe way:

| Deploy | Database | App code |
|--------|----------|----------|
| 1. **Expand** | Add `full_name` (nullable) | Writes **both** columns, reads `client_name` |
| 2. **Migrate** | Copy old values into `full_name` | Reads `full_name`, still writes both |
| 3. **Contract** (a week later) | Drop `client_name` | Uses only `full_name` |

The same applies to Firestore documents and Firestore rules, and to anything stored in `localStorage` (SlotSnap's key is versioned, `slotsnap.bookings.v1`, for exactly this reason).

Ask your AI: *"I want to rename this column. Plan it as expand/migrate/contract so the live app never breaks, one PR per step."*

### 4. Don't break open tabs

After a deploy, someone who opened your app an hour ago still has the old version. When they click something that loads code lazily, their browser asks for an old file (`index-a1b2.js`) that the new deploy replaced. The result is a blank screen or an error.

SlotSnap now handles this. [`src/lib/staleDeploy.ts`](../sample-app/src/lib/staleDeploy.ts) listens for Vite's `vite:preloadError` event and **reloads the page once** to fetch the new version, with a guard against endless reload loops:

```ts
window.addEventListener('vite:preloadError', (event) => {
  if (sessionStorage.getItem(RELOAD_FLAG)) return   // already tried: let the error screen show
  sessionStorage.setItem(RELOAD_FLAG, '1')
  event.preventDefault()
  window.location.reload()
})
```

It's covered by tests (`staleDeploy.test.ts`): it reloads once, doesn't loop, and can recover again after a successful start. Some hosts also offer "skew protection" that keeps old files available for a while after a deploy; check yours.

> We met this bug ourselves while building this course: a preview server kept serving an old page after a rebuild, and every script it asked for returned 404.

Also: don't make customers lose work. If a form might be half-filled when you deploy, the reload-once approach is fine for SlotSnap's short form. For long forms, save drafts to `localStorage`.

### 5. Hide unfinished work behind a flag

A **feature flag** lets you merge and deploy code that customers can't see yet:

```ts
// simplest version: an environment variable
const SHOW_OWNER_DASHBOARD = import.meta.env.VITE_FEATURE_OWNER_DASHBOARD === 'true'
```

Turn it on in Preview first, then for yourself in production, then for everyone. If it misbehaves, switch it off without a code deploy. (Dedicated tools such as PostHog or LaunchDarkly add per-user rollout; you don't need them on day one.)

### 6. Know how to roll back before you need to

| What broke | Undo |
|------------|------|
| Front-end code | Vercel → Deployments → pick the last good one → **Instant Rollback** (seconds). Then fix forward with a `git revert` PR. |
| Environment variable | Change it back in Vercel and **redeploy** (env changes only apply to new deployments). |
| Database migration | No undo button. Write a new migration that reverses it, which is why step 3 matters. Take a backup or export before risky migrations. |
| Firestore / Supabase rules | Redeploy the previous rules file from git. |

Practise a rollback once on a quiet day, so that the real one isn't your first time.

### 7. Watch after every deploy

The 10-minute post-deploy check:

1. Open production on your phone and complete the **main journey** (for SlotSnap: book a session).
2. Check logs for new errors: Vercel → Logs, Supabase → Logs, Firebase → console.
3. If you use error tracking (for example Sentry, free tier), check for a spike.
4. Keep an eye on your support inbox for the next hour.

A free **uptime monitor** (UptimeRobot, Better Stack and similar) emails you if the site goes down, before a customer does.

## Tell people what changed

Customers hate **surprises**, not changes.

| Change | How to tell them |
|--------|------------------|
| Bug fix, small polish | Nothing, or a line in the changelog |
| New feature | Changelog plus a small "New" badge or one-time tip in the app |
| Something moved or works differently | In-app notice **before** and on the day, plus email |
| Price, data or terms change | Email with notice (check your terms and local law for the required period) |
| Planned downtime | Email and an in-app banner in advance, scheduled for your quietest hour |

Keep a public **changelog** (a page on your site, or GitHub Releases: `gh release create v1.4.0 --generate-notes`). Ask your AI to draft entries from merged PRs, in customer language: *"Turn these PR titles into a changelog entry for coaches, not developers."*

## Running a live product: the weekly rhythm

| When | What |
|------|------|
| **Daily (10 min)** | Support inbox, error alerts, uptime |
| **Every PR** | CI green, preview checked, AI review, the security checks from [Module 15](./15-security.md) |
| **Weekly** | Merge the Dependabot PR; triage new issues: bug, feature or "no" |
| **Every sprint** | Plan from customer feedback, not just your ideas ([Module 14](./14-sprints.md)); ship a changelog entry |
| **Every 3–4 sprints** | A refactor/maintenance sprint ([Module 13](./13-principles.md)), and test a rollback |
| **Quarterly** | Security review, backup restore test, check your costs and pricing |

### Triage bugs by customer impact

| Severity | Example | Response |
|----------|---------|----------|
| **P1: can't use the product** | Nobody can book | Drop everything; roll back first, debug second |
| **P2: a core feature is broken for some** | Bookings fail on Safari | Fix this week |
| **P3: annoying, with a workaround** | Wrong date format | Next sprint |
| **P4: cosmetic** | Misaligned icon | Backlog |

Reply to the customer who reported it, then **tell them when it's fixed**. Few things build loyalty faster.

## 🧪 Exercise

1. Add CI to your project (use the prompt above) and make it a required check on `main`.
2. Turn on Dependabot with a weekly grouped schedule.
3. Point your Vercel **Preview** environment at a separate dev database.
4. Do a practice rollback on Vercel, then roll forward again.
5. Write your first changelog entry.

**Next:** back to the [Prompt library](./appendix-prompt-library.md), or start your next sprint.
