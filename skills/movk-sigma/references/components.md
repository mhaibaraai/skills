# Choose a Sigma component

Use the configured prefix in auto-import mode. The named exports from `@movk/sigma/vue` use `Sigma`.

## Graph and state

`SigmaGraph` owns the renderer. Choose serialized `data` with `diffOptions` or pass an existing `graph`. Set `id` for external lookup. Use `settings` for behavior. Define stable `styles`, `stylesBase`, `primitives`, `nodeReducer` and `edgeReducer` outside the template. Replacing construction-time values can rebuild the renderer.

## Overlays

| Need | Component and binding |
| --- | --- |
| Follow a node or graph coordinates | `SigmaOverlay` accepts `node` or `position` with `{ x, y }`. `offset` is a pixel pair. An absent or hidden node hides its overlay. |
| Inspect nodes or edges | `SigmaTooltip` supports `trigger="hover"` or `trigger="click"`. Set `target` to `node`, `edge` or `both`. Read `id`, `type` and `attributes` from the slot. |
| Keep a panel open for a selected node | Pass the node key to `SigmaPopover` and control `v-model:open`. The parent selects the node. Without a node the panel stays hidden. |
| Offer right-click actions | `SigmaContextMenu` expects an array, for example `:target="['node', 'stage']"`. The slot includes `close`. Check the hit type before reading node attributes. |

## Controls

- `SigmaControls` positions a group at a corner or edge midpoint. Set `direction` to `vertical`, `horizontal`, `vertical-reverse` or `horizontal-reverse`.
- `SigmaZoomControl` exposes `factor`, `duration`, `reset` and `labels`. `SigmaFullscreenControl` toggles fullscreen.
- `SigmaSearchControl` accepts `fields`, `limit`, `edges` and `debounce`. Handle `select` for the chosen search result.
- `SigmaLegend` derives groups from node attributes. Set `field` (default `type`), `colorField` (default `color`), `fallback` and `toggleable`. Verify counts after changing graph data.
- `SigmaMiniMap` shows the overview and viewport. Disable `clickToMove` for a read-only view.

Inside the graph:

```vue
<SigmaOverlay node="a" :offset="[0, -12]">A</SigmaOverlay>
<SigmaControls position="top-right" direction="horizontal">
  <SigmaZoomControl />
  <SigmaFullscreenControl />
</SigmaControls>
<SigmaLegend field="department" color-field="color" />
```
