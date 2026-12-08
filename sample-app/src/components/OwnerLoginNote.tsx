/** Shown in Supabase/Firebase mode, where reading bookings needs an owner login. */
export function OwnerLoginNote({ backend }: { backend: 'supabase' | 'firebase' }) {
  const module = backend === 'supabase' ? '10a' : '10b'
  return (
    <aside className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
      <h3 className="font-semibold text-slate-900">Owner view</h3>
      <p className="mt-2">
        Bookings are private, so the public page can't read them. That is the database security
        rules doing their job.
      </p>
      <p className="mt-2">
        Exercise: add an owner sign-in to see and cancel bookings (course Module {module}).
      </p>
    </aside>
  )
}
