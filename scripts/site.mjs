import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** @param {Buffer} bytes */
export function blobId(bytes) {
  return createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex')
}

/** @param {URL} local @param {string} id @param {typeof fetch} request @param {string} [path] @param {string} [token] */
export async function loadPage(local, id, request, path, token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN) {
  if (existsSync(local)) {
    const bytes = await readFile(local)
    if (blobId(bytes) === id) return bytes
  }
  if (path) {
    const raw = `https://raw.githubusercontent.com/mhaibaraai/skills/main/skills/${path}`
    const page = await request(raw, {
      signal: AbortSignal.timeout(15000)
    })
    if (page.ok) {
      const bytes = Buffer.from(await page.arrayBuffer())
      if (blobId(bytes) === id) return bytes
    }
  }
  const url = `https://api.github.com/repos/mhaibaraai/skills/git/blobs/${id}`
  /** @type {Record<string, string>} */
  const headers = { Accept: 'application/vnd.github.raw+json' }
  if (token) headers.Authorization = `Bearer ${token}`
  const response = await request(url, {
    headers,
    signal: AbortSignal.timeout(15000)
  })
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}. Check that the skills commit is published.`)
  const bytes = Buffer.from(await response.arrayBuffer())
  if (blobId(bytes) !== id) throw new Error(`Skill content mismatch: ${url}`)
  return bytes
}

/** @param {Record<string,string>} files @param {string} dir */
export async function prepare(files, dir) {
  const root = fileURLToPath(new URL(dir, import.meta.url))
  for (const [path, id] of Object.entries(files)) {
    const output = join(root, path)
    if (existsSync(output) && blobId(await readFile(output)) === id) continue
    const local = new URL(`../../skills/skills/${path}`, import.meta.url)
    const bytes = await loadPage(local, id, fetch, path)
    await mkdir(dirname(output), { recursive: true })
    await writeFile(output, bytes)
  }
}
