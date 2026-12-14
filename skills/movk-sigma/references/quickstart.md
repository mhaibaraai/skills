# Setup and working example

## Install and configure

```bash
pnpm add @movk/sigma sigma graphology
```

`sigma` and `graphology` are required peers you install yourself, so the whole app shares one sigma instance and isn't version-locked by this module.

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@movk/sigma'],

  sigma: {
    prefix: 'Sigma',
    settings: { hideEdgesOnMove: true },
    css: true
  }
})
```

## Vue + Vite

The auto-import path requires `unplugin`, `unplugin-vue-components` and `unplugin-auto-import`. Register the default export of `@movk/sigma/vite` alongside the Vue plugin. Skip the auto-import plugin for explicit imports. In the app entry install `@movk/sigma/vue-plugin` with `app.use` and import `@movk/sigma/index.css`. For explicit imports, components and composables are named exports of `@movk/sigma/vue`. Keep runtime imports of WebGL-dependent factories client-side.

## Core pattern

A graph is `SigmaGraph` with declarative children. The component itself is unstyled beyond `height: 100%` — **the parent must give an explicit height**, otherwise the canvas is invisible.

```vue
<script setup lang="ts">
import type { SerializedGraph } from 'graphology-types'

const data: SerializedGraph = {
  attributes: {},
  options: { type: 'mixed', multi: false, allowSelfLoops: true },
  nodes: [{ key: '1', attributes: { label: 'A', x: 0, y: 0, size: 6, color: '#e11d48' } }],
  edges: []
}
</script>

<template>
  <SigmaGraph :data="data" style="height: 70vh">
    <SigmaControls position="bottom-right">
      <SigmaZoomControl />
      <SigmaFullscreenControl />
    </SigmaControls>

    <SigmaTooltip />
  </SigmaGraph>
</template>
```

Key ideas:

- **Two data channels**: pass `data` (a `SerializedGraph`) for library-managed incremental diffing that preserves layout coordinates, or pass `graph` (a live `graphology` instance) when you drive the graph yourself — the library only renders and manages lifecycle.
- **Scope.** Call `useSigma()` in a descendant. Set `id` and use `useSigmaById(id)` from a sibling.
- **`styles`** is the declarative visual layer, separate from `settings` (behavior/performance only). Pass rules straight through the `styles` prop — `SigmaGraph` automatically composes them with a base preset (`stylesBase`) and its own library rules via `composeStyles()` internally, so built-in label binding and hover feedback stay intact.
- **SSR**: every sigma subpath (`sigma`, `sigma/rendering`, `sigma/primitives`, `sigma/types`) reads `WebGL2RenderingContext` at module top level. Never static-import them for their runtime values; wrap factory calls in `defineSigmaPrimitives(async () => {...})`.
