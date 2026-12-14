import { readdir, readFile } from 'node:fs/promises'
import { posix } from 'node:path'
import { parse } from 'yaml'
import { z } from 'zod'
import { projects } from '../meta.mjs'

const header = z.object({
  name: z.string().max(64).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  description: z.string().trim().min(1).max(1024),
  metadata: z.object({
    'display-name': z.string().trim().min(1),
    'display-name-zh': z.string().trim().min(1),
    author: z.literal('mhaibaraai'),
    package: z.string().regex(/^@movk\/[a-z0-9-]+$/),
    version: z.string().min(1),
    source: z.string().url()
  })
})

/** @param {string} name @param {Record<string,string>} pages */
export function inspectSkill(name, pages) {
  const match = pages['SKILL.md']?.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n/)
  if (!match) throw Error(`${name}: missing SKILL.md header`)
  const meta = header.parse(parse(match[1]))
  if (meta.name !== name) throw Error(`${name}: fix name in SKILL.md`)
  const seen = new Set(['SKILL.md'])
  for (const file of seen) {
    const body = pages[file].replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, '').replace(/`[^`\n]+`/g, '')
    for (const [, link] of body.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
      if (/^(https?:|mailto:)/.test(link)) continue
      const target = posix.join(posix.dirname(file), link)
      if (link.startsWith('/') || !Object.hasOwn(pages, target)) {
        throw Error(`${name}/${file}: fix local link ${link}`)
      }
      seen.add(target)
    }
  }
  const unused = Object.keys(pages).filter(file => !seen.has(file))
  if (unused.length) throw Error(`${name}: unused files: ${unused.join(', ')}`)
  return { ...meta, files: Object.keys(pages).sort(), pages }
}

export async function catalog() {
  const names = projects.flatMap(p => p.names)
  const actual = await readdir('skills')
  if (actual.sort().join() !== names.sort().join()) throw Error('Match skills/ to meta.mjs')
  return Promise.all(names.map(async name => {
    /** @type {Record<string,string>} */
    const pages = {}
    const root = `skills/${name}`
    for (const file of await readdir(root, { recursive: true, withFileTypes: true })) {
      if (file.isDirectory()) continue
      const path = posix.relative(root, posix.join(file.parentPath, file.name))
      if (!file.isFile() || !/^(SKILL|(?:references|assets)\/[a-z0-9-]+)\.md$/.test(path)) {
        throw Error(`Unexpected file: ${root}/${path}`)
      }
      pages[path] = await readFile(`${root}/${path}`, 'utf8')
    }
    return inspectSkill(name, pages)
  }))
}
