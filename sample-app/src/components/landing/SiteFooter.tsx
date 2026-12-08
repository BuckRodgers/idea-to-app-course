const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-4 py-6 text-sm text-slate-500">
        <span>© {CURRENT_YEAR} SlotSnap · Sample project for the Idea to App course</span>
        <a href="/anatomy" className="hover:text-brand-600">
          UI anatomy (vocabulary)
        </a>
      </div>
    </footer>
  )
}
