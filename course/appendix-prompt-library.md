# Appendix: Prompt library

Copy, paste, fill in the `<placeholders>`. Works with Claude Code and Antigravity CLI.

## Planning

**Sharpen an idea (Module 1)**
```text
I want to build an app. Rough notes: <paste>.
Act as a sceptical product coach. Ask me up to 8 questions, one at a time,
to sharpen the problem, target user and MVP. Then write a one-page PLAN.md
with: Problem, Who it's for, MVP (max 6 must-haves), Not in MVP, User
journey, Data, Success metric, Constraints. Push back on scope creep.
```

**Find a niche (Module 2)**
```text
My background: <…>. Suggest 10 narrow niches where a simple web app saves
time or money. For each: exact person, painful task, current workaround,
where they gather online, how they'd pay, and one risk. No generic answers.
```

**Prepare customer interviews**
```text
Write 10 interview questions following The Mom Test for <niche> about
<problem>. Focus on past behaviour and current workarounds. No questions
that pitch my idea.
```

**Choose a data route (Module 10)**
```text
My data requirements: <paste the Module 10 table>. I'm leaning towards
<Supabase/Firebase/local>. Argue for each of the other options, list the
risks I'm underestimating, then give a recommendation with reasons.
```

## Building

**Project onboarding**
```text
Read AGENTS.md (or CLAUDE.md/GEMINI.md) and give me a tour of this project:
what it does, the folder structure, how data flows from UI to storage,
and how to run tests. Keep it under 300 words.
```

**New feature (plan first)**
```text
Plan only, don't edit. Feature: <user story + acceptance criteria>.
List: files to change and why, new tests, risks, and anything unclear.
Keep the change as small as possible.
```

**Build with TDD**
```text
Implement <feature> test-first: write the failing test(s), run them and
show they fail, implement the smallest change to pass, run all tests,
lint and build, and show me the real output.
```

**UI change with precise vocabulary (Module 7)**
```text
In <file/section>, change the <element> so that <change> on <screens/states>,
because <reason>. Use existing brand tokens and match the style of <example>.
Don't change anything else.
```

**From a screenshot**
```text
[paste screenshot] The <circled element> should <desired result>.
Find the component that renders it, explain the cause, then fix it.
```

## Debugging (Module 12)

**Bug report**
```markdown
## Bug
<one sentence>
## Steps to reproduce
1. …
## Expected
…
## Actual
… (full error / screenshot)
## Environment
local/production · browser · data route · commit/tag
## What I've tried / suspect
…
## Instructions
Find the ROOT CAUSE and explain it before changing code. Write a failing
test that reproduces it, then make the smallest fix. Run all tests and show
the real output.
```

**Explain an error**
```text
Explain this error in plain English, tell me which file and line to look
at, and list the 3 most likely causes in order. Don't fix it yet.
<paste full error>
```

**Going in circles**
```text
Stop. Summarise what we've tried, what we've learnt, and what we still
don't know. Propose a different way to find the cause.
```

## Quality

**Self-review**
```text
Review your last change as a strict senior engineer: bugs, edge cases,
missing tests, security issues, accessibility, and anything that makes the
code harder to maintain. List findings by severity. Don't fix yet.
```

**Second-opinion review (paste into the other AI)**
```text
Review this diff for correctness, security and readability. Be specific,
cite lines, and rank by severity. <paste `git diff`>
```

**Refactor safely (Module 13)**
```text
Refactor <file/area> without changing behaviour: <goal, e.g. extract the
time-slot picker into its own component>. Run tests before and after; they
must stay green. One commit, message starting "refactor:".
```

**Find refactoring candidates**
```text
List the 5 biggest maintainability problems in src/, with file, smell,
suggested refactor, effort (S/M/L) and risk. Don't change anything.
```

## Security (Module 15)

**Security review of a change**
```text
Security review of this change: authentication/authorisation, data exposure,
input validation, secrets, logging of personal data, and RLS/security-rule
impact. For each issue: severity, how it could be exploited, and the fix.
```

**Check RLS / rules**
```text
Here are my <RLS policies / firestore.rules>: <paste>. As an
unauthenticated attacker with my public key, what can I read, create,
update or delete? Show the exact requests. Then propose tighter rules.
```

## Learning (Module 6)

**Teach me**
```text
Explain <concept> using this project as the example. Start simple, then
show the actual code where it's used, then give me a 3-question quiz.
```

**Vocabulary quiz**
```text
Quiz me on front-end vocabulary: describe a UI element or state, I'll name
it. 10 rounds, one at a time, tell me the correct term after each answer.
```

**Write a skill from a mistake**
```text
We just <mistake, e.g. forgot to update firestore.rules when adding a field>.
Write a SKILL.md (name, description saying exactly when to use it, ordered
checklist, "done when") so this never happens again.
```

## Selling (Modules 2 & 16)

**Landing page copy**
```text
Write hero, 3 features and an FAQ for <product> for <niche>. Positioning:
<one-liner>. Use their words: <quotes from interviews>. Plain, specific,
no hype. Give 3 headline options.
```

**Launch post**
```text
Write a launch post for <community> about <product>. Lead with the problem
and my story, show what it does in 3 bullets, offer founding-member pricing,
ask for feedback. Match the community's tone; no hard sell.
```
