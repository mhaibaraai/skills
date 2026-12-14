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
