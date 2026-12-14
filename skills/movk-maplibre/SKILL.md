---
name: movk-maplibre
description: Build or troubleshoot maps with @movk/maplibre in Nuxt or Vue + Vite. Use MaplibreMap, MaplibreSource and MaplibreLayer for GeoJSON, markers, drawing and camera sync. 适用于天地图接入、坐标转换、地图空白和切换底图后图层丢失。
metadata:
  display-name: Movk MapLibre · Interactive maps and layers
  display-name-zh: Movk MapLibre · 交互地图与图层
  author: mhaibaraai
  package: "@movk/maplibre"
  version: "1.3.3"
  source: https://github.com/mhaibaraai/movk-maplibre/tree/513cb8bc73f935e5c6f310deb8f7460cbf5d1ff7
---

# Movk MapLibre

Use the [source index](references/public-api.md) to check exact names against the reviewed package version.

Identify Nuxt or Vue + Vite first. [Setup and first map](references/quickstart.md) covers registration, a visible container and a sample style. MapLibre itself is keyless. Providers may require credentials.

| Task | Start here |
| --- | --- |
| Choose components, source ownership and controls | [Components](references/components.md) |
| Reach a map from a sibling panel, sync cameras, manage feature state or export | [Composable selection](references/composables.md) |
| Camera feedback, SSR or style replacement | [Lifecycle conventions](references/conventions.md) |
| GeoJSON, drawing, coordinates, buffers or measurement | [Recipes](references/recipes.md) |
| Inspect a Tianditu service response | [Service fields](references/tianditu-api.md) for payload details only. Check the installed wrapper before relying on a field. |

## Diagnose by symptom

- Blank map: inspect computed height, style load errors and tile requests before changing layer code. A blank style contains no basemap.
- Features invisible: check longitude before latitude, coordinate system, geometry type, source ID, zoom bounds and filters. Test one known point. Convert coordinates exactly once.
- Labels missing: check glyph URL and font stack separately from geometry.
- Duplicates after switching styles: let declarative children own their layers. Recreate imperative resources once per style, pairing listeners with cleanup.
- Camera jumps: compare the model to the current camera before writing. Avoid feeding each move event back into a second animation.

Verify pan, zoom, data replacement, a basemap switch and remount. Use the installed component types or the MapLibre MCP tools `list-maplibre-components`, `get-component` and `get-layer-paint-schema`.
