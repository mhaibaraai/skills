# Scaffold a docs site

For layer 3.0.9 verify the declared peers before scaffolding: Nuxt `^4.6.1`, Nuxt Content `^3.15.0` and Tailwind CSS `4.x`. Keep the site package compatible with all three.

## Step 1: Analyze the Project

### Package manager

Detect from the lock file; default to npm. Use `[pm]` below as the placeholder.

| Lock file | PM | Install | Run | Add |
|-----------|----|---------|-----|-----|
| `pnpm-lock.yaml` | pnpm | `pnpm install` | `pnpm run` | `pnpm add` |
| `package-lock.json` | npm | `npm install` | `npm run` | `npm install` |
| `yarn.lock` | yarn | `yarn install` | `yarn` | `yarn add` |
| `bun.lock` / `bun.lockb` | bun | `bun install` | `bun run` | `bun add` |

### Project layout

| Signal | Meaning |
|--------|---------|
| `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `lerna.json`, `workspaces` in `package.json` | Monorepo |
| `apps/` | Put the docs in `apps/docs` |
| `packages/` only | Put the docs in `docs` |
| Existing `docs/` that is not a Nuxt app | Ask before overwriting; otherwise use `documentation/` |
| `nuxt.config.ts` already present and the user wants docs inside it | Extend the layer instead of scaffolding |

### Context to read

| Source | Extract |
|--------|---------|
| `README.md` | Name, pitch, features, usage examples |
| `package.json` | Name, description, repository URL, `exports`, peer dependencies |
| `src/` / `lib/` / `runtime/` | Public functions, composables, components, module options |
| `CHANGELOG.md` or GitHub releases | Whether a releases page is worth enabling |
| Existing translations | Whether the docs need more than one language |

Document what the code actually exposes. Never invent options or return values.

---

## Step 2: Scaffold

### Choose a template

| Template | Use for | Includes |
|----------|---------|----------|
| `default` | Most projects | ESLint, typecheck scripts, `.editorconfig`, `.vscode/` |
| `i18n` | Docs in two or more languages | `@nuxtjs/i18n`, `zh-CN` + `en` content trees |
| `module` | Small library / Nuxt module docs | Minimal setup plus `content/releases.yml` |

```bash
npx nuxi init -t gh:mhaibaraai/movk-nuxt-docs/templates/default my-docs
npx nuxi init -t gh:mhaibaraai/movk-nuxt-docs/templates/i18n my-docs
npx nuxi init -t gh:mhaibaraai/movk-nuxt-docs/templates/module my-docs
```

Template layout (`default`):

```text
[docs-location]/
├── app/
│   └── app.config.ts            # header.nav, header.mobileNav, docs.categories
├── content/
│   ├── index.md                 # Landing page (optional, see below)
│   └── docs/                    # Required: every docs page lives here → /docs/**
│       └── 1.getting-started/
│           ├── .navigation.yml
│           ├── 1.index.md
│           └── 2.installation.md
├── public/
├── nuxt.config.ts               # extends: ['@movk/nuxt-docs']
└── package.json
```

The `i18n` template adds `content/en/index.md` and `content/en/docs/**`. The default locale stays at the `content/` root without a URL prefix; every other locale lives in `content/{locale}/` and is served under `/{locale}/docs/**`.

### Extend an existing Nuxt app

```bash
[pm] add @movk/nuxt-docs @nuxt/content tailwindcss
```

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  extends: ['@movk/nuxt-docs']
})
```

Then create `content/docs/` and an `app/app.config.ts` as described in [site configuration](site.md).

### Monorepo wiring

```yaml [pnpm-workspace.yaml]
packages:
  - packages/*
  - docs
```

```json [package.json]
{
  "scripts": {
    "docs:dev": "pnpm --filter ./docs dev",
    "docs:build": "pnpm --filter ./docs build"
  }
}
```

For npm / yarn / bun add the docs directory to `workspaces` and use `[pm] run dev --workspace=docs`.
