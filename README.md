# Idea to App: build, launch and maintain your app with AI

A free, practical course that takes you from **an app idea** to **a launched, sellable, maintainable app**, using AI coding tools (Claude Code, Google Antigravity CLI, Base44 and friends). It comes with a **real sample project you can clone and follow along with**.

Written from the experience of shipping a Supabase-based booking tool and *Mindset Method* (Vercel), and buying domains through Squarespace, Cloudflare and Vercel.

![SlotSnap, the sample app built in this course](course/images/landing-desktop.png)

## What's inside

| Part | Modules |
|------|---------|
| **Start** | [0. Welcome](course/00-welcome.md) |
| **1. Plan** | [1. Idea to plan](course/01-idea-to-plan.md) · [2. Niche & selling](course/02-niche-and-selling.md) |
| **2. Tools** | [3. Choosing tools](course/03-choosing-tools.md) · [4. Workstation (terminal + VS Code)](course/04-workstation.md) · [4b. Version control with GitHub](course/04b-github-version-control.md) · [4c. npm, scripts & versions](course/04c-npm-and-versions.md) · [5. Working with AI](course/05-working-with-ai.md) · [6. AI skills & skill acquisition](course/06-ai-skills.md) |
| **3. Build** | [7. Front-end vocabulary](course/07-frontend-vocabulary.md) · [8. Tailwind basics](course/08-tailwind-basics.md) · [9. Build-along](course/09-build-along.md) |
| **4. Data: choose your adventure** | [10. Pick your data path](course/10-pick-your-data-path.md) → [🅰️ Supabase](course/10a-route-supabase.md) / [🅱️ Firebase](course/10b-route-firebase.md) / [🅲 Local only](course/10c-route-local-only.md) |
| **5. Ship** | [11. Deploy & domains](course/11-deploy-and-domains.md) |
| **6. Maintain** | [12. Bugs & logging](course/12-bugs-and-logging.md) · [13. Principles: patterns, refactoring, UI/UX](course/13-principles.md) · [14. Sprints](course/14-sprints.md) · [15. Security cadence](course/15-security.md) · [16. Launch](course/16-launch.md) · [17. After launch: CI & shipping safely](course/17-after-launch.md) |
| **Appendix** | [Glossary](course/appendix-glossary.md) · [Prompt library](course/appendix-prompt-library.md) · [Cheat sheets](course/appendix-cheatsheets.md) |

## Try the sample app (2 minutes, no accounts)

```bash
git clone https://github.com/BuckRodgers/idea-to-app-course.git
cd idea-to-app-course/sample-app
npm install
npm run dev          # open the printed URL, usually http://localhost:5173
npm test             # 40 tests
```

**SlotSnap** is a booking page for coaches: Vite + React + TypeScript + Tailwind CSS v4, with one data layer and three interchangeable backends (localStorage, Supabase, Firebase Firestore). It runs in local mode out of the box.

| Git ref | What it shows |
|---------|---------------|
| `step-1` | Tailwind landing page |
| `step-2` | Booking form, validation, repository pattern, tests |
| `step-3` | Choose-your-own-adventure data layer, logging, error boundary |
| `step-4` | Refactor, UX fixes, `/anatomy` vocabulary page, security headers, AI instruction files and a skill |
| `bug-hunt` (branch) | Three planted bugs for Module 12 |

```bash
git switch --detach step-2    # explore a step
git switch main               # come back
```

## Read it as a website

The same Markdown builds into a searchable course site with [VitePress](https://vitepress.dev):

```bash
npm install            # in the repo root
npm run docs:dev       # live preview
npm run docs:build     # static site in course/.vitepress/dist
```

To publish it on Vercel: import this repo, set **Build command** `npm run docs:build` and **Output directory** `course/.vitepress/dist`.

![The course site](course/images/course-site-module.png)

## Repository layout

```text
course/            the course: one Markdown file per module, plus images/
course/.vitepress/ website config
sample-app/        SlotSnap, the follow-along project
skills/            the author's personal agent skills (Claude Code + Antigravity)
.github/           CI workflow and Dependabot
```

## Contributing

Spotted something out of date? Tools change fast. Issues and pull requests are welcome. Please keep examples runnable and test any changes to `sample-app` with `npm test && npm run lint && npm run build`.

## License

- **Code** (`sample-app/`, `skills/`, `.github/`, and code snippets in the course): [MIT](LICENSE). Use it in your own apps, commercial or not.
- **Course text and images** (`course/`): [CC BY-NC-SA 4.0](course/LICENSE.md). Share and adapt with credit, not for sale, and under the same license.

Commercial use of the course material: open an issue to ask.
