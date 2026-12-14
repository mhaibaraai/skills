import test from 'node:test'
import assert from 'node:assert/strict'
import { cases, score } from '../scripts/routing.mjs'

test('routing distinguishes missed skills, false positives and collaboration', () => {
  const answers = Object.fromEntries(cases.map(c => [c.id, [...c.expected].reverse()]))
  assert.equal(score(answers).exact, cases.length)
  answers['plain-ui'] = ['movk-nuxt']
  answers['map-table'] = ['movk-maplibre']
  assert.deepEqual(score(answers).errors, [
    { id: 'plain-ui', extra: ['movk-nuxt'], missed: [] },
    { id: 'map-table', extra: [], missed: ['movk-nuxt'] }
  ])
  assert.throws(() => score({}), /missing/)
  assert.throws(() => score({ ...answers, typo: [] }), /unknown/)
})
