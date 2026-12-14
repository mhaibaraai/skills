# Movk Skills

- Maintain user-facing guidance in `skills/<name>/SKILL.md`. Keep project maintenance rules here. Keep each skill independently installable, linking only its own Markdown references and assets.
- Use English for instructions and include precise triggers in the description. Put the decision and key constraints in the entry, with working examples and detailed checks in references.
- Check installed versions, public types, docs and tests before changing API advice. Pin the reviewed upstream commit and package version in `sources.lock.json`. Match `metadata.version` to the upstream version.
- `meta.mjs` maps repositories to skill names. `pnpm sync` prepares detached upstream snapshots. `pnpm drift` reports upstream changes for human review. Never execute code from a fetched snapshot as part of synchronization.
- Keep the affected docs repositories next to this repository. Run `pnpm generate` to update the bilingual tables and site loaders, then `pnpm lint`, `pnpm typecheck` and `pnpm test`. Inspect each affected site from an empty cache. Commit no site cache or source checkout.
- Generated loaders contain only code and Git blob IDs. Publish the skills before consumers reference new IDs. Never deploy as part of generation.
