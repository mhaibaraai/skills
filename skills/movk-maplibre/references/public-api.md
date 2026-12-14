# movk-maplibre source index

Use this index to verify spelling and import boundaries. Check installed types for overloads and optional peers.

## Components with the default prefix

`MaplibreAnimatedImage`, `MaplibreAttributionControl`, `MaplibreBasemapControl`, `MaplibreBufferCircle`, `MaplibreBufferEllipse`, `MaplibreBufferLine`, `MaplibreBufferPolygon`, `MaplibreBufferSector`, `MaplibreBuildingLayer`, `MaplibreClusterLayer`, `MaplibreContourLayer`, `MaplibreControl`, `MaplibreCustomLayer`, `MaplibreDiffusionCircle`, `MaplibreDrawControl`, `MaplibreFlowBuilding`, `MaplibreFullscreenControl`, `MaplibreGeolocateControl`, `MaplibreGlobeControl`, `MaplibreGlowCircle`, `MaplibreGradientBuilding`, `MaplibreGraticuleLayer`, `MaplibreImageLayer`, `MaplibreLayer`, `MaplibreLayerControl`, `MaplibreLayerGroup`, `MaplibreLegend`, `MaplibreLottieMarker`, `MaplibreMap`, `MaplibreMarker`, `MaplibreMaskLayer`, `MaplibreMigration`, `MaplibreMinimap`, `MaplibreNavigationControl`, `MaplibrePopup`, `MaplibreProjection`, `MaplibreRadar`, `MaplibreRasterLayer`, `MaplibreScaleControl`, `MaplibreSky`, `MaplibreSource`, `MaplibreSpriteImage`, `MaplibreSwipe`, `MaplibreTemperature`, `MaplibreTerrain`, `MaplibreTextureBuilding`, `MaplibreTiandituLayer`, `MaplibreTooltip`, `MaplibreTrail`, `MaplibreVideoLayer`, `MaplibreWaveCircle`, `MaplibreWindowBuilding`, `MaplibreWmsLayer`, `MaplibreWmtsLayer`, `MaplibreZztsLayer`

## Declared props and models

Direct declarations only. Check installed types for inherited or computed props.

