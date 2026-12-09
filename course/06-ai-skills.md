# 6. Skill acquisition: for your AI and for you

> **Goal:** teach your AI repeatable know-how (so it does things *your* way every time), and build your own skills fast enough to direct it well.

There are two kinds of skill acquisition when building with AI:

1. **Giving the AI skills:** instructions, tools and checklists it can load when needed.
2. **Building your own skills:** enough understanding to plan, review and debug what it produces.

You need both. An AI with great skills and a human who can't review its work still ships bugs.

## Part 1: Giving your AI skills

### Layer 1: Instruction files (always loaded)

`CLAUDE.md` and `AGENTS.md` (see [Module 5](./05-working-with-ai.md)) hold the rules that apply to *every* task. Keep them short; long files get skimmed.

### Layer 2: Skills (loaded when relevant)

A **skill** is a folder containing a `SKILL.md` file: a named, described checklist or procedure. The AI sees the *description* of every skill, and loads the full instructions only when a task matches. That keeps your instruction files short while still giving the AI deep, specific know-how.

In **Claude Code**, skills live in:

- `.claude/skills/<skill-name>/SKILL.md` in your project (shared with anyone who clones it)
- `~/.claude/skills/<skill-name>/SKILL.md` for your personal skills across all projects

In **Antigravity CLI** (`agy`), skills live in:

- `.agents/skills/<skill-name>/SKILL.md` in your project
- `~/.gemini/config/skills/` for personal skills (shared by the Antigravity app and CLI)
- `/skills` lists what it found; each skill also becomes a slash command

