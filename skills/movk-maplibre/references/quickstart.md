# Setup and working example

## Install and configure

```bash
pnpm add @movk/maplibre maplibre-gl
# drawing support:
pnpm add terra-draw terra-draw-maplibre-gl-adapter
```

Nuxt — register the module. Check provider credentials separately. For Tianditu, configure a public browser key with provider-side restrictions. Set `glyphs` / `textFont` when text labels are needed on a blank style:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: ['@movk/maplibre'],
  maplibre: {
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    textFont: ['Noto Sans Regular']
  }
})
```

```bash [.env]
NUXT_PUBLIC_MAPLIBRE_TK=your_tianditu_tk
```

## Vue + Vite

Register `Maplibre()` from `@movk/maplibre/vite` alongside Vue. If another plugin already owns component and composable auto-imports, use `maplibreComponentResolver` and `maplibreAutoImports` from `@movk/maplibre/unplugin` with that plugin instead. See [Vue setup](https://maplibre.mhaibaraai.me/docs/getting-started/vue).

MapLibre GL v6 needs the emitted worker URL in Vite. Without it, the map container can mount while vector tiles, drawing and GeoJSON fail. The Nuxt module configures this automatically.

```ts
import { createApp } from 'vue'
import MaplibrePlugin from '@movk/maplibre/vue-plugin'
import '@movk/maplibre/index.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import App from './App.vue'

createApp(App).use(MaplibrePlugin, { workerUrl }).mount('#app')
```

## Core pattern

A map is `MaplibreMap` with declarative children. Omitting `options.style` gives a blank style (useful for Tianditu-only maps); keyless vector styles are available from OpenFreeMap. Components are SSR-safe — **no `<ClientOnly>` wrapper needed**. The container must have an explicit height.

```vue
<script setup lang="ts">
const center = ref<[number, number]>([116.397, 39.908])
const zoom = ref(11)
</script>

<template>
  <div class="h-115 w-full">
    <MaplibreMap
      v-model:center="center"
      v-model:zoom="zoom"
      :options="{ style: 'https://tiles.openfreemap.org/styles/positron' }"
    >
      <MaplibreLayer
        layer-id="points"
        type="circle"
        :source="{ type: 'geojson', data: '/points.geojson' }"
        :paint="{ 'circle-radius': 6, 'circle-color': '#e11d48' }"
      />
      <MaplibreNavigationControl position="top-right" />
    </MaplibreMap>
  </div>
</template>
```

Key ideas:

- **`MaplibreLayer`** takes `layer-id`, `type`, a `source` (inline spec or a referenced source id), and reactive `paint` / `layout`. Changing `paint` triggers an incremental `setPaintProperty`, not a rebuild.
- **`MaplibreSource`** declares a shared source that multiple layers reference by id.
- **Camera `v-model`** (`center` / `zoom` / `bearing` / `pitch`) is two-way but diffed against the map's current value to avoid feedback loops.
- Building a layer: create in `onReady`, update in `watch`, tear down in `onUnmounted`. `onReady` re-runs after `setStyle`, so layers rebuild when the basemap changes.
