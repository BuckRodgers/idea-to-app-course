export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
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
            <a href="#book" className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700">
              Book now
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