Both tools use the same open `SKILL.md` format ([agentskills.io](https://agentskills.io)), so **one copy can serve both**. Keep skills in `.claude/skills/` and tell Antigravity where they are with a tiny `.agents/skills.json`:

```json
{
  "entries": [{ "path": ".claude/skills" }]
}
```

SlotSnap does exactly this. Running `agy` in `sample-app/` lists `add-booking-field` as a workspace skill, with no duplicate file to keep in sync.

#### A real example from SlotSnap

Adding a field to a booking touches **seven** places (types, validation, form, three database adapters, SQL, Firestore rules, tests). Miss one and route B breaks while route A works. So SlotSnap has a skill:

```markdown
---
name: add-booking-field
description: Add a new field to SlotSnap bookings (for example phone number
  or session type) consistently across domain types, validation, form, all
  three data adapters, SQL migration, Firestore rules and tests. Use whenever
  a booking field is added, renamed or removed.
---

# Add a booking field

## Checklist (do these in order)
1. Domain: add the field to `Booking` in src/domain/booking.ts ...
2. Test first: add cases to validation.test.ts ... watch them FAIL.
3. Validation ...
...
## Done when
- npm test && npm run lint && npm run build all pass ...
```

Full file: [`sample-app/.claude/skills/add-booking-field/SKILL.md`](../sample-app/.claude/skills/add-booking-field/SKILL.md). Now *"add a phone number to bookings"* triggers the checklist automatically.

#### What makes a good skill

| Do | Don't |
|----|-------|
| Write the `description` so it clearly says **when** to use it | Write vague descriptions ("helps with code") |
| Give ordered, checkable steps | Write an essay |
| Include "done when" criteria | Leave "done" to interpretation |
| Point to real files and commands | Describe the project in general terms |
| Keep one skill per job | Make one giant "everything" skill |

#### Seven habits of great skills

These follow Daniel Moka's guide *Master Skills for Your AI Agents* ([craftbettersoftware.com](https://craftbettersoftware.com)), which is worth reading in full:

1. **Keep `SKILL.md` short; put detail in other files.** The agent loads extra files only when a step needs them, so unread files cost nothing. Link every file directly from `SKILL.md` (one level deep) and give files clear names (`errors.md`, not `doc2.md`).
2. **Script the mechanics.** Models don't do the same thing twice. Keep *judgement* in `SKILL.md` ("is it safe to release now?") and move fixed steps (bump version, build, tag) into a script in `scripts/` that prints just the result.
3. **The description is the trigger.** The agent reads every skill's description to decide when to use it. Say what it does *and when*, in the words you actually type ("ship it", "release"), and say when *not* to use it. "Helps with deployments" never triggers.
4. **Learn from failures with `GOTCHAS.md`.** Each time the agent gets something wrong inside the skill, add one line ("Prices are in cents. Never use floats.") and tell `SKILL.md` to read it first. Only add lines for real failures.
5. **Cut no-op lines.** "Write clean code" changes nothing; the model already tries. Delete a line, rerun the task, and if the behaviour doesn't change, leave it deleted. Keep what the model can't know: commands, paths, limits and past failures.
6. **One brain for all your agents.** Keep personal skills in one folder (ideally a git repo) and link it into each tool. Each skill lives in exactly one place. On Windows, in our testing (Antigravity CLI 1.5.25), Claude Code follows folder junctions but Antigravity doesn't, and it also ignored extra paths in `~/.gemini/config/skills.json` apart from `~/.agents/skills`. So keep the real folders in `~/.agents/skills` and junction them into `~/.claude/skills`. Skills that came with a Claude Code plugin (ECC, for example) need a real copy in `~/.agents/skills` too; copy them again after the plugin updates. Check with `/skills` in each tool.
7. **One example beats ten rules.** Put one finished, real example in `examples/` (a real bug report, a real release note). The agent copies its shape and level of detail.

#### When to create a skill

Create one when you notice **you've explained the same procedure twice**, or the AI got a multi-step job wrong because it missed a step. Good candidates:

- Adding a field / page / API endpoint the project's way
- Release checklist (version bump, changelog, deploy, smoke test)
- Security review checklist for your stack ([Module 15](./15-security.md))
- Writing a bug report ([Module 12](./12-bugs-and-logging.md))
- Your brand voice for marketing copy

You can ask the AI to write the first draft: *"We just added a field and missed the Firestore rules. Write a skill so this never happens again."* Then edit it yourself.

### Skills worth installing

You don't have to write every skill yourself. Start with a few good ones, then tune them.

#### Where my skills come from

> **From the author:** I fetch skills off the internet. If a skill catches my eye as good programming principles, something I think will keep my code well maintained and help the AI develop in a good manner, I use it.

Keep a note of where each skill came from (a link in a comment or the skill's `metadata`), so you can credit the author and check for updates. It's easy to forget: when we went looking for the origin of four skills used every day for this course, the answer turned out to be the author's own project, not the internet (see below).

#### From project skills to personal skills

Project skills grow as you build: the booking tool's repo has skills for research methodology, validation and QA, payments, and a "failure archaeology" log of past traps. Much of that know-how isn't specific to booking. So the author asked Antigravity to **distil the project-agnostic parts into personal skills**, shared by Claude Code and Antigravity from one folder (`~/.agents/skills`). The result is four skills, published in this repo's [`skills/`](../skills/README.md) folder:

| Skill | What it does |
|-------|--------------|
| **change-control-discipline** | Classifies each change by risk (docs → UI → data model → auth/RLS → money) and applies the matching gate. Keeps production deploys, live migrations and payment changes as human-only steps. |
| **evidence-based-qa** | Before the AI says "done": what proof does *this* claim need? Passing unit tests don't prove a layout, a security rule or a deploy ("merged ≠ deployed"). |
| **research-methodology** | For fuzzy bugs: check history first, write a prediction that could be proven wrong, run the cheapest test, and stop after two experiments that teach nothing. |
| **skill-hygiene** | Keeps skills and `AGENTS.md` accurate: one copy for both tools, commands instead of hard-coded numbers, updated in the same PR as the code. |

Try it on your own project: *"Read the skills in `.claude/skills/`. Extract the rules that would apply to any project into personal skills in `~/.agents/skills/`, one job per skill, with no project names, paths or numbers. Show me each one before saving."*

One I use is [**be-ambitious**](https://github.com/robonuggets/be-ambitious) by RoboNuggets (MIT), based on Felix Rieseberg's essay on aiming models higher. Use it when a task deserves more than the literal request: "fix this crash" becomes "keep login crash-free, with a test that proves it".

#### Great skill libraries

| Library | Why look | Good first picks |
|---------|----------|------------------|
| [anthropics/skills](https://github.com/anthropics/skills) | Anthropic's official examples and the reference format | `skill-creator`, `frontend-design`, `webapp-testing`, `pdf` / `docx` / `xlsx` |
| [obra/superpowers](https://github.com/obra/superpowers) | A complete workflow: brainstorm → plan → TDD → review | `brainstorming`, `writing-plans`, `systematic-debugging`, `verification-before-completion` |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Production-grade engineering skills, many matching this course's topics | `idea-refine`, `shipping-and-launch`, `security-and-hardening`, `ci-cd-and-automation` |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Big bundle: agents, skills, rules, hooks, security scanning | Code review, TDD workflow, security review (install selectively) |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | Official, for route A | `supabase-postgres-best-practices` |
| [firebase/agent-skills](https://github.com/firebase/agent-skills) | Official, for route B | `firebase-firestore`, `firestore-rules-creation`, `firebase-security-rules-auditor` |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Official, from your host | `react-best-practices`, `web-design-guidelines`, `deploy-to-vercel` |
| [dmoka/skills](https://github.com/dmoka/skills) | Daniel Moka's testing and agent-safety skills, used in [Module 12](./12-bugs-and-logging.md) (no license stated, so link rather than copy) | `mutation-testing`, `property-testing`, `write-great-skill`, `agent-safety-audit`, `pr-triage` |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | A curated directory of 1000+ skills | Browse when you need something specific |

Also browse [Collective Brain's skills catalogue](https://collectivebrain.de/en/skills/): 128 free, vetted skills in 8 categories (development, design and UX, marketing, office and more), each linked to its original author. Check each skill's own license before you copy it into a repo.

**Should you collect lots of skills?** No. Every installed skill's description sits in the AI's context in every session, and overlapping skills fight over the same tasks. Install a skill when you have the problem it solves, use it for a couple of weeks, and remove it if it isn't pulling its weight.

⚠️ **A skill is code you let your AI follow.** Read every `SKILL.md` (and any scripts in its folder) before installing it, just as you would a package. Prefer official and well-known sources. Install a few skills you'll actually use, not hundreds: every skill's description costs context in every session.

### Layer 3: Tools (MCP servers)

**MCP** (Model Context Protocol) lets an AI use external tools: read live documentation, query your database, drive a browser, read GitHub issues. Examples:

| MCP server | Gives the AI | Why it helps |
|------------|-------------|--------------|
| Documentation (e.g. Context7) | Up-to-date library docs | Stops it inventing outdated APIs |
| Supabase / Firebase | Read your schema, run queries | Debug data problems with real info |
| Browser / Chrome DevTools | Open pages, click, read console, screenshot | It can *see* the UI bug and check its own fix |
| GitHub | Issues, pull requests | Work from your backlog |

> ⚠️ An MCP server acts **with your permissions**. Connect database tools to a development project, not production, and prefer read-only modes.

### Layer 4: Hooks and commands (automation)

- **Slash commands:** saved prompts you trigger with `/name` (e.g. `/release`, `/bug-report`).
- **Hooks** (Claude Code): scripts that run automatically, e.g. run the formatter after every edit, or block edits to `.env` files.

Start with instruction files and one or two skills. Add the rest when you feel the need.

## Part 2: Building your own skills

You don't need to become a programmer. You do need to become a good **technical director**. Here's a learning approach that works alongside AI.

### 1. Learn the vocabulary first

Most frustration with AI comes from not being able to say precisely what you want. Spend an hour on [Module 7](./07-frontend-vocabulary.md) and the [glossary](./appendix-glossary.md). Ask your AI to quiz you.

### 2. Make the AI teach, not just do

Add this to your personal `~/.claude/CLAUDE.md` or `~/.gemini/AGENTS.md` while learning:

```markdown
I'm learning. After each change, explain in 3 bullet points what you
changed and why, and name one concept I should look up.
```

And use prompts like:

- *"Before you fix this, explain what's wrong as if I'm new to React."*
- *"Walk me through how a booking travels from the form to the database, file by file."*
- *"I think the bug is in X because Y. Am I right? Don't fix it yet."*

### 3. Predict, then check

Before running a change, predict what will happen. Before reading the AI's explanation of a bug, guess the cause. Being wrong is how you learn; being right builds confidence.

### 4. Keep a learning log

A `LEARNINGS.md` (or notes app) with one line per lesson:

```markdown
- 2026-03-02: localStorage is per browser AND per device. That's why my phone didn't see bookings.
- 2026-03-05: VITE_ variables are public. Never put secrets in them.
- 2026-03-09: RLS returning zero rows is not an error. It's the policy working.
```

Lessons you write down become rules in your instruction files and skills. That's how both kinds of skill acquisition feed each other.

### 5. Learn just-in-time, in this order

| When you hit… | Learn… |
|---------------|--------|
| Your first UI change | HTML structure, Tailwind basics ([Module 8](./08-tailwind-basics.md)) |
| Your first bug | Reading errors, DevTools console ([Module 12](./12-bugs-and-logging.md)) |
| Your first form | State, validation, accessibility |
| Your first database | Tables/documents, security rules ([Module 10](./10-pick-your-data-path.md)) |
| Your first deploy | Environment variables, DNS ([Module 11](./11-deploy-and-domains.md)) |
| Your app getting messy | Patterns and refactoring ([Module 13](./13-principles.md)) |

### Good free learning resources

| Topic | Resource |
|-------|----------|
| Web basics (HTML, CSS, JS) | [MDN Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development) |
| React | [react.dev/learn](https://react.dev/learn) |
| Tailwind | [tailwindcss.com/docs](https://tailwindcss.com/docs) |
| TypeScript | [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) |
| Git | [Pro Git book](https://git-scm.com/book) (free) |
| Accessibility | [web.dev/learn/accessibility](https://web.dev/learn/accessibility) |
| Supabase | [supabase.com/docs](https://supabase.com/docs) |
| Firebase | [firebase.google.com/docs](https://firebase.google.com/docs) |

## 🧪 Exercise

1. Open SlotSnap in Claude Code and say: *"Add an optional phone number field to bookings."* Watch whether it uses the `add-booking-field` skill and covers all seven places.
2. Write a skill of your own: a pre-commit checklist for your project.
3. Start your `LEARNINGS.md` with three things you learnt in Modules 1–6.

**Next:** [Module 7: Front-end vocabulary →](./07-frontend-vocabulary.md)
