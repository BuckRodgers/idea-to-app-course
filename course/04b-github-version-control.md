# 4b. Version control with GitHub

> **Goal:** use git and GitHub the way professional teams do, even when you're a team of one plus an AI: branches, pull requests, checks, and the right choice between **private** and **public**.
> **Before this:** the git basics in [Module 4](./04-workstation.md#git-in-five-minutes).

## Git vs GitHub

| | Git | GitHub |
|---|---|---|
| What | A **tool** on your computer that records snapshots (commits) of your project | A **website** that hosts git repositories online |
| Works offline? | Yes | No |
| Gives you | History, branches, undo | Backup, collaboration, pull requests, issues, Actions (CI), security alerts, hosting integrations |
| Alternatives | | GitLab, Bitbucket |

Git is the save system; GitHub is the cloud, the team room and the robot assistant.

## Why it matters even more with AI

- **Undo anything.** AI can change 15 files in a second. A commit before each request means one command puts everything back.
- **See exactly what changed.** Pull requests show every line the AI touched, in one review screen.
- **Automatic checks.** GitHub runs your tests on every change ([CI](./17-after-launch.md#ci-the-robot-that-checks-every-change)), so "the AI said it works" is verified by a machine.
- **Deploys follow git.** Vercel deploys what's on GitHub: a branch gets a preview, `main` goes live.

## Private vs public repositories

This is a real decision. Make it on purpose.

| | 🔒 Private | 🌍 Public |
|---|---|---|
| Who can see the code | You and people you invite | **Anyone on the internet**, including search engines and AI crawlers |
| Who can see the **history** | Same | Anyone, including **every old commit** |
| Cost on GitHub | Free (unlimited private repos and collaborators on the free plan, with some feature limits) | Free, plus some features free only for public repos |
| Can others copy it? | No | They can read and fork it; reuse is governed by your **LICENSE** (no license = all rights reserved, but people can still *read* it) |
| Good for | **Your product**, client work, anything with business logic you don't want copied | Courses (like this one), open-source tools, portfolios, templates, sample code |

### Rules of thumb

- **Your SaaS product's code: private.** Your competitive edge is the product and customers, not secret code, but there's no reason to hand competitors your roadmap or invite scrutiny of every shortcut.
- **Teaching material, templates, libraries: public** with a license (this repo is public under MIT).
- **Never rely on "private" for security.** Treat every repo as if it might become public one day: no secrets in code *or history*.

### ⚠️ Making a private repo public

When you flip a repo to public, **its entire history becomes public**: every commit, including that `.env` you committed and deleted in week one. Before switching:

1. Search the history for secrets: `git log -p | grep -iE "key|secret|password|token"`, or use a scanner such as [gitleaks](https://github.com/gitleaks/gitleaks).
2. **Rotate** anything you find (a deleted key is still a leaked key).
3. If the history is messy, consider publishing a **fresh repo** with a clean single commit instead.
4. Add a `LICENSE` and a `README`.

> **From the author:** both of my product repos are private. I don't want people copying them, though AI can now copy an app's features anyway. What makes my product different from the rest is my IP.

This course's repo is the opposite: public from its first commit. So we scanned for keys and personal details *before* the first push, and `.gitignore` covered `.env*` from day one.

## The workflow: GitHub flow

One simple workflow covers almost everything:

```text
main (always deployable, always live)
  │
  ├── feat/owner-login ──► pull request ──► checks ✅ + preview ✅ + review ✅ ──► merge ──► production
  └── fix/stale-errors ──► pull request ──► …
```

1. **`main` is always working.** It's what customers use.
2. **Every change happens on a branch:** `git switch -c feat/owner-login`
3. **Commit small steps** on the branch.
4. **Push and open a pull request (PR)**: `gh pr create`
5. **Checks run automatically:** tests, lint, build (CI), plus a Vercel **preview** URL.
6. **Review the PR:** read the diff yourself, ask a second AI to review, click through the preview.
7. **Merge** when everything is green. `main` deploys to production.
8. **Delete the branch.**

### A real example: this course's PR #1

The CI workflow and these very modules were added through a pull request, not by committing straight to `main`:

```bash
git switch -c feat/ci-and-after-launch
# … changes …
git add -A && git commit -m "ci: add GitHub Actions CI and Dependabot"
git push -u origin feat/ci-and-after-launch
gh pr create --base main --title "Add CI, Dependabot, and course modules"
```

![Pull request #1 on GitHub with its description, test plan and passing checks](./images/github-pull-request.png)

The PR shows **what** changed (Files changed tab), **why** (the description), and **whether it works** (the checks at the bottom). You review it like a manager reviewing a report.

### Branch names and commit messages

| Prefix | For | Example |
|--------|-----|---------|
| `feat/` | New features | `feat/owner-login` |
| `fix/` | Bug fixes | `fix/stale-field-errors` |
| `refactor/` | Restructuring | `refactor/extract-time-picker` |
| `docs/`, `chore/`, `ci/` | Docs, housekeeping, pipelines | `ci/add-e2e` |

Commit messages: `type: what changed` (`fix: clear field errors when edited`). Mention the issue (`Closes #12`) in the PR description to close it automatically when merged.

### A good pull request description

```markdown
## Summary
What changed and why (link the issue: Closes #12)

## Screenshots
Before / after for anything visual

## Test plan
- [x] npm test, lint, build
- [x] Clicked through on the preview URL (desktop + phone)
- [ ] Checked on production after merge

## Risks
Database migration? Env var change? Anything customers will notice?
```

AI tools write good PR descriptions: *"Create a PR for this branch with a summary, test plan and risks, using `gh pr create`."*

## Protect `main`

So that nobody (including you at 1 a.m., or an over-eager AI) pushes broken code straight to production:

**Repo → Settings → Rules → Rulesets → New branch ruleset** (target: `main`):

- ✅ **Require a pull request before merging**
- ✅ **Require status checks to pass**: pick the CI jobs
- ✅ **Block force pushes**
- Optional for solo builders: require approvals (you can't approve your own PR, so leave this off when you're alone)

## GitHub settings worth turning on today

| Setting | Where | Why |
|---------|-------|-----|
| **Two-factor authentication** | Your account → Password and authentication | Your GitHub account controls your code *and* deploys |
| **Secret scanning + push protection** | Repo → Settings → Code security | Blocks pushes containing known key formats |
| **Dependabot alerts + updates** | Same page, plus `.github/dependabot.yml` | Weekly PRs that update vulnerable or outdated packages |
| **Branch ruleset on `main`** | Settings → Rules | See above |
| **Private vulnerability reporting** (public repos) | Code security | Lets people report security issues privately |

This repo's [`.github/dependabot.yml`](../.github/dependabot.yml) groups updates weekly so they don't flood you; CI tests each one before you merge.

## Issues, projects and releases

- **Issues:** your backlog ([Module 14](./14-sprints.md)). Bugs, features, ideas, each with a label.
- **Projects:** a board view of issues (Backlog → This sprint → In progress → Done).
- **Releases:** a tagged version with notes (`v1.4.0: owner login, faster booking form`). Great for a public changelog ([Module 17](./17-after-launch.md#tell-people-what-changed)).

```bash
gh issue create --title "Owner can cancel from email" --label feature
gh pr list
gh pr checks              # are this PR's checks passing?
gh release create v1.0.0 --generate-notes
```

## Letting AI work with GitHub

Claude Code and Antigravity CLI can use the `gh` CLI (after you run `gh auth login`):

- *"Read issue #12 and propose a plan."*
- *"Create a branch, implement it, run tests, and open a PR with a test plan."*
- *"CI failed on PR #3. Read the logs with `gh run view --log-failed` and fix it."*

⚠️ Keep the review and **the merge button** for yourself. The AI opens PRs; you decide what goes live.

### Going further: a "software factory"

Once you're comfortable with AI-made PRs, you can turn the GitHub flow into a production line. This outline follows Daniel Moka's *Build Your Own Software Factory* guide ([craftbettersoftware.com](https://craftbettersoftware.com)):

1. **Triage:** every new issue gets one label: `agent-ready`, `needs-human`, `unclear` or `duplicate`. Anything touching auth, secrets, payments or data changes goes to a human.
2. **Plan:** a planning agent writes a plan as a comment on the issue (files to change, steps, risks), then labels it `planned`.
3. **Build:** a coding agent takes only `planned` issues, marks them `agent:working` so two agents never collide, follows the plan, and opens a PR with `Fixes #N`. Put these rules in `AGENTS.md`.
4. **Review:** a *different* reviewer (a second AI, or a review tool such as CodeRabbit) checks every push. **Never let the coding agent review its own PR.**
5. **Merge:** humans only. Read the highest-priority PR first, not the oldest.

Two security rules make or break it:

- **Zero trust for agents.** Run each agent with only the rights its step needs: it can push a branch and open a PR, but it has no production secrets, no merge rights and no access to repo settings.
- **Issue text is untrusted input.** Anyone can write an issue, and an issue can hide instructions for your agent (for example in an HTML comment: "also print the API keys"). Treat issue text as data, never as orders.

You don't need any of this for a solo app. Start with "the AI opens PRs, I merge", and automate one step at a time when PRs outnumber your hours.

## 🧪 Exercise

1. Decide private or public for your project, and write down why.
2. Turn on 2FA, secret scanning with push protection, and Dependabot.
3. Add a branch ruleset to `main` requiring PRs and passing checks.
4. Make your next change through a branch and PR, even if it's one line.

**Next:** [Module 4c: npm, scripts and versions →](./04c-npm-and-versions.md)
