import { test } from 'node:test'
import { execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, copyFile, cp, readFile, symlink, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import assert from 'node:assert/strict'
import { projects } from '../meta.mjs'
import { catalog } from '../scripts/catalog.mjs'

test('each clean docs checkout gets only its pinned pages, including nested references', async t => {
  const tmp = await mkdtemp(join(tmpdir(), 'movk-site-'))
  t.after(() => rm(tmp, { recursive: true, force: true }))
  const root = join(tmp, 'skills')
  await mkdir(root)
  for (const file of ['README.md', 'README.zh-CN.md', 'meta.mjs', 'sources.lock.json']) {
    await copyFile(file, join(root, file))
  }
  for (const dir of ['scripts', 'skills']) await cp(dir, join(root, dir), { recursive: true })
  await symlink(join(process.cwd(), 'node_modules'), join(root, 'node_modules'), 'junction')
  for (const { repo } of projects) {
    const docs = join(tmp, repo, 'docs')
    await mkdir(docs, { recursive: true })
    await copyFile('package.json', join(docs, 'package.json'))
  }
  for (const cmd of ['generate', 'check']) {
    execFileSync(process.execPath, ['scripts/manage.mjs', cmd], { cwd: root, timeout: 10000 })
  }
  const skills = await catalog()
  for (const [file, header] of [
    ['README.md', '| Skill | Use case | Source version |'],
    ['README.zh-CN.md', '| 技能 | 使用场景 | 参考版本 |']
  ]) {
    const readme = await readFile(join(root, file), 'utf8')
    const match = readme.match(/<!-- catalog -->\n\n([\s\S]*?)\n\n<!-- end -->/)
    assert.ok(match, `${file} catalog table must be surrounded by blank lines inside markers`)
    const lines = match[1].split('\n')
    assert.equal(lines[0], header)
    assert.equal(lines[1], '| --- | --- | --- |')
    assert.equal(lines.length, skills.length + 2)
    assert.equal(readme.split(header).length - 1, 1, `${file} must not duplicate the catalog header outside markers`)
  }
  for (const { repo, names } of projects) {
    const docs = join(tmp, repo, 'docs')
    const loader = await import(pathToFileURL(join(docs, 'prepare-skills.mjs')).href)
    await loader.default()
    await loader.default()
    const { readdir } = await import('node:fs/promises')
    const target = join(docs, loader.skillsDir)
    assert.deepEqual((await readdir(target)).sort(), [...names].sort())
    for (const skill of skills.filter(s => names.includes(s.name))) {
      for (const file of skill.files) {
        assert.equal(await readFile(join(target, skill.name, file), 'utf8'), skill.pages[file])
      }
    }
  }
})
