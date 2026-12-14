import { writeFile } from 'node:fs/promises'
import { projects } from '../meta.mjs'
import { inventory, render } from './upstream.mjs'

for (const { repo, names } of projects) {
  const groups = inventory(repo)
  for (const name of names) {
    await writeFile(`skills/${name}/references/public-api.md`, render(repo, groups))
  }
}
