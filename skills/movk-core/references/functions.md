# Choose an export

### Module map

| Module | Directory | Representative functions / types |
|------|------|------|
| composables | `src/composables` | `useAppStorage`, `useCopyCode`, `useInfiniteScrollBinding`, `useOverflowDetection` |
| validators | `src/validators` | `isArray`, `isObject`, `isPlainObject`, `isString`, `isNumber`, `isFunction`, `isEmpty`, `isValidContainer` |
| utilities/array | `src/utilities/array` | `chunk`, `flatten`, `unique` |
| utilities/async | `src/utilities/async` | `debounce`, `throttle`, `sleep`, `sleepWithCancel`, `onceAsync` |
| utilities/css | `src/utilities/css` | `lengthToPx` |
| utilities/function | `src/utilities/function` | `pipe` |
| utilities/math | `src/utilities/math` | `clamp`, `mapRange` |
| utilities/url | `src/utilities/url` | `parseUrl`, `buildUrl`, `joinUrl`, `normalizeUrl`, `parseQuery`, `stringifyQuery`, `getQueryParam(s)`, `set/append/removeQueryParam`, `getDomain`, `getRootDomain`, `toAbsoluteUrl`, `getRelativePath` |
| transformers/string | `src/transformers/string` | `camelCase`, `pascalCase`, `kebabCase`, `snakeCase`, `startCase`, `capitalize`, `upper/lowerCase`, `upper/lowerFirst`, `words` |
| transformers/object | `src/transformers/object` | `convertToKebabCase` |
| transformers/tree | `src/transformers/tree` | `Tree.fromList`, `Tree.toList`, `Tree.find/findAll/findById`, `Tree.filter`, `Tree.transform`, `Tree.forEach`, `Tree.insertBefore/After`, `Tree.remove`, `Tree.getStats`, `Tree.validate` |
| transformers/markdown | `src/transformers/markdown` | `stringifyMinimark` (types `MinimarkNode`, `MinimarkDocument`) |
| helpers/file | `src/helpers/file` | `formatFileSize`, `extractFilename`, `triggerDownload`, `convertSvgToPng`, `replaceCurrentColor` |
| helpers/object | `src/helpers/object` | `deepClone`, `deepMerge`/`createDeepMerge`, `pick`, `omit`, `omitUndefined`, `separate`, `separateMany`, `equalsBy`/`createEqualsBy`, `isDeepEqual` |
| helpers/path | `src/helpers/path` | `toPath`, `getPath`, `setPath`, `joinPath` |
| helpers (root) | `src/helpers` | `simpleHash`, `getRandomUUID`, `createRegistry` (types `Registry`, `RegistryOptions`), `defineGlobalSingleton` |
| types | `src/types` | utility types under `general`, `api`, `storage`, `url`, `vue`, `object` |

### Use case → function

| Need | Function |
|------|------|
| Dedupe / chunk / flatten arrays | `unique`, `chunk`, `flatten` |
| Throttle / debounce / delay | `throttle`, `debounce`, `sleep`, `sleepWithCancel` |
| Flat data ↔ tree / find / filter | `Tree.fromList`, `Tree.toList`, `Tree.find*`, `Tree.filter` |
| Naming-case conversion | `camelCase`, `pascalCase`, `kebabCase`, `snakeCase`, `startCase` |
| Deep clone / merge / pick keys | `deepClone`, `deepMerge`, `pick`, `omit`, `separate` |
| Whether two objects are the same item | `equalsBy`, `createEqualsBy` |
| Whether two plain data values have identical content | `isDeepEqual` |
| Read/write nested paths | `getPath`, `setPath`, `toPath`, `joinPath` |
| URL parse / build / query params | `parseUrl`, `buildUrl`, `joinUrl`, `parseQuery`, `*QueryParam(s)` |
| Type guards | `isArray`, `isObject`, `isPlainObject`, `isString`, `isEmpty` |
| File size / download / SVG | `formatFileSize`, `triggerDownload`, `convertSvgToPng` |
| CSS length to pixels | `lengthToPx` |
| Constrain a number / map between ranges | `clamp`, `mapRange` |
| Compose functions left to right | `pipe` |
| Track instances by id across trees or routes | `createRegistry` |
| Share one state across duplicated bundle copies | `defineGlobalSingleton` |
| Run an async loader once, retry on failure | `onceAsync` |
| Vue local storage / copy / scroll | `useAppStorage`, `useCopyCode`, `useInfiniteScrollBinding` |

## Ownership and lifetime

- `setPath(record, 'items[0].name', value)` creates missing containers and replaces primitive intermediates. A shallow spread still shares existing nested objects. For independent edits clone the owned data first.
- `onceAsync(fn)` shares the pending promise, keeps a successful result and clears the cache after rejection. Keep a separate wrapper per independent resource. Do not store request-specific data in a process-wide wrapper.
- Use `createRegistry` when keyed instances have distinct lifetimes. Unregister on disposal. Use `defineGlobalSingleton` only when duplicate copies of the same library must share state within one runtime.
