// Runs under node (`pnpm test`): the plugin test kit cannot read JSON files.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const json = p => JSON.parse(read(p))
const plugin = json('.claude-plugin/plugin.json')
const marketplace = json('.claude-plugin/marketplace.json')
const pkg = json('package.json')

// The README's bold tagline says what the mod does. The listings repeat it, so a
// feature removed from the code cannot stay promised where people install it.
const tagline = read('README.md').match(/<p align="center"><b>([^<]+)<\/b><\/p>/)?.[1]

test('the README has a tagline', () => {
  assert.ok(tagline, 'README.md lost its <b> tagline under the title')
})

test('plugin.json, package.json and the marketplace entry say what the README says', () => {
  assert.equal(plugin.description, tagline)
  assert.equal(pkg.description, tagline)
  assert.deepEqual(marketplace.plugins.map(p => p.description), [tagline])
})

test('the versions agree', () => {
  assert.equal(pkg.version, plugin.version)
  assert.deepEqual(marketplace.plugins.map(p => p.version), [plugin.version])
})
