import assert from 'node:assert/strict'
import { test } from 'node:test'
import { blobId, loadPage } from '../scripts/site.mjs'

test('hash is the Git blob ID, including byte count', () => {
  assert.equal(blobId(Buffer.alloc(0)), 'e69de29bb2d1d6434b8b29ae775ad8c2e48c5391')
})

test('a matching local file works offline, drift cannot silently change published docs', async () => {
  const path = new URL('../skills/movk-core/SKILL.md', import.meta.url)
  const { readFile } = await import('node:fs/promises')
  const data = await readFile(path)
  const offline = () => { throw Error('offline') }
  assert.deepEqual(await loadPage(path, blobId(data), offline), data)
  await assert.rejects(loadPage(path, blobId(Buffer.alloc(0)), async () => new Response('wrong')), /mismatch/)
  await assert.rejects(loadPage(path, blobId(Buffer.alloc(0)), async () => new Response(null, { status: 404 })), /404/)
})

test('remote downloads preserve non-ASCII content and request the locked blob', async () => {
  const content = '示例'
  const bytes = Buffer.from(content)
  const id = blobId(bytes)
  const result = await loadPage(new URL('./absent', import.meta.url), id, async (url, options) => {
    assert.equal(url, 'https://api.github.com/repos/mhaibaraai/skills/git/blobs/' + id)
    assert.ok(options?.signal)
    return new Response(content)
  })
  assert.deepEqual(result, bytes)
})

test('clean builds can download verified files when the blob API returns 403', async () => {
  const bytes = Buffer.from('技能')
  const path = 'movk-core/SKILL.md'
  const local = new URL('./absent', import.meta.url)
  const result = await loadPage(local, blobId(bytes), async (url, options) => {
    assert.ok(options?.signal)
    return url === 'https://raw.githubusercontent.com/mhaibaraai/skills/main/skills/' + path
      ? new Response(bytes)
      : new Response(null, { status: 403 })
  }, path)
  assert.deepEqual(result, bytes)
})

test('newer raw files cannot override locked pages', async () => {
  const bytes = Buffer.from('locked')
  const result = await loadPage(new URL('./absent', import.meta.url), blobId(bytes), async url =>
    new Response(String(url).includes('/git/blobs/') ? bytes : 'new'), 'movk-core/SKILL.md')
  assert.deepEqual(result, bytes)
})

test('fallback blob API request sends bearer token when provided', async () => {
  const bytes = Buffer.from('auth-locked')
  let authHeader = ''
  const result = await loadPage(new URL('./absent', import.meta.url), blobId(bytes), async (url, options) => {
    if (String(url).includes('/git/blobs/')) {
      authHeader = /** @type {Record<string, string>} */ (options?.headers)?.Authorization || ''
      return new Response(bytes)
    }
    return new Response('newer')
  }, 'movk-core/SKILL.md', 'test-token')
  assert.deepEqual(result, bytes)
  assert.equal(authHeader, 'Bearer test-token')
})
