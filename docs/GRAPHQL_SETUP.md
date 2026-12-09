# GraphQL Setup

How data gets from Hygraph into the app.

## The idea

- GraphQL is a **server detail**. The browser never sends or sees a query.
- Each piece of content has its own GET route under `/api/`, with the query fixed on the server.
- The Hygraph token (`NUXT_GRAPHQL_TOKEN`) stays on the server.

## The flow

1. Query lives in `server/graphql/*.graphql`
2. `bun run codegen` turns it into a typed query string in `shared/types/generated/graphql.ts`
3. A route in `server/api/` runs it with `hygraphQuery(Document, variables)` and returns the content, not the GraphQL envelope
4. Pages and components call the route with `useFetch('/api/...')`. The response type is inferred from the route

## Adding a new query

1. Write `server/graphql/myThing.graphql`
2. Run `bun run codegen`
3. Create `server/api/my-thing.get.ts`: copy `server/api/projects/[slug].get.ts` for a single entry, or `server/api/projects/index.get.ts` for a list
4. Call `useFetch('/api/my-thing')` where you need it

## What routes return

Routes unwrap the GraphQL response, so pages read `data.value.title` instead of `data.value.project.title`.

| Route                  | Returns                                     |
| ---------------------- | ------------------------------------------- |
| `/api/frontpage`       | The frontpage (404 if Hygraph returns null) |
| `/api/projects`        | The list of projects                        |
| `/api/projects/[slug]` | One project (404 if Hygraph returns null)   |
| `/api/project-count`   | A number                                    |

The 404 check also narrows the type, so a single-entry response is never `null` on the client.

## Sharing a request

`useFetch` builds its key from the URL, the options **and the call site** (where `useFetch` is written in the source). Calling the same URL from two different files makes **two requests**.

One request is shared when:

- The calls go through one composable: `useProject(slug)` is one call site, so every caller with the same slug shares it
- It's several instances of one component: `projectCount.vue` in the header and on the frontpage
- The calls pass the same explicit `key`

## When to write a composable

Only when it adds something:

- `useProject` exists because two places build the same URL from a slug, and going through one call site makes them share the request.
- `useProjects` sets a fixed key (`'projects'`), readable with `useNuxtData`.
- `useWeather` adds browser-only fetching and the 5-minute refresh (see `docs/CACHE_STRATEGY.md`).
- Keep plain fetch wrappers as non-async one-liners that return `useFetch` directly, so callers keep every option.

## Key files

| File                                 | What it does                                                     |
| ------------------------------------ | ---------------------------------------------------------------- |
| `server/graphql/*.graphql`           | The queries you write                                            |
| `server/graphql/fragments/*.graphql` | Reusable field sets (`ImageFragment`, `ProjectListItemFragment`) |
| `codegen.ts`                         | Codegen config: reads the schema live from Hygraph               |
| `shared/types/generated/graphql.ts`  | Auto-generated. **Never edit.**                                  |
| `server/utils/hygraph.ts`            | `hygraphQuery`: adds the token, retries once, handles errors     |
| `server/api/**`                      | One GET route per query                                          |
| `shared/utils/constants.ts`          | `CONTENT_IDS` (like the frontpage ID)                            |

## Fragments

Import them at the top of a `.graphql` file with a comment:

```graphql
#import "./fragments/HeroSection.graphql"

query GetFrontpage($id: ID) {
  frontpage(where: { id: $id }) {
    heroSection {
      ...HeroFragment
    }
  }
}
```

`ProjectListItemFragment` is shared by the projects list and the frontpage's selected projects. `SelectedProjectsItem` takes its generated type, `ProjectListItemFragmentFragment`, as its prop.

## Types

- Codegen emits each document as a `TypedDocumentString`: the query text plus its result and variable types. `hygraphQuery(GetProjectDocument, { slug })` knows the result shape and the required variables.
- The documents are plain strings, so the server doesn't load the `graphql` package at runtime.
- Components that need a type for props import it from `#shared/types/generated/graphql`.

## Environment

| Variable             | Used by                                                     |
| -------------------- | ----------------------------------------------------------- |
| `NUXT_GRAPHQL_HOST`  | Runtime (`runtimeConfig.graphqlHost`) and codegen (`.env`)  |
| `NUXT_GRAPHQL_TOKEN` | Runtime (`runtimeConfig.graphqlToken`) and codegen (`.env`) |

- The defaults in `nuxt.config.ts` stay empty: anything set there, including `process.env` reads, is written into the server build.
- Nuxt only maps variables with the `NUXT_` prefix onto `runtimeConfig` at runtime.

## Gotchas

- **Codegen needs `.env`**: it fetches the live schema from Hygraph.
- `bun run build` runs codegen first, so Vercel needs both variables at build time and at runtime.
- Only the `typescript-operations` + `typed-document-node` plugins are used. Adding the `typescript` plugin duplicates type names and breaks the build (see the comment in `codegen.ts`).
- Hygraph answers an unknown slug or a missing entry with `null`, not an error. The route has to turn that into a 404 itself (see `server/api/projects/[slug].get.ts`).
