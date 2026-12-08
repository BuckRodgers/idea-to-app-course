# 10A. Route A: Supabase

> **You chose Supabase:** a hosted Postgres database with logins, storage and Row Level Security.
> **Time:** about 30 minutes. **You'll need:** a free account at [supabase.com](https://supabase.com).
> **Other routes:** [B: Firebase](./10b-route-firebase.md) · [C: Local only](./10c-route-local-only.md) · [Back to the decision](./10-pick-your-data-path.md)

> **From the field:** the booking tool runs on Supabase. The biggest lessons: **turn on Row Level Security for every table from day one**, keep the **secret key** off the front end, and remember to add your real domain to the **auth redirect URLs** before launch (login links pointing at `localhost` are a classic launch-day bug).
>
> 📝 **Author's story:** *(add a specific Supabase moment from the booking tool: an RLS surprise, a paused project, an auth redirect issue.)*

## Key ideas first

| Term | Meaning |
|------|---------|
| **Project** | One database + its API, auth and storage |
| **Table** | Like a spreadsheet tab: columns (fields) and rows (records) |
| **Migration** | A SQL file that changes the database structure; kept in git so changes are repeatable |
| **Row Level Security (RLS)** | Rules *inside the database* deciding who can read/insert/update/delete which rows |
| **Policy** | One RLS rule, e.g. "anyone may insert bookings for today or later" |
| **Publishable key** (`sb_publishable_…`; older projects: **anon** key) | Safe to put in the browser. Identifies your project; RLS decides what it can do |
| **Secret key** (`sb_secret_…`; older: **service_role**) | Bypasses RLS completely. **Server-only. Never in the front end, never in git.** |

> ⚠️ **The most important sentence in this route:** your publishable key is public, so anyone can call your database directly. **Only RLS policies stand between them and your data.** A table with RLS off is readable and writable by the world.

## Step 1: Create the project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → **New project**.
2. Choose a name (`slotsnap-dev`), a **strong database password** (save it in a password manager), and a **region** close to your users (this matters for GDPR/data residency and speed).
3. Wait a minute or two while it's created.

> 💡 Create **two** projects eventually: `-dev` for building and `-prod` for real customers. Never experiment on production data.

## Step 2: Create the table and security rules

SlotSnap's migration is [`sample-app/supabase/migrations/001_bookings.sql`](../sample-app/supabase/migrations/001_bookings.sql). It:

- creates `bookings` with **check constraints** that match the app's validation (the database double-checks the front end)
- adds a **unique (date, time)** constraint, so two clicks at the same instant still can't double-book
- **enables RLS** and adds policies: the public may **insert** future bookings; only **owners** may **read** or **delete**
- adds `taken_times(date)`, a function that returns **only times**, so the public form can grey out taken slots without seeing names or emails
- adds an `app_owners` table and an `is_owner()` helper

**Run it:** Dashboard → **SQL Editor** → **New query** → paste the whole file → **Run**. You should see "Success. No rows returned".

*Prefer the command line?* The Supabase CLI keeps migrations in sync:

```bash
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

## Step 3: Connect SlotSnap

1. Dashboard → **Connect** (or **Project Settings → API Keys / Data API**). Copy the **Project URL** and the **publishable** key.
2. In `sample-app/`:

```bash
cp .env.example .env.local
```

```ini
# .env.local  (git-ignored; never commit it)
VITE_DATA_BACKEND=supabase
VITE_SUPABASE_URL=https://<your-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

3. Restart the dev server (`Ctrl+C`, then `npm run dev`). Vite only reads `.env` files at start-up.

The yellow "Local mode" banner disappears, and the sidebar now says the owner view needs a login. **That's RLS working**: the public page can't read bookings.

## Step 4: Test it properly

1. Make a booking in the app.
2. Dashboard → **Table Editor → bookings**. Your row is there. (The dashboard uses an admin role, so it can see everything.)
3. Pick the same date again: the time is struck through, because `taken_times()` reported it.
4. **Try to break it.** Open the browser console (F12) on your app and run:

```js
// Pretend to be an attacker using your public key
const r = await fetch('<VITE_SUPABASE_URL>/rest/v1/bookings?select=*', {
  headers: { apikey: '<publishable key>' },
})
console.log(await r.json())   // → []  (RLS hides every row from the public)
```

An empty array means your customers' emails are safe. If you see rows, **stop and fix your policies.**

5. Dashboard → **Advisors → Security Advisor**. Fix anything it flags.

## Step 5 (exercise): owner login

The owner view needs a login. Build it with your AI using this as the spec:

```text
Add owner sign-in to SlotSnap for the Supabase route using Supabase Auth
magic links (email). After sign-in, show BookingsPanel with listAll() and
remove(). Show a "Sign out" button. Don't show any of this in local or
firebase mode. Explain which RLS policy allows the owner to read.
```

Then in Supabase:

1. **Authentication → URL Configuration:** set **Site URL** to your production URL, and add `http://localhost:5173` and your production URL to **Redirect URLs**. *(Forgetting the production URL is the classic "login link goes to localhost" bug.)*
2. Sign in once, find your user id under **Authentication → Users**, then in the SQL editor:

```sql
insert into public.app_owners (user_id) values ('<your-user-id>');
```

3. Consider turning off **public sign-ups** (Authentication settings) if only you need to log in. The `is_owner()` policy protects data even if someone signs up, but fewer accounts means less to worry about.

## Step 6: Adding fields later

Never edit a migration that has already run. Add a new file, e.g. `002_add_phone.sql`:

```sql
alter table public.bookings add column phone text not null default ''
  check (char_length(phone) <= 30);
```

Then update the app using the `add-booking-field` skill ([Module 6](./06-ai-skills.md)).

## Costs and limits (check current pricing)

- **Free tier:** good for building and small launches. Free projects **pause after about a week of inactivity**; a paused project means your app stops working until you restore it in the dashboard.
- **Paid plans** add no pausing, daily backups and more resources. Upgrade *before* real customers depend on it.
- Keep an eye on **Usage** in the dashboard.

## Route A checklist

- [ ] RLS enabled on **every** table (Security Advisor shows none missing)
- [ ] Only the **publishable** key in the front end; the secret key is nowhere in the repo
- [ ] `.env.local` is git-ignored (`git status` doesn't show it)
- [ ] The "attacker" fetch returns `[]`
- [ ] Production URL added to Auth redirect URLs
- [ ] Separate dev and prod projects
- [ ] Backups understood (paid plan, or your own export routine)

**Next:** [Module 11: Deploy & domains →](./11-deploy-and-domains.md) (you'll add the same env vars to Vercel)
