# 11. Deploy & domains

> **Goal:** put your app on the internet, on your own domain, with automatic deploys every time you push to GitHub, without breaking your email.

> **From the field:** we've bought domains through **Squarespace**, **Cloudflare** *and* **Vercel**, and hosted Mindset Method on **Vercel**. Every registrar works; what bites you is **DNS**: records pointing at the wrong place, a proxy setting, or moving nameservers and silently breaking email.
>
> 📝 **Author's story:** *(add your domain story: why you used each registrar, and the DNS problem that cost you the most time.)*

## The pieces

| Piece | What it is | Analogy |
|-------|-----------|---------|
| **GitHub repo** | Where your code lives | The recipe book |
| **Host** (Vercel) | Builds your code and serves it to visitors | The kitchen |
| **Registrar** | Where you buy/rent the domain name | The land registry |
| **DNS** | The records that say where your domain points | The signposts |
| **Nameservers** | Which company's DNS is in charge of your domain | Who owns the signposts |

You can buy the domain in one place, manage DNS in another and host in a third. That flexibility is also why it gets confusing.

## Step 1: Put the code on GitHub

```bash
git remote add origin https://github.com/<you>/<your-app>.git
git push -u origin main
```

Or with the GitHub CLI: `gh repo create <your-app> --private --source . --push`.

> ⚠️ Before the first push, run `git status` and make sure **no `.env` / `.env.local` file** is listed. SlotSnap's `.gitignore` ignores them; check yours does too.

## Step 2: Deploy on Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import your GitHub repo.
2. **Framework preset:** Vite (detected automatically).
3. **Root directory:** if your app is in a subfolder (like `sample-app/`), set it here.
4. **Environment variables:** add the same `VITE_…` values as your `.env.local` (Route A or B). Add them for **Production** and **Preview**. Ideally preview uses your *dev* database and production your *prod* one.
5. **Deploy.** In a minute you get a `something.vercel.app` URL.

From now on:

- Every push to `main` → **production deploy**
- Every push to another branch / pull request → a **preview deploy** with its own URL to test before merging
- Something broke? **Deployments → ⋯ → Promote / Instant Rollback** to the previous working version

> ⚠️ **Changing an env var does not update the live site.** Vite bakes `VITE_` variables in at build time, so you must **redeploy** after changing them.

### Single-page app routing

SlotSnap has a page at `/anatomy`. On a static host, visiting `/anatomy` directly returns 404 unless you rewrite every path to `index.html`. SlotSnap's `vercel.json` does that, and adds security headers ([Module 15](./15-security.md)):

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [ ... ]
}
```

## Step 3: Connect your domain

In Vercel: **Project → Settings → Domains → Add** `yourdomain.com` (and `www.yourdomain.com`). Vercel then shows **exactly which DNS records to create**. Always copy the values it shows you; they can differ per project and change over time.

Typically:

| Type | Name / Host | Value | For |
|------|-------------|-------|-----|
| **A** | `@` (the root, "apex") | an IP address Vercel gives you | `yourdomain.com` |
| **CNAME** | `www` | a Vercel hostname it gives you | `www.yourdomain.com` |
| **TXT** | as shown | as shown | Only if Vercel asks you to verify ownership |

Choose one as primary (e.g. `yourdomain.com`) and let Vercel **redirect** the other to it.

### DNS record types you'll meet

| Record | Does | Example |
|--------|------|---------|
| **A** | Points a name to an IPv4 address | `@ → 76.76.21.21` |
| **AAAA** | Same, for IPv6 | |
| **CNAME** | Points a name to another name | `www → cname.vercel-dns.com` |
| **MX** | Where **email** for the domain goes | `@ → mx1.yourmailprovider.com` |
| **TXT** | Text for verification and email security (SPF, DKIM, DMARC) | `v=spf1 include:… ~all` |
| **NS** | Which nameservers are in charge | `ns1.vercel-dns.com` |

**Propagation:** changes can take minutes to (rarely) 48 hours. Check with [dnschecker.org](https://dnschecker.org) or `nslookup yourdomain.com`.

## Registrars compared: Squarespace, Cloudflare, Vercel

| | Squarespace Domains | Cloudflare Registrar | Vercel Domains |
|---|---|---|---|
| **Price** | Retail; check the **renewal** price, not just year one | **At cost** (no markup) | Retail-ish, simple |
| **DNS** | Their DNS editor | **Must** use Cloudflare's DNS | Vercel DNS, auto-configured |
| **Ease with Vercel** | Add A + CNAME records manually | Add records; **set proxy to "DNS only" (grey cloud)** | Easiest: one click |
| **Email** | Easy Google Workspace setup | Free **Email Routing** (forwarding) | Add MX records yourself |
| **Good for** | People already on Squarespace / ex-Google Domains customers | Cost-conscious; extra security/CDN tools | Speed and simplicity |
| **Watch out for** | Higher renewals; DNS UI differs from guides | Orange-cloud proxy conflicts with Vercel's SSL; transfers need unlock + auth code | Domain tied to your Vercel account/team |

> Google Domains customers were moved to Squarespace, which is why many people end up there without choosing it.

### The four classic DNS mistakes

1. **Breaking email when changing nameservers.** If you move nameservers (e.g. to Cloudflare or Vercel), the *new* DNS starts **empty** unless records are imported. Your **MX, SPF, DKIM and DMARC** records must exist at the new provider *before* you switch, or email stops arriving. **Screenshot every existing DNS record before changing anything.**
2. **Cloudflare proxy (orange cloud) in front of Vercel.** It can cause redirect loops or SSL errors. For records pointing at Vercel, use **DNS only** (grey cloud) unless you know why you need the proxy.
3. **Two sets of records fighting.** An old A record for a parking page plus the new Vercel A record means visitors get one or the other at random. Delete old records for the same name.
4. **Editing DNS at the wrong place.** If your nameservers point at Cloudflare, edits at Squarespace do nothing. Check **who your nameservers are** first:

```bash
nslookup -type=NS yourdomain.com
```

## Step 4: Post-deploy checklist

Your database must also know about the new domain:

| Route | Do this |
|-------|---------|
| 🅰️ Supabase | Auth → URL Configuration: **Site URL** = production URL; add it to **Redirect URLs** |
| 🅱️ Firebase | Authentication → Settings → **Authorized domains**: add your domain |
| 🅲 Local | Remember data is per browser, so production starts empty for everyone |

Then:

- [ ] `https://yourdomain.com` loads, with the padlock (HTTPS) showing
- [ ] `www` redirects to the main domain (or the other way round)
- [ ] Deep links work: visit `/anatomy` directly
- [ ] A test booking works in production
- [ ] Email to `you@yourdomain.com` still arrives (send yourself one!)
- [ ] Run [securityheaders.com](https://securityheaders.com) on your URL
- [ ] Run Lighthouse (Chrome DevTools → Lighthouse)

## 🧪 Exercise

1. Deploy SlotSnap (root directory `sample-app`) to Vercel in local mode.
2. Push a change on a branch and open its preview URL.
3. Practise a rollback in the Vercel dashboard.
4. Write down your domain's current DNS records (screenshot them) *before* you ever change nameservers.

**Next:** [Module 12: Bugs, debugging & logging →](./12-bugs-and-logging.md)
