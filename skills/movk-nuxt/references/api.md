# API integration

Use the Movk client for requests that need its configured endpoints, authentication, response handling, or notifications. Configure Nuxt under `movk.api`. For Vue + Vite, check the installed Vite options before following the Vue setup below.

## Configure endpoints and response shapes

```ts
export default defineNuxtConfig({
  modules: ['@movk/nuxt'],
  movk: {
    api: {
      endpoints: {
        default: { baseURL: '/api' },
        directory: {
          baseURL: '/directory',
          response: { businessCheck: false, unwrap: false }
        }
      }
    }
  }
})
```

The default response settings validate `code` against `[200, 0]` and unwrap `data`. Match the fetch generic to the body returned after this processing. For an endpoint returning bare objects or arrays, disable both `businessCheck` and `unwrap` as above. Request-level options override endpoint settings.

Ordinary requests default to `timeout: 15000` (streams and progress uploads keep separate timeouts) and `retry: false` (including GET); override globally under `movk.api`, per endpoint, or per request. Setting `debug: true` logs only field names, omitted contract fields, endpoint, HTTP status, and elapsed time without printing headers, URLs, values, or response bodies.

Use `movk.api.auth` or a per-endpoint `auth` config for authentication. Set `enabled: true` and `sessionTokenPath` for session-backed tokens. Keep service credentials server-side and call through a server route when a browser would otherwise need the secret.

## Choose a Nuxt request API

| Need | API |
| --- | --- |
| Reactive page data with SSR and hydration | `useApiFetch<T>()` |
| Reactive page data without blocking navigation | `useLazyApiFetch<T>()` |
| Reactive data fetched only in the browser | `useClientApiFetch<T>()` |
| An imperative request from a submit or click handler | `$api<T>()` from `useNuxtApp()` |

```ts
interface Profile {
  displayName: string
}

const { $api } = useNuxtApp()
const { data, status, error, refresh } = await useApiFetch<Profile>('/profile')

async function saveProfile(profile: Profile) {
  await $api<Profile>('/profile', { method: 'PUT', body: profile })
  await refresh()
}
```

On newer Nuxt builds, the auto-imported `useApi()` returns the same client as `useNuxtApp().$api`. Use `useNuxtApp().$api` on beta.4.

With the default base URL `/api`, use paths such as `/profile`. To switch clients, use `{ endpoint: 'directory' }` on the fetch composable or `$api.use('directory')` for an imperative request. With `transform`, supply `useApiFetch<Raw, Result>()` and make `Raw` match the body the transform receives. Supply an explicit `key` only when sharing data across callers; otherwise Nuxt generates the key and Movk adds the endpoint, `businessCheck`, `unwrap`, and `toast` policy.

Pass `contract: { query, body }` (synchronous parsers such as Zod schemas) to `$api` or `useApiFetch` to validate and normalize inputs before transport; a thrown error blocks the request, and `contract.query` requires a URL path without an inline query string. In tests, import `compareApiFields` from `@movk/nuxt/api-contract` to compare top-level field names and input requirements against a resolved OpenAPI parameter list or JSON object schema.

Render pending and error states for page requests. For normalized API errors, inspect `error.status` along with `error.data?.kind` (`business`, `http`, `network`, `timeout`, or `aborted`), `error.data?.httpStatus`, `error.data?.businessCode`, `error.data?.code`, `error.data?.requestId` (from `X-Request-Id`), and `error.data?.response`. Remember that a business rejection over HTTP 200 may normalize `error.status` to `500`, and an explicit per-request `timeout` on `useApiFetch` delegates cancellation to Nuxt where `error.data?.kind` may be absent. Use `toast: false` when the request is handled inline. Configure shared notifications under `movk.api.toast`, and use `movk:api:unauthorized` when the application needs custom 401 handling.

## Configure a browser client in Vue + Vite

The published v2.0.0-beta.4 Vue build requires an application HTTP client. Use the following setup only when the installed `@movk/nuxt/vite` options expose `api` and the generated declarations include the API auto-imports.

