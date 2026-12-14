---
name: movk-core
description: Choose an @movk/core export or debug its behavior. Use for Tree.fromList and Tree.toList, getPath and setPath, equality by ID, async deduplication and Vue composables. 适用于树结构转换、嵌套字段读写、对象比较和异步去重。
metadata:
  display-name: Movk Core · TypeScript utilities and Vue composables
  display-name-zh: Movk Core · 工具函数与 Vue 组合式函数
  author: mhaibaraai
  package: "@movk/core"
  version: "1.5.0"
  source: https://github.com/mhaibaraai/movk-core/tree/855f233ad290156b95b16843baaa6aee0d4e54bc
---

# Movk Core

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Check the installed package version and import from `@movk/core`. Search the [function guide](references/functions.md) by task before implementing an equivalent helper.

| Decision | Choose |
| --- | --- |
| Parent IDs or nested records | [Tree conversion](references/tree.md) for key mapping, orphans and round trips |
| Same entity across API responses | `equalsBy` or `createEqualsBy` with a stable key |
| Same complete value | `isDeepEqual` after checking supported input types |
| Read vs edit a nested field | `getPath` reads. `setPath` mutates and returns its input. Clone first when ownership is shared. |
| Avoid repeat loading vs rate-limit calls | `onceAsync` for one successful load, `debounce` for a quiet period, `throttle` for a bounded rate |

Check the installed declarations for overloads and return values. If the Core MCP is connected, use `search-functions` with a keyword and `get-function` for the chosen export. Prefer local types when the online docs describe another version.

Validate with the caller’s actual data shape. Include a missing path, an empty list or a rejected promise as appropriate. Keep browser-dependent calls out of server rendering.
