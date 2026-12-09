# 10B. Route B: Firebase Firestore

> **You chose Firebase:** Google's document database with authentication, security rules and real-time updates.
> **Time:** about 30 minutes. **You'll need:** a Google account and [console.firebase.google.com](https://console.firebase.google.com).
> **Other routes:** [A: Supabase](./10a-route-supabase.md) · [C: Local only](./10c-route-local-only.md) · [Back to the decision](./10-pick-your-data-path.md)

> **From the author:** I find Firebase's project setup confusing. I ended up with one Firebase project that all my apps work with. And location matters: I had to move my database from the US to Europe for GDPR, and since then I pay a small fee.

What to take from that: choose the database **location** before you create it (a Firestore database's location can't be changed afterwards), and give each separate product its own Firebase project, plus a dev project, so rules, billing and data don't get tangled. Also remember that **security rules are the whole game**, because the web config is public, and that **every document read costs money** at scale.

## Key ideas first

| Term | Meaning |
|------|---------|
| **Project** | One Firebase project = Firestore + Auth + Hosting + more |
| **Collection** | A group of documents (like a folder): `bookings`, `slots` |
| **Document** | One record, a JSON-like object with an id: `bookings/abc123` |
| **Security rules** | A small language deciding who can read/write each document (`firestore.rules`) |
| **Web config** (`apiKey`, `projectId`…) | Identifies your project to the browser. **Not a secret**: anyone can see it |
| **Service account / Admin SDK key** | Full admin access, bypasses rules. **Server-only. Never in the front end or git.** |
| **Spark / Blaze** | The free plan / the pay-as-you-go plan |

> ⚠️ Firestore has no "tables with constraints" to fall back on. If your rules say `allow read, write: if true;` (the "test mode" default), **anyone on the internet can read, change or delete all your data.**

## How SlotSnap models bookings in Firestore

Documents work differently from tables, so SlotSnap uses **two collections**:

```text
slots/2026-12-15_10:00   → { date: "2026-12-15", time: "10:00" }   public, no personal data
bookings/<auto-id>       → { name, email, date, time, notes, createdAt }   private
```

- The **slot document's id** acts as a lock. The rules only allow slots to be **created**, never updated, so a second booking for the same slot is rejected by the server.
- A booking can only be created if its slot document exists after the write (`existsAfter`), so both are written together in a **transaction**.
- The public form reads `slots` to grey out taken times. It never reads `bookings`.

See [`sample-app/src/data/firebaseBookingRepository.ts`](../sample-app/src/data/firebaseBookingRepository.ts) and [`sample-app/firestore.rules`](../sample-app/firestore.rules).

## Step 1: Create the project and database

1. [Firebase console](https://console.firebase.google.com) → **Create a project** (`slotsnap-dev`). Google Analytics is optional.
2. **Build → Firestore Database → Create database.**
3. Choose a **location** near your users. ⚠️ *This is permanent.*
4. Start in **production mode** (everything locked). Never "test mode" for anything real.

## Step 2: Register a web app and get the config

1. **Project settings** (⚙️) → **Your apps** → the **web** icon `</>` → give it a nickname → **Register app**.
2. Copy the values from the `firebaseConfig` object it shows.

```bash
cp .env.example .env.local
```

```ini
# .env.local  (git-ignored)
VITE_DATA_BACKEND=firebase
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=slotsnap-dev.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=slotsnap-dev
VITE_FIREBASE_APP_ID=1:1234:web:abcd
```

Restart `npm run dev`.

## Step 3: Publish the security rules

**Option 1: console.** Firestore Database → **Rules** → paste the contents of `firestore.rules` → **Publish**.

**Option 2: CLI** (better, because rules stay in git):

```bash
npm install -g firebase-tools
firebase login
firebase use --add            # pick your project
firebase deploy --only firestore:rules
```

SlotSnap includes `firebase.json` pointing at `firestore.rules`.

The key parts of the rules:

```js
match /slots/{slotId} {
  allow read: if true;                       // anyone can see which times are taken
  allow create: if request.resource.data.keys().hasOnly(['date', 'time'])
    && slotId == request.resource.data.date + '_' + request.resource.data.time;
  allow delete: if isOwner();                // no update rule → can't overwrite a slot
}
match /bookings/{bookingId} {
  allow create: if isValidBooking(request.resource.data) && existsAfter(/* the slot */);
  allow read, delete: if isOwner();          // the public can never read bookings
}
```

## Step 4: Test it properly

1. Make a booking. In the console → **Firestore Database → Data**, you'll see `slots` and `bookings`.
2. Pick the same date: the time is struck through.
3. **Rules Playground** (Rules tab → *Rules playground*): simulate an **unauthenticated `get`** on `bookings/<id>`. It must be **denied**. Simulate a `get` on `slots/<id>`. Allowed.
4. Better still, test rules automatically with the **[Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite)** (`firebase emulators:start`) and `@firebase/rules-unit-testing`. Ask your AI to write rules tests for: double-booking blocked, public can't read bookings, invalid email rejected.

## Step 5 (exercise): owner login

```text
Add owner sign-in to SlotSnap for the Firebase route using Firebase Auth
(Google sign-in or email link). After sign-in show BookingsPanel with
listAll() and remove(). Don't show it in local or supabase mode. Explain
how the isOwner() rule decides access.
```

Then:

1. **Authentication → Sign-in method:** enable your provider.
2. **Authentication → Settings → Authorized domains:** add your production domain (otherwise sign-in fails after launch).
3. Sign in once, copy your **UID** from **Authentication → Users**, then in Firestore create a document `owners/<your-uid>` (any field, e.g. `{ role: "owner" }`).

Consider **[App Check](https://firebase.google.com/docs/app-check)** to make it harder for scripts to abuse your public endpoints.

## Costs and limits (check current pricing)

- **Spark (free):** a daily quota of document reads, writes and deletes plus storage. Plenty for building.
- **Blaze (pay-as-you-go):** needed for some features (e.g. Cloud Functions). Set a **budget alert** in Google Cloud Billing. ⚠️ *Alerts notify you; they don't stop spending.*
- **Reads are the cost driver.** `listAll()` reads *every* booking each time. For a busy owner view, query only upcoming dates (`where('date', '>=', today)`), paginate, and add indexes when Firestore asks for them.

## Route B checklist

- [ ] Database created in **production mode**, in the right location
- [ ] `firestore.rules` published, and **no** `allow read, write: if true` anywhere
- [ ] Rules Playground: public `get` on `bookings` is **denied**
- [ ] No service-account JSON or admin key anywhere in the repo
- [ ] `.env.local` is git-ignored
- [ ] Production domain added to **Authorized domains**
- [ ] Budget alert set (if on Blaze)

**Next:** [Module 11: Deploy & domains →](./11-deploy-and-domains.md)
