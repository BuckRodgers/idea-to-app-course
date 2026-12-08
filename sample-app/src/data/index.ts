import { readConfig, type AppConfig, type DataBackend } from '../lib/config'
import { describeError, logger } from '../lib/logger'
import type { BookingRepository } from './bookingRepository'
import { LocalBookingRepository } from './localBookingRepository'

/**
 * The ONE place that decides which database the app uses.
 * Everything else only knows about the BookingRepository interface.
 *
 * The Supabase and Firebase code is loaded with import() ONLY when that route
 * is chosen, so local-mode visitors never download either SDK (~700 kB).
 */
export type DataSetup =
  | { ok: true; backend: DataBackend; repository: BookingRepository }
  | { ok: false; message: string; missing: readonly string[] }

export async function createRepository(config: AppConfig): Promise<BookingRepository> {
  switch (config.backend) {
    case 'local':
      return new LocalBookingRepository()
    case 'supabase': {
      const [{ createClient }, { SupabaseBookingRepository }] = await Promise.all([
        import('@supabase/supabase-js'),
        import('./supabaseBookingRepository'),
      ])
      return new SupabaseBookingRepository(
        createClient(config.supabase.url, config.supabase.publishableKey),
      )
    }
    case 'firebase': {
      const [{ initializeApp }, { getFirestore }, { FirebaseBookingRepository }] = await Promise.all([
        import('firebase/app'),
        import('firebase/firestore'),
        import('./firebaseBookingRepository'),
      ])
      return new FirebaseBookingRepository(getFirestore(initializeApp(config.firebase)))
    }
  }
}

export async function setUpData(env: Record<string, string | boolean | undefined>): Promise<DataSetup> {
  try {
    const config = readConfig(env)
    logger.info('data.backend_selected', { backend: config.backend })
    return { ok: true, backend: config.backend, repository: await createRepository(config) }
  } catch (error) {
    logger.error('data.setup_failed', describeError(error))
    const missing = error instanceof Error && 'missing' in error ? (error.missing as string[]) : []
    return { ok: false, message: error instanceof Error ? error.message : String(error), missing }
  }
}
