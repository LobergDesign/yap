import type { CodegenConfig } from '@graphql-codegen/cli';
import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

const config: CodegenConfig = {
  schema: {
    [process.env.NUXT_GRAPHQL_HOST!]: {
      headers: {
        Authorization: `Bearer ${process.env.NUXT_GRAPHQL_TOKEN}`,
      },
    },
  },
  documents: 'server/graphql/**/*.graphql',
  generates: {
    'shared/types/generated/graphql.ts': {
      // `typescript-operations` v6 is self-sufficient: it emits the enums and
      // input types the operations actually use. Adding the `typescript`
      // plugin here would re-declare those same names in this file (oxc parse
      // error on duplicate identifiers) and dump the entire Hygraph schema.
      plugins: ['typescript-operations', 'typed-document-node'],
      config: {
        // Documents are emitted as query strings, so the server never needs
        // the `graphql` runtime to print an AST before sending it.
        documentMode: 'string',
        skipTypename: false,
        useTypeImports: true,
        scalars: {
          DateTime: 'string',
          JSON: 'any',
        },
      },
    },
  },
};

export default config;
