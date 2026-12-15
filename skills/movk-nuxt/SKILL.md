---
name: movk-nuxt
description: Build or migrate @movk/nuxt v2 interfaces with MAutoForm, MSearchForm, MDataTable and Zod. Use for Nuxt 4 or Vue + Vite setup, component themes and Nuxt-only useApiFetch, uploads and SSE chat. 适用于动态表单、筛选联动、服务端分页和接口请求。
metadata:
  display-name: Movk Nuxt · Forms, tables and API integration
  display-name-zh: Movk Nuxt · 表单、数据表格与接口集成
  author: mhaibaraai
  package: "@movk/nuxt"
  version: "2.0.0-beta.3"
  source: https://github.com/mhaibaraai/movk-nuxt/tree/07e891da60ab7e40c34aba4d6f9d4edbc7f95a2f
---

# Movk Nuxt

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Use this skill for applications consuming `@movk/nuxt`. Check the installed versions and identify Nuxt or Vue + Vite before choosing an API. For v1 projects, read the [migration guide](https://nuxt.mhaibaraai.me/docs/getting-started/migration) before applying v2 examples.

## Choose a reference

| Task | Read |
| --- | --- |
| Build a schema-driven editor or search form, register a field control, load dependent options, or handle validation | [AutoForm and SearchForm](references/auto-form.md) |
| Configure columns, row actions, tree rows, pagination, infinite scrolling, or CSV export | [DataTable](references/data-table.md) |
| Fetch from configured endpoints, validate request contracts, diagnose auth or business errors, track transfers, or adapt an SSE gateway to AI SDK chat | [Nuxt API integration](references/api.md) |
| Pick a calendar, tree, message box, or theme picker | [Components](references/components.md) |
| Format dates, open a confirmation dialog, change the theme, or extend locale messages | [Composables](references/composables.md) |

Read the references matching the task. Combine them when a feature spans domains, such as a search form driving server-paginated results.

## Choose the runtime first

Read [setup and API lookup](references/setup.md) for registration, CSS, prefixes and verification. These examples target v2 beta. Check the installed exports before using them. Keep the Nuxt-only transport out of a standalone Vue app.

## Connect a search form to a paged table

1. Keep draft input separate from submitted filters. Use Zod input types for editable state and parsed output for requests.
2. Apply filters and reset `pageIndex` to zero in one state change. Convert to one-based pages only at the HTTP boundary.
3. Enable manual pagination for server slices. Map record count to `rowCount` or page count to `pageCount`. Never infer either from the slice length.
4. Key selection by a stable record ID. Decide whether a new query clears selection. Ignore stale responses when the user submits twice.

Exercise a filter change from page two, an invalid submission, an empty response, and a failed request. Confirm the displayed rows and total agree with the latest successful query.
