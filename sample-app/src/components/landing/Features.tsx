const FEATURES = [
  { title: 'Pick a time', body: 'Clients choose a slot that suits them. No back-and-forth emails.', icon: '🗓️' },
  { title: 'Instant confirmation', body: 'They see a confirmation straight away, and so do you.', icon: '⚡' },
  { title: 'Your data, your choice', body: 'Run on Supabase, Firebase, or just the browser while you test.', icon: '🔐' },
] as const

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-4 py-16">
      <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">Why SlotSnap?</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <article key={feature.title} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="text-3xl" aria-hidden="true">
              {feature.icon}
            </div>
            <h3 className="mt-3 font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
