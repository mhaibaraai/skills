# Runtime setup

## Set up the project

- **Nuxt 4.** Install `@movk/nuxt`, `@nuxt/ui`, `zod`, and `tailwindcss`. Register `@movk/nuxt` in `modules` and the CSS entry in `css`. Configure the module under `movk`. [Nuxt installation](https://nuxt.mhaibaraai.me/docs/getting-started/installation)
- **Vue + Vite.** Add `movk()` from `@movk/nuxt/vite` alongside the Vue plugin. In the Vue entry, import the stylesheet and register `@movk/nuxt/vue-plugin` with `app.use()`. The standard setup also installs and registers Vue Router. Include the generated `auto-imports.d.ts` and `components.d.ts` in the app's TypeScript config. On the published v2.0.0-beta.4 baseline, use the project's HTTP client. On builds whose Vite options include `api`, enable it with `movk({ api: true })` and install the Vue plugin with `app.use(movkPlugin, { api: config })`. [Vue / Vite installation](https://nuxt.mhaibaraai.me/docs/getting-started/vue)

The current package requires Nuxt UI 4.13.0+ and Zod 4.3.6+. Use one Tailwind CSS entry in either mode. Movk's stylesheet already imports Nuxt UI.

```css
@import "tailwindcss";
@import "@movk/nuxt";
```

Wrap the root content in `UApp` for overlays, tooltips, and toasts. Movk auto-registers components with the `M` prefix by default. The `prefix` option affects component names. Composables keep names such as `useAutoForm`.

## Verify the API

1. Use the installed package's public types when checking compatibility. The examples use the default component prefix and import public types from `@movk/nuxt`.
2. Find Movk docs with the MCP server at `https://nuxt.mhaibaraai.me/mcp` if connected. Use `search-documentation` or a domain search to get a path, then `get-documentation-page` with that path and optional `headings`. Use `get-component` or `get-component-metadata` for standalone components and `list-examples` followed by `get-example` for example code.
3. Use the [Movk Nuxt docs](https://nuxt.mhaibaraai.me/docs/getting-started) when MCP is unavailable. For native `U*` props and slots, consult the [Nuxt UI v4 docs](https://ui.nuxt.com/docs).

## Runtime boundaries

| Task | Vue + Vite and Nuxt | Nuxt only |
| --- | --- | --- |
| Schema controls | `useAutoForm`, `defineControl`, `DEFAULT_CONTROLS`, `getAutoFormMetadata` | Module-level Zod configuration |
| Display and locale | `useTheme`, `useDateFormatter`, `CalendarDate`, `useMessageBox`, `useMovkLocale`, `extendMovkLocale` | Nuxt module options |
| Data access | Auto-imported request, stream and file transfer helpers when the installed Vue build supports `api: true` | SSR and shared request keys, session authentication, server-only headers and the AI SDK chat transport |

For a migration, check the default prefix, generated imports and root `UApp` before debugging missing controls. Replace removed v1 input wrappers with the corresponding Nuxt UI input slots. Keep transport code at the app boundary so shared forms still compile in Vue.
