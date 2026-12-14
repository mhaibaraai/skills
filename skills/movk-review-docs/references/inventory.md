# Map the site

## Step 1: Detect the Project

### Type

| Signal | Type |
|--------|------|
| `@movk/nuxt-docs` in `package.json` or `extends` in `nuxt.config.ts` | A: Movk Nuxt Docs (full checks) |
| `@nuxt/content` without the layer | A-: Nuxt Content (skip layer-specific checks) |
| Markdown only | B: Generic (content quality only) |

### Configuration to read (type A)

From `nuxt.config.ts`:

- `movkNuxtDocs.componentDocs`, `mcp`, `ogImage`, `mermaid`, `a11y` (defaults `false`, `true`, `true`, `false`, `false`)
- `aiChat.enabled`, `aiChat.model(s)`
- `modules` contains `@nuxtjs/i18n` → read `i18n.defaultLocale` and `i18n.locales`
- `routeRules` redirects for section roots
- `componentMeta.include`

From `app/app.config.ts`:

- `header.nav`, `header.mobileNav`, `docs.categories`
- `github` (object or `false`)
- `i18n.locale` for single-language sites

Record:

```text
Project type: Movk Nuxt Docs v3
Locales: zh-CN (default), en
Features: componentDocs on, mermaid off, mcp on, aiChat off
```

---

## Step 2: Map the Content

### Locate content

Check in order: `docs/content/`, `content/`, `apps/docs/content/`. For the default Movk collections, docs pages live under `<content>/docs/`; other locales under `<content>/{locale}/docs/`.

### Build the map

```text
content/docs (zh-CN)
  1.getting-started   4 pages   .navigation.yml present
  2.guide            11 pages   .navigation.yml present   categories: basics, customization, shipping
  3.ai                5 pages   .navigation.yml present
content/en/docs (en)
  1.getting-started   4 pages
  2.guide            10 pages   missing: 11.faq.md
Total: 34 pages
```

Note for each section: page count, `.navigation.yml`, how the section root URL resolves (page or redirect), and which `category` ids pages use.

### Locale parity

For each extra locale, diff the relative file list against the default locale. Missing files are Important; extra files without a default-locale counterpart are Suggested.
