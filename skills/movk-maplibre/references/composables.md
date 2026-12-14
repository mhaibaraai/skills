# Choose the map context

Inside a descendant of `MaplibreMap`, call `useMap()` during setup. It throws without the provider. The component rendering the map cannot inject from its own child.

For a sibling panel, set `map-id="overview"` on the map. `useMaplibre('overview')` returns a context or `undefined` at lookup time. For reactive lookup use `computed(() => useMaplibre('overview'))` and handle the period before registration and after teardown. Keep IDs distinct when rendering two maps.

| Task | API and checks |
| --- | --- |
| Move a camera | `useMaplibreCamera({ mapId })` for an external control. Use the map models for declarative state. |
| Mirror views | `useMapSync` accepts map IDs or contexts. Do not also forward every move event manually. |
| Select or hover features | `useFeatureState(layerId, { mapId })` tracks `hovered` and `selected`. Supply stable feature IDs and use `clearSelection()` when resetting. |
| Build a layer panel | `useLayerTree` returns a computed tree. Keep layer IDs stable across style changes. |
| Draw or measure | `useMaplibreDraw` drives editing. `useMeasure` handles measurement. Check which tool currently owns pointer input. |
| Images and animation | `useMaplibreImage` registers images, `useFrameIcon` handles frame icons and `useMapAnimation` drives animation. Check resources after replacing the style. |
| Capture a view | `useMapExport` exposes `exportImage` and `download`. Check cross-origin assets when rendering succeeds but export fails. |
| Build a control | `defineMaplibreControl` integrates a custom control with the map lifecycle. |

`mapId` can be passed to camera, feature state, layer tree, drawing, measurement, image, map animation and export options. When supplied it selects that registry entry. An unknown ID does not select a nearby map.
