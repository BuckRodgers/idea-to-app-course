/**
 * Reads and checks environment variables ONCE, at start-up.
 * Fail fast with a clear message instead of a mysterious error later.
 *
 * Vite only exposes variables that start with VITE_ to the browser.
 * Anything with VITE_ in front is PUBLIC: never put secret keys there.
 */
export type DataBackend = 'local' | 'supabase' | 'firebase'

export interface SupabaseSettings {
  url: string
  publishableKey: string
}

export interface FirebaseSettings {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
}

export type AppConfig =
  | { backend: 'local' }
  | { backend: 'supabase'; supabase: SupabaseSettings }
  | { backend: 'firebase'; firebase: FirebaseSettings }

export class ConfigError extends Error {
  readonly missing: readonly string[]
  constructor(message: string, missing: readonly string[] = []) {
    super(message)
    this.name = 'ConfigError'
    this.missing = missing
  }
}

type Env = Record<string, string | boolean | undefined>

function requireVars(env: Env, names: readonly string[]): Record<string, string> {
  const missing = names.filter((name) => typeof env[name] !== 'string' || env[name] === '')
  if (missing.length > 0) {
    throw new ConfigError(`Missing environment variables: ${missing.join(', ')}`, missing)
  }
  return Object.fromEntries(names.map((name) => [name, String(env[name])]))
}

export function readConfig(env: Env): AppConfig {
  const backend = (env.VITE_DATA_BACKEND ?? 'local') as string

  switch (backend) {
    case 'local':
      return { backend: 'local' }
    case 'supabase': {
      const v = requireVars(env, ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY'])
      return {
        backend: 'supabase',
        supabase: { url: v.VITE_SUPABASE_URL, publishableKey: v.VITE_SUPABASE_PUBLISHABLE_KEY },
      }
    }
    case 'firebase': {
      const v = requireVars(env, [
        'VITE_FIREBASE_API_KEY',
        'VITE_FIREBASE_AUTH_DOMAIN',
        'VITE_FIREBASE_PROJECT_ID',
        'VITE_FIREBASE_APP_ID',
      ])
      return {
        backend: 'firebase',
        firebase: {
          apiKey: v.VITE_FIREBASE_API_KEY,
          authDomain: v.VITE_FIREBASE_AUTH_DOMAIN,
          projectId: v.VITE_FIREBASE_PROJECT_ID,
          appId: v.VITE_FIREBASE_APP_ID,
        },
      }
    }
    default:
      throw new ConfigError(
        `VITE_DATA_BACKEND must be "local", "supabase" or "firebase" (got "${backend}").`,
      )
  }
}
