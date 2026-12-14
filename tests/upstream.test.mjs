import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { projects } from '../meta.mjs'
import { inventory, render, sourceRoot, treeMethods } from '../scripts/upstream.mjs'

for (const project of projects) {
  const root = sourceRoot(project.repo)
  test(`${project.repo} public API matches its skill references`, { skip: !existsSync(root) }, async () => {
    const groups = await inventory(project.repo)
    for (const entries of Object.values(groups)) assert.ok(entries.length)
    for (const name of project.names) {
      const current = await readFile(`skills/${name}/references/public-api.md`, 'utf8')
      assert.equal(current, render(project.repo, groups), 'Review upstream changes and run pnpm inventory')
    }
  })
}

const core = '../movk-core'
test('both Core documentation trees show the real method signatures', { skip: !existsSync(core) }, async () => {
  for (const { slug, signature } of await treeMethods(core)) {
    for (const locale of ['', 'en/']) {
      const path = `${core}/docs/content/${locale}docs/5.transformers/tree/${slug}.md`
      const page = await readFile(path, 'utf8')
      assert.ok(page.includes(`\`${signature}\``), `Fix ${path} to show ${signature}`)
    }
  }
})

for (const [repo, component, expected] of /** @type {[string, string, string[]][]} */ ([
  ['movk-sigmajs', 'SigmaOverlay', ['node', 'position', 'offset']],
  ['movk-maplibre', 'MaplibreMap', ['mapId', 'center', 'options']],
  ['movk-nuxt', 'MThemePickerButton', ['label', 'selected']],
  ['movk-nuxt', 'MDataTable', ['pagination', 'rowSelectionKeys']]
])) {
  test(`${component} index includes binding names`, { skip: !existsSync(sourceRoot(repo)) }, () => {
    const rows = inventory(repo)['Declared props and models']
    const record = rows?.find(row => row.startsWith(component + ': '))
    assert.ok(record, `Missing ${component} bindings`)
    for (const key of expected) assert.ok(record.split(/[:,] /).includes(key), `Missing ${component}.${key}`)
  })
}
