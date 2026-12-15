import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'

/** @param {string} repo */
export function sourceRoot(repo) {
  return existsSync(`../${repo}/package.json`) ? `../${repo}` : `sources/${repo}`
}

/** @param {string} dir @param {string} suffix */
function files(dir, suffix) {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter(path => path.endsWith(suffix)).sort()
}

/** @param {string} file */
function parse(file) {
  return ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true)
}

/** @param {string} root */
export function treeMethods(root) {
  const dir = `${root}/src/transformers/tree`
  const source = parse(`${dir}/index.ts`)
  const methods = source.statements.filter(ts.isClassDeclaration).flatMap(c => c.members.map(m => m.name?.getText()))
  return files(dir, '.ts').flatMap(file => parse(`${dir}/${file}`).statements.filter(ts.isFunctionDeclaration)
    .filter(f => f.name && methods.includes(f.name.text))
    .map(f => {
      const name = f.name?.text ?? ''
      const slug = name === 'updateNode' ? 'update' : name.replace(/[A-Z]/g, c => '-' + c.toLowerCase())
      const generics = f.typeParameters?.map(t => t.getText()).join(', ')
      const params = f.parameters.map(p => `${p.name.getText()}${p.initializer ? '?' : ''}: ${p.type?.getText()}`)
      return { name, slug, signature: `${name}<${generics}>(${params.join(', ')}): ${f.type?.getText()}` }
    }))
}

/** Resolve re-exports without following peer packages or relying on a previous dist build.
 * @param {string} file */
function exportsOf(file) {
  const entry = resolve(file)
  const options = { noLib: true, types: [], moduleResolution: ts.ModuleResolutionKind.Bundler }
  const host = ts.createCompilerHost(options)
  const exists = host.fileExists
  host.fileExists = path => !path.includes('/node_modules/') && exists(path)
  const program = ts.createProgram([entry], options, host)
  const checker = program.getTypeChecker()
  const source = program.getSourceFile(entry)
  const symbol = source && checker.getSymbolAtLocation(source)
  if (!symbol) throw new Error(`Cannot read ${entry}`)
  return checker.getExportsOfModule(symbol).map(s => s.name).filter(n => n !== 'default').sort()
}

