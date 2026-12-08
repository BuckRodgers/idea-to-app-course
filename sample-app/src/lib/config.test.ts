import { describe, expect, it } from 'vitest'
import { ConfigError, readConfig } from './config'

describe('readConfig', () => {
  it('defaults to local mode when nothing is set', () => {
    expect(readConfig({})).toEqual({ backend: 'local' })
  })

  it('reads Supabase settings', () => {
    const config = readConfig({
      VITE_DATA_BACKEND: 'supabase',
      VITE_SUPABASE_URL: 'https://abc.supabase.co',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_123',
    })
    expect(config).toEqual({
      backend: 'supabase',
      supabase: { url: 'https://abc.supabase.co', publishableKey: 'sb_publishable_123' },
    })
  })

  it('lists every missing Firebase variable', () => {
    try {
      readConfig({ VITE_DATA_BACKEND: 'firebase', VITE_FIREBASE_API_KEY: 'x' })
      expect.unreachable()
    } catch (error) {
      expect(error).toBeInstanceOf(ConfigError)
      expect((error as ConfigError).missing).toEqual([
        'VITE_FIREBASE_AUTH_DOMAIN',
        'VITE_FIREBASE_PROJECT_ID',
        'VITE_FIREBASE_APP_ID',
      ])
    }
  })

  it('rejects an unknown backend', () => {
    expect(() => readConfig({ VITE_DATA_BACKEND: 'mongo' })).toThrow(/local", "supabase" or "firebase/)
  })
})
