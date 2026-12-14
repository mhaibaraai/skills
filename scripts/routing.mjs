import { readFile } from 'node:fs/promises'
import { z } from 'zod'
import { projects } from '../meta.mjs'

const names = new Set(projects.flatMap(p => p.names))
const selection = z.array(z.string().min(1)).refine(a => new Set(a).size === a.length)
const schema = z.array(z.object({
  id: z.string().min(1),
  prompt: z.string().min(1),
  expected: selection.refine(a => a.every(n => names.has(n)))
})).refine(rows => new Set(rows.map(r => r.id)).size === rows.length)
export const cases = schema.parse(JSON.parse(await readFile('evals/routing.json', 'utf8')))

/** @param {unknown} results */
export function score(results) {
  const answers = z.record(z.string(), selection).parse(results)
  for (const id of Object.keys(answers)) {
    if (!cases.some(c => c.id === id)) throw new Error(`unknown case: ${id}`)
  }
  const errors = []
  for (const { id, expected } of cases) {
    if (!Object.hasOwn(answers, id)) throw new Error(`missing case: ${id}`)
    const extra = answers[id].filter(n => !expected.includes(n))
    const missed = expected.filter(n => !answers[id].includes(n))
    if (extra.length || missed.length) errors.push({ id, extra, missed })
  }
  return { total: cases.length, exact: cases.length - errors.length, errors }
}
