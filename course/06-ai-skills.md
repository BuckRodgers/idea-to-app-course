# 6. Skill acquisition: for your AI and for you

> **Goal:** teach your AI repeatable know-how (so it does things *your* way every time), and build your own skills fast enough to direct it well.

There are two kinds of skill acquisition when building with AI:

1. **Giving the AI skills:** instructions, tools and checklists it can load when needed.
2. **Building your own skills:** enough understanding to plan, review and debug what it produces.

You need both. An AI with great skills and a human who can't review its work still ships bugs.

## Part 1: Giving your AI skills

### Layer 1: Instruction files (always loaded)

`CLAUDE.md`, `GEMINI.md` and `AGENTS.md` (see [Module 5](./05-working-with-ai.md)) hold the rules that apply to *every* task. Keep them short; long files get skimmed.

### Layer 2: Skills (loaded when relevant)

A **skill** is a folder containing a `SKILL.md` file: a named, described checklist or procedure. The AI sees the *description* of every skill, and loads the full instructions only when a task matches. That keeps your instruction files short while still giving the AI deep, specific know-how.

In **Claude Code**, skills live in:

- `.claude/skills/<skill-name>/SKILL.md` in your project (shared with anyone who clones it)
- `~/.claude/skills/<skill-name>/SKILL.md` for your personal skills across all projects

Skills follow an open format ([agentskills.io](https://agentskills.io)) that other tools are adopting too. Check your tool's docs (for example `gemini --help`). Gemini CLI also supports **custom commands** (`.gemini/commands/*.toml`) and **extensions** for reusable workflows.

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

#### When to create a skill

Create one when you notice **you've explained the same procedure twice**, or the AI got a multi-step job wrong because it missed a step. Good candidates:

- Adding a field / page / API endpoint the project's way
- Release checklist (version bump, changelog, deploy, smoke test)
- Security review checklist for your stack ([Module 15](./15-security.md))
- Writing a bug report ([Module 12](./12-bugs-and-logging.md))
- Your brand voice for marketing copy

You can ask the AI to write the first draft: *"We just added a field and missed the Firestore rules. Write a skill so this never happens again."* Then edit it yourself.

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

Add this to your personal `~/.claude/CLAUDE.md` or `~/.gemini/GEMINI.md` while learning:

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
