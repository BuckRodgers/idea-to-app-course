# 7. Front-end vocabulary: say exactly what you mean

> **Goal:** learn the names of the parts of a web page, so "move that thing up a bit" becomes "reduce the top margin on the hero subheading".
> **Live version:** run SlotSnap and open <http://localhost:5173/anatomy>.

When you can name things precisely, the AI gets it right first time. This is the highest-leverage hour in the whole course.

## Page layout: the big regions

![Annotated page layout: announcement banner, header/navbar with logo, nav links and CTA button, hero with eyebrow, headline and subheading, main content with a 3-column grid of cards, sidebar, and footer](./images/anatomy-layout.png)

| Name | What it is | In SlotSnap |
|------|-----------|-------------|
| **Announcement banner** | Thin strip across the very top for a message | The yellow "Local mode" warning |
| **Header** | Top area of every page | `SiteHeader.tsx` |
| **Navbar / navigation** | The row of links in the header | "Features", "Book now" |
| **Logo / wordmark** | Brand name or image, usually links home | "SlotSnap" |
| **CTA** (call to action) | The main button you want people to click | "Book now", "Book a session" |
| **Hero** | The big first section people see | `Hero.tsx` |
| **Eyebrow** | Small text above a headline | "FOR COACHES, TUTORS AND THERAPISTS" |
| **Headline / H1** | The main page heading (one per page) | "Let clients book you in 30 seconds" |
| **Subheading / lede** | Supporting sentence under the headline | "A simple booking page you own…" |
| **Section** | A horizontal band of content | Features, Book a session |
| **Grid / columns** | Items arranged in rows and columns | The 3 feature cards |
| **Sidebar / aside** | Secondary column next to the main content | "Upcoming bookings" panel |
| **Footer** | Bottom area: copyright, links, legal | `SiteFooter.tsx` |
| **Above the fold** | What's visible before scrolling | Header + hero on a laptop |

## Components: the building blocks

![A gallery of labelled UI components: buttons, inputs, select, checkbox, toggle, card, badge, chip, avatar, tooltip, toast, alert, modal, tabs, accordion, breadcrumbs, pagination, progress bar, divider and icon](./images/anatomy-components.png)

| Name | Also called | Use it for |
|------|------------|-----------|
| **Button (primary)** | CTA, solid button | The one main action on a screen |
| **Button (secondary)** | Outline button | Alternative actions (Cancel, Back) |
| **Button (ghost)** | Text button | Low-emphasis actions |
| **Icon button** | | Close ✕, menu ☰, edit ✎ |
| **Link** | Anchor | Going to another page |
| **Input / text field** | Form field | Typing text |
| **Label** | | The name above/beside an input (always have one) |
| **Helper text / error text** | Validation message | Hints and errors under a field |
| **Select / dropdown** | Picker | Choosing one option from a list |
| **Checkbox / radio** | | Many-of / one-of choices |
| **Toggle / switch** | | On/off settings |
| **Card** | Tile, panel | A box grouping related content |
| **Badge** | Tag, label | Status: "Confirmed", "New" |
| **Chip / pill** | Selectable tag | Filter options, time slots |
| **Avatar** | | Person's picture or initials |
| **Tooltip** | | Small hint on hover/focus |
| **Toast** | Snackbar, notification | Brief message that disappears ("Booked!") |
| **Alert / banner** | Callout | A message that stays until dismissed |
| **Modal / dialog** | Popup, overlay, lightbox | A focused task on top of the page ("Cancel booking?") |
| **Drawer / sheet** | Slide-over | A panel sliding in from the side or bottom |
| **Tabs** | | Switching views in the same place |
| **Accordion** | Collapsible, disclosure | Show/hide sections (FAQs) |
| **Breadcrumbs** | | "Home › Bookings › Edit" |
| **Pagination** | | Page 1, 2, 3… |
| **Progress bar / stepper** | | How far through a process |
| **Divider** | Separator, rule | A line between sections |

## States: the same thing, different moments

![Button states: default, hover, focus, disabled, loading; plus skeleton, empty state and error state](./images/anatomy-states.png)

