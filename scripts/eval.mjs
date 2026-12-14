import { readFile } from 'node:fs/promises'
import { cases, score } from './routing.mjs'
import { catalog } from './catalog.mjs'

const file = process.argv[2]
if (file) {
  const result = score(JSON.parse(await readFile(file, 'utf8')))
  console.log(JSON.stringify(result, null, 2))
  if (result.errors.length) process.exitCode = 1
} else {
  const skills = (await catalog()).map(({ name, description }) => ({ name, description }))
  const tasks = cases.map(({ id, prompt }) => ({ id, prompt }))
  console.log(JSON.stringify({ skills, tasks }, null, 2))
}
