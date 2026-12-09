# Cache Strategy

Two layers, each solving a different problem.

## The layers

| Layer            | Where       | How long | Solves                                                    |
| ---------------- | ----------- | -------- | --------------------------------------------------------- |
| **ISR**          | Vercel edge | 2 hours  | Visitors get a prebuilt response, no Hygraph call         |
| **Nuxt payload** | Client      | Per page | Data fetched on the server isn't fetched again in browser |

## 1. ISR

In `nuxt.config.ts`:

```ts
$production: {
  routeRules: {
    '/**': { isr: 7200 },
    '/api/weather': { isr: 300 },
  },
},
```

- Vercel serves a cached response for **2 hours** (7200s). After that, the next visitor triggers a rebuild in the background.
- `/**` covers pages, their `_payload.json` files **and** the `/api/` routes, so client-side navigation is served from the edge too.
- Weather is refreshed every 5 minutes. The widget (`useWeather`) fetches in the browser only, because the page HTML can be 2 hours old. It refetches on the same 5-minute window while the tab is visible, and again when the tab becomes visible.
- **Production only**: dev always fetches fresh, so CMS changes show up immediately.

Why `routeRules` and not `defineCachedEventHandler`: Nitro's own cache lives in server storage, which on Vercel is per-instance memory unless a KV driver is configured. `isr` caches at the CDN.

## 2. Payload

- Data fetched during server rendering goes into the page's payload, so hydration doesn't fetch it again.
- `experimental.payloadExtraction: 'client'`: the first load gets the payload inlined in the HTML (no extra request). Client-side navigation fetches the next route's `_payload.json` instead of calling `/api/...` again.

## 3. Keys

`useFetch` builds its key from the URL, the options **and the call site** (where `useFetch` is written in the source). The same URL called from two different files makes two requests.

- `useProject(slug)` is one call site, so every caller with the same slug shares one request.
- Several instances of one component share too (`projectCount.vue` in the header and on the frontpage).
- `useProjects` sets a fixed key, `'projects'`, so the list can also be read with `useNuxtData('projects')`.
- To share a URL between two different files, give both calls the same `key`.

## Getting fresh content out

There is **no manual revalidation**. Content updates two ways:

- **Wait out the 2-hour ISR window**: the next visitor after it expires triggers a rebuild.
- **Redeploy**: clears everything immediately.

If instant CMS updates are wanted later, the shape is: a Hygraph webhook → an authenticated endpoint → a Vercel cache purge.

## Gotchas

- **ISR is invisible in dev.** Caching bugs only show up in production.
- **ISR caches whatever the page rendered**, a degraded one included. If a page is useless without its data, throw (see `docs/ERROR_HANDLING_STRATEGY.md`) rather than render it empty.
- During server rendering, a page's call to `/api/...` runs in-process and skips the CDN. The API cache only helps requests made from the browser.
- 2 hours is the ceiling on how stale content can get. Redeploy if it's urgent.
