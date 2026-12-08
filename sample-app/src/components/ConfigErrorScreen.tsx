interface ConfigErrorScreenProps {
  message: string
  missing: readonly string[]
}

/** Shown instead of the app when .env.local is incomplete. Development-friendly. */
export function ConfigErrorScreen({ message, missing }: ConfigErrorScreenProps) {
  return (
    <div className="mx-auto mt-24 max-w-lg rounded-2xl border border-amber-300 bg-amber-50 p-8">
      <h1 className="text-xl font-bold text-amber-900">Setup isn't finished yet</h1>
      <p className="mt-2 text-amber-900">{message}</p>
      {missing.length > 0 && (
        <ul className="mt-4 list-disc pl-6 font-mono text-sm text-amber-900">
          {missing.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-sm text-amber-800">
        Copy <code>.env.example</code> to <code>.env.local</code>, fill in your route's values,
        then restart <code>npm run dev</code>. See course Module 10.
      </p>
    </div>
  )
}
