# 0. Welcome: from idea to launched app

> **Who this is for:** people with an app idea and little or no coding background who want to build it *properly* with AI tools such as Claude Code, Google's Antigravity CLI or Base44, and then actually sell it.
>
> **What you'll have at the end:** a real app on your own domain, a way to take payments, a backlog, a security routine, and the vocabulary to direct an AI like a technical co-founder.

![The SlotSnap sample app you will build along with the course](./images/landing-desktop.png)

## Why this course exists

This course comes out of shipping two real products:

- **The booking tool**, built on **Supabase** (Postgres database, logins, Row Level Security).
- **Mindset Method**, deployed on **Vercel**.
- We have also worked with **Firebase Firestore**.
- Domains were bought through **Squarespace**, **Cloudflare** *and* **Vercel**, so we've seen the good, the bad and the confusing of each.

Many modules have **"From the author"** boxes: real experience from building these apps, not hypothetical examples.

> **From the author:** I started with Mindset Method, and I built it first for me, then for people like me, and then for coaches. I've had many injuries, and I'd been given rehab programs many times. Normally it's a really bad piece of paper with some stick men, or some photos. I thought you could radically change that with video on your phone, and by creating programs with AI and RAG (letting the AI search an expert's own material). A coach or biokineticist already has a lot of knowledge. If it's written down well, creating a program could be a few lines of writing instead of a cumbersome Excel sheet. While I was injured and rebuilding myself, I learnt a lot about the body, stress and mental fatigue, and the tools that improve all of it: rebuilding the central nervous system (CNS) with dense protocols (a time-based training technique), breathing, journaling, meditation and eating well. I wanted everything in one place.
>
> While that was being built, I was a board member of a tennis club, and I still am. Something was missing for small clubs, and even larger ones. The booking systems and user interfaces at every club I'd been with were terrible, member outreach was useless, and communities were left on their own. I wanted to change that, and the booking tool has come a long way in helping boards and tennis communities improve life at the courts. It could serve whole multi-sport clubs too; that's still to be tested.
>
> I was a software developer for many years, in C# and WPF, so I knew how hard front ends are to build. At the end of my previous job we were looking at switching to React, and that's when AI started getting good. Not *that* good, but good enough to see where it was going. It wasn't until I'd built both the booking tool and Mindset Method that I realised **anyone can do this if they have the want and the need.**

## How the course is organised

| Part | Modules | You will… |
|------|---------|-----------|
| **1. Plan** | [1 Idea to plan](./01-idea-to-plan.md) · [2 Niche & selling](./02-niche-and-selling.md) | Turn an idea into a one-page plan and check people will pay for it |
| **2. Tools** | [3 Choosing tools](./03-choosing-tools.md) · [4 Workstation](./04-workstation.md) · [4b GitHub](./04b-github-version-control.md) · [5 Working with AI](./05-working-with-ai.md) · [6 AI skills](./06-ai-skills.md) | Set up your computer and learn to drive AI coding tools well |
| **3. Build** | [7 Front-end vocabulary](./07-frontend-vocabulary.md) · [8 Tailwind](./08-tailwind-basics.md) · [9 Build-along](./09-build-along.md) | Build the sample app step by step |
| **4. Data: pick your route** | [10 Pick your data path](./10-pick-your-data-path.md) → [A Supabase](./10a-route-supabase.md) / [B Firebase](./10b-route-firebase.md) / [C Local only](./10c-route-local-only.md) | Choose a database from *your* requirements and follow that route |
| **5. Ship** | [11 Deploy & domains](./11-deploy-and-domains.md) · [16 Launch](./16-launch.md) · [17 After launch](./17-after-launch.md) | Go live on your own domain, then keep shipping safely |
| **6. Maintain** | [12 Bugs & logging](./12-bugs-and-logging.md) · [13 Principles](./13-principles.md) · [14 Sprints](./14-sprints.md) · [15 Security](./15-security.md) | Keep the app healthy as it grows |
| **Appendix** | [Glossary](./appendix-glossary.md) · [Prompt library](./appendix-prompt-library.md) · [Cheat sheets](./appendix-cheatsheets.md) | Look things up quickly |

You can read straight through, or jump to the part you need. Modules 1–2 are worth doing even if you're itching to code: most failed apps fail because nobody wanted them, not because of bad code.

## The sample project: SlotSnap

You'll follow along with **SlotSnap**, a small booking page for coaches, tutors and therapists. It's deliberately small but built the way a real product should be:

- Vite + React + TypeScript + **Tailwind CSS**
- A **choose-your-own-adventure data layer**: localStorage, Supabase *or* Firebase, all behind one interface
- Validation, tests, logging, an error screen, security headers
- `AGENTS.md`, `CLAUDE.md` and an example **skill**, so AI tools understand the project

It lives in [`sample-app/`](../sample-app) and is built in four tagged steps (`step-1` … `step-4`), so you can jump to any point. There's also a `bug-hunt` branch with planted bugs for Module 12.

### Get it running in 2 minutes

```bash
git clone https://github.com/BuckRodgers/idea-to-app-course.git
cd idea-to-app-course/sample-app
npm install
npm run dev
```

Open the address it prints (usually <http://localhost:5173>). It runs in **local mode** without any accounts. Module 4 explains every one of those commands if they're new to you.

## How to use AI *with* this course

The course is written to be used alongside an AI assistant. Three habits will get you the most out of it:

1. **Paste the module in.** Stuck on a concept? Give your AI the relevant section and ask: *"Explain this to me like I'm new to it, using SlotSnap as the example."*
2. **Ask it to quiz you.** *"Give me 5 questions on Module 7 vocabulary, one at a time."* Vocabulary is half the battle when directing an AI.
3. **Let it read the code.** Open `sample-app` in Claude Code or Antigravity CLI (`agy`) and ask *"walk me through how a booking gets saved, file by file."*

## Conventions used in this course

| You'll see | It means |
|------------|----------|
| `npm run dev` | A command to type in a terminal |
| **From the author** | Real experience from the apps behind this course |
| ⚠️ | Something that commonly goes wrong or costs money |
| 🧪 **Exercise** | Do this before moving on |
| *Route A / B / C* | Different steps depending on the database you chose in Module 10 |

**Next:** [Module 1: From idea to plan →](./01-idea-to-plan.md)
