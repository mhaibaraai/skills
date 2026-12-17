# Movk Skills

[简体中文](README.zh-CN.md)

Install from the collection or select one skill. Check the target project's dependency versions before applying examples.

```sh
npx skills add mhaibaraai/skills
npx skills add mhaibaraai/skills --skill movk-nuxt
```

<!-- catalog -->

| Skill | Use case | Source version |
| --- | --- | --- |
| [movk-core](skills/movk-core/SKILL.md) | Movk Core · TypeScript utilities and Vue composables | [1.5.0](https://github.com/mhaibaraai/movk-core/tree/82acad4f15bc77c7d9adef7862d6ff1461e671f0) |
| [movk-maplibre](skills/movk-maplibre/SKILL.md) | Movk MapLibre · Interactive maps and layers | [1.3.3](https://github.com/mhaibaraai/movk-maplibre/tree/513cb8bc73f935e5c6f310deb8f7460cbf5d1ff7) |
| [movk-nuxt](skills/movk-nuxt/SKILL.md) | Movk Nuxt · Forms, tables and API integration | [2.0.0-beta.4](https://github.com/mhaibaraai/movk-nuxt/tree/bc93765129aa2d97aa9eff909f43813c0789c27d) |
| [movk-nuxt-docs](skills/movk-nuxt-docs/SKILL.md) | Movk Nuxt Docs · Site setup and authoring | [3.0.9](https://github.com/mhaibaraai/movk-nuxt-docs/tree/9bb664fde68df86fd1b69714568a149c6b0a45f7) |
| [movk-review-docs](skills/movk-review-docs/SKILL.md) | Movk Nuxt Docs · Documentation audit | [3.0.9](https://github.com/mhaibaraai/movk-nuxt-docs/tree/9bb664fde68df86fd1b69714568a149c6b0a45f7) |
| [movk-sigma](skills/movk-sigma/SKILL.md) | Movk Sigma · Graph visualization and layouts | [0.3.1](https://github.com/mhaibaraai/movk-sigmajs/tree/5f3c835c2e4191d6c475557197a801d50accb711) |

<!-- end -->

The documentation workflows formerly named `create-docs` and `review-docs` are now `movk-nuxt-docs` and `movk-review-docs`. Update explicit references when reinstalling.

## Maintain the collection

Use Node 22.18+ and the pinned pnpm version. Run `pnpm install --frozen-lockfile`.
Edit only `skills/<name>/`. Check out the relevant docs repositories beside this repository before running `pnpm generate`. It refreshes the tables and each adjacent site's pinned file list and loader. Review the diffs in both repositories. Run `pnpm lint`, `pnpm typecheck` and `pnpm test`.

`pnpm sync` checks out the exact source revisions in `sources/`. After syncing, `pnpm drift` compares public upstream HEADs against those revisions and reports relevant changes. Review those changes before updating examples, version metadata and `sources.lock.json` together.

Sites reuse matching local files or download the exact Git blobs from the public repository. Publish this repository first. A missing or mismatched file fails the build. Generated site caches are ignored by Git.

## Verify changes

- `pnpm inventory` regenerates the source indexes from adjacent projects or locked snapshots. Review the API diff and update task guidance before `pnpm generate`. The index includes direct props, models and Core tree signatures. Check inherited props and overloads against installed types.
- `pnpm examples` checks bilingual tree examples and complete Vue examples against adjacent projects with installed dependencies and prepared docs types. Template fragments need their surrounding application state.
- `pnpm eval` emits the skill descriptions and prompts without answers. Give the model one prompt at a time with only the catalog. Collect selections in a JSON object keyed by case ID, using arrays of skill names or an empty array. `pnpm eval answers.json` compares exact sets and lists extra and missed skills. Keep model and sampling settings fixed when comparing revisions. No prompts are sent automatically.
