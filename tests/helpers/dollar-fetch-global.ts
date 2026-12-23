import { vi } from 'vitest'

// Nuxt 4.7 auto-imports `$fetch` from `#build/fetch` instead of reading the global, so the
// `globalThis.$fetch = mock` / `vi.stubGlobal('$fetch', mock)` stubs the unit tests use no longer
// reach the code under test. Point the import back at whatever the global holds at call time.
vi.mock('#build/fetch', () => ({
  $fetch: (...args: unknown[]) =>
    (globalThis as { $fetch: (...a: unknown[]) => unknown }).$fetch(...args),
}))
