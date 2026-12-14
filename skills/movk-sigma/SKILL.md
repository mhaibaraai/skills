---
name: movk-sigma
description: Build or debug network graphs in Nuxt or Vue + Vite with @movk/sigma. Use SigmaGraph and useSigma for Graphology data ownership, ForceAtlas2 layouts, node interactions, community detection and PNG export. 适用于知识图谱、节点高亮、关系网络布局和画布渲染排查。
metadata:
  display-name: Movk Sigma · Graph visualization and layouts
  display-name-zh: Movk Sigma · 知识图谱与布局
  author: mhaibaraai
  package: "@movk/sigma"
  version: "0.3.1"
  source: https://github.com/mhaibaraai/movk-sigmajs/tree/161572e3d713ab38d95d60274c206b96d31385e7
---

# Movk Sigma

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Start with [setup and a minimal graph](references/quickstart.md). Decide who owns the graph before wiring events.

- Use `data` with a serialized graph for library-managed incremental updates. Preserve stable node and edge keys across responses.
- Use `graph` with a live Graphology instance when the caller owns mutations. Avoid also sending serialized updates for that instance.
- Place `useSigma()` in a descendant of `SigmaGraph`. Outside that subtree, use `useSigmaById(id)` or `useSigmaIds()`. When subscribing to an independent Graphology instance, pass it to `useSigmaGraph(graph)`.

| Need | Reference |
| --- | --- |
| Overlays, tooltip, context menu and controls | [Components](references/components.md) |
| Search, metrics, camera or export | [Composable selection](references/composables.md) |
| Worker layout, neighborhood highlight and communities | [Recipes](references/recipes.md) |
| SSR, rendering primitives or construction-time options | [Lifecycle rules](references/conventions.md) |

## Isolate rendering problems

First render one node with finite coordinates and a positive size in a parent with explicit height. Check edge endpoints against node keys before adding layout. If server rendering fails, isolate runtime sigma imports in the client factory. Type-only imports can stay static.

For missing hover or label behavior check `styles` and its base preset before changing behavioral `settings`. For layout failures check the optional peer for the requested algorithm. Confirm a second run and unmount do not leave competing workers. Test that unrelated updates preserve positions and that removing the selected node clears dependent overlays.

Use local types first, then `list-sigma-capabilities`, `get-component` or `get-sigma-styles-schema` on the Sigma MCP if connected.
