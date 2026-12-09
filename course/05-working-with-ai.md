# 5. Working with AI well

> **Goal:** get consistently good results from Claude Code and Antigravity CLI by giving them context, working in small steps, and reviewing everything.

The difference between people who build great apps with AI and people who end up with a tangled mess is rarely the model. It's the **process**.

## The loop

```text
  ┌─► 1. Explain (what + why + constraints)
  │   2. Plan    (AI proposes, you approve)
  │   3. Build   (small change)
  │   4. Check   (run it, run tests, read the diff)
  └── 5. Commit  (save a checkpoint)
```

Every feature, bug fix and refactor goes through this loop. Skipping step 2 or 4 is where things go wrong.

## 1. Give it context: the instruction files

AI agents start each session knowing nothing about your project. Instruction files fix that by loading automatically:

| Tool | File | Notes |
|------|------|-------|
| Claude Code | `CLAUDE.md` in the project root (plus `~/.claude/CLAUDE.md` for personal rules) | Supports `@path/to/file.md` imports |
| Antigravity CLI | `AGENTS.md` or `GEMINI.md` in the folder you start in and its parents, plus `.agents/rules/*.md` (personal: `~/.gemini/AGENTS.md`) | Reads `AGENTS.md` natively, so shared rules need no extra file |
| Many tools | `AGENTS.md` | A shared convention; SlotSnap keeps its rules here |

SlotSnap writes the rules once in `AGENTS.md` and imports them:

```markdown
# CLAUDE.md
@AGENTS.md

## Claude-specific
- Use plan mode (Shift+Tab) for multi-file changes.
```

**What to put in it** (see [`sample-app/AGENTS.md`](../sample-app/AGENTS.md)):

1. What the app is, in two sentences
2. Commands: dev, test, lint, build
3. Folder map: where things live
4. Rules: "UI never imports the database directly", "never log personal data", "new behaviour needs a test"
5. Known gotchas

**Keep it short and true.** An instruction file that's out of date is worse than none. When the AI makes the same mistake twice, add a rule. In Claude Code you can just say *"add that to CLAUDE.md"*.

## 2. Plan before code

For anything touching more than one file, ask for a plan first.

- **Claude Code:** press **Shift+Tab** to enter *plan mode*. It reads and proposes but can't edit until you approve.
- **Antigravity CLI:** press Shift+Tab until it shows **plan** mode (or type `/plan …`), or say *"Don't edit anything yet. List the files you'd change and what you'd do in each."*

A good plan names the files, describes the change in each, lists risks, and says how it will be tested. If the plan touches 12 files for a "small" change, stop and ask why.

## 3. Prompting patterns that work

### Be specific about *what*, *where* and *done*

| ❌ Vague | ✅ Specific |
|---------|------------|
| "Make the form better" | "In `BookingForm.tsx`, when a field has an error, clear that field's error as soon as the user edits it. Other fields' errors stay. Add a test in `BookingForm.test.tsx`." |
| "Fix the bug" | "Booking 10:00 on the 15th blocks 10:00 on every other date too. Steps: … Expected: … Actual: … Find the cause before changing anything." |
| "Add payments" | "Plan only: add a Stripe Payment Link button after a successful booking. No backend yet. What files change?" |

### Useful phrases

- *"Explain what you're going to do before doing it."*
- *"Make the smallest change that fixes this."*
- *"Don't change anything outside `src/components/`."*
- *"Write the failing test first, run it, show me it fails, then fix."*
- *"What are two other ways to do this, and the trade-offs?"*
- *"Ask me questions if anything is unclear rather than guessing."*
- *"Review your own change for bugs, security issues and missing tests."*

### Use the right vocabulary

"Make the top bit smaller" is ambiguous. "Reduce the hero **headline** from `text-5xl` to `text-4xl` on mobile" is not. [Module 7](./07-frontend-vocabulary.md) is a whole module on this, because it makes the biggest difference to front-end requests.

### Show, don't just tell

- **Screenshots:** drag an image into Claude Code (or paste with Ctrl+V) and say *"the button in this screenshot is invisible. Why?"*
- **Errors:** paste the *whole* error, not a summary.
- **Examples:** *"Style it like the cards in `Features.tsx`."*

