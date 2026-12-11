# 4c. npm, scripts and versions

> **Goal:** know what `npm`, `npx`, `npm run dev` and `npm run build` actually do, read a `package.json`, understand version numbers like `^19.3.1`, and know **when and how to update** your dependencies and your own app.
> **Before this:** [Module 4](./04-workstation.md) (Node installed) and [Module 4b](./04b-github-version-control.md) (branches and PRs).

Your AI will run these commands for you all day. You don't need to type them from memory, but you do need to know what they mean, so you can tell a safe command from a risky one and read what comes back.

## The five pieces

| Piece | What it is | Analogy |
|---|---|---|
| **Node.js** | Runs JavaScript outside the browser. Your tools (Vite, Vitest, the AI CLIs) are Node programs. | The engine |
| **npm** | Comes with Node. Downloads packages (other people's code) and runs your project's scripts. | The app store + the start button |
| **`package.json`** | Your project's list of packages and scripts. You commit it. | The shopping list |
| **`package-lock.json`** | The *exact* version of every package (and every package *they* use) that was installed. You commit it. | The receipt |
| **`node_modules/`** | The downloaded packages themselves. Huge, rebuilt from the two files above. **Never commit it.** | The groceries |

If `node_modules` ever gets weird, you can delete it and run `npm install` again. Everything you need to rebuild it is in `package.json` and `package-lock.json`.

## Reading SlotSnap's `package.json`

This is the real file from [`sample-app/package.json`](../sample-app/package.json), shortened:

```json
{
  "name": "sample-app",
  "private": true,
  "version": "0.0.0",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^19.3.1",
    "firebase": "^13.4.0"
  },
  "devDependencies": {
    "typescript": "~7.0.2",
    "vite": "^8.4.0",
    "vitest": "^5.1.2",
    "jsdom": "^29.1.1"
  },
  "overrides": {
    "@grpc/grpc-js": "^1.14.7"
  }
}
```

| Field | Meaning |
|---|---|
| `private: true` | Stops you from accidentally publishing your app to the public npm registry. Keep it. |
| `version` | Your app's version. SlotSnap is still `0.0.0`; see [Versioning your own app](#versioning-your-own-app). |
| `scripts` | Named commands. `npm run build` runs `tsc -b && vite build`. |
| `dependencies` | Code that ends up in the app your customers load (React, the database client). |
| `devDependencies` | Tools that only run on your machine or in CI (TypeScript, Vite, the test runner). They never reach a customer's browser. |
| `overrides` | Forces a version of a package *deep inside* another one. SlotSnap uses it to patch a security hole in a package Firebase pulls in ([Module 17](./17-after-launch.md#it-found-a-real-problem-straight-away)). |

The split between `dependencies` and `devDependencies` matters when you update: a broken **dev** dependency breaks your tests or your build, which you'll see straight away. A broken **runtime** dependency can break what customers see.

## The scripts: dev, build, preview, test, lint

| Command | What it does | When |
|---|---|---|
| `npm run dev` | Starts the **development server**. The page reloads the moment you save a file. Fast, unoptimised, full of debugging help. | All day while building. Leave it running in one terminal. |
| `npm run build` | Type-checks everything (`tsc -b`), then makes the **production build**: small, optimised files in `dist/`. This is what Vercel runs. | Before every PR, and it's what CI checks. |
| `npm run preview` | Serves the `dist/` folder locally, so you can click through the *real* production build. | When something works in dev but breaks once deployed. |
| `npm test` | Runs the tests once. (`test` is special: no `run` needed.) | Before every commit. |
| `npm run test:watch` | Re-runs the tests every time you save. | While writing tests. |
| `npm run lint` | Checks code for common mistakes. | Before every PR. |

Three things trip people up:

- **Dev passing doesn't mean build passing.** The dev server skips the full type check. Code can run fine in `npm run dev` and still fail `npm run build`, which is why CI runs the build.
- **Never deploy the dev server.** It's slow and exposes debugging tools. Hosting providers run `npm run build` and serve `dist/`.
- **Passing options to a script** needs a `--` first: `npm run dev -- --port 5199` sends `--port 5199` to Vite, not to npm.

## npx: run a tool without installing it

`npx <tool>` runs a command-line tool from a package. If the project already has it in `node_modules`, it uses that copy. If not, it downloads the package into a cache and runs it.

```bash
npx vitest                          # the project's own copy of Vitest
npx stryker run                     # Stryker, once it's installed in the project (Module 12)
npm create vite@latest my-app       # downloads create-vite and runs it (same as npx create-vite@latest)
```

That download is the risk. **`npx` runs code from the internet on your computer, with your permissions.**

- **Check the spelling.** Fake packages with near-identical names exist precisely to catch typos.
- **When npx asks "Ok to proceed?", read the package name before saying yes.** `npx -y` skips that question. Fine for a tool you know, a bad habit for anything new.
- **Prefer installing a tool into the project** (`npm install -D <tool>`) when you'll use it more than once. Then its version is in the lockfile and CI uses the same one.
- **Tell your AI** in `CLAUDE.md` / `AGENTS.md`: *"Ask before running npx with a package that is not already in package.json."*

## Installing: the four commands you need

| Command | What it does | Changes the lockfile? |
|---|---|---|
| `npm install` | Installs everything `package.json` lists. Run after cloning, or after pulling a change to `package.json`. | Only if `package.json` changed |
| `npm install <pkg>` | Adds a **runtime** dependency | Yes |
| `npm install -D <pkg>` | Adds a **dev** dependency (tools, test helpers) | Yes |
| `npm ci` | Deletes `node_modules` and installs *exactly* what the lockfile says. Fails if `package.json` and the lockfile disagree. | Never |
| `npm uninstall <pkg>` | Removes a package | Yes |

`npm ci` is what CI uses ([Module 17](./17-after-launch.md#ci-the-robot-that-checks-every-change)): every run gets the same versions you tested. It's also the first thing to try when your machine behaves differently from a teammate's or from CI.

> **Global installs (`npm install -g`)** are for command-line tools you use across all projects, not for anything your app needs. If your app needs it, it belongs in `package.json`.

### Before adding a package

AI loves adding packages. Each one is code you didn't write, from someone you don't know, that you now have to keep updated. Before saying yes, check it on npmjs.com:

- **Is it maintained?** Last publish within the past year; open issues get answers.
- **Is it used?** Weekly downloads in the thousands, not dozens.
- **Is it needed?** Ten lines of your own code beat a package for a tiny job. Ask: *"Can we do this without a new dependency?"*
- **What's the licence?** MIT, Apache-2.0 and BSD are safe for a paid app. Ask before using anything else.

## Version numbers: what `^19.3.1` means

Packages use **semantic versioning**: `MAJOR.MINOR.PATCH`.

| Part | Goes up when… | Example | Safe to take? |
|---|---|---|---|
| **PATCH** | Bug fix, nothing else changes | 19.3.1 → 19.3.2 | Yes |
| **MINOR** | New features, old code still works | 19.3 → 19.4 | Almost always |
| **MAJOR** | Something **breaking**: renamed, removed, behaves differently | 19 → 20 | Only after reading what changed |

The symbol in front says which updates `npm install` is allowed to pick up:

| In `package.json` | Allows | SlotSnap example |
|---|---|---|
| `^19.3.1` (caret, the default) | Any 19.x.x from 19.3.1 up. Never 20. | `react` |
| `~7.0.2` (tilde) | Only 7.0.x patches. Never 7.1. | `typescript` (minor TypeScript releases often add new errors) |
| `19.3.1` (exact) | Exactly that | |
| `^0.4.2` | Only 0.4.x. Below 1.0, every minor counts as breaking. | |

The lockfile then pins the version you actually got, so "allowed" and "installed" are different things. `npm ls react` shows what's installed; `npm view react version` shows the newest that exists.

> **Semver is a promise, not a guarantee.** A patch release can still break something. That's what your tests and CI are for.

## Which Node version?

Use the **LTS** (long-term support) version from nodejs.org, never the "Current" one. Write it down so your laptop, CI and your host all agree. SlotSnap's CI uses Node 24 ([`ci.yml`](../.github/workflows/ci.yml)), and its `package.json` says so for everyone else, Vercel included:

```json
"engines": { "node": ">=24" }
```

When a new LTS comes out, treat moving to it like a **major** update: a branch, CI, a preview deploy.

## Updating dependencies: when

Not updating is not "safe". Old packages collect known security holes, and the longer you wait, the bigger and scarier the jump. But updating carelessly breaks things for customers. The rule is: **often, small, tested, and at a quiet time.**

| Kind of update | When | How |
|---|---|---|
| **Security fix, high or critical** (`npm audit`, Dependabot alert) | **Now**, the same day | Branch → update → CI → deploy at the next quiet moment |
| **Patch + minor** | **Weekly**, one grouped PR | Dependabot opens it; merge when CI is green |
| **Major, dev tool** (Vite, Vitest, jsdom, TypeScript) | When it suits you, within a month or two | One package per PR; read the release notes; CI tells you the rest |
| **Major, runtime** (React, Firebase, Supabase) | Planned, in a [maintenance sprint](./14-sprints.md) | One per PR; read the migration guide; preview deploy; click through the main flows |
| **Brand-new major (x.0.0)** | Usually wait for the first patch (x.0.1) or a few weeks | Let others find the launch bugs |
| **Node LTS** | Within a few months of a new LTS | Same as a runtime major |

And **when not to**: never update right before a launch, a demo, your customers' busy period, or the end of your working day. The Module 17 rule applies: deploy when your users are quiet and you have time to watch.

### A real example: SlotSnap's first Dependabot PRs

Minutes after CI and Dependabot were merged into this course's repo ([Module 17](./17-after-launch.md#keep-dependencies-fresh-safely)), Dependabot opened three PRs by itself:

| PR | Update | Kind | Risk |
|---|---|---|---|
| #2 | `actions/checkout` 5 → 7 | Major, CI only | Only affects the CI robot |
| #3 | `actions/setup-node` 5 → 7 | Major, CI only | Only affects the CI robot |
| #4 | `jsdom` 29.1.1 → 31.0.1 | Major, **dev** dependency | Only affects the test environment; nothing reaches customers |

CI ran the full lint, test and build on each one, and all three went green. Because none of them touch what customers load, green CI is enough evidence to merge. A green PR for React 20 would deserve a much closer look, plus a click-through on a preview deploy.

## Updating dependencies: how

```bash
git switch -c chore/update-deps     # always on a branch
npm outdated                        # Current / Wanted / Latest for each package
npm update                          # take everything within the allowed range (patch + minor)
npm install vite@latest             # one major update at a time, if you're doing one
npm test && npm run lint && npm run build
npm run dev                         # click through the main flows yourself
```

Then commit **both** `package.json` and `package-lock.json`, open a PR, let CI run, merge, and deploy at a quiet time.

In `npm outdated`, **Wanted** is the newest version your `^` or `~` allows, and **Latest** is the newest that exists. When Latest is higher than Wanted, that's a major update waiting.

Two commands to be careful with:

- **`npm audit fix`** applies the safe fixes. Fine.
- **`npm audit fix --force`** will happily install **major** versions to silence a warning. Never run it blind. Read what it wants to change, or ask your AI to explain first.

**Prompt for a major upgrade:**

> *"We're upgrading `vite` from 8 to 9 on a new branch. First read the official migration guide and list only the breaking changes that affect this project, with the file each one touches. Don't change anything yet. After I approve the plan, make the changes, then run `npm test`, `npm run lint` and `npm run build` and show me the output."*

If an update breaks something and you can't fix it quickly, close the PR. Nothing reached `main`, so nothing reached your customers. Pin the old version and add an issue to try again later.

## Versioning your own app

A web app isn't installed by your customers, so nobody asks "which version do you have?" Versions are for **you**: to know what's live, what changed, and which release a bug arrived in.

Use the same three parts, with your **customers'** point of view as the test:

| Bump | When | Example |
|---|---|---|
| **MAJOR** (1.4.2 → 2.0.0) | Something customers relied on works differently or is gone; a big data move | New login system; old links stop working |
| **MINOR** (1.4.2 → 1.5.0) | A new feature | Owners can cancel bookings by email |
| **PATCH** (1.4.2 → 1.4.3) | A fix | Booking form accepts names with apostrophes |

Stay on `0.x` until real customers use it, then call the launch `1.0.0`.

How to do it:

```bash
npm version minor                    # 1.4.2 → 1.5.0 in package.json
git tag v1.5.0                       # mark the commit (npm version does this itself
                                     #   when package.json sits at the top of the repo)
git push --tags
gh release create v1.5.0 --generate-notes   # release notes from the merged PRs (Module 4b)
```

Then:

- **Show the version** somewhere small, like the footer or a settings page, and **include it in your logs** ([Module 12](./12-bugs-and-logging.md)). When a customer says "it broke this morning", you can see which release they were on.
- **Write it down**: a short "What's new" for customers ([Module 17](./17-after-launch.md#tell-people-what-changed)) and the GitHub release for you.
- **Don't release every commit.** Deploying can happen many times a day; a *release* is a bundle worth telling people about, maybe once a sprint.

## Best practices, in one list

- Commit `package.json` **and** `package-lock.json`. Never commit `node_modules` or `dist`.
- Use `npm ci` in CI and when things behave oddly; `npm install` day to day.
- `npm run build` before every PR. Dev passing isn't enough.
- Pin your Node LTS version (`engines`) and use the same one everywhere.
- Ask before adding a package, and before any `npx` of something new.
- Patch + minor weekly, security fixes the same day, majors one at a time on purpose.
- Every update goes through a branch, CI and a PR, and deploys at a quiet time.
- Never run `npm audit fix --force` without reading what it'll do.
- Give your app a version, tag releases, and show the version in the app and in the logs.

## 🧪 Exercise

1. In `sample-app`, run `npm outdated`, `npm ls react` and `npm view react version`. Explain the difference to yourself.
2. Run `npm run build`, then `npm run preview`, and open the printed address. That's what your customers get.
3. Find the `engines` field in SlotSnap's `package.json`. Run `node -v`: does your version satisfy it? Add the same field to your own project.
4. Ask your AI: *"Which of our dependencies are runtime and which are dev-only? For each runtime one, what would a broken update look like to a customer?"*
5. Look at your repo's open Dependabot PRs. Sort them using the "when" table above.

**Next:** [Module 5: Working with AI well →](./05-working-with-ai.md)
