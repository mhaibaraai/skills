import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { treeMethods } from './upstream.mjs'

/** @param {string} repo @param {string} name */
async function checkVue(repo, name) {
  const project = resolve('..', repo)
  const dir = await mkdtemp(join(project, 'docs', 'check-examples-'))
  try {
    const refs = `skills/${name}/references`
    let count = 0
    for (const file of await readdir(refs)) {
      const text = await readFile(join(refs, file), 'utf8')
      if (name === 'movk-maplibre' && file === 'quickstart.md') {
        const main = text.match(/^```ts\n([\s\S]+?)^```/m)?.[1]
        if (!main) throw new Error('Missing Vite entry example')
        await writeFile(join(dir, 'main.ts'), main)
        await writeFile(join(dir, 'App.vue'), '<template><MaplibreMap /></template>')
        await writeFile(join(dir, 'vite.d.ts'), '/// <reference types="vite/client" />\n')
      }
      if (name === 'movk-sigma' && file === 'recipes.md') {
        let recipe = 0
        for (const [, fragment] of text.matchAll(/^```ts\n([\s\S]+?)^```/gm)) {
          await writeFile(join(dir, `recipe-${++recipe}.ts`), fragment + '\nexport {}\n')
        }
        console.log(repo, recipe, 'TypeScript snippets')
      }
      for (const [, body] of text.matchAll(/^```vue\n([\s\S]+?)^```/gm)) {
        if (!body.includes('<script setup') || !body.includes('<template>')) continue
        await writeFile(join(dir, `${file}-${++count}.vue`), body)
      }
    }
    if (!count) throw new Error(`No complete examples for ${repo}`)
    await writeFile(join(dir, 'tsconfig.json'), JSON.stringify({
      extends: '../.nuxt/tsconfig.app.json',
      include: ['../.nuxt/nuxt.d.ts', '../.nuxt/nuxt-app.d.ts', '../.nuxt/components.d.ts', '../.nuxt/imports.d.ts', './*.vue', './*.ts'],
      compilerOptions: { noEmit: true, skipLibCheck: true },
    }))
    execFileSync(join(project, 'node_modules/.bin/vue-tsc'), ['--noEmit', '-p', dir], {
      cwd: project, timeout: 90000, stdio: 'inherit'
    })
    console.log(repo, count, 'Vue examples')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

async function checkCore() {
  const root = resolve('../movk-core')
  const dir = await mkdtemp(join(root, 'check-examples-'))
  try {
    const methods = treeMethods(root)
    for (const { slug } of methods) {
      const path = `5.transformers/tree/${slug}.md`
      const [zh, en] = await Promise.all(['docs', 'en/docs'].map(async locale => {
        const page = await readFile(join(root, 'docs/content', locale, path), 'utf8')
        return page.match(/^```ts \[example.ts\]\n([\s\S]+?)^```/m)?.[1]
      }))
      if (!zh || zh !== en) throw new Error(`Check bilingual example: ${path}`)
      await writeFile(join(dir, slug + '.ts'), zh)
    }
    await writeFile(join(dir, 'tsconfig.json'), JSON.stringify({
      compilerOptions: { strict: true, noEmit: true, skipLibCheck: true, module: 'ESNext',
        moduleResolution: 'Bundler', target: 'ES2022', paths: { '@movk/core': ['../src/index.ts'] } }
    }))
    execFileSync(resolve('node_modules/.bin/tsc'), ['-p', dir], { timeout: 60000, stdio: 'inherit' })
    console.log('movk-core', methods.length, 'bilingual examples')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

for (const check of [checkCore, ...['movk-nuxt', 'movk-maplibre', 'movk-sigmajs'].map(repo =>
  () => checkVue(repo, repo === 'movk-sigmajs' ? 'movk-sigma' : repo))]) {
  try {
    await check()
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  }
}
