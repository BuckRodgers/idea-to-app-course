# 10C. Route C: Local storage only

> **You chose to keep data in the browser** (`localStorage`). No accounts, no setup, no cost.
> **Other routes:** [A: Supabase](./10a-route-supabase.md) · [B: Firebase](./10b-route-firebase.md) · [Back to the decision](./10-pick-your-data-path.md)

## ⚠️ Read this first

> **Local storage is not a database.** Before choosing this route for anything real, understand that:
>
> 1. **Data lives in one browser on one device.** A booking made on a client's phone is saved *on the client's phone*. **You, the owner, will never see it.**
> 2. **It can vanish.** Clearing browsing data, private/incognito windows, some browsers' storage clean-up, a new phone or a different browser: all mean the data is gone.
> 3. **No privacy.** Anyone using that browser can open DevTools and read or edit everything.
> 4. **No backups** unless you build an export.
> 5. **Small.** Roughly 5 MB per site, text only.
> 6. **Never store** passwords, payment details, health information or anything you'd be upset to lose or leak.

SlotSnap shows this warning permanently while in local mode:

![SlotSnap's local-mode warning banner with an Export backup button](./images/landing-desktop.png)

## When local storage *is* the right choice

| ✅ Good fit | ❌ Bad fit |
|------------|-----------|
| Clickable **prototypes** and demos | Anything where two people need the same data (bookings!) |
| **Personal single-device tools** (a habit tracker only you use) | Customer data, orders, payments |
| Remembering **preferences** (theme, last tab, a draft) | Anything you're legally responsible for (GDPR) |
| **Offline drafts** before syncing to a real database | Anything you'd cry about losing |
| Learning and building UI before choosing A or B | |

For SlotSnap, route C is for **building and demoing**. A real booking page **must** use route A or B, because the whole point is that the client's booking reaches you.

## How it works in SlotSnap

[`sample-app/src/data/localBookingRepository.ts`](../sample-app/src/data/localBookingRepository.ts) stores all bookings as one JSON string under the key `slotsnap.bookings.v1`:

```ts
private read(): Booking[] {
  const raw = this.storage.getItem(LOCAL_STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Booking[]) : []
  } catch {
    console.warn('[LocalBookingRepository] Ignoring unreadable data in localStorage')
    return []
  }
}
```

Notice the defensive coding: if the stored data is corrupted (someone edited it, or an older version saved a different shape), the app **warns and carries on** instead of crashing. There's a test for exactly that.

The `.v1` in the key is a **version**. If you ever change the data shape, use `v2` and write a small migration that reads `v1`, converts it, and saves `v2`.

## Setup

Nothing to do. This is the default:

```ini
# .env.local (optional)
VITE_DATA_BACKEND=local
```

## See it for yourself

1. Make a booking.
2. Open **DevTools (F12) → Application → Local storage → http://localhost:5173**. There's your `slotsnap.bookings.v1` key with the JSON.
3. Open the app in a **private window**. Your booking isn't there. That's warning #1 in action.
4. Click **Export backup (.json)** in the banner. You get a file you can keep.

## Mitigations if you must use it

- **Export / backup button** (SlotSnap has one)
- **Import** to restore a backup (🧪 exercise: build it with your AI)
- `navigator.storage.persist()` asks the browser not to evict your data (not a guarantee)
- A **clear warning** in the UI, like SlotSnap's banner
- A **plan to upgrade**: because of the repository pattern, moving to A or B is an env-var change plus a one-off import of exported JSON

## Upgrading later

When you outgrow route C:

1. Follow [Route A](./10a-route-supabase.md) or [Route B](./10b-route-firebase.md).
2. Export your local bookings (JSON).
3. Ask your AI: *"Write a one-off script that imports this JSON file into [Supabase/Firestore] using the same validation rules."* Run it against your **dev** project first.

## Route C checklist

- [ ] I understand clients' bookings **will not reach me** in this mode
- [ ] The warning banner is visible
- [ ] I have an export/backup routine
- [ ] No sensitive data stored
- [ ] I've written down when I'll move to route A or B (e.g. "before the first real client")

**Next:** [Module 11: Deploy & domains →](./11-deploy-and-domains.md)
