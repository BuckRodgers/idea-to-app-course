# Appendix: Cheat sheets

## Terminal

| Task | Windows (PowerShell) | macOS / Linux |
|------|---------------------|---------------|
| Where am I? | `pwd` | `pwd` |
| List files | `ls` | `ls -la` |
| Go into a folder | `cd sample-app` | `cd sample-app` |
| Up one level | `cd ..` | `cd ..` |
| Make a folder | `mkdir my-app` | `mkdir my-app` |
| Copy a file | `Copy-Item .env.example .env.local` | `cp .env.example .env.local` |
| Open in VS Code | `code .` | `code .` |
| Stop a command | Ctrl + C | Ctrl + C |
| Previous command | ↑ | ↑ |
| Clear screen | `cls` | `clear` |
| What's on port 5173? | `netstat -ano \| findstr 5173` | `lsof -i :5173` |

## npm (SlotSnap scripts)

| Command | Does |
|---------|------|
| `npm install` | Install dependencies (run after cloning or pulling) |
| `npm run dev` | Start dev server |
| `npm test` | Run tests once |
| `npm run test:watch` | Re-run tests on save |
| `npm run lint` | Lint |
| `npm run build` | Type-check + production build |
| `npm run preview` | Serve the production build locally |
| `npm audit` | Check for known vulnerabilities |
| `npm outdated` | Show packages with newer versions |
| `npm ci` | Clean install, exactly what the lockfile says (CI) |
| `npm update` | Take patch + minor updates within the allowed range |
| `npm version minor` | Bump your app's version |

What each one means, and when to update: [Module 4c](./04c-npm-and-versions.md).

## Git

| Task | Command |
|------|---------|
| What changed? | `git status` / `git diff` |
| Save a snapshot | `git add -A` then `git commit -m "feat: …"` |
| History | `git log --oneline` |
| New branch | `git switch -c feat/thing` |
| Switch branch | `git switch main` |
| Look at a tag | `git switch --detach step-2` |
| Upload | `git push` (first time: `git push -u origin <branch>`) |
| Download | `git pull` |
| Discard uncommitted changes | `git restore .` |
| Undo the last commit (keep changes) | `git reset --soft HEAD~1` |
| Find the commit that broke it | `git bisect start` → `git bisect bad` → `git bisect good <tag>` |

Commit prefixes: `feat:` `fix:` `refactor:` `docs:` `test:` `chore:` `perf:` `ci:`

## Claude Code

| Task | How |
|------|-----|
| Start | `claude` in your project folder |
| Plan mode | Shift + Tab |
| Paste a screenshot | Drag in, or Ctrl + V |
| Reference a file | `@src/components/BookingForm.tsx` |
| Project rules | `CLAUDE.md` (can `@import` other files) |
| Personal rules | `~/.claude/CLAUDE.md` |
| Skills | `.claude/skills/<name>/SKILL.md` |
| Help / commands | `/help` |
| Security review | `/security-review` |
| Clear context | `/clear` |
| Stop the current action | Esc |

## Antigravity CLI (`agy`, replaces Gemini CLI)

| Task | How |
|------|-----|
| Install (macOS/Linux) | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` |
| Install (Windows) | `irm https://antigravity.google/cli/install.ps1 \| iex` |
| Start | `agy` in your project folder |
| One-off prompt | `agy -p "explain src/data/index.ts"` |
| Project rules | `AGENTS.md` (or `GEMINI.md`), `.agents/rules/*.md` |
| Personal rules | `~/.gemini/AGENTS.md` |
| Skills | `.agents/skills/<name>/SKILL.md`, or point `.agents/skills.json` at `.claude/skills` |
| List skills | `/skills` |
| Modes | Shift+Tab cycles default → accept-edits → auto → plan; or `agy --mode=plan` |
| Plan first | `/plan <task>` |
| Usage / quota | `/usage` or `agy usage` |
| Migrate from Gemini CLI | `agy plugin import gemini` |

## Tailwind

| Need | Classes |
|------|---------|
| Centre a block | `mx-auto max-w-5xl` |
| Row, centred, spread | `flex items-center justify-between` |
| Responsive grid | `grid gap-6 sm:grid-cols-2 lg:grid-cols-3` |
| Card | `rounded-2xl border border-slate-200 p-6 shadow-sm` |
| Primary button | `rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700` |
| Focus ring | `focus:outline-none focus:ring-2 focus:ring-brand-500` |
| Disabled look | `disabled:opacity-50 disabled:cursor-not-allowed` |
| Hide on mobile | `hidden sm:block` |
| Sticky header | `sticky top-0 z-10 bg-white/90 backdrop-blur` |
| Toast position | `fixed bottom-4 right-4 z-50` |

## DNS

| Record | Name | Points to | For |
|--------|------|-----------|-----|
| A | `@` | IP from Vercel | root domain |
| CNAME | `www` | hostname from Vercel | www |
| MX | `@` | your mail provider | email, **don't delete** |
| TXT | `@` / as given | SPF / DKIM / verification | email security, ownership |

Check: `nslookup yourdomain.com` · `nslookup -type=NS yourdomain.com` · [dnschecker.org](https://dnschecker.org)

## HTTP status codes

| Code | Means | Usually |
|------|-------|---------|
| 200 / 201 | OK / created | 👍 |
| 301 / 308 | Moved permanently | Redirects (www → apex) |
| 400 | Bad request | Invalid data sent |
| 401 | Not logged in | Missing/expired session |
| 403 | Forbidden | RLS/rules said no |
| 404 | Not found | Wrong URL, or SPA rewrite missing |
| 409 | Conflict | e.g. duplicate (slot taken) |
| 429 | Too many requests | Rate limited |
| 500 | Server error | Check server/function logs |

## Security cadence (Module 15)

| Every commit | Every PR | Weekly | Monthly | Quarterly |
|-------------|---------|--------|---------|-----------|
| No secrets staged | AI security review; rules/RLS tested | `npm audit`, Dependabot, advisor | Access review, 2FA, restore test | OWASP Top 10, key rotation, data minimisation |