/** @param {string} dir */
function composables(dir) {
  return files(dir, '.ts').flatMap(file => parse(`${dir}/${file}`).statements.flatMap((stmt) => {
    if (ts.isFunctionDeclaration(stmt) && stmt.body && stmt.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
      return stmt.name ? [stmt.name.text] : []
    if (ts.isVariableStatement(stmt) && stmt.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
      return stmt.declarationList.declarations.flatMap(d => ts.isIdentifier(d.name) ? [d.name.text] : [])
    return []
  }).filter(n => /^(use|define)[A-Z]/.test(n))).sort()
}

/** @param {string} runtime @param {string} prefix */
function bindings(runtime, prefix) {
  /** @type {Map<string, string[]>} */
  const props = new Map()
  const dir = `${runtime}/types`
  if (existsSync(dir)) {
    for (const file of files(dir, '.ts')) {
      for (const decl of parse(`${dir}/${file}`).statements.filter(ts.isInterfaceDeclaration)) {
        if (decl.name.text.endsWith('Props'))
          props.set(decl.name.text, decl.members.filter(ts.isPropertySignature).map(m => m.name.getText()))
      }
    }
  }
  return files(`${runtime}/components`, '.vue').flatMap(file => {
    const source = readFileSync(`${runtime}/components/${file}`, 'utf8')
    const script = source.match(/<script\b(?:[^">]|"[^"]*")*>[\s\S]*?<\/script>/g)?.join('\n').replace(/<script\b(?:[^">]|"[^"]*")*>|<\/script>/g, '') ?? ''
    const ast = ts.createSourceFile('component.ts', script, ts.ScriptTarget.Latest, true)
    const scoped = new Map(props)
    for (const decl of ast.statements.filter(ts.isInterfaceDeclaration))
      scoped.set(decl.name.text, decl.members.filter(ts.isPropertySignature).map(m => m.name.getText()))
    /** @type {Set<string>} */
    const names = new Set()
    /** @param {ts.TypeNode} type */
    function collect(type) {
      if (ts.isIntersectionTypeNode(type)) type.types.forEach(collect)
      if (ts.isTypeLiteralNode(type)) type.members.filter(ts.isPropertySignature).forEach(m => names.add(m.name.getText()))
      if (ts.isTypeReferenceNode(type)) scoped.get(type.typeName.getText())?.forEach(key => names.add(key))
    }
    /** @param {ts.Node} node */
    function visit(node) {
      if (ts.isCallExpression(node)) {
        const api = node.expression.getText()
        const first = node.arguments[0]
        if (api === 'defineModel') names.add(first && ts.isStringLiteral(first) ? first.text : 'modelValue')
        if (api === 'defineProps' && node.typeArguments?.[0]) collect(node.typeArguments[0])
      }
      ts.forEachChild(node, visit)
    }
    visit(ast)
    const name = prefix + file.split('/').pop()?.slice(0, -4)
    return names.size ? [`${name}: ${[...names].sort().join(', ')}`] : []
  }).sort()
}

/** @param {string} repo @returns {Record<string, string[]>} */
export function inventory(repo) {
  const root = sourceRoot(repo)
  if (repo === 'movk-core') {
    const names = exportsOf(`${root}/src/index.ts`)
    return {
      'Root exports including types': names,
      'Tree methods': treeMethods(root).map(m => m.signature).sort()
    }
  }
  if (repo === 'movk-nuxt-docs') {
    const layer = `${root}/layer`
    const flags = parse(`${layer}/utils/features.ts`).statements.filter(ts.isInterfaceDeclaration)
      .filter(i => i.name.text === 'FeatureOptions').flatMap(i => i.members.map(m => 'movkNuxtDocs.' + m.name?.getText()))
    return {
      'Feature switches': [...flags, 'aiChat.enabled'],
      'Layer composables': composables(`${layer}/app/composables`),
      'Content components in the layer': files(`${layer}/app/components/content`, '.vue').map(f => f.split('.')[0]),
      'Base MCP tools when enabled': files(`${layer}/server/mcp/tools`, '.ts').map(f => f.slice(0, -3))
    }
  }
  const runtime = `${root}/src/runtime`
  const prefix = repo === 'movk-nuxt' ? 'M' : repo === 'movk-maplibre' ? 'Maplibre' : 'Sigma'
  const components = files(`${runtime}/components`, '.vue').map(f => prefix + f.split('/').pop()?.slice(0, -4))
  /** @type {Record<string,string[]>} */
  const groups = {
    'Components with the default prefix': components.sort(),
    'Declared props and models': bindings(runtime, prefix),
    'Composable entry points': composables(`${runtime}/composables`),
    'Named module exports including types': exportsOf(`${root}/src/module.ts`)
  }
  if (repo === 'movk-nuxt') {
    groups['@movk/nuxt/ai'] = exportsOf(`${runtime}/domains/ai/index.ts`)
    groups['@movk/nuxt/api-contract'] = exportsOf(`${runtime}/domains/api/compare-fields.ts`)
  }
  if (repo === 'movk-sigmajs') groups['@movk/sigma/vue'] = exportsOf(`${runtime}/index.ts`)
  return groups
}

/** @param {string} repo @param {Record<string,string[]>} groups */
export function render(repo, groups) {
  const sections = Object.entries(groups).map(([title, entries]) => {
    const rows = entries.map(n => '`' + n + '`')
    const body = ['Tree methods', 'Declared props and models'].includes(title) ? '- ' + rows.join('\n- ') : rows.join(', ')
    const note = title === 'Declared props and models' ? 'Direct declarations only. Check installed types for inherited or computed props.\n\n' : ''
    return `## ${title}\n\n${note}${body}`
  })
  return [`# ${repo} source index`, 'Use this index to verify spelling and import boundaries. Check installed types for overloads and optional peers.', ...sections].join('\n\n') + '\n'
}
