# movk-core source index

Use this index to verify spelling and import boundaries. Check installed types for overloads and optional peers.

## Root exports including types

`AnyObject`, `ApiAwaitable`, `ApiAwaitedReturn`, `ApiUnwrapPromise`, `AppStorageReturn`, `ArrayFieldKeys`, `ArrayMergeStrategy`, `ComponentAttrs`, `ComponentEmit`, `ComponentExposed`, `ComponentProps`, `ComponentSlots`, `ComponentType`, `CustomMerger`, `DeepMerge`, `DeepMergeOptions`, `DeepPartial`, `FirstParam`, `FirstParameter`, `GetFieldValue`, `GetObjectField`, `HighlightSegment`, `IsAny`, `IsComponent`, `IsPlainObject`, `KnownKeys`, `MapRangeOptions`, `MaybeFn`, `Merge`, `MinimarkDocument`, `MinimarkNode`, `MutableByKeys`, `NestedKeys`, `NonObjectFieldKeys`, `NullHandlingStrategy`, `ObjectFieldKeys`, `OmitByKey`, `ParsedUrl`, `PartialByKeys`, `PathInput`, `PathSegment`, `PathSegments`, `PickByKey`, `Prettify`, `QueryParamValue`, `QueryParams`, `ReactiveValue`, `ReadonlyByKeys`, `Registry`, `RegistryOptions`, `RenameKeys`, `RequiredByKeys`, `StorageConfig`, `StorageConfigInput`, `StorageType`, `StringOrVNode`, `StripNullable`, `Suggest`, `Tree`, `TreeConfig`, `TreeConfigInput`, `TreeNode`, `TreePredicate`, `TreeStats`, `TreeTransformer`, `TreeVisitor`, `UnionToIntersection`, `UnknownObject`, `UseInfiniteScrollBindingOptions`, `UseOverflowDetectionOptions`, `UseOverflowDetectionReturn`, `VoidCallback`, `WidenLiteral`, `appendQueryParam`, `buildUrl`, `camelCase`, `capitalize`, `chunk`, `clamp`, `convertSvgToPng`, `convertToKebabCase`, `createDeepMerge`, `createEqualsBy`, `createRegistry`, `debounce`, `deepClone`, `deepMerge`, `defineGlobalSingleton`, `ensureLeadingSlash`, `ensureTrailingSlash`, `equalsBy`, `extractFilename`, `flatten`, `formatFileSize`, `getDomain`, `getPath`, `getQueryParam`, `getQueryParams`, `getRandomUUID`, `getRelativePath`, `getRootDomain`, `getUrlExtension`, `getUrlFilename`, `hasQueryParam`, `isAbsoluteUrl`, `isArray`, `isDeepEqual`, `isEmpty`, `isFunction`, `isNumber`, `isObject`, `isPlainObject`, `isRelativeUrl`, `isSameOrigin`, `isString`, `isValidContainer`, `isValidUrl`, `joinPath`, `joinUrl`, `kebabCase`, `lengthToPx`, `lowerCase`, `lowerFirst`, `mapRange`, `normalizeUrl`, `omit`, `omitUndefined`, `onceAsync`, `parseQuery`, `parseUrl`, `pascalCase`, `pick`, `pipe`, `removeLeadingSlash`, `removeQueryParam`, `removeTrailingSlash`, `replaceCurrentColor`, `safeDecodeURIComponent`, `safeEncodeURIComponent`, `separate`, `separateMany`, `setPath`, `setQueryParam`, `setQueryParams`, `simpleHash`, `sleep`, `sleepWithCancel`, `snakeCase`, `splitHighlight`, `startCase`, `stringifyMinimark`, `stringifyQuery`, `throttle`, `toAbsoluteUrl`, `toPath`, `triggerDownload`, `unique`, `upperCase`, `upperFirst`, `useAppStorage`, `useCopyCode`, `useInfiniteScrollBinding`, `useOverflowDetection`, `words`

## Tree methods

- `estimateSize<T = any>(tree: TreeNode<T> | TreeNode<T>[], config?: TreeConfigInput): number`
- `filter<T = any>(tree: TreeNode<T> | TreeNode<T>[], predicate: TreePredicate<T>, config?: TreeConfigInput): TreeNode<T>[]`
- `find<T = any>(tree: TreeNode<T> | TreeNode<T>[], predicate: TreePredicate<T>, config?: TreeConfigInput): TreeNode<T> | undefined`
- `findAll<T = any>(tree: TreeNode<T> | TreeNode<T>[], predicate: TreePredicate<T>, config?: TreeConfigInput): TreeNode<T>[]`
- `findById<T = any>(tree: TreeNode<T> | TreeNode<T>[], id: string, config?: TreeConfigInput): TreeNode<T> | undefined`
- `forEach<T = any>(tree: TreeNode<T> | TreeNode<T>[], visitor: TreeVisitor<T>, config?: TreeConfigInput): void`
- `fromList<T = any>(list: T[], config?: TreeConfigInput): TreeNode<T>[]`
- `getStats<T = any>(tree: TreeNode<T> | TreeNode<T>[], config?: TreeConfigInput): TreeStats`
- `insertAfter<T = any>(tree: TreeNode<T>[], targetId: string, newNode: T, config?: TreeConfigInput): boolean`
- `insertBefore<T = any>(tree: TreeNode<T>[], targetId: string, newNode: T, config?: TreeConfigInput): boolean`
- `remove<T = any>(tree: TreeNode<T>[], targetId: string, config?: TreeConfigInput): TreeNode<T> | undefined`
- `toList<T = any>(tree: TreeNode<T> | TreeNode<T>[], config?: TreeConfigInput): T[]`
- `transform<T = any, R = any>(tree: TreeNode<T> | TreeNode<T>[], transformer: TreeTransformer<T, R>, config?: TreeConfigInput): TreeNode<R>[]`
- `updateNode<T = any>(tree: TreeNode<T>[], targetId: string, updater: TreeTransformer<T, T>, config?: TreeConfigInput): TreeNode<T>[]`
- `validate<T = any>(tree: TreeNode<T> | TreeNode<T>[], config?: TreeConfigInput): { isValid: boolean, errors: string[] }`
