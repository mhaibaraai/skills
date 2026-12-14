# Content and configuration

## Step 3: Generate Content

### Content rules (v3)

- Docs pages must live in `content/docs/` (other locales: `content/{locale}/docs/`). Routes always start with `/docs`.
- Numeric prefixes (`1.getting-started/`, `2.installation.md`) order pages and are stripped from URLs.
- Every section directory gets a `.navigation.yml` with `title` and `icon`.
- The sidebar shows the current top-level section. Pages without `category` appear under an "Overview" group; subdirectories become their own groups; pages with `category` are grouped by `docs.categories` in `app.config.ts`.
- `content/index.md` is the landing page, written with Nuxt UI page components. To build the home page in Vue instead, create `app/pages/index.vue`; the landing collection is then skipped.
- `content/releases.yml` (or `.md`) enables `/releases`; `content/templates.yml` (or `.md`) enables `/templates`.
- Add a `routeRules` redirect for every section root, e.g. `'/docs': { redirect: '/docs/getting-started', prerender: false }`.

### Recommended structure

```text
content/docs/
├── 1.getting-started/   # Introduction, installation, project structure
├── 2.guide/             # Task-oriented guides, one feature per page
├── 3.api/               # Functions, composables, components, options (if any)
└── 4.examples/          # Recipes (optional)
```

Generate, in order:

1. **Introduction** — what it is, who it is for, key features, link to installation.
2. **Installation** — prerequisites, install commands in a `::code-group`, minimal setup, verification.
3. **Guides** — one page per feature with action-oriented H2 headings.
4. **API reference** — one page per public function / component when the surface is large; a single table page when it is small.
5. **Landing page** — hero, install command, feature grid. Do not add an "AI integration" section; MCP and llms.txt work without configuration.

### MDC rules

- Nuxt UI components need the `u-` prefix in MDC: `::u-page-hero`, `:::u-button`, `:u-color-mode-image`.
- Prose components do not: `::note`, `::tip`, `::warning`, `::caution`, `::callout`, `::code-group`, `::code-preview`, `::steps`, `::tabs`, `::accordion`, `::card`, `::card-group`, `::field`, `:badge`.
- Nesting increases the colon count: `::` → `:::` → `::::`.

See [references/mdc-components.md](./mdc-components.md) and [references/writing-guide.md](./writing-guide.md).

---

## Step 4: Configure

Keep configuration minimal and only enable what the project uses. Full details: [references/configuration.md](./configuration.md).

### Navigation in `app.config.ts`

```ts [app/app.config.ts]
export default defineAppConfig({
  header: {
    title: 'My Project',
    nav: [
      { label: 'Docs', to: '/docs/getting-started', activeMatch: '/docs' },
      { label: 'Releases', to: '/releases' }
    ],
    mobileNav: [
      { label: 'Getting Started', icon: 'i-lucide-square-play', to: '/docs/getting-started' }
    ]
  },
  docs: {
    categories: {
      guide: [
        { id: 'basics', title: 'Basics', icon: 'i-lucide-settings' },
        { id: 'advanced', title: 'Advanced', icon: 'i-lucide-rocket' }
      ]
    }
  },
  github: {
    owner: 'my-org',
    name: 'my-project',
    url: 'https://github.com/my-org/my-project',
    rootDir: 'docs'
  }
})
```

- `label` / `title` accept a per-locale object (`{ 'zh-CN': '文档', 'en': 'Docs' }`) when i18n is enabled.
- Internal links get the locale prefix automatically; do not hard-code `/en/...` in `nav`.
- Keys of `docs.categories` are top-level directory slugs without the numeric prefix; pages opt in with `category: <id>` in frontmatter.
- Do not override `useHeader` / `useCategory` for navigation; `app.config` is the v3 way.

### Feature flags in `nuxt.config.ts`

| Flag | Default | Extra packages when enabled |
|------|---------|-----------------------------|
| `movkNuxtDocs.mcp` | `true` | none |
| `movkNuxtDocs.ogImage` | `true` | none |
| `movkNuxtDocs.componentDocs` | `false` | `nuxt-component-meta vue-component-meta prettier` |
| `movkNuxtDocs.mermaid` | `false` | `mermaid dompurify` |
| `movkNuxtDocs.a11y` | `false` | `@nuxt/a11y` |
| `aiChat.enabled` | `true` when `AI_API_KEY` is set at build time | `ai @ai-sdk/openai @ai-sdk/vue @comark/vue @comark/plugin-shiki @shikijs/engine-javascript @shikijs/langs @shikijs/themes` |

A missing package fails the build with the exact install command. AI Chat requires MCP. Do not set `mcp: false` while AI Chat is enabled.

Enable `componentDocs` only when the project ships Vue components to document, and `mermaid` only when pages contain `mermaid` code blocks.

### Internationalization

Only when the project needs several languages: install `@nuxtjs/i18n`, add it to `modules`, and list `i18n.locales` with `code` and `name`. Never declare `file` on a locale; the layer registers its own translations (`zh-CN`, `en`). A locale without a matching translation and `content/{locale}/` directory is dropped at build time with a warning. Single-language sites set the UI language with `app.config` `i18n.locale` (default `zh-CN`; use `en` for English sites).

### Theme

The default look is editorial: vermilion primary, warm `paper` neutral, serif headings. Change it only on request:

```ts [app/app.config.ts]
export default defineAppConfig({
  ui: { colors: { primary: 'blue', neutral: 'zinc' } },
  theme: { font: 'sans', grain: false, radius: 0.5 }
})
```

### AI features

Check the effective feature flags and modules before advertising discovery routes:

- MCP server at `/mcp`
- `/llms.txt` and `/llms-full.txt`
- Markdown for agents: `/raw/<path>.md`, `Accept: text/markdown` negotiation, `/sitemap.md`
- `/.well-known/api-catalog` and `/.well-known/mcp/server-card.json` when their providers are enabled
- `/.well-known/skills/index.json` only when discovery finds at least one valid skill

For a standalone site, put `skills/<name>/SKILL.md` under the docs root unless `agentDiscovery.skills.dir` overrides it. Match the directory to `name` (kebab-case, up to 64 characters). For Movk sites with a generated loader, edit the central repository and regenerate the loader. Populate files before modules start. Verify from an empty cache so an earlier build cannot hide an ordering bug.

### Environment variables

| Variable | When |
|----------|------|
| `NUXT_GITHUB_TOKEN` | Production builds that show releases or commit history |
| `AI_API_KEY` | Enables AI Chat |
| `AI_BASE_URL` | OpenAI-compatible endpoint; omit to route through Vercel AI Gateway |
