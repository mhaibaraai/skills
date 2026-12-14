# Flat records and trees

For `@movk/core` 1.5, configure field **names**. `Tree.fromList` uses a map keyed by the original ID value. Numeric `1` and string `"1"` are distinct. Validate uniqueness and cycles before conversion. A missing or falsy parent ID (including numeric zero) produces a root. If zero is a real parent key, normalize both sides to nonempty strings while preserving the root sentinel.

```ts
import { Tree } from '@movk/core'

const fields = { id: 'key', pid: 'parent', children: 'items' }
const rows = [{ key: 'b', parent: 'a' }, { key: 'a', parent: null }]
const roots = Tree.fromList(rows, fields)
const flat = Tree.toList(roots, fields)
```

Check that the child attaches even when it precedes its parent, that an orphan remains visible, and that flattened IDs match the original set. Traversal order may differ. The conversion replaces existing children and shallow-copies the record. Clone nested mutable values separately if consumers edit them.

## Select by mutation and result

| Task | Contract |
| --- | --- |
| Read a flat set vs a subtree | `Tree.findAll` returns matches. `Tree.filter` also retains the paths to them. |
| Stop at a match | `Tree.find` returns a node or `undefined`. Returning `false` from `Tree.forEach` stops the entire walk. |
| Insert a sibling | `Tree.insertBefore(tree, targetId, newNode)` and `insertAfter` mutate the array and return success. The new sibling starts with empty children. |
| Remove a subtree | `Tree.remove(tree, targetId)` mutates the array and returns the detached node or `undefined`. |
| Edit a record without changing the input | `Tree.updateNode(tree, id, ({ node }) => ({ ...node, name }))` copies the affected path. A miss preserves the root array reference. |
| Count vs inspect | `Tree.estimateSize` counts all reachable nodes. `Tree.getStats` includes leaves, branches and depth (root level 1). |
| Validate imported data | `Tree.validate` returns `{ isValid, errors }`. Normalize IDs to unique nonempty strings. Validate the flat input before building, since unreachable cycles can disappear from the forest. |
