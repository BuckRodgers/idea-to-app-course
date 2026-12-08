# 15. Security: what to check and how often

> **Goal:** understand the security basics that matter most for small apps, and follow a simple cadence so checks actually happen.

You don't need to become a security expert. You do need to avoid the handful of mistakes behind most small-app breaches: **leaked keys**, **open databases**, **trusting the browser** and **outdated dependencies**.

## The five rules

1. **Never trust the browser.** Anything in front-end code, including `VITE_` env vars, is visible to anyone. Real protection lives on the server: **RLS** (route A) or **security rules** (route B).
2. **Secrets never go in git or the front end.** Supabase secret/service_role keys, Firebase admin credentials, Stripe secret keys, API keys for AI services: server-side only, in your host's environment settings.
3. **Least privilege.** Give every key, user and tool the minimum access it needs. The public can *create* bookings; only owners can *read* them.
4. **Validate twice.** In the UI for friendliness, and in the database for safety (SlotSnap's SQL `check` constraints and Firestore `isValidBooking` mirror `validation.ts`).
5. **Keep things updated.** Most attacks use known holes in old dependencies.

## Common mistakes (and SlotSnap's defences)

| Mistake | What happens | Defence |
|---------|-------------|---------|
| Secret key in a `VITE_` variable | Anyone can copy it from the browser and bypass all security | `.env.example` warns; only publishable/web-config keys in the front end |
| `.env` committed to GitHub | Bots scan GitHub for keys within minutes | `.gitignore` covers `.env*`; GitHub push protection; **rotate immediately if it happens** |
| RLS disabled / Firestore "test mode" | The whole database is public | RLS on every table; production-mode rules; the "attacker fetch" test ([Route A](./10a-route-supabase.md)) |
| "Any logged-in user" = admin | Anyone who signs up can read everything | `is_owner()` / `isOwner()` checks a specific owners list |
| Showing raw database errors | Leaks table names, structure, sometimes data | Friendly messages to users, details to the logger ([Module 12](./12-bugs-and-logging.md)) |
| Logging personal data | Logs become a privacy breach | Log ids/dates/codes only |
| Rendering user input as HTML | Cross-site scripting (XSS) | React escapes text by default; **never** use `dangerouslySetInnerHTML` with user content |
| No security headers | Clickjacking, content sniffing, unsafe script loading | `vercel.json` headers (below) |
| Old dependencies | Known vulnerabilities | `npm audit`, Dependabot |
| AI tool with production database access | An agent mistake changes real data | Give AI tools **dev** projects and read-only access |

## Security headers (SlotSnap's `vercel.json`)

| Header | Protects against |
|--------|-----------------|
| `Content-Security-Policy` | Only allows scripts/styles/connections from approved places (your site, Supabase, Firebase); a strong XSS defence |
| `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` | Your site being embedded in someone else's page (clickjacking) |
| `X-Content-Type-Options: nosniff` | Browsers guessing file types dangerously |
| `Referrer-Policy` | Leaking full URLs to other sites |
| `Permissions-Policy` | Pages using camera/microphone/location unexpectedly |
| `Strict-Transport-Security` | Downgrading to insecure HTTP |

Check yours at [securityheaders.com](https://securityheaders.com) after deploying. If you add a new service (analytics, Stripe), update the CSP `connect-src`/`script-src`, or it will be blocked (look for CSP errors in the console).

## The cadence: how often to check what

This is the heart of the module. Put it in your calendar.

| How often | Check | How |
|-----------|-------|-----|
| **Every commit** | No secrets in the diff; no `.env` files staged | `git diff --staged`; GitHub **secret scanning push protection** on |
| **Every PR / feature** | AI security review of the change | Claude Code: `/security-review`; or ask Antigravity CLI (`agy`): *"Review this diff for security issues: auth, data exposure, input validation, secrets."* |
| | New table/collection? RLS/rules added **and tested** | Attacker-fetch test / Rules Playground |
| | New env var? Is it really safe to be public? | If it's a secret, it must not start with `VITE_` |
| **Every sprint (weekly)** | Dependency vulnerabilities | `npm audit` (fix *high*/*critical* now); review **Dependabot** PRs |
| | Supabase **Security Advisor** / Firebase rules review | Dashboard |
| | Error logs for odd patterns (lots of failed writes, permission errors) | Supabase/Firebase logs, Sentry |
| **Monthly** | Who has access? (dashboards, GitHub, Vercel, registrar, email) Remove old collaborators | Each service's team/members page |
| | 2-factor authentication on every account above | Especially **registrar** and **email**: whoever controls those controls everything |
| | Backups exist **and you've tested a restore** | Restore to a dev project |
| | `npm outdated`: plan major upgrades | Maintenance sprint |
| **Quarterly** | Full review against the [OWASP Top 10](https://owasp.org/www-project-top-ten/) | Ask your AI to walk through each item for your app; fix findings |
| | Rotate long-lived keys (server API keys, webhooks secrets) | Generate new → update host env → redeploy → revoke old |
| | Review data you store: still needed? Delete what you don't need (GDPR "data minimisation") | |
| | Check security headers and Lighthouse Best Practices | securityheaders.com, Lighthouse |
| **Immediately** | A key leaked, a laptop lost, a collaborator left, a suspicious login | Rotate keys, revoke sessions, review logs, tell affected users if data was exposed |
| **Before launch** | Everything in this module, plus the launch checklist ([Module 16](./16-launch.md)) | |

### If a secret leaks (it happens)

1. **Rotate it first.** Create a new key, update Vercel/host env vars, redeploy, then **revoke the old key**. Deleting the commit is *not* enough; it's in git history and probably already scraped.
2. Check the service's logs for use of the old key.
3. If customer data may have been accessed, follow your legal obligations (e.g. GDPR breach notification within 72 hours in the UK/EU).
4. Write down what happened and add a guard (a hook, a skill step, a CI check).

## Using AI for security (carefully)

- ✅ Ask for reviews of **diffs**, rules and SQL policies: *"Can an unauthenticated user read any booking with these RLS policies? Show me the query they'd use."*
- ✅ Ask it to **write tests** for security rules (Firestore emulator) and for RLS
- ✅ Make a **security-review skill** for your stack ([Module 6](./06-ai-skills.md)) so the checklist is applied consistently
- ⚠️ Don't paste real secrets or customer data into prompts
- ⚠️ An AI saying "looks secure" is not proof. Test it (attacker fetch, Rules Playground)

## Route-specific quick checks

| 🅰️ Supabase | 🅱️ Firebase | 🅲 Local |
|-------------|-------------|----------|
| RLS on every table | No `if true` writes; reads limited | No sensitive data stored |
| Secret key not in repo/front end | No service-account JSON in repo/front end | Warning banner visible |
| Security Advisor clean | Rules tested in emulator/playground | Export/backup available |
| Auth redirect URLs correct | Authorized domains correct; App Check considered | |
| Sign-ups limited if only owners log in | Budget alerts on Blaze | |

> **From the field:** across the booking tool (Supabase) and our Firestore work, the scary moments were never sophisticated attacks. They were configuration: a policy that was more open than intended, a key in the wrong place. A routine (this cadence table) catches those cheaply.
>
> 📝 **Author's story:** *(add a security near-miss or check that caught something in your projects.)*

## 🧪 Exercise

1. Turn on **secret scanning** and **Dependabot** for your GitHub repo (Settings → Code security).
2. Run `npm audit` in `sample-app` and read the output.
3. Add the cadence table's weekly and monthly items to your calendar.
4. Do the attacker test for your route (Route A fetch / Route B Rules Playground).

**Next:** [Module 16: Launch →](./16-launch.md)