| State | Meaning | Ask the AI for it like… |
|-------|---------|------------------------|
| **Default** | Normal | |
| **Hover** | Mouse is over it | "darken the button on hover" |
| **Focus** | Selected by keyboard (Tab) | "add a visible focus ring" (essential for accessibility) |
| **Active / pressed** | Being clicked | |
| **Selected** | Chosen (tabs, chips) | "highlight the selected time slot" |
| **Disabled** | Can't be used right now | "disable taken slots and strike them through" |
| **Loading** | Waiting for something | "show a spinner and 'Booking…' while saving" |
| **Skeleton** | Grey placeholder shapes while loading | "show skeleton cards while bookings load" |
| **Empty state** | Nothing to show yet | "No bookings yet. Make one with the form." |
| **Error state** | Something failed | "show 'Couldn't load. Retry' with a retry button" |
| **Success state** | It worked | Toast or confirmation message |

**Always design all of these.** Beginners build the "default" state and forget loading, empty and error. Users hit those constantly.

## Layout and spacing words

| Word | Meaning |
|------|---------|
| **Margin** | Space *outside* an element (pushes neighbours away) |
| **Padding** | Space *inside* an element (between its border and its content) |
| **Gap** | Space between items in a grid or flex row |
| **Container / max-width** | Keeps content from stretching too wide on big screens |
| **Flex / flexbox** | Lays items in a row or column (navbars, button groups) |
| **Grid** | Lays items in rows *and* columns (card galleries) |
| **Align / justify** | Line items up (left, centre, right, spread out) |
| **Stack** | Items placed vertically with consistent spacing |
| **Sticky** | Stays visible while scrolling (SlotSnap's header) |
| **Breakpoint** | Screen width where the layout changes (e.g. 1 column on mobile, 3 on desktop) |
| **Responsive** | Adapts to screen size |
| **Viewport** | The visible area of the browser |
| **Z-index / layering** | What sits on top of what (modals over the page) |
| **Overflow** | Content too big for its box (scrolls, gets cut off, or spills) |

## Visual design words

| Word | Meaning |
|------|---------|
| **Typography** | Fonts, sizes, weights, line spacing |
| **Font weight** | Thickness: regular, medium, semibold, bold |
| **Hierarchy** | What looks most important (size, weight, colour, position) |
| **Contrast** | Difference between text and background (affects readability and accessibility) |
| **White space** | Empty space that makes designs breathe |
| **Border radius** | How rounded corners are |
| **Shadow / elevation** | Makes things look raised |
| **Brand colour / primary colour** | The main colour (SlotSnap: indigo `brand-600`) |
| **Design tokens** | Named values (colours, spacing, fonts) reused everywhere |
| **Icon** | Small symbol; **illustration**: a larger drawing |

## How to describe a change: templates

**Formula:** *[where] + [which element] + [what change] + [on which screens / states] + [why]*

```text
In the hero, make the subheading text-lg instead of text-xl on mobile only,
so the CTA button is above the fold on a phone.
```

```text
In the booking form, the time slot chips: when a slot is taken, disable it
and strike the text through. Before a date is picked, fade them but do NOT
strike through, because it looks like they're all taken.
```

```text
Add an empty state to the Upcoming bookings sidebar: a calendar icon,
"No bookings yet", and a ghost button "Share your booking link".
```

```text
Give the primary button a visible focus ring (ring-4, brand colour, 40%
opacity) so keyboard users can see where they are.
```

### Use screenshots, and circle things

Take a screenshot, draw an arrow or circle on it, and paste it into Claude Code with your request: *"Make the circled element match the style of the cards above it."* Pictures plus precise words work best.

### Point at code when you can

*"In `src/components/landing/Hero.tsx`, the `<p>` under the `<h1>`…"* removes all ambiguity. You can find the right file by right-clicking an element in the browser → **Inspect** and reading the classes, then searching for them in VS Code (Ctrl+Shift+F).

## 🧪 Exercise

1. Open <http://localhost:5173/anatomy> and name every element without looking at the labels.
2. Ask your AI to quiz you: *"Show me a description of a UI element and I'll name it. 10 rounds."*
3. Write three change requests for SlotSnap using the formula above, then try one.

**Next:** [Module 8: Tailwind basics →](./08-tailwind-basics.md)
