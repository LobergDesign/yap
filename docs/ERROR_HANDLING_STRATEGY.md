# Error Handling Strategy

Errors travel through three stages: **server maps them → the caller decides → error page shows**.

## The chain

```
Hygraph fails
  → server/utils/hygraph.ts   maps it to an HTTP status
  → the page or component     decides: fatal, or degrade?
  → app/error.vue             shows a friendly message
```

## 1. Server: `hygraphQuery`

| Cause                                                                   | Status |
| ----------------------------------------------------------------------- | ------ |
| Hygraph unreachable, timed out (10s) or answered non-2xx, after 1 retry | 503    |
| Hygraph returned GraphQL errors                                         | 500    |
| Frontpage entry missing (`server/api/frontpage.get.ts`)                 | 404    |
| Unknown slug (`server/api/projects/[slug].get.ts`)                      | 404    |

- One retry (after 500ms) covers network errors, timeouts and 408/409/425/429/500/502/503/504 answers. Other 4xx answers, like a bad token, aren't retried.
- Details are logged server-side with a tag: `[Hygraph request failed]` (with Hygraph's response body), `[Hygraph GraphQL error]`.
- The client only gets the status and a generic text. GraphQL error details are never forwarded.

## 2. Caller decides

**Pages** escalate to the error page:

```ts
const { data, error } = await useFetch('/api/frontpage');
if (error.value) {
  throw createError({
    status: error.value.status,
    statusText: error.value.statusText,
    fatal: true,
  });
}
```

**Widgets and secondary components** don't. They render a fallback or nothing (see `projectCount.vue`).

## 3. Page: `app/error.vue`

- Maps status codes to friendly title + message.
- Unknown codes fall back to a generic message.
- **Dev only:** a `<details>` block with the raw status text and error data.
- Two buttons: `clearError({ redirect: '/' })` (go home) and `clearError()` (try again).

## Gotchas

- A fatal error replaces the whole page. Don't throw one for something optional like a failed weather widget.
- A page that renders without its data still answers 200, and ISR caches it for 2 hours. That's why a route throws a 404 on `null` instead of returning it.
