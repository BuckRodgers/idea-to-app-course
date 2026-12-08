// STEP 1: everything lives in one file on purpose.
// In step 4 we refactor these sections into their own components (Module 13).

const CURRENT_YEAR = new Date().getFullYear()

const FEATURES = [
  {
    title: 'Pick a time',
    body: 'Clients choose a slot that suits them. No back-and-forth emails.',
    icon: '🗓️',
  },
  {
    title: 'Instant confirmation',
    body: 'They see a confirmation straight away, and so do you.',
    icon: '⚡',
  },
  {
    title: 'Your data, your choice',
    body: 'Run on Supabase, Firebase, or just the browser while you test.',
    icon: '🔐',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="/" className="text-lg font-bold text-brand-700">
            SlotSnap
          </a>
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <a href="#features" className="hover:text-brand-600">
                Features
              </a>
            </li>
            <li>
              <a
                href="#book"
                className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700"
              >
                Book now
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="bg-gradient-to-b from-brand-50 to-white">
          <div className="mx-auto max-w-5xl px-4 py-20 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-brand-600 uppercase">
              For coaches, tutors and therapists
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Let clients book you in 30 seconds
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              A simple booking page you own. No marketplace, no commission, no fuss.
            </p>
            <a
              href="#book"
              className="mt-8 inline-block rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700"
            >
              Book a session
            </a>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">Why SlotSnap?</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <div className="text-3xl" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* BOOKING (coming in step 2) */}
        <section id="book" className="bg-slate-50">
          <div className="mx-auto max-w-5xl px-4 py-16 text-center text-slate-500">
            Booking form coming in step 2.
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500">
          © {CURRENT_YEAR} SlotSnap · Sample project for the Idea to App course
        </div>
      </footer>
    </div>
  )
}