Set `movk({ api: true })` in Vite. Pass browser configuration to the Vue plugin.

```ts
import { createApp, ref } from 'vue'
import movkPlugin from '@movk/nuxt/vue-plugin'
import App from './App.vue'

const token = ref<string | null>(null)
createApp(App).use(movkPlugin, {
  api: {
    endpoints: { directory: { baseURL: '/directory' } },
    auth: {
      getToken: () => token.value,
      onUnauthorized: () => { token.value = null }
    }
  }
}).mount('#app')
```

Use auto-imported `useApi()` in setup for imperative requests and select a configured endpoint with `api.use('directory')`. `useApiFetch<T>()` returns reactive state synchronously. URL, query and body changes refresh an active request. Set `immediate: false` to wait for the first explicit `execute()` or `refresh()`, or `watch: false` to keep subsequent requests manual. Lazy and client variants start after mount. Shared request keys and SSR prefetch belong to Nuxt.

Use `publicHeaders` for public headers and keep private credentials on your backend. Configure browser hooks on the plugin as `onRequest`, `onResponse`, `onError`, and `auth.onUnauthorized`. Put credentialed cross-origin APIs in their own endpoints. The stream and file transfer helpers below use the configured browser client.

## Track file transfers

Call the transfer composables in setup and trigger them from an interaction.

- `useUploadWithProgress<T>()` provides `upload(path, fileOrFiles, options)`. Pass a `File` or `File[]`, choose `fieldName`, and pass extra multipart fields through `fields`.
- `useDownloadWithProgress()` provides `download(path, { filename })`. A JSON error response goes through API error handling instead of being saved as a file.
- Both expose `progress`, `status`, and `abort()`. Handle the returned result, including user-triggered cancellation.

## Consume SSE or connect a chat UI

Use `useApiStream<Chunk>()` for client-side reactive stream state. Start the request from a handler by iterating `for await (const chunk of stream(path, options))`. The composable exposes `status`, `error`, and `abort()`. Handle rethrown failures from the iterator. User cancellation sets the status to `aborted`. With the imperative `api.stream<Chunk>()`, await the returned iterator before consuming it.

In Nuxt, for Nuxt UI chat backed by a gateway's custom SSE protocol, install `ai` (v6 or v7) and a compatible `@ai-sdk/vue`. Import `createChatTransport` from `@movk/nuxt/ai` and call it in setup. Pass the resulting transport to the Vue AI SDK chat client that matches the installed SDK version.

```ts
import { createChatTransport } from '@movk/nuxt/ai'

interface GatewayChunk {
  content?: string
  done?: boolean
}

const transport = createChatTransport<GatewayChunk>({
  api: '/chat/completions',
  select: chunk => ({ delta: chunk.content, finished: chunk.done })
})
```

In `select`, use `id` to group text blocks, `delta` for incremental text, `end` to close a block, and `finished` to finish the stream. Return `undefined` to skip a chunk. The default transport fetch uses the selected Movk API endpoint and reuses its request pipeline.

[API overview](https://nuxt.mhaibaraai.me/docs/api) · [Fetch composables](https://nuxt.mhaibaraai.me/docs/api/use-api-fetch) · [File transfers](https://nuxt.mhaibaraai.me/docs/api/upload-download) · [SSE and chat transport](https://nuxt.mhaibaraai.me/docs/api/stream)

## Diagnose the request lifecycle

- `useLazyApiFetch` enables lazy navigation while retaining SSR. `useClientApiFetch` also forces `server: false`. On a hard reload inspect both the server payload and browser network before attributing a missing request to caching.
- `useApiStream` returns a lazy async generator. Constructing it sends nothing. Starting iteration cancels the previous stream on that composable instance. Use separate instances for simultaneous conversations and consume failures with `try/catch` around the loop.
- For an empty grid after a successful response, compare the raw response to the configured unwrap path before changing the row type. Count records and pages separately.