- `MaplibreAnimatedImage: beforeId, data, fps, image, layerId, size`
- `MaplibreAttributionControl: options, position`
- `MaplibreBasemapControl: items, label, modelValue, open, position`
- `MaplibreBufferCircle: beforeId, center, color, fillPaint, layerId, linePaint, radius, steps`
- `MaplibreBufferEllipse: angle, beforeId, center, color, fillPaint, layerId, linePaint, steps, xSemiAxis, ySemiAxis`
- `MaplibreBufferLine: beforeId, color, fillPaint, layerId, line, linePaint, width`
- `MaplibreBufferPolygon: beforeId, color, fillPaint, layerId, linePaint, polygon, width`
- `MaplibreBufferSector: bearing1, bearing2, beforeId, center, color, fillPaint, layerId, linePaint, radius, steps`
- `MaplibreBuildingLayer: beforeId, color, layerId, minzoom, opacity, paint`
- `MaplibreClusterLayer: autoExpand, beforeId, clusterMaxZoom, clusterPaint, clusterRadius, countLayout, countPaint, data, pointPaint, sourceId`
- `MaplibreContourLayer: beforeId, demUrl, encoding, labelLayout, labels, layerId, lineColor, linePaint, maxzoom, multiplier, thresholds, unit`
- `MaplibreControl: collapsible, dismissible, group, label, open, position`
- `MaplibreCustomLayer: beforeId, layer, zIndex`
- `MaplibreDiffusionCircle: beforeId, color, data, duration, layerId, maxRadius, opacity, rings`
- `MaplibreDrawControl: features, mode, modes, position, renderBelowLayerId, theme, toolbar`
- `MaplibreFlowBuilding: bandHeight, beforeId, color, duration, flowColor, layerId, maxHeight, minzoom, opacity`
- `MaplibreFullscreenControl: options, position`
- `MaplibreGeolocateControl: options, position`
- `MaplibreGlobeControl: position`
- `MaplibreGlowCircle: beforeId, color, data, duration, glowScale, layerId, pulse, radius`
- `MaplibreGradientBuilding: beforeId, layerId, minzoom, opacity, stops`
- `MaplibreGraticuleLayer: beforeId, color, labels, layerId, step, width`
- `MaplibreImageLayer: beforeId, coordinates, layerId, opacity, url`
- `MaplibreLayer: beforeId, filter, layerId, layout, maxzoom, minzoom, paint, source, sourceLayer, type, zIndex`
- `MaplibreLayerControl: label, opacity, open, position`
- `MaplibreLayerGroup: beforeId, legend, opacity, styleLayers, title, visible, zIndex`
- `MaplibreLegend: collapsible, groups, label, open, position`
- `MaplibreLottieMarker: animationData, autoplay, height, lnglat, loop, path, speed, width`
- `MaplibreMap: bearing, center, mapId, options, persistent, pitch, zoom`
- `MaplibreMarker: lnglat, open, options, popupOptions, trigger`
- `MaplibreMaskLayer: beforeId, color, data, layerId, opacity, outline, outlineColor, outlineWidth`
- `MaplibreMigration: beforeId, color, curvature, data, duration, layerId, lineWidth, particleRadius`
- `MaplibreMinimap: color, height, mapStyle, position, width, zoomOffset`
- `MaplibreNavigationControl: options, position`
- `MaplibrePopup: lnglat, options`
- `MaplibreProjection: options, type`
- `MaplibreRadar: beforeId, color, data, layerId, radius, speed`
- `MaplibreRasterLayer: attribution, beforeId, layerId, maxzoom, minzoom, opacity, scheme, tileSize, tiles, url`
- `MaplibreScaleControl: options, position`
- `MaplibreSky: options`
- `MaplibreSource: source, sourceId`
- `MaplibreSpriteImage: beforeId, columns, data, fps, frameHeight, frameWidth, frames, image, layerId, rows, size`
- `MaplibreSwipe: mapStyle, orientation, position, step`
- `MaplibreTemperature: beforeId, colorStops, data, intensity, layerId, maxzoom, opacity, radius, weightProperty, weightRange`
- `MaplibreTerrain: exaggeration, source, sourceId`
- `MaplibreTextureBuilding: beforeId, layerId, minzoom, opacity, url`
- `MaplibreTiandituLayer: annotation, beforeId, layer, tk`
- `MaplibreTooltip: cursor, layerId, options, trigger`
- `MaplibreTrail: baseLine, beforeId, color, data, duration, layerId, lineWidth, trailLength`
- `MaplibreVideoLayer: beforeId, coordinates, layerId, opacity, urls`
- `MaplibreWaveCircle: baseRadius, beforeId, color, data, duration, layerId, maxRadius, rings`
- `MaplibreWindowBuilding: beforeId, cols, darkColor, layerId, litColor, litRatio, minzoom, opacity, rows, seed`
- `MaplibreWmsLayer: attribution, beforeId, crs, format, layerId, layers, params, styles, tileSize, transparent, url, version`
- `MaplibreWmtsLayer: attribution, beforeId, format, layer, layerId, params, style, subdomains, tileMatrixSet, tileSize, url`
- `MaplibreZztsLayer: autoFit, beforeId, clip, fitOptions, layerId, maxzoom, minzoom, opacity, paint, pixelRatio, scheme, url`

## Composable entry points

`defineMaplibreControl`, `useFeatureState`, `useFrameIcon`, `useLayerTree`, `useMap`, `useMapAnimation`, `useMapExport`, `useMapSync`, `useMaplibre`, `useMaplibreCamera`, `useMaplibreDraw`, `useMaplibreImage`, `useMeasure`

## Named module exports including types

`AdministrativeChild`, `AdministrativeDivision`, `AdministrativeOptions`, `Area`, `BasemapItem`, `Bounds`, `CategoryResult`, `DrawMode`, `DrawModeEntry`, `DrawModeName`, `DrawThemeOptions`, `GeocodePoint`, `LayerBeforeId`, `LayerTreeItem`, `LegendItem`, `LineResult`, `LocateOptions`, `MaplibreContext`, `MaplibreDrawContext`, `MaplibreMapOptions`, `MaplibreRuntimeConfig`, `ModuleOptions`, `Poi`, `PopupTrigger`, `ReverseGeocodeResult`, `RouteMode`, `RouteOptions`, `RouteResult`, `SearchParams`, `SearchResult`, `Statistics`, `StyleLayerPredicate`, `SuggestedDistrict`, `Suggestion`
