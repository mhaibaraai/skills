import test from 'node:test'
import assert from 'node:assert/strict'
import { inspectSkill, catalog } from '../scripts/catalog.mjs'

test('every registered skill is independently installable', async () => {
  const skills = await catalog()
  assert.equal(skills.length, 6)
  for (const skill of skills) assert.ok(skill.files.includes('SKILL.md'))
})

test('reject wrong names, broken links, unsafe references and unused pages', () => {
  const entry = `---
name: demo
description: Build a demo.
metadata:
  display-name: Demo
  display-name-zh: 示例
  author: mhaibaraai
  package: "@movk/demo"
  version: "1.0.0"
  source: https://example.org/demo
---
`
  const check = (body = '', name = 'demo') => inspectSkill(name, {
    'SKILL.md': entry + body,
    'references/a.md': '# A'
  })
  assert.throws(() => check('', 'wrong'), /name/)
  assert.throws(() => check('[bad](references/b.md)'), /b.md/)
  assert.throws(() => check('[bad](../other/SKILL.md)'), /other/)
  assert.throws(() => check('```md\n[example](references/a.md)\n```'), /unused/)
  assert.doesNotThrow(() => check('[read](references/a.md)'))
})

test('published names, package identities and bilingual triggers distinguish adjacent tasks', async () => {
  const skills = await catalog()
  const tasks = [
    ['movk-core', '@movk/core', 'Tree.fromList', '树结构'],
    ['movk-maplibre', '@movk/maplibre', 'MaplibreLayer', '天地图'],
    ['movk-nuxt', '@movk/nuxt', 'MAutoForm', '表单'],
    ['movk-nuxt-docs', '@movk/nuxt-docs', 'scaffold', '创建文档'],
    ['movk-review-docs', '@movk/nuxt-docs', 'audit', '审查文档'],
    ['movk-sigma', '@movk/sigma', 'SigmaGraph', '知识图谱']
  ]
  for (const [name, pkg, ...terms] of tasks) {
    const entry = skills.find(s => s.name === name)
    assert.ok(entry, `Keep the public install name ${name}`)
    assert.equal(entry.metadata.package, pkg)
    for (const term of terms) {
      const matches = skills.filter(s => s.description.toLowerCase().includes(term.toLowerCase()))
      assert.deepEqual(matches.map(s => s.name), [name], `Disambiguate "${term}" in skill descriptions`)
    }
  }
  assert.equal(new Set(skills.map(s => s.metadata['display-name'])).size, skills.length)
})
