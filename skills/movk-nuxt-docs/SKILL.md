---
name: movk-nuxt-docs
description: Use @movk/nuxt-docs v3 to scaffold a documentation site or extend an existing one. Configure Nuxt Content collections, navigation, i18n, MDC examples and agent discovery. 适用于创建文档站、编写组件示例、配置多语言导航和技能发现。
metadata:
  display-name: Movk Nuxt Docs · Site setup and authoring
  display-name-zh: Movk Nuxt Docs · 站点搭建与内容编写
  author: mhaibaraai
  package: "@movk/nuxt-docs"
  version: "3.0.9"
  source: https://github.com/mhaibaraai/movk-nuxt-docs/tree/446d948bd3ee4649ecbf471137507cdf9366a218
---

# Movk Nuxt Docs

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Check the installed layer version and the docs app root. Identify the public API, the target reader and the first successful task before drafting pages. For existing sites, preserve routes, locale conventions and app overrides.

| Task | Read |
| --- | --- |
| Choose default, i18n or module template, or extend an app | [Scaffolding](references/scaffold.md) |
| Add a section, wire navigation or configure AI discovery | [Site structure](references/site.md) |
| Check a feature, optional peer or configuration key | [Configuration](references/configuration.md) |
| Choose an installation, guide or API page shape | [Templates](references/templates.md) |
| Render tabs, callouts, properties or examples | [MDC syntax](references/mdc-components.md) |
| Write concise instructions and examples | [Writing guide](references/writing-guide.md) |

## From source to a verified page

1. Trace the exported symbol to a working test or example. Document defaults and failure behavior only where supported. Keep examples compatible with the selected version.
2. Place default pages under `content/docs/`. Mirror the path under `content/{code}/docs/` for each configured secondary locale. Ordering prefixes belong to files, not public links.
3. Match the configured category and mobile navigation. Check that optional components are enabled before using their MDC syntax. In a shared layer, distinguish site options in `nuxt.config.ts` from presentation in `app/app.config.ts`.
4. Run the site's own checks and build. Inspect prerender errors even after a successful exit. Follow navigation into the page, verify title, code examples and locale switch, then check the raw Markdown route if discovery is enabled. Treat deployment as a separate operation.
