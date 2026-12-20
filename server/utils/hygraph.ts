import { createError, useRuntimeConfig } from 'nuxt/server';
import { $fetch } from 'ofetch';
import type { GraphQLFormattedError } from 'graphql';
import type { TypedDocumentString } from '#shared/types/generated/graphql';

interface GraphQLResponse<TData> {
  data?: TData;
  errors?: GraphQLFormattedError[];
}

/**
 * Execute a codegen document against Hygraph.
 * Upstream details are logged here and never forwarded to the client.
 */
export const hygraphQuery = async <TResult, TVariables>(
  document: TypedDocumentString<TResult, TVariables>,
  variables?: TVariables,
): Promise<TResult> => {
  const config = useRuntimeConfig();

  const response = await $fetch<GraphQLResponse<TResult>>(config.graphqlHost, {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.graphqlToken}` },
    body: { query: document.toString(), variables },
    timeout: 10000,
    // ofetch never retries POST by default; a query is a read, so one retry is safe
    retry: 1,
    retryDelay: 500,
  }).catch((error: Error & { data?: unknown }) => {
    // Hygraph puts the reason (bad token, rate limit, unknown field) in the response body
    console.error('[Hygraph request failed]', error.message, error.data);
    throw createError({ status: 503, statusText: 'CMS unavailable' });
  });

  if (response.errors?.length || !response.data) {
    console.error('[Hygraph GraphQL error]', response.errors);
    throw createError({ status: 500, statusText: 'CMS query failed' });
  }

  return response.data;
};
