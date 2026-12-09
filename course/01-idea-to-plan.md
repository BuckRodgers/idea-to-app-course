# 1. From idea to plan

> **Goal:** turn "I've got an idea for an app" into a one-page plan that you (and your AI) can build from.
> **Time:** 1–2 hours. **Output:** `PLAN.md` in your project folder.

AI makes building fast. That makes *deciding what to build* the most important skill you have. An AI will happily build the wrong thing beautifully.

## Step 1: Write the problem, not the solution

Most ideas start as a solution ("an app that…"). Rewrite yours as a problem a specific person has.

| ❌ Solution-first | ✅ Problem-first |
|-------------------|------------------|
| "A booking app with AI scheduling" | "Independent coaches lose 2–3 hours a week emailing back and forth to arrange sessions, and lose clients who give up." |
| "A mindset journaling app" | "People who start a mindset programme drop off in week 2 because there's no daily prompt keeping them accountable." |

Fill in this sentence for your idea:

> **[Specific person]** struggles with **[problem]** when **[situation]**, which costs them **[time / money / stress]**. Today they **[current workaround]**.

The "current workaround" matters most. If they already solve it with a spreadsheet, WhatsApp or a paper diary, you've found both your competitor *and* proof the problem is real.

## Step 2: Define the MVP

**MVP** stands for *Minimum Viable Product*: the smallest thing that solves the core problem well enough that someone would use it (or pay for it).

Use the **must / should / could / won't** method (often called *MoSCoW*):

| Must (MVP) | Should (v1.1) | Could (someday) | Won't (not now) |
|------------|---------------|-----------------|-----------------|
| Client picks a date and time | Email confirmation | Google Calendar sync | Mobile app |
| No double bookings | Owner login to see bookings | Payments at booking | AI scheduling |
| Owner can see bookings | Cancel / reschedule link | Multiple staff | Marketplace |

Rule of thumb: **if your MVP list has more than 5–7 items, it isn't minimal.** Every "must" you add is another week before a real person tries it.

> **From the author:** two features I expected to matter haven't, at least not yet. In Mindset Method I built "mastery": tracking how much training volume I'm doing, so I could see when I need a deload week or make predictions. In practice the software can work that out without me, and because I do many sports, it can't all be tracked anyway. Heart-rate variability (HRV) is probably the better metric to keep an eye on. In the booking tool I built an "umbrella" view across many clubs: stats and predictions to see which clubs need help and which are doing well, so others can learn how they do it. So far it hasn't been an interesting feature for users.

The lesson for your plan: build the core loop first, and treat everything else as an experiment that real usage has to justify.

## Step 3: Map the user journey

Write the steps a user takes, as a numbered list. This becomes your screens and your tests.

```text
SlotSnap: client books a session
1. Client opens the link the coach shared
2. Reads what the coach offers (hero, features)
3. Clicks "Book a session"
4. Enters name and email, picks a date, picks a free time
5. Clicks "Confirm booking"
6. Sees a confirmation message
7. (Coach) sees the new booking in their list
```

Each step tells you what to build *and* what can go wrong (step 4: taken slot? invalid email? date in the past?). Those "what can go wrong" answers become your validation rules and tests.

## Step 4: List your data

What does the app need to remember? Write it as "things" and their "details":

```text
Booking: name, email, date, time, notes, created at
Owner:   login email (later)
```

This is your **data model**. It's the single most expensive thing to change later, so spend 10 minutes on it now. Module 10 helps you choose where to store it.

## Step 5: Write the one-page plan (PRD)

A **PRD** (Product Requirements Document) sounds corporate, but a one-page version is the best prompt you'll ever give an AI. Save this as `PLAN.md` at the root of your project:

```markdown
# PLAN: <app name>

## Problem
<the sentence from step 1>

## Who it's for
<one specific person. "Everyone" is not an answer>

## MVP (must have)
- ...

## Not in the MVP (explicitly)
- ...

## User journey
1. ...

## Data
- Booking: ...

## Success looks like
<a number: "5 coaches using it weekly by <date>", "first paying customer by <date>">

## Constraints
- Budget: <e.g. free tiers only until first customer>
- Tech: <e.g. Vite + React + Tailwind, database chosen in Module 10>
- Time: <e.g. 6 hours a week>
```

### Let the AI help, but stay in charge

Paste your rough notes into Claude or Gemini with this prompt (it's also in the [prompt library](./appendix-prompt-library.md)):

```text
I want to build an app. Here are my rough notes: <paste>.
Act as a sceptical product coach. Ask me up to 8 questions, one at a time,
to sharpen the problem, the target user and the MVP. Then write a one-page
PLAN.md using this template: <paste template>.
Push back if my MVP has more than 6 must-haves.
```

Asking it to be **sceptical** and to ask **one question at a time** stops it from just agreeing with you and producing a bloated plan.

## Step 6: Sanity-check before you build

Answer honestly:

- [ ] Can I name 10 real people (or businesses) who have this problem?
- [ ] Have I spoken to at least 3 of them? ([Module 2](./02-niche-and-selling.md) shows how)
- [ ] Is my MVP buildable in 2–4 weeks of part-time work with AI?
- [ ] Do I know how I'll reach the first 10 users?
- [ ] Do I know roughly what I'll charge?

If you ticked fewer than 3, do Module 2 before writing code.

## 🧪 Exercise

1. Write the problem sentence for your idea.
2. Do a MoSCoW table and cut the "must" column to five items or fewer.
3. Save a `PLAN.md` using the template.
4. Compare with SlotSnap's plan: the sample app's `AGENTS.md` is essentially a technical version of this.

**Next:** [Module 2: Niche & selling →](./02-niche-and-selling.md)