## 4. Small steps, frequent commits

One prompt = one feature or fix. After each:

```bash
npm test && npm run lint     # still green?
git diff                     # what actually changed?
git add -A && git commit -m "feat: clear field errors on edit"
```

Big-bang prompts ("build the whole app") produce code you don't understand, can't review and can't fix.

> **From the author:** in the early days AI went wrong quite often. I felt like I needed to be the developer and help it along, finding where the bugs were and what they were. Now AI mostly has a handle on that. What I still do is go back from time to time and ask about **refactoring and security**, particularly after adding a few new features. ([Module 13](./13-principles.md) explains why refactoring matters.)

A habit that keeps sessions calm: small, testable steps with a commit after each. When a request balloons ("while you're in there, also…"), `git restore .` and ask again, smaller.

## 5. Review everything (you are the senior engineer)

The AI writes the code; **you're responsible for it.** For every change:

- [ ] Read the diff in VS Code's Source Control panel. Do you understand each file that changed?
- [ ] Did it change files you didn't ask about? Why?
- [ ] Did it delete tests or "simplify" checks to make things pass? (A classic.)
- [ ] Run the app and click through the feature yourself.
- [ ] Any secrets, API keys or personal data in the code or logs?

Ask the *other* AI for a review: *"Here's a diff. Review it for bugs, security issues and readability."* Claude Code also has a built-in `/review`-style command, and `/security-review` for security checks (see [Module 15](./15-security.md)).

## Common AI failure modes (and fixes)

| What happens | What to do |
|--------------|-----------|
| It says "done!" but didn't run anything | "Run `npm test` and show me the real output." |
| It invents a library function that doesn't exist | "Check the official docs for [library] and cite the function you're using." |
| It fixes the symptom, not the cause | "Explain the root cause before proposing a fix." |
| It goes round in circles on a bug | Stop. Commit or reset. Start a fresh session with a clean bug report ([Module 12](./12-bugs-and-logging.md)). |
| It rewrites half the app for a small change | "Smallest possible change, only in [file]." Reject and retry. |
| The session gets long and it forgets rules | Start a new session; the instruction files reload automatically. |

## Managing cost and context

- **Fresh sessions for fresh tasks.** Long conversations get slower, pricier and more confused.
- **Point at files** ("look at `src/data/index.ts`") instead of "look at everything".
- **Cheaper models for simple jobs** (renames, copy changes), the best model for planning and tricky bugs.

## 12 habits for getting more from Claude (the app)

The terminal tools are for building. The Claude app (desktop, web and mobile) is where much of the planning, writing and research happens. Habits that pay off:

1. **Use the desktop app** rather than a browser tab: it can work with your files and other apps.
2. **Check your privacy settings, turn on memory, then let Claude interview you for 15 minutes** about how you work. Settings → Privacy controls whether your chats can be used to train models.
3. **Pick the model for the job:** Sonnet for everyday work, Opus when the job needs deeper thinking, Haiku for quick errands.
4. **Web search for a quick answer, Research for a full report** with its sources.
5. **Put your business in a Project:** who you are, who you serve, how you write. You stop re-explaining yourself in every chat.
6. **Turn anything you do often into a skill** ([Module 6](./06-ai-skills.md)), so it's done the same way every time.
7. **One skill per task**, then chain them into a workflow (research → outline → draft → edit).
8. **Connect the tools you already use** (email, calendar, Drive) so Claude works from your real, live information.
9. **No connector? Use Claude in Chrome.** It uses websites the way you would: clicks, types, reads the page.
10. **Ask for the finished thing:** the dashboard, the slide deck, the spreadsheet. Not a paragraph about how to make one.
11. **Hitting your usage limit? Start a new chat for each task.** Long threads re-read everything and burn through your allowance.
12. **Start with the job you hate most.** That's where you'll feel the time saved first.

## 🧪 Exercise

1. Read SlotSnap's `AGENTS.md`, then write one for your own project.
2. In SlotSnap, use plan mode to ask: *"Add a 'session length' line under each time slot. Plan only."* Critique the plan.
3. Make a tiny change, review the diff, commit it. Then ask the *other* AI to review that commit.

**Next:** [Module 6: Skills for your AI (and for you) →](./06-ai-skills.md)
