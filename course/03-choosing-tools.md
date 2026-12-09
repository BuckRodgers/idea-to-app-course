# 3. Choosing your tools

> **Goal:** understand the main options for *building* (AI tools), *hosting* (where the app lives) and *data* (where information is stored), and pick a sensible stack.

The landscape changes every few months. This module focuses on **what each kind of tool is for**, so you can judge new ones yourself.

## The three kinds of AI building tools

### 1. App builders (no-code / low-code)

**Examples:** [Base44](https://base44.com), [Lovable](https://lovable.dev), [Bolt](https://bolt.new), [v0](https://v0.app)

You describe the app in a chat box and get a working app in the browser, often with hosting and a database built in.

| 👍 Great for | 👎 Watch out for |
|-------------|-----------------|
| Validating an idea in an afternoon | Lock-in: moving off the platform can be hard |
| Clickable prototypes to show customers | Less control over security, data and performance |
| Internal tools and simple apps | Costs can rise with usage (credits per message) |
| People who never want to see code | Complex logic gets harder as the app grows |

**Use them to test the idea.** Many people prototype in Base44 or Lovable, prove demand, then rebuild "properly" with a coding agent, or export the code (where supported) and continue in Claude Code or Antigravity CLI.

### 2. AI coding agents in the terminal (this course's main focus)

**Examples:** [Claude Code](https://www.anthropic.com/claude-code), [Google Antigravity CLI](https://antigravity.google/docs) (`agy`), OpenAI Codex CLI

> 📌 **Gemini CLI → Antigravity CLI (2026).** Google replaced Gemini CLI with **Antigravity CLI**, started with `agy`. Gemini CLI stopped serving personal Google accounts on 18 June 2026 (it remains only for some enterprise and API-key setups). If an older tutorial says `npm install -g @google/gemini-cli` or `gemini`, use `agy` instead; `agy plugin import gemini` converts old extensions. `GEMINI.md` and `AGENTS.md` still work unchanged.

They run in a terminal on *your* computer, read and edit the files in *your* project, and run commands (tests, builds, git). You own all the code.

| 👍 Great for | 👎 Watch out for |
|-------------|-----------------|
| Real products you'll maintain for years | A learning curve (terminal, git; Module 4 covers it) |
| Full control: any framework, any database, any host | They'll do what you ask, including bad ideas; you must review |
| Working on existing code, debugging, refactoring | Costs: subscription or per-token usage |
| Automating checks (tests, security reviews) | |

### 3. AI inside an editor (IDE)

**Examples:** VS Code with the Claude Code extension, Google's Antigravity editor (a full IDE), GitHub Copilot, Cursor, Windsurf

Same idea as the terminal agents, but built into the code editor with inline suggestions and diff views.

> **Terminal or editor?** Both. The terminal agents run perfectly **inside VS Code's built-in terminal**, so you get the agent *and* a file explorer, diff viewer and git panel in one window. [Module 4](./04-workstation.md) sets this up.

## Claude Code vs Antigravity CLI: how to use both nicely

You don't have to pick one. Many builders use both.

| | Claude Code | Antigravity CLI (`agy`) |
|---|---|---|
| Made by | Anthropic | Google |
| Install | Native installer ([Module 4](./04-workstation.md)) | Native installer ([Module 4](./04-workstation.md)); no Node.js needed |
| Project instructions file | `CLAUDE.md` | `AGENTS.md` (also `GEMINI.md`, `.agents/rules/`) |
| Strengths people report | Careful multi-file changes, planning, following project rules | Very large context window, Gemini models plus some third-party models, free quota with a Google account |
| Plan before editing | Plan mode (Shift+Tab) | Plan mode (Shift+Tab cycles modes, or `/plan`) |
| Extending it | Skills, slash commands, hooks, MCP servers, subagents | Skills (`.agents/skills/`), plugins, rules, MCP servers, hooks |
| Pricing (check current) | Claude subscription (Pro/Max) or API usage | Weekly free quota with a personal Google account; higher limits with Google AI Pro / Ultra |

**A practical split:**

- Use one as your **main builder** (the course examples use Claude Code).
- Use the other as a **second opinion**: *"Review this diff for bugs and security issues"* or *"Here's the error and the file. What's wrong?"*. A different model often spots what the first missed.
- Keep both reading the **same instructions**: write rules once in `AGENTS.md` and have `CLAUDE.md` import it (`@AGENTS.md`). Antigravity reads `AGENTS.md` directly, so it needs no extra file. SlotSnap does exactly this (see [`sample-app/AGENTS.md`](../sample-app/AGENTS.md)).

## The front end: what users see

| Option | What it is | When |
|--------|-----------|------|
| **React + Vite** (used in SlotSnap) | The most popular UI library with a fast dev tool | Single-page apps, dashboards, booking tools |
| **Next.js** | React plus server features and routing | Sites needing SEO-heavy pages, server code, APIs in one project |
| **Tailwind CSS** | Styling with small utility classes (`bg-blue-600 p-4`) | Almost always. AI tools write Tailwind very well ([Module 8](./08-tailwind-basics.md)) |
| **Component kits** (shadcn/ui, Headless UI) | Ready-made accessible components styled with Tailwind | When you need dialogs, dropdowns and date pickers quickly |

**Recommendation for beginners:** React + Vite + TypeScript + Tailwind. It's what AI tools know best, and it's what SlotSnap uses.

## Hosting: where the app lives

| Host | Best for | Notes |
|------|----------|-------|
| **[Vercel](https://vercel.com)** | Front ends and Next.js | Connect GitHub; every push deploys; preview links for every branch. Mindset Method is hosted here |
| [Netlify](https://www.netlify.com) | Front ends, simple functions | Very similar to Vercel |
| [Cloudflare Pages](https://pages.cloudflare.com) | Front ends, edge functions | Generous free tier; pairs with Cloudflare domains |
| Firebase Hosting | Apps on route B (Firebase) | Keeps everything in one Google project |

## Data: where information is stored

This is the biggest decision, so it has its own module: [Module 10: Pick your data path](./10-pick-your-data-path.md). In short:

- **Route A: Supabase.** A real Postgres database with logins and Row Level Security. (The booking tool uses this.)
- **Route B: Firebase Firestore.** Google's document database with logins and security rules, real-time by default.
- **Route C: localStorage.** Data stays in the user's browser. Fine for prototypes and single-user tools, with serious warnings.

## Domains

Where you buy your domain matters less than **how you connect it**. We've used Squarespace, Cloudflare and Vercel, and Module 11 compares them, including the email and DNS gotchas.

## A sensible default stack

If you just want a recommendation:

```text
Idea test:   Base44 / Lovable prototype, or a landing page + waitlist
Build:       Claude Code (main) + Antigravity CLI (second opinion), inside VS Code
Front end:   Vite + React + TypeScript + Tailwind CSS
Data:        Supabase (route A) or Firebase (route B), chosen from your requirements
Hosting:     Vercel
Domain:      Cloudflare or Vercel (see Module 11)
Payments:    Stripe Payment Links → Stripe Checkout later
Code home:   GitHub (private repo)
```

## 🧪 Exercise

1. Decide: will you prototype in an app builder first, or go straight to a coding agent?
2. Create free accounts on GitHub and Vercel (you'll need them in Modules 4 and 11).
3. Write your chosen stack into the "Constraints" section of `PLAN.md`.

**Next:** [Module 4: Setting up your workstation →](./04-workstation.md)
