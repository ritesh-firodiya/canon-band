import { expect, test } from 'claude-code/testing'

import { PRICES_READ_ON } from './prices'

// The band prices the cache from this table. List prices change, and a stale
// table shows a wrong cost with full confidence, so it has a shelf life.
const MAX_AGE_DAYS = 60

test(`the price table was read from the pricing page in the last ${MAX_AGE_DAYS} days`, () => {
  expect(PRICES_READ_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  const days = Math.floor((Date.now() - Date.parse(`${PRICES_READ_ON}T00:00:00Z`)) / 86_400_000)
  expect(days).toBeGreaterThanOrEqual(0)
  if (days > MAX_AGE_DAYS) throw new Error(`hooks/band/prices.ts was read ${days} days ago (${PRICES_READ_ON}). Check every price against platform.claude.com/docs/en/about-claude/pricing, then bump PRICES_READ_ON.`)
})
