import type { ReactNode } from 'react'

/**
 * A visual dictionary of front-end parts, so you can tell an AI exactly
 * what to change ("make the hero's subheading smaller", "add a badge to the card").
 * Used for the screenshots in course Module 7.
 */
export function AnatomyPage() {
  return (
    <div className="min-h-screen bg-slate-100 pb-16 text-slate-800">
      <header className="bg-slate-900 px-4 py-8 text-white">
        <div className="mx-auto max-w-6xl">
          <a href="/" className="text-sm text-slate-300 hover:text-white">← Back to SlotSnap</a>
          <h1 className="mt-2 text-3xl font-bold">UI anatomy</h1>
          <p className="mt-1 text-slate-300">The names of the parts, so you and your AI mean the same thing.</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl space-y-12 px-4 pt-10">
        <PageLayoutDiagram />
        <ComponentGallery />
        <StatesGallery />
      </div>
    </div>
  )
}

function SectionTitle({ number, title, hint }: { number: number; title: string; hint: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-bold text-slate-900">
        {number}. {title}
      </h2>
      <p className="text-sm text-slate-600">{hint}</p>
    </div>
  )
}

/** A dashed box with a name tag, used to label one region of a page. */
function Region({ name, className = '', children }: { name: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative rounded-lg border-2 border-dashed border-brand-500/60 bg-white p-3 pt-6 ${className}`}>
      <span className="absolute -top-3 left-3 rounded bg-brand-600 px-2 py-0.5 font-mono text-xs text-white">{name}</span>
      {children}
    </div>
  )
}

function PageLayoutDiagram() {
  return (
    <section id="layout">
      <SectionTitle number={1} title="Page layout" hint="The big regions of a page, from top to bottom." />
      <div className="space-y-5 rounded-2xl bg-slate-200/60 p-5">
        <Region name="announcement banner">
          <p className="text-sm text-amber-800">⚠️ A strip across the top for a message</p>
        </Region>
        <Region name="header / navbar">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Region name="logo"><span className="font-bold text-brand-700">SlotSnap</span></Region>
            <div className="flex flex-wrap items-center gap-4">
              <Region name="nav links"><span className="text-sm">Features · Pricing · FAQ</span></Region>
              <Region name="CTA button">
                <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white">Book now</span>
              </Region>
            </div>
          </div>
        </Region>
        <Region name="hero" className="text-center">
          <Region name="eyebrow" className="mx-auto inline-block"><span className="text-xs font-semibold text-brand-600 uppercase">For coaches</span></Region>
          <Region name="headline (h1)" className="mx-auto mt-4 max-w-xl"><span className="text-2xl font-extrabold">Let clients book you in 30 seconds</span></Region>
          <Region name="subheading" className="mx-auto mt-4 max-w-xl"><span className="text-slate-600">A simple booking page you own.</span></Region>
        </Region>
        <div className="grid gap-5 md:grid-cols-[3fr_1fr]">
          <Region name="main content / section">
            <Region name="grid (3 columns)">
              <div className="grid grid-cols-3 gap-3">
                {['card', 'card', 'card'].map((label, index) => (
                  <Region key={index} name={label}><div className="h-10 rounded bg-slate-100" /></Region>
                ))}
              </div>
            </Region>
          </Region>
          <Region name="sidebar / aside"><div className="h-24 rounded bg-slate-100" /></Region>
        </div>
        <Region name="footer"><p className="text-sm text-slate-500">© SlotSnap · links · legal</p></Region>
      </div>
    </section>
  )
}

function Specimen({ name, alias, children }: { name: string; alias?: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col rounded-xl bg-white p-4 shadow-sm">
      <div className="flex min-h-20 flex-1 items-center justify-center">{children}</div>
      <figcaption className="mt-3 border-t border-slate-100 pt-2">
        <span className="font-mono text-sm font-semibold text-brand-700">{name}</span>
        {alias && <span className="block text-xs text-slate-500">also: {alias}</span>}
      </figcaption>
    </figure>
  )
}

function ComponentGallery() {
  return (
    <section id="components">
      <SectionTitle number={2} title="Components" hint="The reusable building blocks inside those regions." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <Specimen name="button (primary)" alias="CTA">
          <button type="button" className="rounded-lg bg-brand-600 px-4 py-2 text-white">Save</button>
        </Specimen>
        <Specimen name="button (secondary)" alias="outline">
          <button type="button" className="rounded-lg border border-slate-300 px-4 py-2">Cancel</button>
        </Specimen>
        <Specimen name="button (ghost)" alias="text / link button">
          <button type="button" className="px-2 py-2 text-brand-700 hover:underline">Learn more</button>
        </Specimen>
        <Specimen name="icon button">
          <button type="button" aria-label="Close" className="grid size-9 place-items-center rounded-full border border-slate-300">✕</button>
        </Specimen>
        <Specimen name="link">
          <a href="#components" className="text-brand-700 underline">Terms of service</a>
        </Specimen>

        <Specimen name="input + label" alias="text field">
          <label className="w-full text-sm">
            Email
            <input readOnly value="sam@example.com" className="mt-1 block w-full rounded-md border border-slate-300 px-2 py-1" />
          </label>
        </Specimen>
        <Specimen name="helper / error text" alias="validation message">
          <div className="w-full text-sm">
            <input readOnly value="sam@" aria-label="Email" className="block w-full rounded-md border border-rose-500 px-2 py-1" />
            <p className="mt-1 text-xs text-rose-600">Enter a valid email</p>
          </div>
        </Specimen>
        <Specimen name="select / dropdown">
          <select aria-label="Duration" className="rounded-md border border-slate-300 px-2 py-1 text-sm">
            <option>30 minutes</option>
            <option>60 minutes</option>
          </select>
        </Specimen>
        <Specimen name="checkbox & radio">
          <div className="space-y-1 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Remind me</label>
            <label className="flex items-center gap-2"><input type="radio" name="r" defaultChecked /> Online</label>
          </div>
        </Specimen>
        <Specimen name="toggle / switch">
          <span role="switch" aria-checked="true" aria-label="Notifications" className="flex h-6 w-11 items-center rounded-full bg-brand-600 p-0.5">
            <span className="ml-auto size-5 rounded-full bg-white shadow" />
          </span>
        </Specimen>

        <Specimen name="card">
          <div className="w-full rounded-lg border border-slate-200 p-3 text-sm shadow-sm">
            <p className="font-semibold">Intro call</p>
            <p className="text-slate-500">30 min · Free</p>
          </div>
        </Specimen>
        <Specimen name="badge" alias="tag / label">
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">Confirmed</span>
        </Specimen>
        <Specimen name="chip / pill" alias="selectable tag">
          <div className="flex gap-1 text-xs">
            <span className="rounded-full bg-brand-600 px-3 py-1 text-white">10:00</span>
            <span className="rounded-full border border-slate-300 px-3 py-1">11:00</span>
          </div>
        </Specimen>
        <Specimen name="avatar">
          <span className="grid size-10 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">SR</span>
        </Specimen>
        <Specimen name="tooltip">
          <div className="flex flex-col items-center">
            <span className="rounded bg-slate-900 px-2 py-1 text-xs text-white">Copied!</span>
            <span className="size-2 -translate-y-1 rotate-45 bg-slate-900" />
            <span className="text-sm">📋</span>
          </div>
        </Specimen>

        <Specimen name="toast" alias="snackbar / notification">
          <div className="rounded-lg bg-emerald-600 px-3 py-2 text-xs text-white shadow-lg">Booked! ✕</div>
        </Specimen>
        <Specimen name="alert / banner" alias="callout">
          <div className="w-full rounded-md border border-amber-300 bg-amber-50 px-2 py-1 text-xs text-amber-900">⚠️ Payment failed</div>
        </Specimen>
        <Specimen name="modal / dialog" alias="popup, overlay">
          <div className="relative grid h-20 w-full place-items-center rounded bg-slate-900/40">
            <div className="rounded-md bg-white px-3 py-2 text-xs shadow-xl">Cancel booking? <b>Yes</b></div>
          </div>
        </Specimen>
        <Specimen name="tabs">
          <div className="flex gap-3 border-b border-slate-200 text-sm">
            <span className="border-b-2 border-brand-600 pb-1 font-medium text-brand-700">Upcoming</span>
            <span className="pb-1 text-slate-500">Past</span>
          </div>
        </Specimen>
        <Specimen name="accordion" alias="collapsible / disclosure">
          <div className="w-full divide-y divide-slate-200 rounded border border-slate-200 text-xs">
            <p className="flex justify-between px-2 py-1 font-medium">Can I reschedule? <span>−</span></p>
            <p className="px-2 py-1 text-slate-500">Yes, up to 24h before.</p>
          </div>
        </Specimen>

        <Specimen name="breadcrumbs">
          <p className="text-xs text-slate-500">Home › Bookings › <span className="text-slate-900">Edit</span></p>
        </Specimen>
        <Specimen name="pagination">
          <div className="flex gap-1 text-xs">
            {['‹', '1', '2', '3', '›'].map((p) => (
              <span key={p} className={`grid size-6 place-items-center rounded ${p === '2' ? 'bg-brand-600 text-white' : 'border border-slate-300'}`}>{p}</span>
            ))}
          </div>
        </Specimen>
        <Specimen name="progress bar">
          <div className="h-2 w-full rounded-full bg-slate-200"><div className="h-2 w-2/3 rounded-full bg-brand-600" /></div>
        </Specimen>
        <Specimen name="divider" alias="separator, rule">
          <div className="w-full"><div className="h-px bg-slate-300" /></div>
        </Specimen>
        <Specimen name="icon">
          <span className="text-2xl" aria-hidden="true">🗓️</span>
        </Specimen>
      </div>
    </section>
  )
}

function StatesGallery() {
  return (
    <section id="states">
      <SectionTitle number={3} title="States" hint="The same component looks different depending on what is happening." />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        <Specimen name="default">
          <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white">Save</span>
        </Specimen>
        <Specimen name="hover">
          <span className="rounded-lg bg-brand-900 px-3 py-1.5 text-sm text-white">Save</span>
        </Specimen>
        <Specimen name="focus" alias="keyboard ring">
          <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white ring-4 ring-brand-500/40">Save</span>
        </Specimen>
        <Specimen name="disabled">
          <span className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white opacity-40">Save</span>
        </Specimen>
        <Specimen name="loading" alias="spinner">
          <span className="flex items-center gap-2 rounded-lg bg-brand-600 px-3 py-1.5 text-sm text-white">
            <span className="size-3 animate-spin rounded-full border-2 border-white border-t-transparent" /> Saving
          </span>
        </Specimen>
        <Specimen name="skeleton" alias="placeholder">
          <div className="w-full space-y-1.5">
            <div className="h-2 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-2 w-2/3 animate-pulse rounded bg-slate-200" />
          </div>
        </Specimen>
        <Specimen name="empty state">
          <p className="text-center text-xs text-slate-500">📭<br />No bookings yet</p>
        </Specimen>
        <Specimen name="error state">
          <p className="text-center text-xs text-rose-600">😵<br />Couldn't load. Retry</p>
        </Specimen>
      </div>
    </section>
  )
}
