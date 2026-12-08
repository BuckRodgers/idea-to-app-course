# 8. Tailwind CSS basics

> **Goal:** read and tweak the Tailwind classes your AI writes, so you can make small design changes yourself and give precise instructions for bigger ones.

## What Tailwind is

Instead of writing separate CSS files, you style elements with small **utility classes** directly in the markup:

```tsx
<a className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700">
  Book now
</a>
```

Read it left to right: *rounded corners (large), brand background, horizontal padding 4, vertical padding 2, medium weight, white text, darker brand background on hover.*

Why it's popular with AI-built apps:

- AI tools write it very well (it's everywhere in their training data).
- Styles sit right next to the element, so a change is local and easy to review.
- A consistent scale (spacing 1, 2, 3, 4…) keeps designs tidy.

SlotSnap uses **Tailwind v4**, set up with one plugin in `vite.config.ts` and one line in `src/index.css`:

```css
@import "tailwindcss";
```

## The cheat sheet you'll use 90% of the time

### Spacing (1 unit = 0.25rem = 4px)

| Class | Means |
|-------|-------|
| `p-4` | padding on all sides (16px) |
| `px-4` / `py-2` | padding left+right / top+bottom |
| `pt-6`, `pb-6`, `pl-2`, `pr-2` | padding on one side |
| `m-4`, `mx-auto`, `mt-8` | margin (`mx-auto` centres a block) |
| `gap-6` | space between grid/flex items |
| `space-y-5` | vertical space between children |

### Size

| Class | Means |
|-------|-------|
| `w-full`, `w-1/2`, `w-64` | width |
| `h-10`, `min-h-screen` | height |
| `max-w-5xl` | maximum width (container) |
| `size-10` | width and height together |

### Text

| Class | Means |
|-------|-------|
| `text-sm`, `text-lg`, `text-4xl` | font size |
| `font-medium`, `font-semibold`, `font-bold` | weight |
| `text-slate-600`, `text-white` | colour |
| `text-center`, `text-left` | alignment |
| `uppercase`, `tracking-wide`, `leading-relaxed` | case, letter spacing, line height |

### Colour, borders, shape

| Class | Means |
|-------|-------|
| `bg-white`, `bg-brand-600`, `bg-slate-50` | background |
| `border`, `border-2`, `border-slate-200` | border width and colour |
| `rounded`, `rounded-lg`, `rounded-full` | corner radius |
| `shadow-sm`, `shadow-lg` | shadow |
| `opacity-40` | transparency |

### Layout

| Class | Means |
|-------|-------|
| `flex`, `items-center`, `justify-between` | row layout, vertically centred, spread out |
| `flex-col`, `flex-wrap` | column layout, wrap onto new lines |
| `grid`, `grid-cols-3` | grid with 3 columns |
| `hidden`, `block`, `inline-block` | display |
| `sticky top-0`, `fixed bottom-4 right-4` | positioning (sticky header, toast in corner) |
| `z-10`, `z-50` | layering |

## Responsive design: prefixes

Tailwind is **mobile-first**: classes without a prefix apply to *all* screens; prefixed classes apply *from that width upwards*.

| Prefix | From width |
|--------|-----------|
| *(none)* | 0px (phones) |
| `sm:` | 640px |
| `md:` | 768px (tablets) |
| `lg:` | 1024px (laptops) |
| `xl:` | 1280px |

```tsx
<div className="grid gap-6 sm:grid-cols-3">   {/* 1 column on phones, 3 from 640px */}
<h1 className="text-4xl sm:text-5xl">          {/* smaller headline on phones */}
```

Here's SlotSnap's landing page on a laptop and a phone. Same code, with responsive classes doing the work:

| Desktop | Mobile |
|---------|--------|
| ![SlotSnap landing page on a laptop screen](./images/landing-desktop.png) | ![SlotSnap landing page on a phone](./images/landing-mobile.png) |

## State prefixes

| Prefix | Applies when |
|--------|-------------|
| `hover:` | mouse is over it |
| `focus:` / `focus-visible:` | it has keyboard focus |
| `disabled:` | the element is disabled |
| `aria-[invalid=true]:` | the field has `aria-invalid="true"` |
| `dark:` | dark mode is on |

```tsx
className="... hover:bg-brand-700 focus:ring-2 focus:ring-brand-500 disabled:opacity-60"
```

## Design tokens: change the brand in one place

SlotSnap defines its brand colours once in `src/index.css`:

```css
@theme {
  --color-brand-50: #eef2ff;
  --color-brand-600: #4f46e5;
  --color-brand-700: #4338ca;
  /* ... */
}
```

Tailwind turns `--color-brand-600` into classes like `bg-brand-600`, `text-brand-600`, `border-brand-600`. **Change the hex values and the whole app re-colours.** That's why SlotSnap's `AGENTS.md` tells the AI: *use the `brand-*` tokens, not raw hex values.*

🧪 Try it: change `--color-brand-600` to `#0d9488` (teal), save, and watch the dev server update instantly.

## Reading AI-generated Tailwind

When a class list gets long, break it into groups in your head: **layout → spacing → size → typography → colour → border → effects → states**.

```tsx
className="mt-1 block w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
//         └space┘ └layout┘ └size┘ └──border──┘ └─spacing─┘ └─────────────── focus state ─────────────────┘
```

If the same long list appears in many places, ask the AI to extract a **component** (e.g. `<PrimaryButton>`) rather than copy-pasting classes. That's a refactor ([Module 13](./13-principles.md)).

## Debugging styles

1. **Right-click → Inspect** in the browser. The Elements panel shows the classes and which CSS rules applied.
2. **A class does nothing?** Check the spelling. Tailwind silently ignores classes it doesn't know. `bg-brand-60` (missing a 0) produces *no background at all*, and the bug-hunt branch has exactly that bug ([Module 12](./12-bugs-and-logging.md)).
3. **Two classes fight** (e.g. `p-2 p-4`)? Remove one. Order in the class list doesn't decide the winner.
4. **Built dynamically?** Tailwind finds classes by scanning your files for complete strings. `` `bg-${colour}-600` `` won't work; write the full class names (`'bg-rose-600'`) as SlotSnap does in `Toast.tsx`.

## 🧪 Exercise

1. Change the hero headline to be **smaller on mobile only**.
2. Re-colour the brand with one change in `index.css`.
3. Make the feature cards lift slightly on hover (`hover:shadow-lg transition`).
4. Open the [Tailwind docs](https://tailwindcss.com/docs) and look up one class you didn't recognise in `BookingForm.tsx`.

**Next:** [Module 9: Build-along →](./09-build-along.md)
