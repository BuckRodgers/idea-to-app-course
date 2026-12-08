# 10. Pick your data path (choose your own adventure)

> **Goal:** work out your app's data requirements *first*, then choose one of three routes and follow only that one.
>
> 🅰️ [Route A: Supabase](./10a-route-supabase.md) · 🅱️ [Route B: Firebase Firestore](./10b-route-firebase.md) · 🅲 [Route C: Local storage only](./10c-route-local-only.md)

Where your data lives is the hardest thing to change later. Switching databases after launch means migrating real customers' data, rewriting security rules and retesting everything. Ten minutes on requirements now saves weeks later.

> **From the field:** we've built on all three. The booking tool uses **Supabase**, and we've also built with **Firebase Firestore**. Both are excellent. The pain came from *not writing requirements down first* and discovering a need (reporting, multi-user access, privacy rules) after the data structure was set.
>
> 📝 **Author's story:** *(add which requirement surprised you on the booking tool or a Firestore project, and what it cost to change.)*

## Step 1: Get your requirements in order

Answer each question for **your** app. Write the answers in `PLAN.md`.

| # | Question | Your answer |
|---|----------|-------------|
| 1 | Does **more than one person** need to see the same data? (e.g. a client books, the owner sees it) | yes / no |
| 2 | Do users need to **log in**? Who: owner only, or every customer? | |
| 3 | Is the data **personal or sensitive**? (names, emails, health, money) | |
| 4 | Must data **survive** a cleared browser, a lost phone, a new laptop? | |
| 5 | Is your data **relational**: lots of linked things you'll want to filter, join and report on? (clients ↔ bookings ↔ payments ↔ staff) | |
| 6 | Do you need **real-time** updates (chat, live dashboards) or **offline-first** mobile use? | |
| 7 | What's your **budget**, and do you prefer **predictable** monthly pricing or **pay-per-use**? | |
| 8 | Are you already using **Google** services (Firebase Auth, Analytics, Google Cloud)? | |
| 9 | Will you want to **query data with SQL**, export to spreadsheets, or build reports? | |
| 10 | Is this a **prototype** to show people, or a product for paying customers? | |
| 11 | Where must the data be stored (region / GDPR)? Do you need **backups** you can restore? | |

## Step 2: Read the decision table

| If you answered… | Lean towards |
|------------------|--------------|
| Q1 **no** *and* Q4 **no** *and* Q10 **prototype** | 🅲 **Local only** |
| Q5 **yes** or Q9 **yes** (relational, reporting, SQL) | 🅰️ **Supabase** |
| Q6 **real-time / offline mobile** is central | 🅱️ **Firebase** |
| Q8 **yes** (already in Google's ecosystem) | 🅱️ **Firebase** |
| Q7 **predictable monthly cost** matters most | 🅰️ **Supabase** (tiered plans) |
| Q7 **pay only for what you use** at small scale | 🅱️ **Firebase** (generous free quota, then per read/write) |
| Q3 **sensitive** data | 🅰️ or 🅱️ **with careful security rules**, never 🅲 |
| Q1 **yes** | 🅰️ or 🅱️. **Local storage cannot share data between people.** |

### Side by side

| | 🅰️ Supabase | 🅱️ Firebase Firestore | 🅲 localStorage |
|---|---|---|---|
| **What it is** | Hosted Postgres (SQL) database + auth + storage | Google's document (NoSQL) database + auth + hosting | A small key/value store inside one browser |
| **Data shape** | Tables with rows, relations, constraints | Collections of JSON-like documents | One JSON string per key |
| **Security** | Row Level Security (SQL policies) | Security rules (own language) | None. The user can read and edit everything |
| **Shared between users** | ✅ | ✅ | ❌ |
| **Survives cleared browser** | ✅ | ✅ | ❌ |
| **Logins** | Supabase Auth | Firebase Auth | ❌ |
| **Real-time** | ✅ (Realtime channels) | ✅ (built-in listeners) | ❌ |
| **Offline** | Limited | ✅ Strong (mobile SDKs) | ✅ (it *is* offline) |
| **Reporting / SQL** | ✅ Excellent | ⚠️ Limited queries; export for reporting | ❌ |
| **Pricing model** | Free tier, then monthly plans | Free (Spark) quota, then pay-as-you-go (Blaze) | Free |
| **Lock-in** | Low: it's standard Postgres | Higher: Firestore-specific | None |
| **Watch out for** | Free projects pause when inactive; RLS must be on | Bills grow with reads; rules are easy to get wrong | Data loss, no sharing, no privacy |
| **Used by** | The booking tool | Our Firestore projects | SlotSnap's demo mode |

## Step 3: How SlotSnap supports all three

SlotSnap's UI talks only to the `BookingRepository` interface. One file, `src/data/index.ts`, picks the implementation from an environment variable:

```ts
switch (config.backend) {
  case 'local':    return new LocalBookingRepository()
  case 'supabase': return new SupabaseBookingRepository(createClient(url, key))
  case 'firebase': return new FirebaseBookingRepository(getFirestore(initializeApp(cfg)))
}
```

So switching routes means **changing `.env.local`, not rewriting the app**. This is the **Repository pattern** ([Module 13](./13-principles.md)), and it's the reason SlotSnap can be a choose-your-own-adventure at all.

```bash
cp .env.example .env.local      # then edit VITE_DATA_BACKEND
```

| Route | `VITE_DATA_BACKEND` | Also set |
|-------|---------------------|----------|
| 🅰️ | `supabase` | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` |
| 🅱️ | `firebase` | `VITE_FIREBASE_API_KEY`, `..._AUTH_DOMAIN`, `..._PROJECT_ID`, `..._APP_ID` |
| 🅲 | `local` (default) | nothing |

If anything is missing, SlotSnap shows a setup screen listing exactly what:

![Setup screen listing the missing Supabase environment variables](./images/config-error-screen.png)

## Step 4: Choose, then follow one route

| | Go to |
|---|---|
| 🅰️ I chose **Supabase** | [Route A: Supabase →](./10a-route-supabase.md) |
| 🅱️ I chose **Firebase Firestore** | [Route B: Firebase →](./10b-route-firebase.md) |
| 🅲 I'm staying **local** for now | [Route C: Local only →](./10c-route-local-only.md) |

Still unsure? Choose **Supabase**. It's standard SQL (skills transfer anywhere), has predictable pricing and handles reporting well. You can still test with route C while you decide.

## 🧪 Exercise

1. Fill in the requirements table for your own app and add it to `PLAN.md`.
2. Ask your AI to challenge your choice: *"Here are my requirements: … I'm leaning towards [route]. Argue for the other two, then tell me which risks I'm underestimating."*
3. Pick a route and follow it.
