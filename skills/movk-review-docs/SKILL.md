---
name: movk-review-docs
description: Audit existing @movk/nuxt-docs or Nuxt Content pages for broken routes, invalid MDC, locale gaps, inaccurate API examples and SEO metadata. Report prioritized findings with evidence and fixes. 用于审查文档、核对示例与源码、排查失效链接和漏译。
metadata:
  display-name: Movk Nuxt Docs · Documentation audit
  display-name-zh: Movk Nuxt Docs · 文档质量审查
  author: mhaibaraai
  package: "@movk/nuxt-docs"
  version: "3.0.9"
  source: https://github.com/mhaibaraai/movk-nuxt-docs/tree/446d948bd3ee4649ecbf471137507cdf9366a218
---

# Review documentation

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Report findings without editing unless fixes were requested. Establish the scope with the [site inventory](references/inventory.md). Generic Markdown only needs portable checks. For Nuxt Content, resolve collections and routing first. Apply Movk defaults only when that layer is installed.

| Risk | Evidence to obtain |
| --- | --- |
| An example fails or renders as text | [Technical checks](references/technical-checks.md). Trace exports, enabled components and matching package versions. |
| A route is missing or duplicated | [Structure](references/structure-checks.md). Compare resolved paths, redirects and locale counterparts. |
| A reader cannot complete a task | [Clarity](references/clarity-checks.md). Follow prerequisites through the first visible result. |
| Search results identify the wrong page | [SEO](references/seo-checks.md). Inspect rendered metadata and inherited defaults. |

## Triage and verify

- **Critical**: reproduced broken build, unusable primary task, wrong API or inaccessible route. Include the smallest failing example.
- **Important**: a concrete gap affects a subset of readers, such as an untranslated installation step or misleading default.
- **Suggested**: an editorial improvement with no observed failure.

For every finding include file and line, affected reader, observed vs expected behavior, and the smallest fix. Check both desktop and mobile links and each supported language before calling an issue isolated. For discovery, compare the rendered page with its raw Markdown and follow each published skill index entry to its files.

Lead with the highest impact. Use the [report template](assets/report-template.md) for a full audit. Distinguish checked pages from samples, and unverified risks from confirmed defects. If no findings remain, state the checks run and gaps.
