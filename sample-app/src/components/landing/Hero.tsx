export function Hero() {
  return (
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
  )
}
