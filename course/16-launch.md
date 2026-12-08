# 16. Launch: and what comes after

> **Goal:** a calm launch with nothing obvious forgotten, and a loop for learning from real users afterwards.

## Pre-launch checklist

### Product
- [ ] The core journey works end to end **on production**, on a phone and a laptop
- [ ] Loading, empty and error states look intentional
- [ ] All placeholder text, test data and `?crash`-style dev helpers are gone or dev-only
- [ ] Real data route (A or B) in use; **not** local mode for customer data
- [ ] Owner can see and manage what customers create

### Technical
- [ ] `npm test`, `npm run lint`, `npm run build` all pass on `main`
- [ ] Production env vars set in Vercel; preview uses dev database
- [ ] Custom domain with HTTPS; `www` redirect works; deep links work
- [ ] Auth redirect URLs / authorised domains include production
- [ ] Error tracking in place (at least the error boundary; ideally Sentry)
- [ ] Lighthouse run: Accessibility, Best Practices, SEO ≥ 90

![Lighthouse scores for SlotSnap: Accessibility 100, Best Practices 100, SEO 100](./images/lighthouse-scores.png)

### Security ([Module 15](./15-security.md))
- [ ] RLS / rules tested with an "attacker" check
- [ ] No secrets in the repo or front end (search for `sk_`, `secret`, `service_role`)
- [ ] Security headers pass at securityheaders.com
- [ ] 2FA on GitHub, Vercel, database, registrar, email
- [ ] Backups understood and a restore tested

### Legal & trust
- [ ] **Privacy policy** saying what data you collect, why, where it's stored, how long, and how to request deletion (required under GDPR/UK GDPR if you have EU/UK users)
- [ ] **Terms of service** (especially if you take payments)
- [ ] Cookie banner **only if** you use non-essential cookies (analytics/ads); prefer privacy-friendly analytics that don't need one
- [ ] A contact email that works
- [ ] Business/tax registration as required where you live

### Marketing
- [ ] Positioning line from [Module 2](./02-niche-and-selling.md) on the hero
- [ ] Page title, meta description and a social share image (`og:image`)
- [ ] Analytics: [Vercel Web Analytics](https://vercel.com/analytics), [Plausible](https://plausible.io) or [PostHog](https://posthog.com)
- [ ] Your launch posts drafted for the communities where your niche hangs out
- [ ] A way to take payment (Stripe Payment Link is fine to start)

## Launch day

1. Deploy in the morning (never Friday evening).
2. Make a real purchase/booking yourself on production.
3. Post where your niche is; reply to every comment personally.
4. Watch error logs and analytics through the day.
5. Keep a **"launch notes"** file: every bug, question and request. That's your next backlog.

## After launch: the feedback loop

```text
Measure (analytics, errors) → Talk (users, support emails) → Decide (backlog) → Build (sprints) → Measure…
```

- **Talk to users weekly.** Five minutes with one paying user beats a week of guessing.
- **Track one number** that shows value (bookings made per week, active coaches) and watch it sprint by sprint.
- **Ask why people leave.** A one-question cancellation survey is gold.
- **Ship small improvements visibly.** A short changelog or update post tells users you're listening.

> **From the field:** launching the booking tool and Mindset Method taught us that the first week's feedback rewrites the roadmap. Keep the first sprint after launch flexible.
>
> 📝 **Author's story:** *(add your launch story: what you expected vs what happened, first paying customer, first painful bug.)*

## Where to go from here

- Run the full loop again on **your own idea**: [Module 1](./01-idea-to-plan.md) → plan → niche → route → build → ship.
- Use the [prompt library](./appendix-prompt-library.md) and [cheat sheets](./appendix-cheatsheets.md) as daily references.
- Keep your `LEARNINGS.md`, `AGENTS.md` and skills growing; they're your compounding advantage.

🎉 **You've launched.** One module left: how to keep shipping without upsetting the people now paying you.

**Next:** [Module 17: After launch →](./17-after-launch.md)
